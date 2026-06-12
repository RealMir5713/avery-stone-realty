"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckIcon } from "./Icons";

const fieldClass = "w-full border-b border-white/25 bg-transparent px-0 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-gold-light";

export function LeadForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex min-h-[480px] flex-col items-center justify-center border border-white/15 bg-white/[0.04] p-8 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-gold text-white"><CheckIcon className="h-8 w-8" /></span>
        <h3 className="mt-7 text-3xl text-white">Your next move starts here.</h3>
        <p className="mt-4 max-w-md text-sm leading-7 text-white/55">Thank you for reaching out. Avery will personally follow up within one business day to learn more about your real estate goals.</p>
        <button type="button" onClick={() => setSent(false)} className="mt-7 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-light hover:text-white">Send another inquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-white/15 bg-white/[0.04] p-6 sm:p-9 lg:p-11">
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">Name</span>
          <input required name="name" autoComplete="name" placeholder="Your full name" className={fieldClass} />
        </label>
        <label className="block">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">Email</span>
          <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" className={fieldClass} />
        </label>
        <label className="block">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">Phone</span>
          <input required type="tel" name="phone" autoComplete="tel" placeholder="(512) 555-0000" className={fieldClass} />
        </label>
        <label className="block">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">Budget</span>
          <select required name="budget" defaultValue="" className={`${fieldClass} cursor-pointer text-white`}>
            <option value="" disabled className="text-ink">Select your range</option>
            <option className="text-ink">$1M - $2M</option>
            <option className="text-ink">$2M - $4M</option>
            <option className="text-ink">$4M - $7M</option>
            <option className="text-ink">$7M+</option>
            <option className="text-ink">I&apos;m planning to sell</option>
          </select>
        </label>
      </div>
      <label className="mt-6 block">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">Message</span>
        <textarea required name="message" rows={4} placeholder="Tell me what you are looking for, or about the home you are considering selling." className={`${fieldClass} resize-none`} />
      </label>
      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[11px] leading-5 text-white/35">Your information is kept private and never shared. No pressure, just a thoughtful conversation.</p>
        <button type="submit" className="button-primary shrink-0">Request Property Details <ArrowRight className="h-4 w-4" /></button>
      </div>
    </form>
  );
}
