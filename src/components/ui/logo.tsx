import * as React from "react"
import Image from "next/image"

interface LogoProps {
  size?: number
  className?: string
  alt?: string
}

export function Logo({ size = 36, className = "", alt = "GameLearning Logo" }: LogoProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src="/logo.png"
        alt={alt}
        width={size * 2}
        height={size * 2}
        className="w-full h-full object-contain drop-shadow-sm transition-transform duration-200 group-hover:scale-105"
        priority
      />
    </div>
  )
}
