import Image from "next/image";
import { LeadForm } from "@/components/LeadForm";
import {
  AreaIcon,
  ArrowRight,
  ArrowUpRight,
  BathIcon,
  BedIcon,
  CheckIcon,
  PinIcon,
  StarIcon,
} from "@/components/Icons";

const images = {
  hero: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
  exterior: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1500&q=85",
  living: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
  kitchen: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
  pool: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=85",
  detail: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
  agent: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1100&q=85",
};

const propertyDetails = [
  { icon: BedIcon, value: "5", label: "Bedrooms" },
  { icon: BathIcon, value: "6.5", label: "Bathrooms" },
  { icon: AreaIcon, value: "6,842", label: "Square feet" },
  { icon: PinIcon, value: "1.2", label: "Private acres" },
];

const reasons = [
  { number: "01", title: "Private access", text: "Early introductions to coveted homes, including discreet opportunities that never reach the public market." },
  { number: "02", title: "Market intelligence", text: "Clear, data-informed guidance shaped by neighborhood-level knowledge and years of complex negotiations." },
  { number: "03", title: "White-glove execution", text: "Every detail is managed with calm precision, from the first strategy call through closing and beyond." },
];

const testimonials = [
  { quote: "Avery understood that we were not simply buying a house. She found the one place that matched how we wanted our family to live, then negotiated it with extraordinary care.", name: "Claire & James R.", context: "Buyers · West Lake Hills" },
  { quote: "From positioning through private showings, every detail felt intentional. We sold above our target without sacrificing the discretion our family needed.", name: "Michael T.", context: "Seller · Tarrytown" },
  { quote: "Her read on the market was exact. Avery made a complicated relocation feel organized, personal, and genuinely enjoyable.", name: "Sofia M.", context: "Buyer · Spanish Oaks" },
];

const faqs = [
  { question: "Do you represent both buyers and sellers?", answer: "Yes. Avery provides tailored representation for buyers, sellers, and relocating clients across Austin's premium market. Each engagement begins with a private strategy consultation." },
  { question: "Can you help me access off-market properties?", answer: "Avery's local network often provides early or private access to homes before they are publicly listed. Availability varies, but discreet search is a central part of the buyer service." },
  { question: "What areas do you specialize in?", answer: "Primary markets include West Lake Hills, Tarrytown, Barton Creek, Spanish Oaks, Pemberton Heights, and select waterfront communities around Lake Austin." },
  { question: "How do you prepare a luxury home for market?", answer: "Every listing receives a custom launch plan covering pricing, staging direction, architectural photography, narrative copy, targeted outreach, private previews, and qualified-buyer follow-up." },
  { question: "When is the right time to start the conversation?", answer: "Earlier than you might think. Even if your move is six to twelve months away, an initial conversation creates time to prepare, understand value, and make confident decisions without pressure." },
];

export default function HomePage() {
  return (
    <>
      <section id="top" className="relative min-h-screen overflow-hidden bg-ink pt-[76px] text-white lg:pt-[88px]">
        <div className="absolute inset-y-0 right-0 hidden w-[52%] lg:block">
          <Image src={images.hero} alt="Contemporary luxury residence at dusk" fill priority sizes="52vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/15 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        </div>
        <div className="absolute inset-x-0 top-[76px] h-[46vh] lg:hidden">
          <Image src={images.hero} alt="Contemporary luxury residence at dusk" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
        </div>

        <div className="container-site relative z-10 flex min-h-[calc(100vh-76px)] items-end pb-10 pt-[38vh] lg:min-h-[calc(100vh-88px)] lg:items-center lg:pb-0 lg:pt-0">
          <div className="max-w-3xl animate-fade-up lg:w-[58%]">
            <p className="eyebrow text-gold-light before:bg-gold-light">Austin Luxury Real Estate</p>
            <h1 className="text-[3.2rem] font-normal leading-[0.98] tracking-[-0.045em] sm:text-7xl lg:text-[6.25rem]">
              Exceptional homes.<br />Expertly <span className="italic text-gold-light">represented.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/60 sm:mt-8 sm:text-lg sm:leading-8">
              A more personal approach to buying and selling Austin&apos;s most remarkable homes, grounded in discretion, clarity, and local insight.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
              <a href="#contact" className="button-primary">Schedule a Viewing <ArrowRight className="h-4 w-4" /></a>
              <a href="#residence" className="button-outline text-white">Explore the Residence <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 z-10 hidden items-center gap-6 border-l border-white/25 pl-6 text-white lg:flex xl:right-12">
          <div><p className="font-display text-2xl">$82M+</p><p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/45">Closed volume</p></div>
          <div><p className="font-display text-2xl">12 yrs</p><p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/45">Local expertise</p></div>
        </div>
      </section>

      <section id="residence" className="section-space bg-ivory">
        <div className="container-site">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.62fr]">
            <div>
              <p className="eyebrow">The Featured Residence</p>
              <h2 className="section-title max-w-3xl">A modern sanctuary above the city.</h2>
            </div>
            <p className="body-copy max-w-xl lg:justify-self-end">Walls of glass, warm limestone, and uninterrupted Hill Country views define this private architectural retreat in West Lake Hills.</p>
          </div>

          <div className="mt-12 grid overflow-hidden bg-white shadow-soft lg:mt-16 lg:grid-cols-[1.55fr_0.8fr]">
            <div className="image-zoom relative min-h-[420px] overflow-hidden lg:min-h-[660px]">
              <Image src={images.exterior} alt="Modern West Lake Hills home exterior" fill sizes="(max-width: 1024px) 100vw, 65vw" className="object-cover" />
              <span className="absolute left-5 top-5 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-ink sm:left-8 sm:top-8">Exclusive Listing</span>
            </div>
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">West Lake Hills · Texas</p>
                <h3 className="mt-4 text-4xl leading-tight sm:text-5xl">1701 Ridgecrest Drive</h3>
                <p className="mt-5 text-sm leading-7 text-black/55">A newly completed residence composed for effortless indoor-outdoor living, with a resort pool, wellness suite, chef&apos;s kitchen, and panoramic sunset views.</p>
                <p className="mt-8 font-display text-3xl text-gold">$6,850,000</p>
                <div className="mt-9 grid grid-cols-2 gap-x-5 gap-y-7 border-y border-black/10 py-8">
                  {propertyDetails.map(({ icon: Icon, value, label }) => (
                    <div key={label} className="flex items-start gap-3">
                      <Icon className="mt-0.5 h-5 w-5 text-gold" />
                      <div><p className="font-display text-xl">{value}</p><p className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-black/40">{label}</p></div>
                    </div>
                  ))}
                </div>
              </div>
              <a href="#contact" className="button-primary mt-9 w-full">Request Property Details <ArrowRight className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#d9d0bd] py-5 sm:py-8">
        <div className="container-site flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-[9px] font-bold uppercase tracking-[0.22em] text-black/50 sm:justify-between">
          <span>Architecture by Northline Studio</span><span className="hidden h-px flex-1 bg-black/15 md:block" /><span>Completed 2025</span><span className="hidden h-px flex-1 bg-black/15 md:block" /><span>Private gated approach</span>
        </div>
      </section>

      <section className="section-space bg-[#f8f6f0]">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div><p className="eyebrow">Inside the Residence</p><h2 className="section-title">Designed around the view.</h2></div>
            <a href="#contact" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.17em] text-gold hover:text-ink">Arrange a private tour <ArrowUpRight className="h-4 w-4" /></a>
          </div>
          <div className="mt-12 grid auto-rows-[230px] gap-4 sm:auto-rows-[280px] sm:grid-cols-2 lg:mt-16 lg:auto-rows-[320px] lg:grid-cols-3">
            <div className="image-zoom relative overflow-hidden sm:row-span-2 lg:col-span-2"><Image src={images.living} alt="Open-plan living room with warm modern finishes" fill sizes="(max-width: 640px) 100vw, 66vw" className="object-cover" /><span className="absolute bottom-5 left-5 bg-ink/80 px-3 py-2 text-[9px] uppercase tracking-[0.18em] text-white backdrop-blur">Great room</span></div>
            <div className="image-zoom relative overflow-hidden"><Image src={images.kitchen} alt="Minimalist luxury kitchen" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" /><span className="absolute bottom-5 left-5 bg-ink/80 px-3 py-2 text-[9px] uppercase tracking-[0.18em] text-white backdrop-blur">Chef&apos;s kitchen</span></div>
            <div className="image-zoom relative overflow-hidden"><Image src={images.pool} alt="Luxury pool and outdoor living area" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" /><span className="absolute bottom-5 left-5 bg-ink/80 px-3 py-2 text-[9px] uppercase tracking-[0.18em] text-white backdrop-blur">Resort pool</span></div>
            <div className="image-zoom relative overflow-hidden sm:col-span-2 lg:col-span-3"><Image src={images.detail} alt="Warm and refined interior details" fill sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" /><p className="absolute bottom-7 left-7 max-w-md font-display text-2xl leading-snug text-white sm:bottom-10 sm:left-10 sm:text-3xl">Every material was chosen to feel quieter, warmer, and better with time.</p></div>
          </div>
        </div>
      </section>

      <section id="about" className="section-space overflow-hidden bg-ink text-white">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[0.82fr_1fr] lg:gap-24">
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="relative aspect-[4/5] overflow-hidden"><Image src={images.agent} alt="Avery Stone, luxury real estate advisor" fill sizes="(max-width: 1024px) 90vw, 38vw" className="object-cover grayscale-[15%]" /></div>
            <div className="absolute -bottom-6 -right-2 border border-white/15 bg-[#282823] p-5 sm:-right-8 sm:p-7">
              <p className="font-display text-3xl text-gold-light">Top 1%</p><p className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-white/45">Austin luxury agents</p>
            </div>
          </div>
          <div>
            <p className="eyebrow text-gold-light before:bg-gold-light">Meet Avery Stone</p>
            <h2 className="section-title text-white">Real estate is personal.<br /><span className="italic text-gold-light">Your representation should be, too.</span></h2>
            <div className="mt-8 space-y-5 text-[15px] leading-8 text-white/55">
              <p>For more than twelve years, Avery has advised clients through some of Austin&apos;s most significant real estate decisions. Her work is built on a simple idea: exceptional representation begins with listening well.</p>
              <p>Known for thoughtful strategy, candid guidance, and an exacting eye for presentation, she brings both market rigor and genuine care to every relationship.</p>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/15 pt-8">
              <div><p className="font-display text-3xl text-gold-light">98%</p><p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/40">Referral-based business</p></div>
              <div><p className="font-display text-3xl text-gold-light">4.9/5</p><p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/40">Client satisfaction</p></div>
              <div><p className="font-display text-3xl text-gold-light">21 days</p><p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/40">Avg. days on market</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-ivory">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div><p className="eyebrow">Why Work With Avery</p><h2 className="section-title">A measured approach to meaningful results.</h2><p className="body-copy mt-6">Luxury service is not about noise. It is about anticipation, intelligent advice, and getting the important details right.</p></div>
            <div className="divide-y divide-black/10 border-y border-black/10">
              {reasons.map((reason) => (
                <div key={reason.number} className="group grid gap-4 py-8 sm:grid-cols-[70px_0.65fr_1fr] sm:items-start lg:py-10">
                  <span className="text-xs font-bold tracking-[0.18em] text-gold">{reason.number}</span>
                  <h3 className="text-2xl transition group-hover:text-gold">{reason.title}</h3>
                  <p className="text-sm leading-7 text-black/55">{reason.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="neighborhood" className="section-space bg-white">
        <div className="container-site">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.75fr]"><div><p className="eyebrow">The Neighborhood</p><h2 className="section-title">West Lake Hills.<br />Close to everything. Apart from it all.</h2></div><p className="body-copy max-w-xl lg:justify-self-end">A beloved hillside enclave minutes from downtown, prized for natural beauty, privacy, acclaimed schools, and a distinctly relaxed rhythm.</p></div>
          <div className="mt-14 grid gap-px overflow-hidden border border-black/10 bg-black/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {[{value:"8 min",label:"Downtown Austin"},{value:"2 min",label:"Eanes Elementary"},{value:"14 min",label:"Austin Country Club"},{value:"20 min",label:"Austin-Bergstrom"}].map((item) => <div key={item.label} className="bg-white p-8 text-center transition hover:bg-ivory lg:p-10"><p className="font-display text-4xl text-gold">{item.value}</p><p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-black/40">{item.label}</p></div>)}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[{title:"Wild Basin Preserve",tag:"Nature",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85"},{title:"Lake Austin Living",tag:"Waterfront",image:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85"},{title:"Village at Westlake",tag:"Dining & Shops",image:"https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=85"}].map((place) => <div key={place.title} className="image-zoom group relative aspect-[4/3] overflow-hidden"><Image src={place.image} alt={place.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" /><div className="absolute bottom-6 left-6 text-white"><p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold-light">{place.tag}</p><h3 className="mt-2 text-2xl">{place.title}</h3></div></div>)}
          </div>
        </div>
      </section>

      <section id="testimonials" className="section-space bg-[#d9d0bd]">
        <div className="container-site">
          <div className="text-center"><p className="eyebrow justify-center before:hidden">Client Stories</p><h2 className="section-title">Trusted for the moves that matter.</h2></div>
          <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.name} className="flex min-h-[330px] flex-col justify-between bg-[#f8f6f0] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-9">
                <div><div className="flex gap-1 text-gold">{Array.from({length:5}).map((_,i) => <StarIcon key={i} className="h-3.5 w-3.5" />)}</div><p className="mt-7 font-display text-xl leading-9 text-ink">“{item.quote}”</p></div>
                <div className="mt-8 border-t border-black/10 pt-5"><p className="text-xs font-bold uppercase tracking-[0.13em]">{item.name}</p><p className="mt-2 text-[10px] uppercase tracking-[0.13em] text-black/40">{item.context}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-space bg-ink text-white">
        <div className="container-site grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="eyebrow text-gold-light before:bg-gold-light">Private Consultation</p>
            <h2 className="section-title text-white">Let&apos;s discuss what&apos;s <span className="italic text-gold-light">next.</span></h2>
            <p className="mt-6 max-w-md text-[15px] leading-8 text-white/55">Whether you are drawn to this residence, quietly considering a sale, or beginning a broader search, the first step is a private conversation.</p>
            <div className="mt-10 space-y-4 border-t border-white/15 pt-8 text-sm text-white/55">
              <p className="flex items-center gap-3"><CheckIcon className="h-5 w-5 text-gold-light" /> Personal response within one business day</p>
              <p className="flex items-center gap-3"><CheckIcon className="h-5 w-5 text-gold-light" /> Completely confidential and no obligation</p>
              <p className="flex items-center gap-3"><CheckIcon className="h-5 w-5 text-gold-light" /> Clear, candid advice from the start</p>
            </div>
            <div className="mt-10"><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">Prefer to call?</p><a href="tel:+15125550186" className="mt-2 inline-block font-display text-2xl text-gold-light hover:text-white">+1 512 555 0186</a></div>
          </div>
          <LeadForm />
        </div>
      </section>

      <section className="section-space bg-[#f8f6f0]">
        <div className="container-site grid gap-10 lg:grid-cols-[0.55fr_1fr] lg:gap-24">
          <div><p className="eyebrow">Common Questions</p><h2 className="section-title">Before we begin.</h2><p className="body-copy mt-5">A few answers to questions clients often ask at the start of the process.</p></div>
          <div className="divide-y divide-black/15 border-y border-black/15">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-display text-lg sm:py-7 sm:text-xl">
                  {faq.question}<span className="relative h-5 w-5 shrink-0 text-gold"><span className="absolute left-0 top-1/2 h-px w-5 bg-current" /><span className="absolute left-1/2 top-0 h-5 w-px bg-current transition group-open:rotate-90 group-open:opacity-0" /></span>
                </summary>
                <p className="max-w-2xl pb-7 pr-8 text-sm leading-7 text-black/55">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gold py-16 text-white sm:py-20">
        <div className="absolute -right-16 -top-32 h-80 w-80 rounded-full border border-white/15" /><div className="absolute -right-4 -top-20 h-56 w-56 rounded-full border border-white/15" />
        <div className="container-site relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">Considering a move?</p><h2 className="mt-3 text-3xl sm:text-5xl">Make your next decision with clarity.</h2></div>
          <a href="#contact" className="button-outline self-start text-white hover:border-white lg:self-auto">Schedule a Private Consultation <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>
    </>
  );
}
