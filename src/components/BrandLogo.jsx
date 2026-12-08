export default function BrandLogo({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Geometric architectural R / B monolith mark */}
      <path
        d="M5 5H18.5C23.1944 5 27 8.80558 27 13.5C27 17.28 24.53 20.48 21.12 21.58L27 27H20.2L15.1 22H10.5V27H5V5ZM10.5 10V17H18.2C20.13 17 21.7 15.43 21.7 13.5C21.7 11.57 20.13 10 18.2 10H10.5Z"
        fill="currentColor"
      />
      <circle cx="24" cy="24" r="2.5" fill="#D07332" />
    </svg>
  )
}
