import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-12 px-6 border-t border-slate-200/50 bg-slate-50">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto space-y-4 md:space-y-0">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-lg font-bold text-slate-900 font-headline">ALCHIE.CC</span>
          <p className="font-body text-sm text-slate-500">
            © {new Date().getFullYear()} Alchie Tagudin. Built with Intentional Asymmetry.
          </p>
        </div>
        <div className="flex gap-8 font-body text-sm">
          <Link 
            href="https://github.com" 
            target="_blank" 
            className="text-slate-500 hover:text-slate-900 underline decoration-amber-500 underline-offset-4 transition-all duration-300"
          >
            GitHub
          </Link>
          <Link 
            href="https://linkedin.com" 
            target="_blank" 
            className="text-slate-500 hover:text-slate-900 underline decoration-amber-500 underline-offset-4 transition-all duration-300"
          >
            LinkedIn
          </Link>
          <Link 
            href="https://twitter.com" 
            target="_blank" 
            className="text-slate-500 hover:text-slate-900 underline decoration-amber-500 underline-offset-4 transition-all duration-300"
          >
            Twitter
          </Link>
        </div>
      </div>
    </footer>
  );
}
