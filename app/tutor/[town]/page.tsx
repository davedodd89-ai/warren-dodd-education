import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../SiteHeader";
import { areas, getArea } from "../areas";
import {
  AreaLinks,
  EnquirySection,
  ReviewsSection,
  WhyChooseSection,
} from "../LocalSections";

type Props = { params: Promise<{ town: string }> };

export function generateStaticParams() {
  return areas.map((area) => ({ town: area.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = getArea((await params).town);
  if (!area) return {};
  const title = `Private Tutor in ${area.name}`;
  const description = `Highly reviewed private tutor in ${area.name}. Warm, relationship-led one-to-one tuition and mentoring for children aged 5-14, after school and daytime for home-educated children, from a qualified primary teacher.`;
  return {
    title,
    description,
    alternates: { canonical: `/tutor/${area.slug}` },
    openGraph: { title: `${title} | Warren Dodd Education`, description },
  };
}

export default async function TownPage({ params }: Props) {
  const area = getArea((await params).town);
  if (!area) notFound();

  const faqs = [
    {
      q: `What ages do you tutor in ${area.name}?`,
      a: "I work with children aged 5 to 14, from early reading and number skills through to the end of Key Stage 3.",
    },
    {
      q: "Do you offer daytime sessions for home-educated children?",
      a: "Yes. Daytime sessions are available for home-educated and flexi-schooled children, and after-school sessions for children in school.",
    },
    {
      q: "What subjects do you cover?",
      a: "Reading, writing and Maths, alongside confidence, focus and engagement with learning. Sessions are planned around each child's needs.",
    },
    {
      q: "How do we get started?",
      a: "Get in touch and we will arrange a free consultation by home visit, video call or phone to talk about your child and whether it feels like the right fit.",
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <div className="min-h-screen bg-[#F7F7F4] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SiteHeader />

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-10 md:py-16">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500 md:text-sm">
            {area.name}, {area.region}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#12284C] md:text-6xl">
            Private Tutor in {area.name}
          </h1>
          <p className="mt-5 max-w-3xl text-lg font-medium leading-8 text-[#12284C] md:text-xl md:leading-9">
            Warm, relationship-led one-to-one tuition and mentoring for
            children aged 5-14, from a highly reviewed, qualified primary
            teacher.
          </p>
          <p className="mt-4 max-w-3xl leading-8 text-slate-700 md:text-lg">
            {area.intro}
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
          Tutoring in {area.name} and nearby
        </h2>
        <p className="mt-4 max-w-3xl leading-8 text-slate-700 md:text-lg">
          {area.local}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {area.nearby.map((place) => (
            <span
              key={place}
              className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-sm text-slate-700"
            >
              {place}
            </span>
          ))}
        </div>

        <h2 className="mt-12 text-2xl font-semibold text-[#12284C] md:text-3xl">
          Why {area.name} families choose Warren Dodd Education
        </h2>
        <div className="mt-6">
          <WhyChooseSection />
        </div>
      </section>

      <ReviewsSection />

      <section className="mx-auto max-w-6xl px-5 py-12 md:px-10 md:py-14">
        <h2 className="text-2xl font-semibold text-[#12284C] md:text-3xl">
          Questions from {area.name} parents
        </h2>
        <div className="mt-6 grid gap-4">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-[1.2rem] border border-slate-200 bg-white p-5"
            >
              <h3 className="font-semibold text-[#12284C]">{faq.q}</h3>
              <p className="mt-2 leading-7 text-slate-700">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <EnquirySection place={area.name} />
      <AreaLinks current={area.slug} />
    </div>
  );
}
