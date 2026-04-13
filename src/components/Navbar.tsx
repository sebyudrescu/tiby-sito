"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import SearchModal from "@/components/SearchModal";
import CartDrawer from "@/components/CartDrawer";
import { useUI } from "@/context/UIContext";

const navTiberiu = [
  { label: "Powerbuilding", href: "/products/power-building" },
  { label: "Protocollo Principianti", href: "/products/protocollo-begginer" },
  { label: "Protocollo Parabellum", href: "/products/protocollo-parabellum" },
  { label: "Scheda addome", href: "/products/scheda-addome" },
  { label: "Full body a corpo libero", href: "/products/allenamento-full-body-a-corpo-libero" },
  { label: "Protocollo Taurus", href: "/products/protocollo-taurus" },
  { label: "Protocollo Berserker", href: "/products/protocollo-berseker" },
];

const navLinks = [
  { label: "Tiberiu", href: "/collections/tiberiu", children: navTiberiu },
  { label: "Protocollo Principianti", href: "/products/protocollo-begginer" },
  { label: "Accessori training", href: "/collections/logbook" },
  { label: "Come funziona", href: "/come-si-ordina" },
  { label: "Contattaci", href: "/contattaci" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalItems } = useCart();
  const { openCart, closeCart } = useUI();

  const isContactPage = pathname === "/contattaci";

  return (
    <>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer />

      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/95 backdrop-blur-md">
        <nav className="max-w-7xl mx-auto px-4 sm:px-5 h-20 md:h-32 lg:h-[216px] flex items-center justify-between gap-3">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 h-full flex items-center">
            <Image
              src="/images/logo-tiberiu.png"
              alt="Tiberiu Udrescu Fitness Coach"
              width={120}
              height={180}
              className="h-14 md:h-full w-auto object-contain"
            />
          </Link>

          {/* Desktop menu */}
          <ul className="hidden lg:flex items-center gap-6 text-sm font-medium text-white" style={{ fontFamily: "var(--font-barlow)" }}>
            {navLinks.map((link) => (
              <li key={link.label} className="relative group">
                {link.children ? (
                  <>
                    <button
                      className="flex items-center gap-1 hover:text-[#F47B00] transition-colors uppercase tracking-wide text-xs font-semibold"
                      onMouseEnter={() => setDropdownOpen(link.label)}
                      onMouseLeave={() => setDropdownOpen(null)}
                    >
                      {link.label}
                      <span className="text-xs">▾</span>
                    </button>
                    {dropdownOpen === link.label && (
                      <ul
                        className="absolute top-full left-0 bg-black border border-white/20 py-2 min-w-[240px] z-50"
                        onMouseEnter={() => setDropdownOpen(link.label)}
                        onMouseLeave={() => setDropdownOpen(null)}
                      >
                        {link.children.map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              className="block px-4 py-2 text-xs text-white hover:text-[#F47B00] hover:bg-white/5 transition-colors"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className="uppercase tracking-wide text-xs font-semibold hover:text-[#F47B00] transition-colors"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Right icons */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Search button */}
            <button
              onClick={() => setSearchOpen(true)}
              className="text-white hover:text-[#F47B00] transition-colors"
              aria-label="Cerca prodotti"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Account */}
            <Link href="/account" className="text-white hover:text-[#F47B00] transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </Link>

            {/* Cart button */}
            <button
              onClick={openCart}
              className="text-white hover:text-[#F47B00] transition-colors relative"
              aria-label="Carrello"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#F47B00] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center leading-none">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </button>
          </div>

          {/* Mobile right icons */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white hover:text-[#F47B00] hover:border-[#F47B00]/40 transition-colors"
              aria-label="Cerca"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            <button
              onClick={openCart}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white hover:text-[#F47B00] hover:border-[#F47B00]/40 transition-colors relative"
              aria-label="Carrello"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#F47B00] text-white text-[10px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center leading-none">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </button>

            <button
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 px-3 text-white"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Apri menu"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.22em]">Menu</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-black px-4 pb-5 pt-4">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <Link
                href="/collections/tiberiu"
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white transition-colors hover:border-[#F47B00]/40 hover:text-[#F47B00]"
                style={{ fontFamily: "var(--font-barlow)" }}
                onClick={() => setMenuOpen(false)}
              >
                <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-white/45">Shop</span>
                <span className="mt-1 block text-sm font-semibold uppercase tracking-wide">Programmi</span>
              </Link>
              <Link
                href="/contattaci"
                className="rounded-2xl border border-[#F47B00]/30 bg-[#F47B00]/10 px-4 py-3 text-white transition-colors hover:bg-[#F47B00]/20"
                style={{ fontFamily: "var(--font-barlow)" }}
                onClick={() => setMenuOpen(false)}
              >
                <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-white/45">1:1</span>
                <span className="mt-1 block text-sm font-semibold uppercase tracking-wide">Prenota coaching</span>
              </Link>
              <Link
                href="/come-si-ordina"
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white transition-colors hover:border-[#F47B00]/40 hover:text-[#F47B00]"
                style={{ fontFamily: "var(--font-barlow)" }}
                onClick={() => setMenuOpen(false)}
              >
                <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-white/45">Info</span>
                <span className="mt-1 block text-sm font-semibold uppercase tracking-wide">Come funziona</span>
              </Link>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#F47B00]" style={{ fontFamily: "var(--font-barlow)" }}>
                    Accesso rapido
                  </p>
                  <p className="mt-2 text-sm text-white/70" style={{ fontFamily: "var(--font-barlow)" }}>
                    Scegli il percorso che vuoi vedere senza perderti nel catalogo.
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-[#F47B00]/40 hover:text-[#F47B00]"
                  style={{ fontFamily: "var(--font-barlow)" }}
                  onClick={() => setMobileProgramsOpen((prev) => !prev)}
                  aria-expanded={mobileProgramsOpen}
                  aria-controls="mobile-programs-list"
                >
                  Programmi
                  <span>{mobileProgramsOpen ? "−" : "+"}</span>
                </button>
              </div>

              {mobileProgramsOpen && (
                <ul id="mobile-programs-list" className="mt-4 grid gap-2 border-t border-white/10 pt-4">
                  {navTiberiu.map((child) => (
                    <li key={child.label}>
                      <Link
                        href={child.href}
                        className="flex items-center justify-between rounded-xl border border-white/8 px-3 py-3 text-sm text-white/80 transition-colors hover:border-[#F47B00]/40 hover:bg-white/[0.04] hover:text-white"
                        style={{ fontFamily: "var(--font-barlow)" }}
                        onClick={() => {
                          setMenuOpen(false);
                          setMobileProgramsOpen(false);
                        }}
                      >
                        <span>{child.label}</span>
                        <span className="text-[#F47B00]">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <ul className="mt-4 flex flex-col gap-1">
              {navLinks.filter((link) => !link.children).map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="flex items-center justify-between rounded-xl px-2 py-3 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:text-[#F47B00]"
                    style={{ fontFamily: "var(--font-barlow)" }}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{link.label}</span>
                    <span className="text-white/25">→</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
              <Link
                href="/account"
                className="text-sm text-white/70 transition-colors hover:text-[#F47B00]"
                style={{ fontFamily: "var(--font-barlow)" }}
                onClick={() => setMenuOpen(false)}
              >
                Accedi
              </Link>
              {!isContactPage && (
                <Link
                  href="/contattaci"
                  className="inline-flex items-center justify-center rounded-full bg-[#F47B00] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#d96e00]"
                  style={{ fontFamily: "var(--font-barlow)" }}
                  onClick={() => setMenuOpen(false)}
                >
                  Parla con Tiberiu
                </Link>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
