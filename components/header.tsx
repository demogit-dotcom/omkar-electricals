'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/careers', label: 'Careers' },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="corporate-header relative z-30">
      <nav className="mx-auto flex min-h-[78px] max-w-[1440px] items-center justify-between gap-6 px-5 py-3 md:px-8" aria-label="Main navigation">
        <Link href="/" className="relative z-10 flex shrink-0 items-baseline gap-2" aria-label="Omkar Electricals home">
          <span className="wordmark-main">omkar</span>
          <span className="wordmark-accent">Electricals</span>
        </Link>

        <div className="hidden items-center gap-8 text-lg lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="corporate-nav-link !text-base">
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="corporate-button corporate-button-green !text-base !font-normal !normal-case">
            Contact us today
          </Link>
        </div>

        <button
          type="button"
          className="relative z-10 inline-flex size-10 items-center justify-center rounded-md text-white lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isOpen && (
        <div className="absolute inset-x-0 top-full z-40 border-t border-white/10 bg-[#171727] px-5 py-5 shadow-xl lg:hidden">
          <div className="mx-auto flex max-w-[1440px] flex-col items-stretch gap-1">
            {[...navLinks, { href: '/area-of-work', label: 'Area of Work' }].map((link) => (
              <Link key={link.href} href={link.href} className="mobile-nav-link" onClick={() => setIsOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="corporate-button corporate-button-green mt-3 text-center" onClick={() => setIsOpen(false)}>
              Contact us today
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
