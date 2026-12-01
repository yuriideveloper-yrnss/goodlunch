'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { trackEvent, trackLead, getStoredAttribution } from '@/lib/tracking'
import { getSmartCateringUrl } from '@/lib/smartcatering'
import { useOrder } from '@/components/providers/OrderProvider'
import { PRICING } from '@/lib/constants'
import { FestiveButtonDecor } from '@/components/winter/FestiveButtonDecor'

export function SmartCateringForm({
    dict,
    defaultData = {},
    lang = 'unknown',
    showPackageSelector = false,
    onSuccessAction
}: {
    dict: any
    defaultData?: { package?: string; calories?: number; price?: string }
    lang?: string
    showPackageSelector?: boolean
    onSuccessAction?: () => void
}) {
    const { mealPackage, setMealPackage } = useOrder()
    const selectedPkg = defaultData.package || mealPackage || 'meals3'
    const [localPackage, setLocalPackage] = useState<'meals3' | 'meals4'>(selectedPkg as 'meals3' | 'meals4')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
    })

    const handlePackageSelect = (pkg: 'meals3' | 'meals4') => {
        setLocalPackage(pkg)
        setMealPackage(pkg)
        trackEvent('calculator_package_change', { package: pkg })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Auto-copy promo code so user has it ready when external store opens
        try {
            if (navigator?.clipboard?.writeText) {
                navigator.clipboard.writeText(PRICING.promoCode || 'Zima')
            }
        } catch {}

        const currentPkg: 'meals3' | 'meals4' = (showPackageSelector ? localPackage : (defaultData.package || localPackage)) as 'meals3' | 'meals4'
        const pricingTier = PRICING[currentPkg]?.[0]
        const calories = defaultData.calories || pricingTier?.value || (currentPkg === 'meals4' ? 1800 : 1500)
        const price = defaultData.price || (pricingTier ? (pricingTier.price * (1 - PRICING.trialDiscount)).toFixed(2) : (currentPkg === 'meals4' ? '41.25' : '33.75'))
        const baseTargetUrl = getSmartCateringUrl(currentPkg)
        // Forward existing search parameters (UTM, fbclid, etc.) to the external shop
        const search = typeof window !== 'undefined' ? window.location.search : ''
        const cleanSearch = search && search.startsWith('?') ? search.slice(1) : search
        const finalRedirectUrl = cleanSearch
            ? (baseTargetUrl.includes('?') ? `${baseTargetUrl}&${cleanSearch}` : `${baseTargetUrl}?${cleanSearch}`)
            : baseTargetUrl

        try {
            const attribution = getStoredAttribution()
            const bodyPayload = {
                name: formData.name,
                phone: formData.phone,
                messenger: 'external_store',
                package: currentPkg,
                calories,
                price,
                lang,
                source: 'smartcatering',
                status: 'SmartCatering',
                targetUrl: finalRedirectUrl,
                attribution
            }

            // Save lead to Supabase & trigger Telegram notification
            await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bodyPayload)
            })

            // Track lead & analytics events
            trackLead({
                content_name: currentPkg === 'meals4' ? '4 Posiłki' : '3 Posiłki',
                currency: 'PLN',
                value: parseFloat(price) || 0,
                event_category: 'smartcatering',
                event_label: currentPkg,
            })

            trackEvent('InitiateCheckout', {
                content_name: currentPkg === 'meals4' ? '4 Posiłki' : '3 Posiłki',
                value: parseFloat(price) || 0,
                currency: 'PLN'
            })

            trackEvent('smartcatering_lead', {
                package: currentPkg,
                calories,
                price,
                target_url: finalRedirectUrl
            })

            if (onSuccessAction) {
                onSuccessAction()
            }

            // Brief 350ms pause so browser fires the Meta Pixel / analytics beacons before unloading
            await new Promise(resolve => setTimeout(resolve, 350))

            // Seamless redirect to Mobilny Catering store
            window.location.href = finalRedirectUrl
        } catch (err) {
            console.error('Submission error, redirecting directly:', err)
            window.location.href = finalRedirectUrl
        } finally {
            // keep submitting state while browser redirects
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {showPackageSelector && (
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                        {dict.calc.meals3_label ? `${dict.calc.meals3_label} / ${dict.calc.meals4_label}` : 'Wybierz zestaw'}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            type="button"
                            onClick={() => handlePackageSelect('meals3')}
                            className={`py-3 px-3 rounded-xl text-sm font-bold transition-all border ${
                                localPackage === 'meals3'
                                    ? 'bg-brand-orange border-brand-orange text-white shadow-md shadow-brand-orange/30'
                                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            {dict.calc.meals3_label || '3 Posiłki'}
                        </button>
                        <button
                            type="button"
                            onClick={() => handlePackageSelect('meals4')}
                            className={`py-3 px-3 rounded-xl text-sm font-bold transition-all border ${
                                localPackage === 'meals4'
                                    ? 'bg-brand-orange border-brand-orange text-white shadow-md shadow-brand-orange/30'
                                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            {dict.calc.meals4_label || '4 Posiłki'}
                        </button>
                    </div>
                </div>
            )}

            <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">{dict.form.name_label}</label>
                <input
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    type="text"
                    placeholder={dict.form.name_placeholder || (lang === 'pl' || lang === 'en' ? 'Jan Kowalski' : 'Ivan Ivanov')}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all font-medium text-gray-900"
                />
            </div>

            <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">{dict.form.phone_label}</label>
                <input
                    required
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    type="tel"
                    placeholder={dict.form.phone_placeholder}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all font-medium text-gray-900"
                />
            </div>

            <button
                disabled={isSubmitting}
                type="submit"
                className="relative w-full bg-brand-orange text-white font-bold py-4 rounded-xl shadow-lg hover:bg-orange-600 active:scale-[0.98] transition-all flex justify-center items-center mt-6 disabled:opacity-75 cursor-pointer"
            >
                {!isSubmitting && <FestiveButtonDecor variant="ribbon-bow" />}
                {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                    dict.calc.order_btn || dict.form.submit_btn || 'Zamów'
                )}
            </button>
        </form>
    )
}
