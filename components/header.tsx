'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { services } from '@/lib/services'

const leadingNavLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
]

const trailingNavLinks = [{ label: 'Careers', href: '/careers' }]

function ServicesDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLLIElement>(null)
  const menuId = useId()

  useEffect(() => {
    if (!isOpen) return

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <li ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={menuId}
        className={`text-[17px] transition hover:text-[#8bc34a] ${isOpen ? 'text-[#8bc34a]' : 'text-white'}`}
      >
        Services
      </button>

      {isOpen && (
        <div
          id={menuId}
          className="absolute left-0 top-full z-20 mt-3 w-[360px] rounded-lg bg-white py-4 text-[#1c1c2e] shadow-xl"
        >
          <ul className="flex flex-col">
            <li>
              <Link
                href="/services"
                onClick={() => setIsOpen(false)}
                className="block px-6 py-2.5 text-[15px] font-semibold transition hover:text-[#8bc34a]"
              >
                All services
              </Link>
            </li>
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  onClick={() => setIsOpen(false)}
                  className="block px-6 py-2.5 text-[15px] transition hover:text-[#8bc34a]"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  )
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="relative z-10 bg-[#1c1c2e] font-inter text-white">
      <nav aria-label="Main navigation" className="flex items-center justify-between px-8 py-3">
        <Link href="/" className="flex items-baseline gap-2" aria-label="Omkar Electricals home">
          <span className="text-4xl font-light tracking-tight">omkar</span>
          <span className="text-base tracking-wider text-[#8bc34a]">Electricals</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {leadingNavLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-[17px] text-white transition hover:text-[#8bc34a]">
                {link.label}
              </Link>
            </li>
          ))}
          <ServicesDropdown />
          {trailingNavLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-[17px] text-white transition hover:text-[#8bc34a]">
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              className="inline-block rounded bg-[#8bc34a] px-6 py-3 text-base tracking-wide text-white transition hover:opacity-90"
            >
              Contact us today
            </Link>
          </li>
        </ul>

        <button
          type="button"
          className="md:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isOpen && (
        <ul id="mobile-menu" className="space-y-4 px-8 pb-6 md:hidden">
          {leadingNavLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-white transition hover:text-[#8bc34a]"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/services"
              onClick={() => setIsOpen(false)}
              className="block text-white transition hover:text-[#8bc34a]"
            >
              Services
            </Link>
            <ul className="mt-3 space-y-3 border-l border-white/20 pl-4 text-[15px]">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="block text-white/85 transition hover:text-[#8bc34a]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          {trailingNavLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-white transition hover:text-[#8bc34a]"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="block rounded bg-[#8bc34a] px-6 py-3 text-center text-white transition hover:opacity-90"
            >
              Contact us today
            </Link>
          </li>
        </ul>
      )}

      <svg
        aria-hidden="true"
        viewBox="0 0 1280 24"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 top-full h-6 w-full fill-[#1c1c2e]"
      >
        <path d="M0 0 Q640 48 1280 0 Z" />
      </svg>
    </header>
  )
}
