import { Logo } from "./Logo";

export const Footer = () => {
  return (
    <footer className="py-12 border-t border-neutral-800 bg-black">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 text-neutral-500">
            <Logo />
          </div>
          <span className="font-bold text-neutral-500 tracking-tighter">VINTEK</span>
        </div>
        
        <div className="text-neutral-600 text-sm">
          © {new Date().getFullYear()} Vintek Inc. All rights reserved.
        </div>

        <div className="flex gap-6 text-neutral-600">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
};

