import React from 'react'

interface ExternalLinkProps {
  href: string
  children: React.ReactNode
  className?: string
}

export function ExternalLink({ href, children, className = '' }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 hover:text-[#C8A97E] transition-colors ${className}`}
    >
      {children}
      <span className="text-sm ml-0.5">↗</span>
    </a>
  )
}
