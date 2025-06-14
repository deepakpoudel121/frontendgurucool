export function Logo({ className = "w-64 h-16" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="100" y="28" fontSize="28" fontWeight="900" fontFamily="system-ui, -apple-system, sans-serif" textAnchor="middle">
        <tspan className="fill-[#007BFF] dark:fill-white">Guru</tspan>
        <tspan className="fill-[#0a1a2e] dark:fill-[#007BFF]">Cool</tspan>
      </text>
    </svg>
  )
}