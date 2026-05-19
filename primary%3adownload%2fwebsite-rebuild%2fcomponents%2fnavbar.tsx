"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#how", label: "How It Works" },
    { href: "#graduates", label: "Graduates" },
    { href: "#organisations", label: "Organisations" },
    { href: "#revenue", label: "Business Model" },
  ]

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[999] bg-white/97 backdrop-blur-[12px] border-b border-gray2 transition-shadow duration-300 ${
          isScrolled ? "shadow-[0_2px_20px_rgba(26,10,75,0.1)]" : ""
        }`}
      >
        <div className="max-w-[1180px] mx-auto px-6 h-[66px] flex items-center justify-between gap-4">
          <Link href="#" className="flex items-center gap-2 shrink-0">
            <div className="flex flex-col">
              <span className="text-[0.95rem] font-extrabold text-navy leading-tight">
                EcoInterns<span className="text-lime">Hub</span>
              </span>
            </div>
          </Link>

          <ul className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[0.84rem] font-medium text-body px-3 py-2 rounded-[7px] whitespace-nowrap transition-all duration-150 hover:bg-gray1 hover:text-navy"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <Link
              href="#organisations"
              className="text-[0.83rem] font-semibold text-navy px-4 py-2 rounded-full border-[1.5px] border-navy whitespace-nowrap transition-all duration-150 hover:bg-navy hover:text-white"
            >
              Partner With Us
            </Link>
            <Link
              href="#join"
              className="text-[0.83rem] font-bold text-navy px-5 py-2 rounded-full bg-lime whitespace-nowrap transition-all duration-150 hover:bg-lime2 hover:shadow-[0_4px_14px_rgba(141,198,63,0.38)]"
            >
              Join Free
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden flex flex-col gap-[5px] cursor-pointer p-1"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-navy" />
            ) : (
              <>
                <span className="w-[22px] h-0.5 bg-navy rounded-sm block" />
                <span className="w-[22px] h-0.5 bg-navy rounded-sm block" />
                <span className="w-[22px] h-0.5 bg-navy rounded-sm block" />
              </>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`fixed top-[66px] left-0 right-0 bg-white z-[998] px-6 py-5 border-t border-gray2 flex-col gap-1 shadow-[0_8px_24px_rgba(0,0,0,0.1)] ${
          isMobileMenuOpen ? "flex lg:hidden" : "hidden"
        }`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-[0.96rem] font-medium text-dark py-3 border-b border-gray2"
          >
            {link.label}
          </Link>
        ))}
        <div className="flex flex-col gap-3 mt-4">
          <Link
            href="#organisations"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-center rounded-full py-3 font-bold text-[0.9rem] text-navy border-[1.5px] border-navy hover:bg-navy hover:text-white transition-all"
          >
            Partner With Us
          </Link>
          <Link
            href="#join"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-center rounded-full py-3 font-bold text-[0.9rem] text-navy bg-lime hover:bg-lime2 transition-all"
          >
            Join Free
          </Link>
        </div>
      </div>
    </>
  )
}
