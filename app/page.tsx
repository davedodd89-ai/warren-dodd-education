"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SiteHeader from "./SiteHeader";
import { areas } from "./tutor/areas";

const sectionVariant = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const staggerParent = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const itemVariant = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

const FACEBOOK_URL =
  "https://www.facebook.com/p/Warren-Dodd-Education-61560997569040/";
const WHATSAPP_URL = "https://wa.me/447404510082";
const INSTAGRAM_URL = "https://www.instagram.com/warrendoddeducation/";

export default function Page() {
  const testimonialSnippets = [
    {
      quote:
        "Mr Dodd is an exceptional teacher. His passion for the psychology of how boys learn has enabled him to truly understand our son’s learning style and engage his full potential in a fun, nurturing way.",
      source: "Parent of boy aged 8",
    },
    {
      quote:
        "He has worked closely with us to tailor the tutoring to each child’s needs, and we consistently feel real value in every session.",
      source: "Parent of girl aged 9",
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

  const featuredTestimonial = {
    quote:
      "David is a consistently outstanding teacher in terms of both his delivery and the outcomes his children achieve. He has taught across the primary age range and has worked extensively in Year 6 in recent years. He is exceptionally skilled at meeting the needs of children through tailored learning experiences and adapting his teaching where needed.",
    source: "Executive Headteacher",
  };

  const processSteps = [
    {
      title: "1. Enquiry",
      text: "You get in touch and share a little about your child, your situation and what you are looking for.",
    },
    {
      title: "2. Initial consultation",
      text: "We arrange a free home visit, video call or phone consultation to talk about your child, their needs and whether one-to-one tuition and mentoring feels like the right fit.",
    },
    {
      title: "3. First session",
      text: "Your child has a first session so we can see whether the approach, the pace and the relationship feel right.",
    },
    {
      title: "4. Regular weekly session",
      text: "If it feels like a strong fit, your child has a consistent weekly slot, either during the day or after school.",
    },
  ];

  const practicePoints = [
    {
      title: "Motivation",
      text: "I look for what gives a child energy, pride and buy-in, then use that as a route into learning.",
    },
    {
      title: "Interests",
      text: "A child’s interests are not treated as distractions. They are often the doorway into deeper engagement.",
    },
    {
      title: "Confidence",
      text: "Some children need success to feel possible again before they can take risks in English, Maths or wider learning.",
    },
    {
      title: "Pace and structure",
      text: "I adjust the level of support, challenge, movement, talk and independence so learning feels manageable and purposeful.",
    },
  ];

  const transformationPoints = [
    {
      before: "Avoids learning",
      after: "Begins to re-engage with more confidence and less resistance.",
    },
    {
      before: "Feels anxious or overwhelmed",
      after:
        "Feels calmer because the learning is quieter, safer and more personal.",
    },
    {
      before: "Hides confusion",
      after: "Starts to ask questions, talk through ideas and take learning risks.",
    },
    {
      before: "Believes they are not good at learning",
      after: "Builds self-belief through carefully supported success.",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F7F7F4] text-slate-900">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[460px] bg-[radial-gradient(circle_at_top,rgba(18,40,76,0.06),transparent_42%),radial-gradient(circle_at_right,rgba(18,40,76,0.04),transparent_34%)]" />

      <SiteHeader />

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-3 text-center md:px-10 md:py-5">
          <p className="text-base font-medium leading-7 text-[#12284C] md:text-2xl md:leading-8">
            It’s not just{" "}
            <span className="font-semibold text-[#D8B35B]">what</span> we
            learn, it’s{" "}
            <span className="font-semibold text-[#D8B35B]">how</span> we learn.
          </p>
        </div>
      </section>

      <motion.section
        className="mx-auto max-w-7xl px-5 pb-10 pt-6 md:px-10 md:pb-12 md:pt-8"
        initial="hidden"
        animate="show"
        variants={sectionVariant}
      >
        <div className="grid items-start gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
          <motion.div
            className="order-2 max-w-3xl lg:order-1 lg:max-w-[720px]"
            variants={staggerParent}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={itemVariant}>
              <p className="inline-block border-l-4 border-[#D8B35B] bg-[#F3E7C6] px-4 py-2.5 text-sm font-semibold uppercase tracking-[0.16em] text-[#12284C] shadow-sm md:px-5 md:py-3 md:text-base">
                Private one-to-one tuition &amp; mentoring
              </p>
              <div className="mt-4 grid max-w-2xl gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#D8B35B]/50 bg-white px-4 py-3 shadow-sm">
                  <p className="text-base font-semibold text-[#12284C] md:text-lg">
                    Daytime sessions
                  </p>
                  <p className="mt-0.5 text-sm leading-6 text-slate-600">
                    For home-educated and flexi-schooled children
                  </p>
                </div>
                <div className="rounded-2xl border border-[#D8B35B]/50 bg-white px-4 py-3 shadow-sm">
                  <p className="text-base font-semibold text-[#12284C] md:text-lg">
                    After-school sessions
                  </p>
                  <p className="mt-0.5 text-sm leading-6 text-slate-600">
                    For children in school
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-slate-500 md:text-sm md:tracking-[0.22em]">
                Children aged 5-14 · Stockport and Cheshire
              </p>
            </motion.div>

            <motion.h1
              variants={itemVariant}
              className={`mt-3 max-w-4xl text-[2.25rem] font-semibold leading-[1.02] tracking-[0em] text-[#12284C] sm:text-[2.85rem] md:mt-4 md:text-[3.45rem] lg:max-w-[16ch] lg:text-[3.85rem]`}
            >
              Some children do not need more pressure. They need someone who
              actually sees them.
            </motion.h1>

            <motion.p
              variants={itemVariant}
              className="mt-5 max-w-3xl text-lg font-medium leading-8 text-[#12284C] md:text-xl md:leading-9"
            >
              Private one-to-one tuition and mentoring led by a current primary teacher,
              Teaching and Learning Coach and psychology graduate - someone who
              understands how children think, learn and what helps them engage.
            </motion.p>

            <motion.div
              variants={itemVariant}
              className="mt-5 max-w-3xl rounded-2xl border-l-4 border-[#D8B35B] bg-white px-5 py-4 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-lg font-semibold text-[#12284C] md:text-xl">
                  Engaging, warm and relationship-led sessions.
                </p>
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#12284C] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5"
                >
                  See what families say
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
              <ul className="mt-3 grid gap-x-5 gap-y-1.5 text-sm text-slate-700 sm:grid-cols-2 md:text-base">
                {[
                  "Trust and mutual respect",
                  "Children feeling understood",
                  "Tailored to each child",
                  "Confidence growing alongside progress",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <span aria-hidden="true" className="font-bold text-[#B8902F]">
                      ✓
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.p
              variants={itemVariant}
              className="mt-4 max-w-3xl text-base font-semibold leading-7 text-[#12284C] md:text-lg md:leading-8"
            >
              Structure without recreating school: calm enough to feel
              different, skilled enough to move learning forward.
            </motion.p>

            <motion.div
              variants={itemVariant}
              className="mt-7 flex flex-wrap gap-3"
            >
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-[#12284C] px-7 py-3.5 font-semibold text-white shadow-xl transition hover:-translate-y-0.5"
              >
                Make an Enquiry
              </Link>

              <Link
                href="/approach"
                className="inline-flex rounded-full border border-slate-300 bg-white px-7 py-3.5 font-semibold text-[#12284C] transition hover:-translate-y-0.5"
              >
                Explore the Approach
              </Link>
            </motion.div>

            <motion.div
              variants={itemVariant}
              className="mt-4 flex flex-wrap items-center gap-3"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.16 1.6 5.97L0 24l6.3-1.65a11.86 11.86 0 0 0 5.77 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.16-3.47-8.43ZM12.08 21.8h-.01a9.85 9.85 0 0 1-5.02-1.38l-.36-.21-3.74.98 1-3.65-.24-.38a9.83 9.83 0 0 1-1.5-5.25C2.2 6.46 6.63 2.03 12.08 2.03c2.63 0 5.1 1.02 6.96 2.89a9.78 9.78 0 0 1 2.87 6.97c0 5.45-4.43 9.9-9.83 9.9Zm5.39-7.36c-.29-.14-1.7-.84-1.97-.93-.26-.1-.45-.14-.65.14-.19.29-.74.93-.9 1.12-.17.19-.33.22-.62.07-.29-.14-1.2-.44-2.29-1.4-.85-.76-1.42-1.7-1.58-1.98-.17-.29-.02-.44.12-.58.12-.12.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.65-1.56-.89-2.13-.23-.56-.47-.48-.65-.49h-.55c-.19 0-.5.07-.77.36-.26.29-1 1-.99 2.44 0 1.44 1.05 2.84 1.19 3.03.14.19 2.06 3.15 4.99 4.42.7.3 1.24.48 1.66.61.7.22 1.33.19 1.83.12.56-.08 1.7-.69 1.94-1.35.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.33Z" />
                </svg>
                WhatsApp
              </a>

              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Warren Dodd Education on Facebook"
                className="inline-flex items-center gap-2 rounded-full bg-[#1877F2] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
                </svg>
                Facebook
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Warren Dodd Education on Instagram"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5.5" />
                  <circle cx="12" cy="12" r="4.5" />
                  <circle cx="17.6" cy="6.4" r="0.9" fill="currentColor" stroke="none" />
                </svg>
                Instagram
              </a>
            </motion.div>

            <motion.div
              variants={itemVariant}
              className="mt-8 flex flex-wrap gap-2.5"
            >
              <span className="rounded-full border border-sky-300 bg-sky-50 px-3.5 py-2 text-xs text-sky-800 md:text-sm">
                Daytime sessions
              </span>
              <span className="rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs text-emerald-800 md:text-sm">
                After-school sessions
              </span>
              <span className="rounded-full border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs text-amber-800 md:text-sm">
                Private one-to-one
              </span>
              <span className="rounded-full border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs text-rose-800 md:text-sm">
                Stockport and Cheshire
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            className="order-1 mx-auto w-full max-w-[300px] sm:max-w-[350px] md:max-w-[430px] lg:order-2 lg:mx-0 lg:max-w-none"
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.12 }}
          >
            <div className="lg:sticky lg:top-28">
              <div className="relative">
                <div className="absolute -inset-3 rounded-[1.8rem] bg-slate-200/20 blur-3xl" />
                <div className="relative overflow-hidden rounded-[1.35rem] border border-white/80 bg-white/95 p-2 shadow-[0_16px_50px_rgba(15,23,42,0.10)]">
                  <div className="overflow-hidden rounded-[1rem] bg-slate-100">
                    <video
                      className="h-[170px] w-full object-cover object-center sm:h-[200px] md:h-[240px] lg:h-[320px]"
                      autoPlay
                      muted
                      loop
                      playsInline
                    >
                      <source src="/hero-video.mp4" type="video/mp4" />
                    </video>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-8 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        >
          <div className="rounded-[1.7rem] border border-[#D8B35B]/50 bg-[#FBFBF9] p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
              Private tuition and mentoring
            </p>

            <h2 className="mt-3 text-[2rem] font-semibold leading-tight text-[#12284C]">
              Daytime and after-school sessions
            </h2>

            <p className="mt-2 text-lg font-medium text-slate-700">
              Stockport and Cheshire
            </p>

            <p className="mt-5 text-base leading-8 text-slate-700">
              A calm, structured and personal one-to-one approach, with a free
              consultation before starting so we can make sure it feels like
              the right fit for your child.
            </p>

            <div className="mt-6 space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#12284C]">
                Daytime sessions
              </p>
              <p className="text-base font-medium text-slate-700">
                For home-educated and flexi-schooled children
              </p>
            </div>

            <div className="mt-4 space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#12284C]">
                After-school sessions
              </p>
              <p className="text-base font-medium text-slate-700">
                For children in school who need extra support or challenge
              </p>
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-[#12284C]">
              One-to-one: your child is the only focus
            </p>
          </div>

          <div className="flex h-full flex-col justify-between rounded-[1.7rem] border border-slate-200 bg-white p-6 shadow-sm md:p-7">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
                What families notice
              </p>

              <p className="mt-4 max-w-[32ch] text-lg leading-8 text-slate-800 md:text-[1.45rem] md:leading-[1.8]">
                “From day one, our son felt that Mr Dodd was on his side, that
                they were a team, and this created a strong sense of mutual
                respect that has been invaluable.”
              </p>

              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#12284C] md:text-xs">
                Parent of boy aged 9
              </p>
            </div>

            <div className="mt-6 rounded-[1.3rem] bg-[#12284C] px-5 py-4 text-white">
              <p className="text-sm font-medium leading-6 md:text-base md:leading-7">
                Children learn best when they feel safe, understood and
                genuinely cared for.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.section>

      <motion.section
        id="reviews"
        className="scroll-mt-24 bg-[#12284C]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={sectionVariant}
      >
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-10 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.22em] text-[#D8B35B] md:text-sm">
                What families say
              </p>
              <h2
                className={`mt-3 text-3xl font-semibold leading-tight text-white md:text-5xl`}
              >
                Families speak about children feeling seen, trusted and more
                confident.
              </h2>
            </div>

            <Link
              href="/testimonials"
              className="inline-flex rounded-full border border-[#D8B35B]/60 bg-[#D8B35B]/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#D8B35B]/20"
            >
              Read all reviews
            </Link>
          </div>

          <motion.div
            className="mt-8 grid gap-5 md:grid-cols-2"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {testimonialSnippets.map((item) => (
              <motion.div
                key={item.quote}
                variants={itemVariant}
                className="relative flex h-full flex-col justify-between rounded-[1.5rem] border-t-4 border-[#D8B35B] bg-white p-6 shadow-[0_16px_40px_rgba(0,0,0,0.25)] md:p-7"
              >
                <span
                  aria-hidden="true"
                  className={`absolute right-6 top-2 text-7xl leading-none text-[#D8B35B]/30`}
                >
                  ”
                </span>

                <p className="relative pr-8 text-base leading-7 text-slate-800 md:text-lg md:leading-8">
                  “{item.quote}”
                </p>

                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#12284C]">
                  {item.source}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="mt-6 rounded-[1.6rem] border border-[#D8B35B]/50 bg-white/[0.06] p-6 md:p-8"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="text-xs uppercase tracking-[0.22em] text-[#D8B35B] md:text-sm">
              Professional endorsement
            </p>

            <p className="mt-4 text-base leading-7 text-white md:text-xl md:leading-9">
              “{featuredTestimonial.quote}”
            </p>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
              {featuredTestimonial.source}
            </p>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="mx-auto max-w-7xl px-5 pb-10 md:px-10 md:pb-14"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariant}
      >
        <div className="rounded-[1.8rem] border border-[#D8B35B]/40 bg-white p-6 shadow-sm md:p-9">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500 md:text-sm">
            What changes for children
          </p>

          <h2 className="mt-3 max-w-4xl text-2xl font-semibold tracking-tight text-[#12284C] md:text-4xl">
            The aim is not just better learning. It is a child who feels more
            capable, confident and understood.
          </h2>

          <p className="mt-5 max-w-4xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
            Many children do not lack ability. They have lost confidence, become
            anxious around learning, or stopped believing that success is
            possible. The right relationship, environment and teaching approach
            can begin to change that.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {transformationPoints.map((item) => (
              <div
                key={item.before}
                className="rounded-[1.4rem] border border-slate-200 bg-[#FBFBF9] p-5 shadow-sm"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                  From
                </p>

                <p className="mt-2 text-base font-semibold text-[#12284C]">
                  {item.before}
                </p>

                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#D8B35B]">
                  Towards
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {item.after}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-[1.4rem] bg-[#12284C] p-6 text-white">
            <p className="text-base font-semibold leading-7 md:text-lg">
              When children feel safe, known and successful, learning often
              starts to feel different. That is where real progress begins.
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="border-y border-slate-200 bg-white"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariant}
      >
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
          <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <motion.div
              className="rounded-[1.7rem] bg-[#12284C] p-7 text-white shadow-sm"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="mx-auto h-32 w-32 overflow-hidden rounded-full border-4 border-white/10 shadow-lg md:h-36 md:w-36">
                <img
                  src="/hero.jpg"
                  alt="David Dodd"
                  className="h-full w-full object-cover"
                />
              </div>

              <h2 className="mt-5 text-center text-2xl font-semibold md:text-3xl">
                David Dodd
              </h2>

              <p className="mt-2 text-center text-xs uppercase tracking-[0.18em] text-slate-300 md:text-sm">
                BSc (Hons) Psychology - Primary PGCE - QTS
              </p>

              <p className="mt-3 text-center text-sm font-medium tracking-[0.08em] text-[#D8B35B] md:text-base">
                Current primary school teacher
              </p>

              <p className="mt-2 text-center text-sm font-medium tracking-[0.08em] text-[#D8B35B] md:text-base">
                Teaching and Learning Coach within the North Manchester Primary
                Federation
              </p>

              <p className="mt-2 text-center text-sm font-medium tracking-[0.08em] text-[#D8B35B] md:text-base">
                Significant SEND and neurodivergent experience
              </p>

              <p className="mt-2 text-center text-sm font-medium tracking-[0.08em] text-[#D8B35B] md:text-base">
                Enhanced DBS Checked - Level 3 Safeguarding Trained - First Aid
                Trained
              </p>

              <div className="mt-6 flex flex-col items-center gap-3">
                <Link
                  href="/approach"
                  className="inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Read more about the approach
                </Link>

                <Link
                  href="/testimonials"
                  className="inline-flex rounded-full border border-[#D8B35B]/40 bg-[#D8B35B]/10 px-5 py-3 text-sm font-semibold text-[#F7F7F4] transition hover:bg-[#D8B35B]/20"
                >
                  Read family testimonials
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="rounded-[1.7rem] border border-slate-200 bg-white p-6 shadow-sm md:p-7"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.06 }}
            >
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500 md:text-sm">
                Professional trust
              </p>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#12284C] md:text-4xl">
                Trusted to teach children and support other teachers.
              </h2>

              <p className="mt-6 text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                Many of the children I work with benefit from a calmer, more
                personal approach to learning. Some have found busy learning
                environments difficult, some feel anxious or overwhelmed, and
                others may have needs linked to ADHD, autism, dyslexia,
                dyspraxia and wider SEND needs. Often, they do not need more
                pressure. They need trust, structure, warmth and someone who
                takes time to understand how they learn.
              </p>

              <p className="mt-4 text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                My experience includes mainstream teaching, specialist SEND
                settings, autism youth club work and many years supporting
                children who need learning to feel safer, calmer and more
                carefully adapted. That matters because this is not generic
                tutoring. It is teaching shaped by real classroom experience,
                psychology, behaviour understanding and professional judgement.
              </p>

              <p className="mt-4 text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                I am a{" "}
                <span className="font-semibold text-[#12284C]">
                  current primary school teacher and Teaching and Learning Coach
                  within the North Manchester Primary Federation
                </span>
                , with a{" "}
                <span className="font-semibold text-[#12284C]">
                  degree in Psychology
                </span>
                ,{" "}
                <span className="font-semibold text-[#12284C]">
                  fifteen years of experience across KS1 and KS2
                </span>
                , and significant work with{" "}
                <span className="font-semibold text-[#12284C]">
                  SEND and neurodivergent children
                </span>
                .
              </p>

              <p className="mt-4 text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                I work in education every day, and my wider role includes
                coaching teachers, staff development, behaviour-focused CPD and
                supporting relationship-led practice across classrooms.
              </p>

              <p className="mt-4 text-base font-semibold leading-7 text-[#12284C] md:text-lg md:leading-8">
                I teach children every day, while also supporting and coaching
                other teachers across classrooms.
              </p>

              <p className="mt-4 text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                That experience helps me respond thoughtfully when a child needs
                more confidence, a different starting point, sensory awareness,
                clearer structure, or a gentler way back into learning.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#D8B35B]/40 bg-[#FBFBF9] p-4">
                  <p className="text-sm font-semibold text-[#12284C]">
                    Teacher expertise
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Current classroom practice, not outdated theory.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#D8B35B]/40 bg-[#FBFBF9] p-4">
                  <p className="text-sm font-semibold text-[#12284C]">
                    Psychology-informed
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Understanding behaviour, motivation and confidence.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#D8B35B]/40 bg-[#FBFBF9] p-4">
                  <p className="text-sm font-semibold text-[#12284C]">
                    Relationship-led
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Trust and connection before real engagement.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#D8B35B]/40 bg-[#FBFBF9] p-4">
                  <p className="text-sm font-semibold text-[#12284C]">
                    SEND experience
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Thoughtful support for different needs, sensory demands and
                    learning styles.
                  </p>
                </div>
              </div>

              <p className="mt-4 text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                Children are far more likely to engage, communicate and take
                risks in learning when they feel respected, understood and
                genuinely known. Strong relationships, mutual respect and
                carefully supported success can have a powerful impact on
                confidence, self-belief and a child’s willingness to keep trying
                when learning feels difficult.
              </p>

              <p className="mt-6 text-base font-semibold leading-7 text-[#12284C] md:text-lg md:leading-8">
                When children feel safe, understood and capable, they are more
                likely to engage, take risks and begin to make meaningful
                progress.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="border-y border-slate-200 bg-[#F7F7F4]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariant}
      >
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
          <div className="rounded-[1.8rem] border border-[#D8B35B]/40 bg-white p-6 shadow-sm md:p-9">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500 md:text-sm">
              Daytime tuition for home-educating families, after-school tuition
              for children in school
            </p>

            <h2 className="mt-3 max-w-4xl text-2xl font-semibold tracking-tight text-[#12284C] md:text-4xl">
              Teaching shaped entirely around your child - at a time that works
              for your family.
            </h2>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <p className="text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                  Many parents choose home education because they want something
                  calmer, more personal and more responsive for their child. But
                  it can also feel like carrying everything alone - balancing
                  learning, structure and family life at the same time.
                </p>

                <p className="mt-4 text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                  Many home-educating families already provide rich, meaningful
                  experiences for their children through everyday life,
                  conversations, walks, creative projects, trips, reading,
                  outdoor learning and time together. Daytime tuition is not
                  about replacing what you already do. It is about complementing
                  it - adding calm, carefully taught one-to-one time where your
                  child can build confidence and keep moving forward in
                  learning.
                </p>

                <p className="mt-4 text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                  For children in school, after-school sessions offer something
                  a busy classroom often cannot: undivided attention, a pace set
                  by your child, and time to rebuild confidence, close gaps or
                  stretch further in a space where it is safe to get things
                  wrong.
                </p>

                <p className="mt-4 text-base font-semibold leading-7 text-[#12284C] md:text-lg md:leading-8">
                  It is not just about what your child learns. It is about what
                  your whole family gains.
                </p>
              </div>

              <div className="rounded-[1.5rem] bg-[#12284C] p-6 text-white">
                <p className="text-lg font-semibold leading-7">
                  A warm, safe and engaging space where children are taught with
                  skill, humour and care.
                </p>

                <div className="mt-5 grid gap-2 text-sm text-slate-100">
                  <p>• Private one-to-one sessions</p>
                  <p>• Daytime sessions for home-educated and flexi-schooled children</p>
                  <p>• After-school sessions for children in school</p>
                  <p>• Calm, structured and nurturing approach</p>
                  <p>
                    • Reading, writing, Maths, oracy and wider curriculum
                    learning
                  </p>
                  <p>• Structure without recreating school</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="border-y border-slate-200 bg-[#F7F7F4]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariant}
      >
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
          <div className="rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-sm md:p-9">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500 md:text-sm">
              What this looks like in practice
            </p>

            <h2 className="mt-3 max-w-4xl text-2xl font-semibold tracking-tight text-[#12284C] md:text-4xl">
              Understanding the child is not a slogan. It shapes how the
              learning is planned, taught and adjusted.
            </h2>

            <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {practicePoints.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.4rem] border border-[#D8B35B]/40 bg-[#FBFBF9] p-5 shadow-sm"
                >
                  <p className="text-base font-semibold text-[#12284C]">
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-700">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 rounded-[1.4rem] bg-[#12284C] p-6 text-white">
              <p className="text-base font-semibold leading-7 md:text-lg">
                For example, a child who appears reluctant may not need more
                pressure. They may need a different starting point, a stronger
                relationship, a clearer sense of success, a calmer environment,
                or learning connected to something that genuinely interests them.
              </p>
            </div>
          </div>
        </div>
      </motion.section>


      <motion.section
        className="border-y border-slate-200 bg-[#F7F7F4]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariant}
      >
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
          <div className="rounded-[1.8rem] border border-[#D8B35B]/40 bg-white p-6 shadow-sm md:p-9">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500 md:text-sm">
              Free consultation before starting
            </p>

            <div className="mt-3 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-[#12284C] md:text-4xl">
                  Before your child starts, we make sure it feels right.
                </h2>
              </div>

              <div>
                <p className="text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                  Before you commit to anything, we begin with either a free
                  home visit, video call or phone consultation. We talk about
                  your child, their needs, what they enjoy, what helps them feel
                  confident, and whether this approach feels like the right fit
                  for your family.
                </p>

                <p className="mt-4 text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                  This also gives us time to think carefully about the right
                  starting point, the pace, the kind of support your child
                  needs, and whether a daytime or after-school session would
                  suit them best.
                </p>

                <p className="mt-4 text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                  If it does not feel like the right fit, I will say so. I would
                  rather be honest than offer something that is not right for
                  your child.
                </p>

                <p className="mt-4 text-base font-semibold leading-7 text-[#12284C] md:text-lg md:leading-8">
                  The right fit matters more than filling a place.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="border-y border-slate-200 bg-white"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariant}
      >
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
          <div className="rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-sm md:p-9">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500 md:text-sm">
              How it works
            </p>

            <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-[#12284C] md:text-4xl">
              A clear process before any regular sessions are agreed.
            </h2>

            <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step) => (
                <div
                  key={step.title}
                  className="rounded-[1.4rem] border border-[#D8B35B]/40 bg-[#FBFBF9] p-5 shadow-sm"
                >
                  <p className="text-base font-semibold text-[#12284C]">
                    {step.title}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-700">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-base font-semibold text-[#12284C]">
              I keep a small number of one-to-one places so every child gets
              the time and attention they deserve. When places are full, I
              operate a waiting list.
            </p>

            <div className="mt-7">
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-[#12284C] px-7 py-3.5 font-semibold text-white shadow-xl transition hover:-translate-y-0.5"
              >
                Start an Enquiry
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="border-y border-slate-200 bg-[#F7F7F4]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariant}
      >
        <div className="mx-auto max-w-5xl px-5 py-10 md:px-10 md:py-14">
          <motion.div
            className="rounded-[1.8rem] border border-[#D8B35B]/40 bg-white p-6 shadow-sm md:p-9"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500 md:text-sm">
              Regular sessions
            </p>

            <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-[#12284C] md:text-4xl">
              A regular weekly session for consistent support, confidence and
              progress.
            </h2>

            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
              Each child has a consistent weekly one-to-one session, during the
              day or after school, with careful planning, skilled teaching and a
              strong focus on confidence, engagement and progress across
              reading, writing, Maths, oracy and wider curriculum learning.
            </p>

            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
              The value is not only in the teaching time. It is in the
              consistency, the relationship and the confidence children build
              when learning is shaped entirely around them. Parents receive
              regular communication about how their child is engaging, building
              confidence and progressing across learning.
            </p>

            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
              The free consultation comes before any commitment, so we can make
              sure this is the right fit for your child and your family. Fees
              and session times are discussed during the consultation.
            </p>

            <p className="mt-4 max-w-3xl text-base font-semibold leading-7 text-[#12284C] md:text-lg md:leading-8">
              It is a committed weekly session, built around relationship, trust
              and purposeful learning.
            </p>

            <div className="mt-7">
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-[#12284C] px-7 py-3.5 font-semibold text-white shadow-xl transition hover:-translate-y-0.5"
              >
                Make an Enquiry
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-12">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500 md:text-sm">
            Areas covered
          </p>

          <h2 className="mt-3 max-w-4xl text-2xl font-semibold tracking-tight text-[#12284C] md:text-3xl">
            Private tutor in Stockport, Wilmslow, Alderley Edge, Poynton and
            across Cheshire.
          </h2>

          <p className="mt-4 max-w-4xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
            Warm, relationship-led and highly reviewed one-to-one tuition and
            mentoring for children aged 5-14 - during the day for home-educated
            and flexi-schooled children, and after school for children in
            school. High-quality teaching in reading, writing, Maths, confidence
            and engagement from a current primary teacher, Teaching and Learning
            Coach and psychology graduate. Families consistently describe their
            children feeling understood, more confident and genuinely engaged.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {areas.map((area) => (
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
              className="rounded-full bg-[#12284C] px-4 py-2 text-sm font-medium text-white"
            >
              Home education support
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-6 py-7 text-center md:px-10">
          <img
            src="/logo.svg"
            alt="Warren Dodd Education"
            className="mb-3 h-auto w-[110px] opacity-80"
          />
          <p className="text-sm text-slate-500">Warren Dodd Education</p>
        </div>
      </footer>
    </div>
  );
}
