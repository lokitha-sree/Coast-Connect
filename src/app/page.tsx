"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Anchor,
  ArrowRight,
  Bot,
  Compass,
  Fish,
  Landmark,
  LifeBuoy,
  MapPin,
  Menu,
  ShieldCheck,
  Sparkles,
  Store,
  Waves,
  X,
} from "lucide-react";
import MagneticCompass from "@/components/MagneticCompass";

const platformFeatures = [
  {
    icon: Waves,
    title: "Ocean Advisories",
    description:
      "Clear coastal weather alerts, swell warnings, and wind advisories designed for quick reading before departure.",
    accent: "bg-sky-50 text-sky-700",
  },
  {
    icon: MapPin,
    title: "Smart Fishing Zones",
    description:
      "Explore curated coastal fishing zones with depth, distance from shore, and target species guidance.",
    accent: "bg-cyan-50 text-cyan-700",
  },
  {
    icon: Bot,
    title: "AI Marine Assistant",
    description:
      "Ask questions about sea safety, regulations, or catch handling in English, Tamil, or Telugu.",
    accent: "bg-indigo-50 text-indigo-700",
  },
  {
    icon: Landmark,
    title: "Government Schemes",
    description:
      "Discover fisherman welfare programs, vessel insurance, and subsidy schemes with clear eligibility steps.",
    accent: "bg-teal-50 text-teal-700",
  },
  {
    icon: Store,
    title: "Digital Fish Marketplace",
    description:
      "List fresh catch directly for local buyers and markets, reducing middlemen and improving fair pricing.",
    accent: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: LifeBuoy,
    title: "Trip & Family Safety",
    description:
      "Log fishing trips, share expected return times with family, and trigger quick safety check-ins.",
    accent: "bg-amber-50 text-amber-700",
  },
];

const steps = [
  {
    step: "01",
    title: "Check Sea Conditions",
    description:
      "Review coastal advisories, wind direction, and your marine compass heading before setting out.",
  },
  {
    step: "02",
    title: "Navigate & Log Your Trip",
    description:
      "Select a fishing zone, keep your family updated with trip check-ins, and stay aware at sea.",
  },
  {
    step: "03",
    title: "Sell Catch & Access Support",
    description:
      "Post your harvest to the digital marketplace and explore welfare schemes in one place.",
  },
];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#082B49] to-[#087E9E] text-white shadow-sm">
              <Anchor className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-[#082B49]">
                Coast Connect
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-widest text-[#087E9E]">
                Maritime Intelligence
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#home" className="transition hover:text-[#082B49]">
              Home
            </a>
            <a href="#features" className="transition hover:text-[#082B49]">
              Features
            </a>
            <a href="#intelligence" className="transition hover:text-[#082B49]">
              Ocean Intelligence
            </a>
            <a href="#about" className="transition hover:text-[#082B49]">
              About
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2 text-sm font-semibold text-[#082B49] transition hover:bg-slate-100"
            >
              Login
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#082B49] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0A3A60]"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Home
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Features
              </a>
              <a
                href="#intelligence"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Ocean Intelligence
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                About
              </a>
              <div className="mt-2 flex gap-2 border-t border-slate-100 pt-3">
                <Link
                  href="/login"
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-center font-semibold text-[#082B49]"
                >
                  Login
                </Link>
                <Link
                  href="/dashboard"
                  className="flex-1 rounded-xl bg-[#082B49] py-2.5 text-center font-semibold text-white"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-[#061A2E] via-[#082B49] to-[#087E9E] text-white"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Built for Coastal Fishing Communities
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Connecting Fishermen to a Smarter, Safer Ocean.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-sky-100/90 sm:text-lg">
              Coast Connect brings marine advisories, navigation tools, welfare schemes,
              and direct catch markets together in one accessible platform—designed for
              clarity at sea and on shore.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#082B49] shadow-lg transition hover:bg-cyan-50"
              >
                Explore Coast Connect
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Discover Features
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-xs font-medium text-sky-200">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-teal-300" />
                Safety-First Design
              </span>
              <span className="flex items-center gap-1.5">
                <Compass className="h-4 w-4 text-cyan-300" />
                Built-in Marine Compass
              </span>
              <span className="flex items-center gap-1.5">
                <Fish className="h-4 w-4 text-teal-300" />
                English · தமிழ் · తెలుగు
              </span>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="lg:col-span-5">
            <div className="animate-float-slow rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">
                    Coast Connect Suite
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-white">
                    Unified Marine Companion
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/20 text-cyan-200">
                  <Waves className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  { label: "Advisories", value: "Coastal Alerts" },
                  { label: "Navigation", value: "Magnetic Compass" },
                  { label: "Marketplace", value: "Direct Catch" },
                  { label: "Safety", value: "Trip Check-ins" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/5 p-3.5"
                  >
                    <p className="text-[11px] font-medium text-sky-200">{item.label}</p>
                    <p className="mt-1 text-sm font-semibold text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#087E9E]">
            Platform Features
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#082B49] sm:text-4xl">
            Everything fishermen need, in one calm interface
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Designed to reduce guesswork before departure, improve safety at sea, and
            connect coastal communities with fair opportunities.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {platformFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${feature.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#082B49]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Ocean Intelligence Section with Compass Preview */}
      <section
        id="intelligence"
        className="border-y border-slate-200/70 bg-[#F5EFE6]/50 py-16 md:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#087E9E]">
              Ocean Intelligence
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#082B49] sm:text-4xl">
              Marine navigation & environmental awareness
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Understanding your heading and sea state is essential for safe coastal
              navigation. Coast Connect includes a built-in magnetic compass that adapts
              to your device orientation sensors when available—or lets you explore
              headings in Demo Mode.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#087E9E]" />
                <span>
                  Clear 360° degree readout with cardinal and intercardinal bearings (N, NE, E, SE, S, SW, W, NW).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#087E9E]" />
                <span>
                  Transparent sensor status—never misrepresenting simulated readings as live GPS.
                </span>
              </li>
            </ul>

            <div className="mt-8">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-[#082B49] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0A3A60]"
              >
                Open Full Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MagneticCompass compact />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#087E9E]">
            How It Works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#082B49] sm:text-4xl">
            Three simple steps from shore to market
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#082B49] font-mono text-sm font-bold text-cyan-300">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#082B49]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Impact / About Section */}
      <section id="about" className="bg-[#082B49] py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">
              Our Impact Focus
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Supporting sustainable livelihoods along the coast
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-bold text-cyan-200">Fisherman Safety</h3>
              <p className="mt-2 text-sm leading-relaxed text-sky-100/85">
                Clear coastal advisories, trip logging, and family check-ins help reduce
                preventable risks during daily voyages.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-bold text-cyan-200">Sustainable Fishing</h3>
              <p className="mt-2 text-sm leading-relaxed text-sky-100/85">
                Community environmental reporting and zone awareness encourage responsible
                harvesting and healthier marine ecosystems.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-bold text-cyan-200">Better Market Access</h3>
              <p className="mt-2 text-sm leading-relaxed text-sky-100/85">
                Direct digital catch listings empower fishermen to connect with local
                buyers transparently and fairly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#082B49] to-[#087E9E] p-8 text-center text-white shadow-xl md:flex-row md:p-12 md:text-left">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready to explore Coast Connect?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-sky-100">
              Launch the interactive dashboard to test the magnetic compass, browse
              advisories, and explore all eight modules.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#082B49] shadow-md transition hover:bg-cyan-50"
          >
            Launch Dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-semibold text-[#082B49]">
            <Anchor className="h-4 w-4 text-[#087E9E]" />
            Coast Connect
          </div>
          <p className="text-xs">
            Frontend demonstration platform for coastal navigation & fisherman services.
          </p>
          <div className="flex gap-5 text-xs font-medium">
            <Link href="/dashboard" className="hover:text-[#082B49]">
              Dashboard
            </Link>
            <Link href="/login" className="hover:text-[#082B49]">
              Login
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
