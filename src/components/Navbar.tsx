import { useState } from 'react';

const NAV_LINKS = [
  { label: 'self-improving defense', href: '#' },
  { label: 'Solutions', href: '#' },
  { label: 'Products', href: '#' },
  { label: 'Company', href: '#' },
  { label: 'Resources', href: '#' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-10 w-full px-5 sm:px-8 py-4 sm:py-5 flex flex-row justify-between items-center">
        <a href="#" className="flex flex-row items-center gap-3">
          <span className="font-heading text-[21px] sm:text-[26px] tracking-tight text-white">
            Simbian
          </span>
          <span
            className="text-[25px] sm:text-[30px] text-white select-none tracking-[-0.02em]"
            aria-hidden="true"
          >
            
          </span>
        </a>

        <nav
          className="hidden md:flex flex-row items-center text-[23px] text-white"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link, index) => (
            <span key={link.label} className="inline-flex items-center">
              <a href={link.href} className="hover:opacity-60 transition-opacity">
                {link.label}
              </a>
              {index < NAV_LINKS.length - 1 && (
                <span className="whitespace-pre" aria-hidden="true">
                  {'    '}
                </span>
              )}
            </span>
          ))}
        </nav>

        <a
          href="mailto:hello@mainframe.co"
          className="hidden md:inline-block text-[23px] text-white underline underline-offset-2 hover:opacity-60 transition-opacity"
        >
          Book a Demo
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] p-2 -mr-2 cursor-pointer"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-[7px]' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
            }`}
          />
        </button>
      </header>

      <div
        className={`fixed inset-0 z-[9] bg-black/90 backdrop-blur-md flex flex-col justify-center items-start px-8 gap-8 md:hidden transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
            className="text-[32px] font-medium text-white hover:opacity-60 transition-opacity"
          >
            {link.label}
          </a>
        ))}
        <a
          href="mailto:hello@mainframe.co"
          onClick={closeMenu}
          tabIndex={menuOpen ? 0 : -1}
          className="text-[32px] font-medium text-white underline underline-offset-4 hover:opacity-60 transition-opacity"
        >
          Book a Demo
        </a>
      </div>
    </>
  );
}
