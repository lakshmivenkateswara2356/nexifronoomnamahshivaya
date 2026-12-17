import type { Metadata } from 'next';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  Check,
  ClipboardCheck,
  Code2,
  Download,
  FileText,
  GraduationCap,
  Handshake,
  Layers3,
  LibraryBig,
  Users,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';

export const metadata: Metadata = {
  title: 'Career Training & Internship Program',
  description:
    'Explore Nexiquill\'s 2026 industry-ready training and internship program for students and partner colleges.',
};

const enrollmentUrl = 'https://rzp.io/rzp/VqcLyBM';

const learningJourney = [
  ['01', 'Registration & orientation', 'Receive program information, understand expectations, and align learning goals.'],
  ['02', 'Foundation training', 'Review essential concepts and practise the fundamentals before progressing.'],
  ['03', 'Applied learning', 'Use guided exercises and course materials to solve practical problems.'],
  ['04', 'Internship exposure', 'Work on assigned project tasks, document progress, and respond to feedback.'],
  ['05', 'Performance review', 'Training work and professional conduct inform the final individual review.'],
];

const curriculum = [
  {
    icon: Code2,
    title: 'Technical foundations',
    text: 'Problem decomposition, programming fundamentals, debugging, data handling, and application structure.',
  },
  {
    icon: Layers3,
    title: 'Application development',
    text: 'An introduction to interfaces, backend services, databases, APIs, and small feature development.',
  },
  {
    icon: BadgeCheck,
    title: 'Professional practices',
    text: 'Version control, readable code, testing fundamentals, documentation, and responsible tool use.',
  },
  {
    icon: Users,
    title: 'Workplace readiness',
    text: 'Planning, progress updates, teamwork, clear communication, and constructive response to feedback.',
  },
];

export default function CareerTrainingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero-band overflow-hidden py-16 text-[#f6f7f1] sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
            <div>
              <p className="eyebrow"><span className="eyebrow-dot" /> COLLEGE PARTNERSHIP / 2026</p>
              <h1 className="mt-7 max-w-4xl text-4xl font-semibold leading-[1.03] tracking-tight sm:text-6xl lg:text-[4.25rem]">
                Learn. Practise. Intern. <span className="text-[#d8f078]">Progress.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
                An industry-ready training and internship pathway designed to connect academic learning with practical technology work and workplace habits.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={enrollmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#d8f078] px-5 py-3 text-sm font-semibold text-[#20251f] transition-colors hover:bg-[#e6fb9a]"
                >
                  Enroll now — ₹499 <ArrowRight size={16} />
                </a>
                <a href="#program-overview" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10">
                  Explore the program
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#d8f078]/10 blur-3xl" />
              <div className="relative rounded-lg border border-white/10 bg-[#f6f7f1] p-6 text-[#20251f] shadow-[0_32px_100px_-42px_rgba(0,0,0,0.8)] sm:p-8">
                <div className="flex items-center justify-between border-b border-[#20251f]/10 pb-5">
                  <span className="grid h-12 w-12 place-items-center rounded-md bg-[#20251f] text-[#d8f078]">
                    <GraduationCap size={22} />
                  </span>
                  <span className="rounded-full bg-[#e9ecdf] px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-[#536e3a]">2026 BATCH</span>
                </div>
                <div className="mt-7 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#687064]">Participation fee</p>
                    <p className="mt-2 text-4xl font-semibold tracking-tight">₹499</p>
                    <p className="mt-1 text-xs text-[#687064]">Per participant</p>
                  </div>
                  <div className="border-l border-[#20251f]/10 pl-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#687064]">Commences</p>
                    <p className="mt-2 text-2xl font-semibold leading-tight">28 Dec 2026</p>
                    <p className="mt-1 text-xs text-[#687064]">Next scheduled batch</p>
                  </div>
                </div>
                <div className="mt-7 rounded-md bg-[#20251f] p-5 text-white">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#d8f078]">PROGRAM FORMAT</p>
                  <p className="mt-2 text-lg font-semibold">Training + learning resources + internship exposure</p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section className="py-16 sm:py-20" id="program-overview">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
              <div>
                <p className="section-kicker">PROGRAM OVERVIEW</p>
                <h2 className="section-title">From classroom knowledge to professional practice.</h2>
              </div>
              <div className="grid gap-5 sm:grid-cols-3">
                {[
                  [GraduationCap, 'Purpose', 'Translate classroom concepts into practical understanding and work-ready confidence.'],
                  [LibraryBig, 'What is included', 'Training, course materials, guided exercises, and internship exposure, where applicable.'],
                  [BriefcaseBusiness, 'What you can build', 'Technical fundamentals, problem-solving habits, communication skills, and practical work samples.'],
                ].map(([Icon, title, text]) => {
                  const CardIcon = Icon as typeof GraduationCap;
                  return (
                    <article key={title as string} className="rounded-lg border border-[#20251f]/10 bg-white p-6">
                      <CardIcon size={20} className="text-[#536e3a]" />
                      <h3 className="mt-5 text-base font-semibold">{title as string}</h3>
                      <p className="mt-3 text-sm leading-6 text-[#687064]">{text as string}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>

        <section className="border-y border-[#20251f]/10 bg-[#e9ecdf] py-16 sm:py-20">
          <Container>
            <div className="max-w-2xl">
              <p className="section-kicker">THE LEARNING JOURNEY</p>
              <h2 className="section-title">A practical, phase-based pathway.</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#687064]">The final schedule, session timings, and delivery mode will be confirmed before enrollment.</p>
            </div>
            <div className="mt-10 divide-y divide-[#20251f]/15 border-y border-[#20251f]/15">
              {learningJourney.map(([number, title, text]) => (
                <article key={number} className="grid gap-3 py-6 sm:grid-cols-[80px_0.7fr_1.3fr] sm:items-start sm:gap-6">
                  <span className="text-xs font-semibold tracking-[0.12em] text-[#738064]">{number} / 05</span>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="text-sm leading-7 text-[#687064]">{text}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="py-16 sm:py-20" id="curriculum">
          <Container>
            <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
              <div>
                <p className="section-kicker">TRAINING & CURRICULUM</p>
                <h2 className="section-title">Understand the work. Apply the concepts.</h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-[#687064]">The curriculum framework is illustrative and final tracks and syllabi will be confirmed with partner institutions.</p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {curriculum.map(({ icon: Icon, title, text }) => (
                  <article key={title} className="rounded-lg border border-[#20251f]/10 bg-white p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-md bg-[#e9ecdf] text-[#536e3a]"><Icon size={20} /></span>
                    <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#687064]">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="py-16 sm:py-20">
          <Container>
            <div className="grid overflow-hidden rounded-lg border border-[#20251f]/10 lg:grid-cols-2">
              <article className="p-7 sm:p-10">
                <span className="grid h-11 w-11 place-items-center rounded-md bg-[#e9ecdf] text-[#536e3a]"><LibraryBig size={20} /></span>
                <p className="mt-7 text-xs font-semibold tracking-[0.14em] text-[#738064]">COURSE MATERIALS</p>
                <h2 className="mt-3 text-2xl font-semibold">Practice beyond the classroom.</h2>
                <p className="mt-4 text-sm leading-7 text-[#687064]">Topic notes, reference guides, worked examples, and practice exercises are intended to support revision and independent assignments.</p>
                <ul className="mt-6 space-y-3 text-sm text-[#596253]">
                  {['Review before attempting', 'Complete work independently', 'Record questions and feedback', 'Submit practical evidence'].map((item) => (
                    <li key={item} className="flex items-center gap-2.5"><Check size={15} className="text-[#6d874e]" />{item}</li>
                  ))}
                </ul>
              </article>
              <article className="border-t border-[#20251f]/10 bg-[#20251f] p-7 text-[#f6f7f1] sm:p-10 lg:border-l lg:border-t-0">
                <span className="grid h-11 w-11 place-items-center rounded-md bg-white/10 text-[#d8f078]"><BriefcaseBusiness size={20} /></span>
                <p className="mt-7 text-xs font-semibold tracking-[0.14em] text-[#d8f078]">INTERNSHIP EXPOSURE</p>
                <h2 className="mt-3 text-2xl font-semibold">Build workplace habits.</h2>
                <p className="mt-4 text-sm leading-7 text-white/60">Participants can progress through assigned tasks, from understanding requirements and planning work to implementation, testing, and review.</p>
                <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-white/70">
                  {['Understand', 'Clarify', 'Plan & execute', 'Test & submit'].map((item) => (
                    <div key={item} className="rounded-md border border-white/10 px-4 py-3">{item}</div>
                  ))}
                </div>
              </article>
            </div>
          </Container>
        </section>

        <section className="bg-[#20251f] py-16 text-[#f6f7f1] sm:py-20">
          <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#d8f078]">PERFORMANCE & CAREER PATHWAY</p>
              <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight sm:text-4xl">Performance creates an opportunity. Employment is not guaranteed.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
                <ClipboardCheck size={20} className="text-[#d8f078]" />
                <h3 className="mt-5 font-semibold">How performance may be assessed</h3>
                <p className="mt-3 text-sm leading-6 text-white/60">Technical understanding, work quality, consistency, communication, learning, and professional conduct.</p>
              </article>
              <article className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
                <Building2 size={20} className="text-[#d8f078]" />
                <h3 className="mt-5 font-semibold">Potential next step</h3>
                <p className="mt-3 text-sm leading-6 text-white/60">High-performing candidates may be considered for further evaluation, subject to available roles and company hiring requirements.</p>
              </article>
            </div>
          </Container>
        </section>

        <section className="py-16 sm:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
              <div>
                <p className="section-kicker">INSTITUTIONAL PARTNERSHIP</p>
                <h2 className="section-title">An exclusive collaboration for 2–4 colleges.</h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-[#687064]">Partner institutions can help interested students connect academic learning with structured training and internship exposure.</p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  [Handshake, 'College coordination', 'Nominate a point of contact, communicate accurately, and align participation with academic commitments.'],
                  [Building2, 'Nexiquill delivery', 'Share program structure, training resources, internship coordination, and the performance review pathway.'],
                  [Users, 'Student experience', 'Support a clear understanding of eligibility, delivery terms, expectations, and authorized enrollment.'],
                  [BadgeCheck, 'Written onboarding', 'Confirm batch size, responsibilities, schedule, delivery mode, and scope before collecting fees or commencing activities.'],
                ].map(([Icon, title, text]) => {
                  const CardIcon = Icon as typeof Handshake;
                  return (
                    <article key={title as string} className="rounded-lg border border-[#20251f]/10 bg-[#e9ecdf] p-6">
                      <CardIcon size={20} className="text-[#536e3a]" />
                      <h3 className="mt-5 font-semibold">{title as string}</h3>
                      <p className="mt-3 text-sm leading-6 text-[#687064]">{text as string}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>

        <section className="pb-10">
          <Container>
            <div className="grid gap-5 lg:grid-cols-2">
              {[
                {
                  title: 'Detailed program prospectus',
                  text: 'Review the complete program structure, curriculum, internship pathway, partnership terms, and enrollment details.',
                  file: '/NexiQuill_Detailed_Program_Prospectus.pdf',
                },
                {
                  title: 'Training & internship brochure',
                  text: 'View a concise overview of the participant benefits, batch details, institutional partnership, and next steps.',
                  file: '/NexiQuill_Training_Internship_Brochure.pdf',
                },
              ].map((document) => (
                <article key={document.title} className="flex flex-col gap-6 rounded-lg border border-[#20251f]/10 bg-[#e9ecdf] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-white text-[#536e3a]">
                      <FileText size={20} />
                    </span>
                    <div>
                      <h2 className="text-lg font-semibold">{document.title}</h2>
                      <p className="mt-2 max-w-md text-sm leading-6 text-[#687064]">{document.text}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <a
                      href={document.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-md border border-[#20251f]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#20251f]"
                    >
                      View
                    </a>
                    <a
                      href={document.file}
                      download
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#20251f] px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      <Download size={15} /> PDF
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="pb-16 sm:pb-20">
          <Container>
            <div className="rounded-lg border border-[#20251f]/10 bg-white p-7 sm:p-10">
              <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#738064]">ENROLLMENT & NEXT STEPS</p>
                  <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight">Interested in the next 2026 batch?</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-[#687064]">
                    Students should enquire through their college coordinator or an authorized Nexiquill representative. Final syllabus, schedule, fees, and arrangements must be confirmed before enrollment.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
                  <a
                    href={enrollmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#20251f] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#394136]"
                  >
                    Enroll for ₹499 <ArrowUpRight size={15} />
                  </a>
                  <a href="/contact" className="inline-flex items-center justify-center gap-2 rounded-md border border-[#20251f]/15 px-5 py-3 text-sm font-semibold text-[#20251f] transition-colors hover:bg-[#f6f7f1]">
                    Ask a question
                  </a>
                </div>
              </div>
              <p className="mt-7 border-t border-[#20251f]/10 pt-5 text-xs leading-5 text-[#7a8375]">
                Final duration, delivery mode, course tracks, assessment criteria, internship arrangements, cancellation and refund terms, and official contact details must be confirmed before registration. This program does not constitute an employment offer.
              </p>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
