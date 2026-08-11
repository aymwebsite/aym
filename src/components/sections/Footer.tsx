import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Vision", href: "/vision" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer id="footer" className="border-t border-white/[0.06] py-14 px-6 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          
          <div>
            <Link href="/" className="text-lg tracking-[0.25em] text-white hover:text-blue-400 transition-colors">
              AYM
            </Link>
            <p className="mt-2 text-[10px] tracking-widest text-zinc-500">
              Abubakry Yahaya Mayowa
            </p>
            <p className="text-[10px] tracking-widest text-zinc-500">
              Building Skills. Creating Opportunities.
            </p>
          </div>

          <div>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-zinc-600 mb-4">
              Navigation
            </span>
            <div className="flex flex-col gap-2">
              {FOOTER_LINKS.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className="text-[11px] tracking-widest text-zinc-400 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-zinc-600 mb-4">
              Connect
            </span>
            <a 
              href="https://wa.me/2347071919417" 
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[11px] tracking-widest text-zinc-400 hover:text-white transition-colors mb-2"
            >
              WhatsApp
            </a>
            <a 
              href="mailto:abubakry.yahaya@gmail.com"
              className="block text-[11px] tracking-widest text-zinc-400 hover:text-white transition-colors"
            >
              abubakry.yahaya@gmail.com
            </a>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.06] flex justify-between items-center">
          <span className="text-[10px] tracking-widest text-zinc-700">
            © 2026 AYM. All rights reserved.
          </span>
          <span className="text-[10px] tracking-widest text-zinc-700">
            Built with precision.
          </span>
        </div>

      </div>
    </footer>
  );
}