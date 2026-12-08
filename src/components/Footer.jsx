import { siteContent } from '../data/content'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import BrandLogo from './BrandLogo'

const NewsletterForm = () => {
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      const email = e.target.email.value
      const response = await fetch('https://formsubmit.co/ajax/abhinaycoding@gmail.com', {
        method: 'POST',
        body: JSON.stringify({
          email,
          _replyto: email,
          _subject: 'New Subscriber — Rapun Build',
          _captcha: 'false',
        }),
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      })
      if (response.ok) setStatus('success')
      else setStatus('idle')
    } catch {
      setStatus('idle')
    }
  }

  return (
    <div className="w-full max-w-sm">
      {status === 'success' ? (
        <div className="text-[#D07332] text-xs font-medium tracking-wide py-3">
          Subscribed. Thank you.
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex w-full bg-white/[0.04] border border-white/15 focus-within:border-[#D07332] rounded-full p-1 transition-colors h-[46px]"
        >
          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            className="bg-transparent text-white px-4 outline-none w-full text-xs sm:text-sm placeholder:text-white/35"
            required
            disabled={status === 'submitting'}
          />
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="bg-white text-[#0B0B0D] font-medium text-xs px-4 rounded-full hover:bg-[#D07332] hover:text-white transition-colors disabled:opacity-50 shrink-0 flex items-center gap-1.5"
          >
            <span>{status === 'submitting' ? '...' : 'Join'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>
      )}
    </div>
  )
}

export default function Footer() {
  const { footer } = siteContent
  const location = useLocation()
  const navigate = useNavigate()

  const handleFooterLink = (e, href) => {
    if (href.startsWith('/#')) {
      e.preventDefault()
      const id = href.slice(2)
      if (location.pathname === '/') {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        navigate(href)
      }
    }
  }

  return (
    <footer
      data-theme="dark"
      className="bg-[#0B0B0D] text-white pt-20 pb-0 px-6 md:px-10 border-t border-white/10 relative z-10 w-full overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3 text-lg font-medium tracking-tight text-white">
            <BrandLogo className="w-8 h-8 shrink-0" />
            <span>{footer.brand}</span>
          </div>
          <p className="text-white/55 text-sm max-w-xs leading-relaxed">
            Custom Shopify websites and web engineering, built from zero in Nagpur.
          </p>
        </div>

        <div className="md:col-span-3 space-y-3">
          <div className="text-[11px] font-medium tracking-[0.16em] uppercase text-white/40">
            Location
          </div>
          <div className="text-sm text-white/75 space-y-1">
            <p>{footer.location.address1}</p>
            <p>{footer.location.address2}</p>
          </div>
          <a
            href={`mailto:${footer.location.email}`}
            className="text-sm font-medium text-[#D07332] hover:text-white transition-colors inline-block pt-1"
          >
            {footer.location.email}
          </a>
        </div>

        <div className="md:col-span-4 space-y-3">
          <div className="text-[11px] font-medium tracking-[0.16em] uppercase text-white/40">
            Stay Updated
          </div>
          <NewsletterForm />
        </div>
      </div>

      {/* Bottom Watermark + Legal */}
      <div className="max-w-[1280px] mx-auto pt-10 flex flex-col md:flex-row justify-between items-center text-[11px] text-white/40 gap-4">
        <p>© {new Date().getFullYear()} {footer.brand} Labs.</p>
        <div className="flex flex-wrap justify-center gap-6">
          {footer.links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={(e) => handleFooterLink(e, link.href)}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="w-full flex justify-center mt-10 overflow-hidden pointer-events-none select-none">
        <span className="text-[14vw] leading-[0.8] font-extrabold tracking-[-0.045em] uppercase bg-gradient-to-b from-white/[0.14] via-white/[0.05] to-transparent bg-clip-text text-transparent whitespace-nowrap">
          {footer.brand}
        </span>
      </div>
    </footer>
  )
}
