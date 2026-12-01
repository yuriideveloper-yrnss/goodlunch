'use client'
import { motion } from 'framer-motion'
import { WinterSectionDecor } from '@/components/winter/WinterDecor'

export default function Features({ dict }: { dict: any }) {
  const features = [
    {
      id: 1,
      title: dict.features.t1, // "Экономишь время"
      desc: dict.features.d1,
      icon: "⏳",
      color: "bg-blue-50 text-blue-600",
      delay: 0.1
    },
    {
      id: 2,
      title: dict.features.t2, // "Дешевле магазина"
      desc: dict.features.d2,
      icon: "💰",
      color: "bg-green-50 text-green-600",
      delay: 0.2
    },
    {
      id: 3,
      title: dict.features.t3, // "Свежо и вкусно"
      desc: dict.features.d3,
      icon: "🥗",
      color: "bg-brand-orange/10 text-brand-orange",
      delay: 0.3
    }
  ]

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <WinterSectionDecor variant="features" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16 text-brand-dark flex items-center justify-center gap-3"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6 text-amber-400 flex-shrink-0 winter-star-twinkle" fill="currentColor">
            <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
          </svg>
          <span>{dict.features.title}</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: f.delay }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-white border border-gray-100 shadow-xl shadow-gray-100/50 hover:shadow-2xl hover:shadow-brand-orange/10 transition-all duration-300"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 ${f.color}`}>
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-brand-dark">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}