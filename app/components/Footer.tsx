import { Logo } from "./Logo";

export const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/10 bg-black relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 text-primary">
            <Logo />
          </div>
          <span className="font-bold text-white tracking-tighter">VINTEK</span>
        </div>
        
        <div className="text-neutral-500 text-sm">
          © {new Date().getFullYear()} Vintek Inc. Todos los derechos reservados.
        </div>

        <div className="flex gap-6 text-neutral-500">
          <a href="#" className="hover:text-primary transition-colors">Privacidad</a>
          <a href="#" className="hover:text-primary transition-colors">Términos</a>
          <a href="#" className="hover:text-primary transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
};
