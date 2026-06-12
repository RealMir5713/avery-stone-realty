import { ArrowUpRight } from "./Icons";

export function Footer() {
  return (
    <footer className="bg-[#11110f] text-white">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_0.7fr_0.7fr] lg:py-20">
        <div>
          <a href="#top" className="inline-flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center border border-gold text-sm font-bold tracking-wider text-gold-light">AS</span>
            <span>
              <span className="font-display block text-xl leading-none">Avery Stone</span>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.32em] text-white/45">Realty</span>
            </span>
          </a>
          <p className="mt-6 max-w-sm text-sm leading-7 text-white/50">Discreet representation. Meaningful results. Exceptional homes across Austin&apos;s most coveted neighborhoods.</p>
          <p className="mt-8 text-[11px] uppercase tracking-[0.14em] text-white/35">License #TX 0784521 / Equal Housing Opportunity</p>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">Explore</p>
          <div className="mt-6 flex flex-col gap-4 text-sm text-white/55">
            <a href="#residence" className="hover:text-white">Featured Residence</a>
            <a href="#about" className="hover:text-white">Meet Avery</a>
            <a href="#neighborhood" className="hover:text-white">Neighborhoods</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">Connect</p>
          <div className="mt-6 flex flex-col gap-4 text-sm text-white/55">
            <a href="tel:+15125550186" className="hover:text-white">+1 512 555 0186</a>
            <a href="mailto:hello@averystonerealty.com" className="hover:text-white">hello@averystonerealty.com</a>
            <a href="#contact" className="mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-gold-light hover:text-white">Start a conversation <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-[11px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Avery Stone Realty. All rights reserved.</p>
          <p>Privacy / Terms / Accessibility</p>
        </div>
      </div>
    </footer>
  );
}
