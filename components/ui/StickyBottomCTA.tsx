'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { trackEvent } from '@/lib/tracking'
import { useOrder } from '@/components/providers/OrderProvider'
import { FestiveButtonDecor } from '@/components/winter/FestiveButtonDecor'

export default function StickyBottomCTA({ 
  lang, 
  dict,
  ctaText = 'Zamów z rabatem -25%',
  isOld = false,
  isGlobal = false,
}: { 
  lang: string
  dict: any
  ctaText?: string
  isOld?: boolean
  isGlobal?: boolean
}) {
  const pathname = usePathname()
  const isGlobalRoute = isGlobal || pathname?.includes('/global')
  const currentCtaPrice = isGlobalRoute ? '37,50 zł' : '33,75 zł'
  const [visible, setVisible] = useState(false)
  const [isOrderVisible, setIsOrderVisible] = useState(false)
  const { openQuickOrder } = useOrder()

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.75
      setVisible(window.scrollY > threshold)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Hide sticky bar when the bottom #order lead form is visible in viewport
  useEffect(() => {
    const orderEl = document.getElementById('order')
    if (!orderEl || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        setIsOrderVisible(Boolean(entries[0]?.isIntersecting))
      },
      { threshold: 0.12 }
    )
    observer.observe(orderEl)
    return () => observer.disconnect()
  }, [pathname])

  const handleButtonClick = () => {
    const isOldRoute = isOld || pathname?.includes('/old') || isGlobalRoute
    trackEvent('sticky_bottom_cta_click', { lang, target: 'quick_order_modal', isGlobal: isGlobalRoute })
    openQuickOrder({ package: 'meals3', isOld: isOldRoute, isGlobal: isGlobalRoute })
  }

  return (
    <AnimatePresence>
      {visible && !isOrderVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-40 p-3 sm:p-4 bg-gradient-to-t from-white via-white/95 to-transparent pointer-events-none md:hidden"
        >
          <div className="container mx-auto max-w-md pointer-events-auto pb-[env(safe-area-inset-bottom,0px)]">
            <button
              type="button"
              onClick={handleButtonClick}
              className="relative group flex items-center justify-between w-full bg-brand-orange hover:bg-orange-600 active:scale-[0.98] text-white font-bold py-3.5 px-5 rounded-2xl shadow-xl shadow-brand-orange/40 transition-all duration-200 border border-orange-400/30 cursor-pointer"
            >
              <FestiveButtonDecor variant="snow-cap" />
              <div className="flex items-center gap-2.5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-amber-200 flex-shrink-0 winter-star-twinkle"
                  fill="currentColor"
                >
                  <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
                </svg>
                <span className="text-base font-extrabold tracking-tight">{ctaText}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-xl text-sm font-black whitespace-nowrap flex-shrink-0">
                <span className="whitespace-nowrap">{currentCtaPrice}</span>
                <span className="text-xs">➔</span>
              </div>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
