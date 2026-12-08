import brandLogoImg from '@/assets/brand-logo.png'

export default function BrandLogo({ className = 'w-8 h-8' }) {
  return (
    <img
      src={brandLogoImg}
      alt="Rapun Build logo"
      className={`rounded-full object-cover select-none animate-[spin_10s_linear_infinite] ${className}`}
    />
  )
}
