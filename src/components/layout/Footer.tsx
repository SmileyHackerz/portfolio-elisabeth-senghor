import { portfolio } from "@/src/data/portfolio";
import { ArrowUpRight, Mail, Phone, MessageCircle } from "lucide-react";
import { MagneticButton } from "@/src/components/animations";

export function Footer() {
  return (
    <footer className="bg-dark text-white pt-32 pb-8 border-t border-white/10 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-primary/10 blur-[150px] pointer-events-none rounded-full mix-blend-screen opacity-50" />
      
      <div className="container-premium relative z-10 flex flex-col h-full">
        {/* Main CTA Area */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-32">
          <div className="flex flex-col gap-6 max-w-3xl">
            <h2 className="text-[10vw] md:text-display-lg font-serif leading-[0.9] tracking-tight">
              Avoir de l'ambition, <br />
              <span className="text-primary italic">c'est s'autoriser à rêver.</span>
            </h2>
          </div>
          
          <div className="flex flex-col gap-8 md:pt-4">
            <MagneticButton>
              <a 
                href={`mailto:${portfolio.personal.email}`}
                className="group flex flex-col justify-center w-40 h-40 md:w-48 md:h-48 rounded-full bg-primary text-white hover:bg-accent transition-colors duration-500 items-center gap-2 "
              >
                <span className="text-lg md:text-xl font-serif">Let's Talk</span>
                <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Contact Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-16 mb-24">
          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-widest text-[#fadadd]">Email</span>
            <a href={`mailto:${portfolio.personal.email}`} className="text-lg font-sans flex items-center gap-3 hover:text-primary transition-colors">
              <Mail className="w-5 h-5 text-white/50" />
              {portfolio.personal.email}
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-widest text-[#fadadd]">Téléphone</span>
            <a href={`tel:${portfolio.personal.phone.replace(/\s+/g, '')}`} className="text-lg font-sans flex items-center gap-3 hover:text-primary transition-colors">
              <Phone className="w-5 h-5 text-white/50" />
              {portfolio.personal.phone}
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-widest text-[#fadadd]">WhatsApp</span>
            <a href={`https://wa.me/${portfolio.personal.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-lg font-sans flex items-center gap-3 hover:text-primary transition-colors">
              <MessageCircle className="w-5 h-5 text-white/50" />
              {portfolio.personal.whatsapp}
            </a>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-white/10 text-xs font-sans text-white/40 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} {portfolio.personal.fullName}</p>
          <p className="flex items-center gap-2">
            Awwwards Quality Design & Development
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            {portfolio.personal.socials.map((social) => (
               <a 
                 key={social.name}
                 href={social.url}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="hover:text-white transition-colors"
               >
                 {social.name}
               </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
