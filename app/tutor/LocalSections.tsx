import Link from "next/link";
import { areas } from "./areas";

export const localReviews = [
  {
    quote:
      "From day one, our son felt that Mr Dodd was on his side, that they were a team, and this created a strong sense of mutual respect that has been invaluable.",
    source: "Parent of boy aged 9",
  },
  {
    quote:
      "Very friendly and engaging with my son in Year 6, making sessions enjoyable rather than feeling like more school. It is still early days, but progress is already clearly visible, which is fantastic. I would highly recommend him.",
    source: "Parent of boy in Year 6",
  },
  {
    quote:
      "From the outset, Mr Dodd took the time to fully understand our son: his struggles, his interests, what motivates him, and what holds him back. Connection and understanding come first, and the teaching follows naturally.",
    source: "Parent of boy aged 8",
  },
];

export function WhyChooseSection() {
  const points = [
    {
      title: "Warm and relationship-led",
      text: "Children learn best when they feel safe, understood and genuinely cared for. Trust comes first, and progress follows.",
    },
    {
      title: "High-quality teaching",
      text: "A current primary teacher and Teaching and Learning Coach, with fifteen years of classroom experience and a degree in Psychology.",
    },
    {
      title: "Truly one-to-one",
      text: "Every session is planned around your child: their needs, interests, pace and next steps in reading, writing and Maths.",
    },
    {
      title: "SEND and neurodivergent experience",
      text: "Significant experience supporting children with ADHD, autism, dyslexia, anxiety and wider additional needs.",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {points.map((point) => (
        <div
          key={point.title}
          className="rounded-[1.4rem] border border-[#D8B35B]/40 bg-[#FBFBF9] p-5 shadow-sm"
        >
          <h3 className="text-lg font-semibold text-[#12284C]">{point.title}</h3>
          <p className="mt-2 leading-7 text-slate-700">{point.text}</p>
        </div>
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section className="bg-[#12284C]">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-10 md:py-14">
        <p className="text-xs uppercase tracking-[0.22em] text-[#D8B35B] md:text-sm">
          What families say
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-white md:text-4xl">
          Fantastic reviews from families who feel their child is truly seen.
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {localReviews.map((review) => (
            <figure
              key={review.quote}
              className="flex flex-col justify-between rounded-[1.4rem] border-t-4 border-[#D8B35B] bg-white p-6"
            >
              <blockquote className="leading-7 text-slate-800">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#12284C]">
                {review.source}
              </figcaption>
            </figure>
          ))}
        </div>
        <Link
          href="/testimonials"
          className="mt-8 inline-flex rounded-full border border-[#D8B35B]/60 bg-[#D8B35B]/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#D8B35B]/20"
        >
          Read all reviews
        </Link>
      </div>
    </section>
  );
}

export function EnquirySection({ place }: { place: string }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12 md:px-10 md:py-14">
      <div className="rounded-[1.8rem] border border-[#D8B35B]/40 bg-white p-6 shadow-sm md:p-9">
        <h2 className="text-2xl font-semibold text-[#12284C] md:text-3xl">
          Book a free consultation in {place}
        </h2>
        <p className="mt-4 max-w-3xl leading-8 text-slate-700 md:text-lg">
          We start with a free, no-obligation home visit, video call or phone
          consultation to talk about your child and whether this feels like the
          right fit. Places are limited, so families are encouraged to get in
          touch early.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex rounded-full bg-[#12284C] px-7 py-3.5 font-semibold text-white shadow-xl transition hover:-translate-y-0.5"
          >
            Make an Enquiry
          </Link>
          <a
            href="https://wa.me/447404510082"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full bg-[#25D366] px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5"
          >
            WhatsApp 07404 510082
          </a>
        </div>
      </div>
    </section>
  );
}

export function AreaLinks({ current }: { current?: string }) {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-10 md:px-10">
        <h2 className="text-xl font-semibold text-[#12284C] md:text-2xl">
          Private tutor across Stockport and Cheshire
        </h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {areas
            .filter((area) => area.slug !== current)
            .map((area) => (
              <Link
                key={area.slug}
                href={`/tutor/${area.slug}`}
                className="rounded-full border border-[#D8B35B]/50 bg-[#FBFBF9] px-4 py-2 text-sm font-medium text-[#12284C] transition hover:bg-white"
              >
                Tutor in {area.name}
              </Link>
            ))}
          <Link
            href="/home-education"
            className="rounded-full border border-[#12284C]/30 bg-[#12284C] px-4 py-2 text-sm font-medium text-white"
          >
            Home education support
          </Link>
        </div>
      </div>
    </section>
  );
}
