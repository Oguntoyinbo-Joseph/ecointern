import Link from "next/link"

const footerLinks = [
  { href: "#how", label: "How It Works" },
  { href: "#graduates", label: "Graduates" },
  { href: "#organisations", label: "Organisations" },
  { href: "#revenue", label: "Business Model" },
]

export function Footer() {
  return (
    <footer className="bg-navy py-9 border-t border-white/[0.07]">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4.5 flex-wrap">
          {/* Logo */}
          <Link href="#" className="flex items-center gap-2">
            <span className="text-[0.92rem] font-extrabold text-white">
              EcoInterns<span className="text-lime">Hub</span>
            </span>
          </Link>
          
          {/* Links */}
          <ul className="flex gap-4.5 flex-wrap">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[0.8rem] text-white/48 transition-colors duration-150 hover:text-lime"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          
          {/* Contact */}
          <div className="text-left lg:text-right">
            <p className="text-[0.78rem] text-white/38 leading-[1.65]">
              <Link href="mailto:hello@vacconsults.com" className="text-lime/65 transition-colors duration-150 hover:text-lime">
                hello@vacconsults.com
              </Link>
              <br />
              <Link href="#" className="text-lime/65 transition-colors duration-150 hover:text-lime">vacconsults.com</Link>
              {" | "}ecointernshub.com
              <br />
              An initiative by VAC Consults
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
