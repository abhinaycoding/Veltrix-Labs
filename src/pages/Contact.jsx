import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Footer from '../components/Footer'

const Contact = () => {
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    document.title = 'Contact | Rapun Build — Start Your Shopify or Web Project'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Contact Rapun Build in Nagpur to scope your custom Shopify website, cloud deployment, or workflow automation project.'
      )
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      const form = e.target
      const data = {
        name: form.name.value,
        email: form.email.value,
        message: form.message.value,
        _replyto: form.email.value,
        _subject: `New Project Inquiry from ${form.name.value}`,
        _template: 'table',
        _captcha: 'false',
      }

      const response = await fetch('https://formsubmit.co/ajax/abhinaycoding@gmail.com', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      })

      const result = await response.json().catch(() => ({}))
      if (response.ok && (result.success === 'true' || result.success === true || !result.error)) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div
      data-theme="light"
      className="bg-[#DFE1E5] min-h-screen text-[#111113] selection:bg-[#C26324]/20 font-sans overflow-x-hidden relative"
    >
      <AnimatePresence>
        {status === 'success' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-2xl flex items-center justify-center p-6 text-center"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="max-w-md w-full"
            >
              <div className="size-16 bg-[#C26324]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-[#C26324]" />
              </div>
              <h2 className="text-3xl font-normal tracking-tight text-[#111113] mb-3">
                Message received.
              </h2>
              <p className="text-[#5A5B60] text-sm mb-8 leading-relaxed">
                Thank you for reaching out. Our team will reply shortly.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="px-8 py-3.5 bg-[#0B0B0D] text-white font-medium text-xs uppercase tracking-[0.16em] rounded-full hover:bg-[#1E1E22] transition-colors"
              >
                Back to Contact
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-32 sm:pt-40 pb-24 px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center text-[11px] font-medium text-[#5A5B60] border-l border-[#111113]/50 pl-2.5 mb-5">
              Contact Us
            </span>
            <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.035em] leading-[1.06] text-[#111113] mb-5">
              Let&apos;s start <span className="text-[#7A7B80]">from zero.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#5A5B60] leading-relaxed mb-10 max-w-sm">
              Tell us about your product, timeline, and goals. We partner with founders and product teams worldwide.
            </p>

            <div className="border-t border-black/10 pt-6 space-y-4">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#7A7B80] mb-1">
                  Direct Email
                </div>
                <a
                  href="mailto:abhinaycoding@gmail.com"
                  className="text-base font-medium text-[#111113] hover:text-[#C26324] transition-colors"
                >
                  abhinaycoding@gmail.com
                </a>
              </div>
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#7A7B80] mb-1">
                  Origin
                </div>
                <div className="text-sm text-[#111113]">Nagpur, India • Worldwide</div>
              </div>
            </div>
          </div>

          {/* Right Clean Studio Form */}
          <div className="lg:col-span-7 bg-white rounded-[2rem] p-8 sm:p-12 border border-black/[0.06] shadow-[0_24px_60px_rgba(17,17,19,0.06)]">
            <form
              action="https://formsubmit.co/abhinaycoding@gmail.com"
              method="POST"
              onSubmit={handleSubmit}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#7A7B80] block mb-2">
                    Name / Organization
                  </label>
                  <input
                    name="name"
                    required
                    type="text"
                    placeholder="Your name"
                    className="w-full bg-transparent border-b border-black/15 focus:border-[#C26324] py-3 outline-none text-sm font-medium placeholder:text-[#9A9BA0] transition-colors"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#7A7B80] block mb-2">
                    Email Address
                  </label>
                  <input
                    name="email"
                    required
                    type="email"
                    placeholder="you@domain.com"
                    className="w-full bg-transparent border-b border-black/15 focus:border-[#C26324] py-3 outline-none text-sm font-medium placeholder:text-[#9A9BA0] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#7A7B80] block mb-2">
                  Project Brief
                </label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  placeholder="Tell us what you're building..."
                  className="w-full bg-transparent border-b border-black/15 focus:border-[#C26324] py-3 outline-none text-sm font-medium resize-none placeholder:text-[#9A9BA0] transition-colors"
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-3.5 pl-6 pr-2 py-2 bg-[#0B0B0D] text-white font-medium text-xs sm:text-sm rounded-full hover:bg-[#1C1C20] transition-colors disabled:opacity-50"
                >
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  <span className="w-8 h-8 rounded-full bg-white text-[#0B0B0D] flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                {status === 'error' && (
                  <p className="text-red-600 text-xs">
                    Error sending message. Please email abhinaycoding@gmail.com directly.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Contact
