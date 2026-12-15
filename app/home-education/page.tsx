import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../SiteHeader";
import {
  AreaLinks,
  EnquirySection,
  ReviewsSection,
  WhyChooseSection,
} from "../tutor/LocalSections";

const description =
  "Home education tutor in Stockport, Wilmslow, Alderley Edge, Poynton and Cheshire. Warm, relationship-led daytime one-to-one tuition and mentoring for home-educated and flexi-schooled children aged 5-14.";

export const metadata: Metadata = {
  title: "Home Education Tutor in Stockport & Cheshire",
  description,
  alternates: { canonical: "/home-education" },
  openGraph: {
    title: "Home Education Tutor in Stockport & Cheshire | Warren Dodd Education",
    description,
  },
};

const support = [
  {
    title: "Daytime one-to-one sessions",
    text: "Regular weekly sessions during the school day, so learning fits around your family rather than the other way round.",
  },
  {
    title: "Structure without recreating school",
    text: "Clear priorities in reading, writing and Maths, with the calm, flexible feel that led you to home education in the first place.",
  },
  {
    title: "Support for you, too",
    text: "Practical guidance on what matters most, how to build a sustainable rhythm, and how to reduce daily pressure at home.",
  },
  {
    title: "Flexi-schooling support",
    text: "For children who attend school part-time, sessions can complement what happens in class and keep confidence growing.",
  },
];

export default function HomeEducationPage() {
  return (
    <div className="min-h-screen bg-[#F7F7F4] text-slate-900">
      <SiteHeader />

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-10 md:py-16">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500 md:text-sm">
            Home education and flexi-schooling
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#12284C] md:text-6xl">
            Home Education Tutor in Stockport &amp; Cheshire
          </h1>
          <p className="mt-5 max-w-3xl text-lg font-medium leading-8 text-[#12284C] md:text-xl md:leading-9">
            Warm, relationship-led daytime tuition and mentoring for
            home-educated and flexi-schooled children aged 5-14.
          </p>
          <p className="mt-4 max-w-3xl leading-8 text-slate-700 md:text-lg">
            Many families choose home education because they want something
            calmer, more personal and more responsive for their child. But it
            can also feel like carrying everything alone. I offer high-quality,
            one-to-one teaching during the day that complements what you
            already do at home, helping your child build confidence and keep
            moving forward.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-[#12284C] px-7 py-3.5 font-semibold text-white shadow-xl transition hover:-translate-y-0.5"
            >
              Book a free consultation
            </Link>
            <Link
              href="/testimonials"
              className="inline-flex rounded-full border border-slate-300 bg-white px-7 py-3.5 font-semibold text-[#12284C] transition hover:-translate-y-0.5"
            >
              Read family reviews
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:px-10 md:py-14">
        <h2 className="text-2xl font-semibold text-[#12284C] md:text-4xl">
          How I support home-educating families
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {support.map((item) => (
            <div
              key={item.title}
              className="rounded-[1.4rem] border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-[#12284C]">{item.title}</h3>
              <p className="mt-2 leading-7 text-slate-700">{item.text}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 text-2xl font-semibold text-[#12284C] md:text-3xl">
          Why families choose Warren Dodd Education
        </h2>
        <div className="mt-6">
          <WhyChooseSection />
        </div>

        <p className="mt-8 max-w-3xl leading-8 text-slate-700 md:text-lg">
          I work with home-educating families across Stockport, Bramhall,
          Cheadle Hulme, Hazel Grove, Poynton, Wilmslow, Alderley Edge,
          Macclesfield and the surrounding areas of Cheshire.
        </p>
      </section>

      <ReviewsSection />
      <EnquirySection place="Stockport & Cheshire" />
      <AreaLinks />
    </div>
  );
}
