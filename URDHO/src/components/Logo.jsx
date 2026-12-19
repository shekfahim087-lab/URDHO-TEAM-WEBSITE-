// Official URDHO logo files live in /public/images:
//   urdho-logo-lockup.png  (horizontal: mark + wordmark, used in navbar/footer)
//   urdho-logo-full.png    (original square logo, used in loader and About)
export default function Logo({ height = 40, variant = 'lockup', className = '' }) {
  const full = variant === 'full'
  return (
    <img src={full ? '/images/urdho-logo-full.png' : '/images/urdho-logo-lockup.png'} alt="URDHO logo"
      style={{ height, width: 'auto', borderRadius: full ? Math.round(height * 0.12) : 8 }} className={className} decoding="async" />
  )
}
