import SiteHeader from "../SiteHeader";

export default function SchoolsPage() {
  const trainingAreas = [
    "Whole-staff training and CPD",
    "Inset days, twilight sessions and keynote-style delivery",
    "Day-to-day teaching strategies linked to behaviour, engagement and learning",
    "Humiliation-free responses to behaviour",
    "Practical, evidence-informed content rooted in real school experience",
    "Training that helps staff reflect, reframe and strengthen practice",
  ];

  const trainingTopics = [
    "Understanding behaviour through a relational lens",
    "Humiliation-free responses to behaviour",
    "Masculinity, boys and engagement in school",
    "Emotional literacy and the factors shaping behaviour",
    "Online culture, influence and how it affects children",
    "Day-to-day teaching strategies that support behaviour, engagement and learning",
    "Practical strategies for building trust, motivation and stronger relationships",
    "Why children disengage from learning and how schools can respond",
  ];

  const coachingAreas = [
    "Sequenced coaching for ECTs, developing teachers and experienced staff",
    "Relationship-led teaching and classroom presence",
    "Practical guidance on routines, classroom climate and adult response",
    "Clear strategies teachers and staff can use straight away",
    "Support that builds teacher ownership rather than simply telling staff what to do",
  ];

  const coachingSupport = [
    "Coaching ECTs, developing teachers and experienced staff through a clear sequenced model",
    "Strengthening relationship-led teaching, classroom presence and adult consistency",
    "Providing clear, practical strategies teachers and support staff can use immediately",
    "Helping staff feel part of the development process rather than simply being told what to do",
    "Supporting staff to respond to behaviour with greater clarity and confidence",
    "Helping staff understand the emotional drivers behind behaviour",
    "Developing more consistent adult approaches across classrooms or teams",
    "Strengthening teacher confidence around pupils who are disengaged or hard to reach",
  ];

  const universitySessions = [
    "Guest lectures and seminars for PGCE, School Direct and SCITT trainees",
    "Understanding behaviour through a relational, psychology-informed lens",
    "Humiliation-free responses to behaviour",
    "Boys, masculinity and engagement in the classroom",
    "Building relationships, routines and classroom presence from day one",
    "Training for school-based mentors supporting trainee teachers",
  ];

  const standOutModules = [
    {
      title: "Job interview preparation",
      text: "Interview questions, what headteachers look for, and preparing a strong interview lesson so you stand out.",
    },
    {
      title: "Lesson observation preparation",
      text: "Planning, delivering and reflecting on observed lessons with confidence, with honest feedback from a Teaching and Learning Coach.",
    },
    {
      title: "Tone of voice",
      text: "Using your voice with intention: calm authority, warmth and clarity that children want to listen to.",
    },
    {
      title: "Behaviour management",
      text: "Clear routines, humiliation-free responses and knowing what to do when a child is struggling in front of you.",
    },
    {
      title: "Relationship-led teaching",
      text: "Building trust and mutual respect from day one, especially with boys and harder-to-reach pupils.",
    },
    {
      title: "Pace",
      text: "Keeping lessons moving with purpose, so children stay engaged and learning does not stall.",
    },
  ];

  const staffReflections = [
    "This was one of the most insightful and up-to-date reflections of the world boys are growing up in.",
    "This has opened my eyes and made me reflect deeply on my practice.",
    "The non-humiliation response section was brilliant and actually quite moving.",
    "Very high standard training. Engaging, passionate and highly relevant.",
    "The statistics were powerful and the role play made the strategies easy to apply.",
    "Very informative and extremely relevant to what is happening in society now.",
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F4] text-slate-900">
      <SiteHeader />

      <main className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
        <section className="max-w-4xl">
          <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
            School support
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#12284C] md:text-6xl">
            Training, coaching and behaviour support for schools and teacher
            training.
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-700 md:text-xl md:leading-9">
            Support for schools that want to strengthen classroom practice
            through a practical, relationship-led approach to behaviour,
            engagement and learning.
          </p>

          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
            My work with schools is grounded in current classroom experience,
            psychology-informed thinking and a strong understanding of how adult
            approaches shape children&apos;s behaviour, confidence and engagement.
          </p>

          <div className="mt-7 rounded-[1.6rem] bg-[#12284C] p-6 text-white shadow-sm md:p-8">
            <p className="inline-block border-l-4 border-[#D8B35B] bg-[#F3E7C6] px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#12284C]">
              Specialism: boys &amp; behaviour
            </p>

            <p className="mt-4 max-w-3xl text-xl leading-8 md:text-2xl md:leading-9">
              Understanding boys, masculinity and{" "}
              <span className="text-[#D8B35B]">the why behind behaviour.</span>
            </p>

            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-200 md:text-lg md:leading-8">
              Why boys disengage, how the world they are growing up in shapes
              them, and how adults can respond in ways that build trust and
              mutual respect, drawing on psychology, research and current
              classroom practice.
            </p>
          </div>

          <div className="mt-5 rounded-[1.6rem] border border-[#D8B35B]/40 bg-white p-5 shadow-sm md:p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
              The focus
            </p>

            <p className="mt-3 max-w-3xl text-xl font-semibold leading-8 text-[#12284C] md:text-2xl md:leading-9">
              Behind every behaviour there&apos;s a why. Helping staff and
              trainees understand it, and feel clear about what to do tomorrow
              morning.
            </p>
          </div>

          <div className="mt-7">
            <a
              href="#contact"
              className="inline-flex rounded-full bg-[#12284C] px-6 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-[#0B1B35]"
            >
              Enquire about school support
            </a>
          </div>
        </section>

        <section className="mt-10 max-w-5xl">
          <div className="rounded-[1.7rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-6 md:p-7">
            <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-left">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-[#12284C]/10 shadow-sm sm:h-28 sm:w-28">
                <img
                  src="/hero.jpg"
                  alt="David Dodd"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0">
                <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
                  Delivered by
                </p>

                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#12284C] sm:text-3xl">
                  David Dodd
                </h2>

                <p className="mt-2 text-sm uppercase tracking-[0.14em] text-slate-500 sm:text-[0.95rem]">
                  Current Primary School Teacher · Experienced Teaching and
                  Learning Coach across the North Manchester Primary Federation
                </p>

                <p className="mt-3 text-base leading-7 text-slate-700">
                  BSc (Hons) Psychology · Primary PGCE · QTS · Extensive
                  experience across{" "}
                  <span className="font-semibold text-[#12284C]">
                    KS1 and KS2
                  </span>
                </p>

                <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
                  Experience working within both{" "}
                  <span className="font-semibold text-[#12284C]">
                    mainstream and SEND school environments
                  </span>
                  , alongside wider work supporting staff development, behaviour
                  understanding and relationship-led practice.
                </p>

                <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
                  Integral to the integration of{" "}
                  <span className="font-semibold text-[#12284C]">oracy</span>{" "}
                  across the North Manchester Primary Federation.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="cpd" className="scroll-mt-32 mt-14">
          <div className="rounded-[2rem] border border-[#D8B35B]/30 bg-[#FBFBF9] p-5 shadow-sm md:p-8">
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div className="flex items-center justify-center overflow-hidden rounded-[1.6rem] border border-slate-200 bg-[#1F2946] p-3 shadow-sm">
                <img
                  src="/training-cpd.png"
                  alt="Understanding Behaviour and Masculinity training slide"
                  className="block h-auto max-h-[560px] w-full object-contain"
                />
              </div>

              <div className="rounded-[1.8rem] border border-[#D8B35B]/40 bg-white p-7 shadow-sm md:p-9">
                <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
                  Staff training &amp; CPD
                </p>

                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#12284C] md:text-4xl">
                  Training that strengthens understanding and improves day-to-day
                  classroom practice.
                </h2>

                <p className="mt-5 text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                  CPD sessions are designed to help staff think more clearly
                  about behaviour, relationships, motivation and the wider
                  experiences shaping children in school.
                </p>

                <p className="mt-4 text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                  This is not abstract theory detached from school life. Training
                  can focus directly on practical teaching strategies: how staff
                  give instructions, model learning, build routines, use voice,
                  respond to disruption and create classroom conditions where
                  behaviour and learning improve together.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-[1.8rem] border border-slate-200 bg-white p-7 shadow-sm md:p-8">
                <h3 className="text-2xl font-semibold tracking-tight text-[#12284C] md:text-3xl">
                  CPD can include
                </h3>

                <div className="mt-6 grid gap-3">
                  {trainingAreas.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-slate-200 bg-[#FBFBF9] px-4 py-3 text-sm leading-6 text-slate-700 md:text-base"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.8rem] border border-slate-200 bg-white p-7 shadow-sm md:p-8">
                <h3 className="text-2xl font-semibold tracking-tight text-[#12284C] md:text-3xl">
                  Training topics
                </h3>

                <div className="mt-6 grid gap-3">
                  {trainingTopics.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-slate-200 bg-[#FBFBF9] px-4 py-3 text-sm leading-6 text-slate-700 md:text-base"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="coaching" className="scroll-mt-32 mt-14">
          <div className="rounded-[2rem] bg-[#12284C] p-5 text-white shadow-sm md:p-8">
            <div className="rounded-[1.9rem] border border-white/10 bg-white/10 p-7 shadow-sm md:p-10">
              <p className="text-sm uppercase tracking-[0.18em] text-slate-300">
                Coaching, behaviour support &amp; teacher development
              </p>

              <h2 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight md:text-4xl">
                Sequenced coaching that builds teacher ownership, confidence and
                stronger classroom practice.
              </h2>

              <div className="mt-6 grid gap-5 lg:grid-cols-3">
                <p className="text-base leading-7 text-slate-100 md:text-lg md:leading-8">
                  Coaching is centred on relationship-led teaching. It can
                  support ECTs, developing teachers and more experienced staff
                  who want to strengthen classroom presence, relationships,
                  routines and adult responses.
                </p>

                <p className="text-base leading-7 text-slate-100 md:text-lg md:leading-8">
                  The approach is built around a sequenced coaching model, so
                  staff feel part of the development process rather than simply
                  being told what to do.
                </p>

                <p className="text-base leading-7 text-slate-100 md:text-lg md:leading-8">
                  Coaching also focuses on clear, practical strategies that
                  teachers and support staff can use straight away, so
                  development feels useful, realistic and connected to the
                  classroom.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-[1.8rem] border border-white/15 bg-white p-7 text-slate-900 shadow-sm md:p-8">
                <h3 className="text-2xl font-semibold tracking-tight text-[#12284C] md:text-3xl">
                  Coaching can support
                </h3>

                <div className="mt-6 grid gap-3">
                  {coachingAreas.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-slate-200 bg-[#FBFBF9] px-4 py-3 text-sm leading-6 text-slate-700 md:text-base"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.8rem] border border-white/15 bg-white/10 p-7 text-white shadow-sm md:p-8">
                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  What this can include
                </h3>

                <div className="mt-6 grid gap-3">
                  {coachingSupport.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm leading-6 text-white md:text-base"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="teacher-training"
          className="scroll-mt-32 mt-14 rounded-[2rem] border border-[#D8B35B]/50 bg-white p-7 shadow-sm md:p-10"
        >
          <p className="inline-block border-l-4 border-[#D8B35B] bg-[#F3E7C6] px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#12284C]">
            Universities &amp; initial teacher training
          </p>

          <h2 className="mt-5 max-w-4xl text-3xl leading-tight text-[#12284C] md:text-4xl">
            Preparing trainee teachers to understand{" "}
            <span className="text-[#B08A33]">the why behind behaviour.</span>
          </h2>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
            <div className="space-y-4 text-base leading-7 text-slate-700 md:text-lg md:leading-8">
              <p>
                Sessions for universities, PGCE and School Direct programmes and
                SCITT providers, bringing current classroom practice into
                teacher training.
              </p>
              <p>
                The focus is helping trainees connect psychology, relationships
                and practical strategies, so they feel ready for the moment a
                child is struggling in front of them, not just familiar with the
                behaviour policy.
              </p>
              <p>
                Delivered by a current primary teacher and Teaching and Learning
                Coach with a psychology degree, so trainees hear from someone
                who is in the classroom now.
              </p>
              <a
                href="#contact"
                className="inline-flex rounded-full bg-[#12284C] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0B1B35]"
              >
                Enquire about teacher training sessions
              </a>
            </div>

            <div className="rounded-[1.6rem] bg-[#12284C] p-6 text-white md:p-8">
              <h3 className="text-xl font-medium md:text-2xl">Sessions can include</h3>
              <div className="mt-5 grid gap-3">
                {universitySessions.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm leading-6 md:text-base"
                  >
                    <span className="text-[#D8B35B]">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-[1.6rem] border border-[#D8B35B]/40 bg-[#FBFBF9] p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.18em] text-[#9A7425]">
              Supplementary course for trainee and early-career teachers
            </p>
            <h3 className="mt-3 text-2xl leading-tight text-[#12284C] md:text-3xl">
              Stand out from the crowd.
            </h3>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
              Practical sessions that sit alongside teacher training: preparing
              for job interviews and lesson observations, and building the
              classroom skills that make the biggest difference but are often
              hardest to learn from a textbook.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {standOutModules.map((m) => (
                <div
                  key={m.title}
                  className="rounded-2xl border-t-4 border-[#D8B35B] bg-white p-5 shadow-sm"
                >
                  <p className="text-lg font-medium text-[#12284C]">{m.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-14 rounded-[1.9rem] border border-slate-200 bg-white p-7 shadow-sm md:p-9">
          <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
            How the support differs
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#12284C] md:text-4xl">
            Clear separation between CPD and ongoing staff development.
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-[#FBFBF9] p-5">
              <p className="text-base font-semibold text-[#12284C]">
                Staff training &amp; CPD
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-700 md:text-base">
                Best for whole-staff understanding, inset days, twilight
                sessions and schools that want practical day-to-day teaching
                strategies linked to behaviour, engagement and learning.
              </p>
            </div>

            <div className="rounded-2xl bg-[#12284C] p-5 text-white">
              <p className="text-base font-semibold">
                Coaching &amp; behaviour support
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-100 md:text-base">
                Best for schools that want more targeted support for ECTs,
                developing teachers or experienced staff through sequenced,
                relationship-led coaching that builds ownership, classroom
                confidence and practical strategies staff can use straight away.
              </p>
            </div>
          </div>
        </section>

        <section
          id="reflections"
          className="scroll-mt-32 mt-14 rounded-[1.9rem] border border-[#D8B35B]/30 bg-[#FBFBF9] p-7 shadow-sm md:p-9"
        >
          <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
            Staff reflections
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#12284C] md:text-4xl">
            What staff said after the training
          </h2>

          <div className="mt-8 grid gap-4">
            {staffReflections.map((quote) => (
              <div
                key={quote}
                className="rounded-[1.4rem] border border-slate-200 bg-white p-5 shadow-sm"
              >
                <p className="text-lg italic leading-8 text-slate-800">
                  “{quote}”
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-32 mt-14 rounded-[1.9rem] bg-[#12284C] p-8 text-white shadow-sm md:p-10"
        >
          <p className="text-sm uppercase tracking-[0.18em] text-slate-300">
            Direct contact
          </p>

          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight md:text-4xl">
            If your school is exploring training, coaching or behaviour support,
            I&apos;d be very happy to discuss what might be most useful.
          </h2>

          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-100 md:text-lg md:leading-8">
            Support can be shaped around your context, whether you are looking
            for a one-off staff training session, targeted teacher development,
            behaviour support, or a broader conversation about how children are
            experiencing school.
          </p>

          <div className="mt-6 grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
                Email
              </p>
              <a
                href="mailto:warrendoddeducation@outlook.com"
                className="mt-2 block text-base font-semibold text-white underline underline-offset-4 md:text-lg"
              >
                warrendoddeducation@
                <br />
                outlook.com
              </a>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
                Phone
              </p>
              <a
                href="tel:07404510082"
                className="mt-2 block text-base font-semibold text-white underline underline-offset-4 md:text-lg"
              >
                07404 510082
              </a>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
                WhatsApp
              </p>
              <a
                href="https://wa.me/447404510082"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-full items-center gap-2 break-words text-base font-semibold text-white underline underline-offset-4 md:text-lg"
              >
                <span>Message directly</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}