import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Plus, ArrowUpRight } from 'lucide-react'

const FAQItem = ({ faq, isOpen, onClick, index }) => {
  return (
    <div
      className="border-b border-black/10 cursor-pointer group"
      onClick={onClick}
    >
      <div className="py-6 flex items-center justify-between gap-6">
        <div className="flex items-baseline gap-6 pr-4">
          <span className="text-xs font-medium tabular-nums text-[#8A8B90] group-hover:text-[#C26324] transition-colors">
            0{index + 1}
          </span>
          <span
            className={`text-base sm:text-lg font-normal tracking-tight transition-colors ${
              isOpen ? 'text-[#C26324]' : 'text-[#111113]'
            }`}
          >
            {faq.q}
          </span>
        </div>

        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
            isOpen
              ? 'bg-[#111113] text-white'
              : 'text-[#5A5B60] group-hover:text-[#111113]'
          }`}
        >
          <Plus className="w-4 h-4" />
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pb-6 pl-10 sm:pl-11 text-sm text-[#5A5B60] leading-relaxed max-w-2xl">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const FAQ = () => {
  const [openFaq, setOpenFaq] = useState(0)

  const faqs = [
    {
      q: 'How long does a typical project take?',
      a: 'Focused marketing sites and landing pages usually ship in 1–2 weeks. Full web applications range from 3–6 weeks depending on scope.',
    },
    {
      q: 'Do we own the code and design files?',
      a: 'Yes. Once wrapped up, you receive 100% ownership of the repository, design files, and deployed assets — no lock-in.',
    },
    {
      q: 'How do you handle hosting and ongoing support?',
      a: 'We deploy to your own cloud account (Vercel, Cloudflare, or AWS) and offer optional monthly retainers for new features and updates.',
    },
    {
      q: 'Can our team update copy and content ourselves?',
      a: 'Yes. We can connect a lightweight CMS or structured markdown/JSON workflow so non-developers can make edits easily.',
    },
    {
      q: 'What does your technical SEO setup include?',
      a: 'Clean semantic markup, fast Core Web Vitals, Open Graph metadata, sitemaps, and accessible structure out of the box.',
    },
  ]

  return (
    <section className="relative py-24 md:py-32 bg-[#F5F6F8] text-[#111113] border-t border-black/[0.06]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Header + Direct CTA */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center text-[11px] font-medium text-[#5A5B60] border-l border-[#111113]/50 pl-2.5 mb-5">
              Common Questions
            </span>
            <h2 className="text-4xl sm:text-5xl font-normal text-[#111113] tracking-[-0.035em] leading-[1.06] mb-5">
              How we <span className="text-[#7A7B80]">work.</span>
            </h2>
            <p className="text-sm text-[#5A5B60] max-w-sm leading-relaxed mb-8">
              Clear answers on timelines, ownership, and how we collaborate with your team.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-black/15 text-xs sm:text-sm font-medium text-[#111113] hover:bg-[#0B0B0D] hover:text-white transition-colors group"
            >
              <span>Ask us directly</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Right Flat Hairline Accordion */}
          <div className="lg:col-span-7 border-t border-black/10">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                index={i}
                isOpen={openFaq === i}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
