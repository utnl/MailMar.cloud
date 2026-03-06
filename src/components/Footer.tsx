import Link from "next/link";
import { Mail, Linkedin, Twitter, Facebook, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container py-20 md:py-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <img 
                  src="/logo-icon.png" 
                  alt="MailMar Icon" 
                  className="w-8 h-8 object-contain"
                />
              </div>
              <span className="font-black text-2xl text-foreground tracking-tight">
                MailMar<span className="text-primary">.cloud</span>
              </span>
            </Link>
            <p className="text-slate-500 font-medium leading-relaxed max-w-sm">
              The world's most intuitive cloud email marketing platform. 
              Built for businesses that want to scale with intelligence and style.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Facebook].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 hover:text-primary hover:bg-primary/10 transition-all border border-slate-100"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <h3 className="font-black text-xs uppercase tracking-[0.2em] text-slate-400">Product</h3>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Services", href: "/services" },
                { label: "Pricing", href: "/pricing" },
                { label: "Features", href: "#" },
                { label: "Integrations", href: "#" },
              ].map((link, i) => (
                <li key={i}>
                  <Link 
                    href={link.href} 
                    className="text-slate-600 hover:text-primary font-bold transition-colors text-sm flex items-center group"
                  >
                    {link.label}
                    <ArrowRight className="ml-1 w-0 h-0 group-hover:w-3 group-hover:h-3 transition-all opacity-0 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col gap-6">
            <h3 className="font-black text-xs uppercase tracking-[0.2em] text-slate-400">Company</h3>
            <ul className="flex flex-col gap-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Blog", href: "#" },
                { label: "Careers", href: "#" },
                { label: "Contact", href: "#" },
              ].map((link, i) => (
                <li key={i}>
                  <Link 
                    href={link.href} 
                    className="text-slate-600 hover:text-primary font-bold transition-colors text-sm flex items-center group"
                  >
                    {link.label}
                    <ArrowRight className="ml-1 w-0 h-0 group-hover:w-3 group-hover:h-3 transition-all opacity-0 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Section */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <h3 className="font-black text-xs uppercase tracking-[0.2em] text-slate-400">Newsletter</h3>
            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
              <p className="text-slate-600 text-sm font-bold mb-4">
                Join 5,000+ marketers getting our weekly insights.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="name@email.com"
                  className="flex-1 px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
                <button className="p-3 bg-primary hover:bg-primary/90 text-white rounded-xl transition-all shadow-lg shadow-primary/20">
                  <ArrowRight size={20} strokeWidth={3} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-100 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">
            © 2024 MailMar.cloud • All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 text-slate-500 text-sm font-bold">
              <Mail size={16} className="text-primary" />
              <span>support@mailmar.cloud</span>
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest">Privacy</a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
