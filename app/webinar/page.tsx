import type { Metadata } from 'next';
import { ArrowUpRight, BadgeCheck, BriefcaseBusiness, Building2, MessageCircle, ShieldCheck, Users } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';

export const metadata: Metadata = {
  title: 'Free Webinar',
  description: 'Join a free Nexiquill webinar for interview guidance, fake application awareness, internships, and job opportunities.',
};

const whatsappChannelUrl = 'https://whatsapp.com/channel/0029Vb9DougEgGfPpQnNb305';

export default function WebinarPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero-band overflow-hidden py-16 text-[#f6f7f1] sm:py-24">
          <Container className="relative grid gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
            <div className="relative z-10">
              <p className="eyebrow"><span className="eyebrow-dot" /> FREE CAREER WEBINAR</p>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
                Prepare smarter. Apply safely. Build the career your skills deserve.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">
                Join our free webinar for practical guidance on interviews, identifying fake interview applications, and finding internship or job opportunities that match your skill set.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={whatsappChannelUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d8f078] px-5 py-3 text-sm font-semibold text-[#20251f] transition-colors hover:bg-[#e6fb9a]"
                >
                  Join the WhatsApp channel <ArrowUpRight size={16} />
                </a>
                <a
                  href="#what-youll-learn"
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  See webinar topics
                </a>
              </div>
            </div>

            <div className="relative rounded-lg border border-white/10 bg-[#f6f7f1] p-5 text-[#20251f] shadow-[0_28px_80px_-36px_rgba(0,0,0,0.75)] sm:p-7">
              <div className="flex items-center justify-between border-b border-[#20251f]/10 pb-5">
                <span className="grid h-11 w-11 place-items-center rounded-md bg-[#e9ecdf] text-[#536e3a]">
                  <MessageCircle size={21} />
                </span>
                <span className="rounded-full bg-[#e9ecdf] px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-[#536e3a]">FREE ENTRY</span>
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#687064]">Official webinar updates</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">Get the webinar link and latest vacancies</h2>
              <p className="mt-4 text-sm leading-6 text-[#687064]">
                Follow Nexiquill Private Limited&apos;s official WhatsApp channel to receive the webinar link and career updates.
              </p>
              <a
                href={whatsappChannelUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-[#20251f] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#394136]"
              >
                Open official WhatsApp channel <ArrowUpRight size={15} />
              </a>
            </div>
          </Container>
        </section>

        <section className="py-14 sm:py-20" id="what-youll-learn">
          <Container>
            <div className="max-w-2xl">
              <p className="section-kicker">WHAT YOU WILL LEARN</p>
              <h2 className="section-title">Clear guidance for your next career move.</h2>
            </div>
            <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Users,
                  title: 'Interview preparation',
                  text: 'Learn how to present your skills clearly, answer with confidence, and prepare for common interview situations.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Avoid fake applications',
                  text: 'Understand warning signs of suspicious interview requests and how to verify opportunities before sharing information.',
                },
                {
                  icon: BriefcaseBusiness,
                  title: 'Find real opportunities',
                  text: 'Get practical direction for discovering internships and jobs based on your skills, interests, and career goals.',
                },
                {
                  icon: BadgeCheck,
                  title: 'Choose the right roles',
                  text: 'Learn how to assess role requirements and build a focused application strategy instead of applying everywhere.',
                },
              ].map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-lg border border-[#20251f]/10 bg-white p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-md bg-[#e9ecdf] text-[#536e3a]">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-[#20251f]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#687064]">{text}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-[#e9ecdf] py-14 sm:py-20">
          <Container className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <div>
              <p className="section-kicker">COMPANIES & OPPORTUNITIES</p>
              <h2 className="section-title">Learn from a growing career network.</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-[#687064]">
                Join the official channel for webinar announcements and opportunities shared by the Nexiquill career network.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ['Volna Technologies', 'Technology roles and skill-based opportunities'],
                ['Nexiquill Private Limited', 'Learning, projects, internships, and career guidance'],
                ['Partner companies', 'Additional verified partners announced through our official channel'],
              ].map(([name, text]) => (
                <article key={name} className="rounded-lg border border-[#20251f]/10 bg-white p-6">
                  <Building2 size={20} className="text-[#536e3a]" />
                  <h3 className="mt-5 text-base font-semibold text-[#20251f]">{name}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#687064]">{text}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="py-14 sm:py-16">
          <Container>
            <div className="flex flex-col gap-6 rounded-lg bg-[#20251f] p-7 text-[#f6f7f1] sm:p-10 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#d8f078]">FREE WEBINAR</p>
                <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Get the webinar link and vacancy updates.</h2>
                <p className="mt-2 max-w-xl text-sm text-white/60">
                  Join the official Nexiquill Private Limited WhatsApp channel to stay updated.
                </p>
              </div>
              <a
                href={whatsappChannelUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#d8f078] px-5 py-3 text-sm font-semibold text-[#20251f] transition-colors hover:bg-[#e6fb9a]"
              >
                Join the channel <ArrowUpRight size={15} />
              </a>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
