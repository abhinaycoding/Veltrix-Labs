import { useRef, useEffect } from 'react'
import Hero from '../components/Hero'
import Vision from '../components/Vision'
import ProductShowcase from '../components/ProductShowcase'
import Services from '../components/Services'
import Footer from '../components/Footer'
import FAQ from '../components/FAQ'

export default function Home() {
  const visionRef = useRef(null)

  useEffect(() => {
    document.title = 'Rapun Build | Shopify Website Design, Cloud & Web Agency'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Rapun Build crafts high-converting Shopify websites, custom web apps, cloud infrastructure, and workflow automation from Nagpur for brands worldwide.'
      )
    }
  }, [])

  const scrollToVision = () => {
    visionRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="relative bg-white text-[#111113] min-h-screen selection:bg-[#C26324]/20">
      <div className="relative z-10 flex flex-col">
        <div data-theme="light">
          <Hero onEnterClick={scrollToVision} />
        </div>

        <div id="about" ref={visionRef} data-theme="light">
          <Vision />
        </div>

        <div id="products" data-theme="light">
          <ProductShowcase />
        </div>

        <div data-theme="light">
          <Services />
        </div>

        <div data-theme="light">
          <FAQ />
        </div>

        <Footer />
      </div>
    </main>
  )
}
