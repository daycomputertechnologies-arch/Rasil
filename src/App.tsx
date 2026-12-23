import { useRef, useState } from 'react'

const email = 'royaldoc@rasil.com'
const phone = '+263 77 446 5121'
const tel = 'tel:+263774465121'
const address = '6 Chelmsford, Belgravia, Harare, Zimbabwe'

const navigation = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Academies', '#academies'],
  ['Services', '#services'],
  ['Partnerships', '#partnerships'],
]

const icons = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M8 6h10v10',
  chevron: 'm6 9 6 6 6-6',
  pin: 'M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
  mail: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 2 9 6 9-6',
  phone: 'm7 3 3 5-2 2c1.5 2.5 3.5 4.5 6 6l2-2 5 3v3c0 1-1 2-2 2C10 21 3 14 2 5c0-1 1-2 2-2Z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm6 6 12 12M18 6 6 18',
  eye: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Zm13 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
  target: 'M21 12a9 9 0 1 1-9-9m9 2-8 8m3-8h5v5m-6 2a3 3 0 1 1-3-3',
  mountain: 'm2 20 8-15 4 8 2-4 6 11H2Zm5-9 3 2 3-2',
  bank: 'm3 8 9-5 9 5v2H3V8Zm2 2v8m5-8v8m4-8v8m5-8v8M3 18h18v3H3z',
  wallet: 'M19 8V6a2 2 0 0 0-2-2H6a3 3 0 0 0 0 6h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3V7m18 6h-5v4h5',
  building: 'M3 21h18M6 21V4h9v17m0-12h4v12M9 8h3m-3 4h3m-3 4h3',
  shield: 'M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Zm-3-10 2 2 4-4',
  leaf: 'M20 4c-6 0-13 2-13 9a5 5 0 0 0 5 5c7 0 9-7 8-14ZM4 21l10-10',
  briefcase: 'M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm4 0V4h8v3M3 12a22 22 0 0 0 18 0m-9 1v3',
  check: 'm5 12 4 4L19 6',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c5 5 5 15 0 20-5-5-5-15 0-20Z',
}

type IconName = keyof typeof icons

function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>
}

const academies: { name: string; icon: IconName; description: string }[] = [
  { name: 'Mining, Natural Resources & Sustainability Academy', icon: 'mountain', description: 'Build practical skills for responsible resource management and sustainable mining operations.' },
  { name: 'Banking, Finance & Insurance Academy', icon: 'bank', description: 'Develop practical knowledge in banking, financial management and insurance.' },
  { name: 'Credit, Lending & Collateral Management Academy', icon: 'wallet', description: 'Strengthen credit assessment, loan administration and collateral management practices.' },
  { name: 'Property & Facilities Management Academy', icon: 'building', description: 'Build skills in property operations, facilities management and asset stewardship.' },
  { name: 'Corporate Governance & Leadership Academy', icon: 'shield', description: 'Develop teams and leaders equipped to make responsible decisions and strengthen governance.' },
  { name: 'Environmental, Social & Governance (ESG) Academy', icon: 'leaf', description: 'Learn to integrate sustainability and ESG principles into organisational decisions.' },
  { name: 'Business Management & Institutional Development Academy', icon: 'briefcase', description: 'Strengthen management practices and build the capacity of teams and institutions.' },
]

const services = [
  'Corporate training and professional development',
  'Executive and leadership development',
  'Sustainability and ESG training',
  'Mining-sector capacity building',
  'Banking and financial management training',
  'Credit risk and loan administration',
  'Property and asset management training',
  'Institutional consultancy and advisory services',
  'Strategic partnerships and capacity-building programmes',
]

const wrap = 'mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-[7%]'
const heading = 'font-display text-[clamp(2.35rem,4.1vw,4rem)] leading-[1.04] tracking-[-0.035em]'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-sm px-5 py-2.5 text-sm font-semibold transition-colors'

function SectionLabel({ children, light = false }: { children: string; light?: boolean }) {
  return <p className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.19em] ${light ? 'text-gold' : 'text-olive'}`}><span aria-hidden="true" className="h-px w-7 bg-current" />{children}</p>
}

function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#home" className={`inline-flex min-h-11 shrink-0 items-center gap-3 ${dark ? 'text-white' : 'text-pine'}`} aria-label="RASLI home">
      <img src="/rasli-logo.jpeg" alt="RASLI" className="h-16 w-16 shrink-0" />
      <span><span className="block font-display text-[29px] leading-[.92] font-bold tracking-[0.06em]">RASLI</span><span className={`mt-1.5 block text-xs leading-[1.12] font-semibold ${dark ? 'text-[#e2ebe3]' : 'text-[#425750]'}`}>Royal Africa Sustainability<br />&amp; Leadership Institute</span></span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  return (
    <header id="home" tabIndex={-1} className="relative z-10" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-1 focus:left-2 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <div className="bg-pine text-[#f3f4ec]">
        <div className={`${wrap} flex min-h-11 items-center justify-between gap-x-6 text-sm`}>
          <span className="inline-flex items-center gap-2"><Icon name="pin" className="size-4 text-gold" />Harare, Zimbabwe</span>
          <div className="flex items-center gap-6">
            <a href={`mailto:${email}`} className="hidden min-h-11 items-center gap-2 hover:text-gold sm:inline-flex"><Icon name="mail" className="size-4 text-gold" />{email}</a>
            <a href={tel} className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap hover:text-gold"><Icon name="phone" className="size-4 text-gold" />{phone}</a>
          </div>
        </div>
      </div>
      <div className="border-b border-pine/10 bg-paper">
        <div className={`${wrap} flex min-h-[82px] items-center justify-between gap-6`}>
          <Brand />
          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-8">
            {navigation.map(([label, href]) => <a key={href} href={href} className="group relative inline-flex min-h-11 items-center text-sm font-semibold text-pine hover:text-olive">{label}<span className={`absolute inset-x-0 bottom-1 h-0.5 bg-[#ac7b32] ${href === '#home' ? '' : 'scale-x-0 transition-transform group-hover:scale-x-100'}`} /></a>)}
          </nav>
          <a href="#contact" className={`${button} hidden bg-pine text-white hover:bg-[#275747] lg:inline-flex`}>Get in Touch <Icon name="diagonal" className="size-4" /></a>
          <button ref={menuButton} type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} className="grid size-11 cursor-pointer place-items-center rounded-sm border border-pine/20 text-pine lg:hidden"><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
        <nav id="mobile-navigation" hidden={!open} aria-label="Main navigation" className={`${wrap} border-t border-pine/10 py-2 lg:hidden`} onClick={() => setOpen(false)}>
          {[...navigation, ['Get in Touch', '#contact']].map(([label, href]) => <a key={href} href={href} className="flex min-h-11 items-center font-semibold text-pine hover:underline">{label}</a>)}
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const [imageFailed, setImageFailed] = useState(false)
  return (
    <section aria-labelledby="hero-heading" className="relative isolate flex min-h-[600px] items-center overflow-hidden bg-[#173c31] text-white sm:min-h-[590px]">
      {!imageFailed && <img src="/eastern-highlands.png" alt="" fetchPriority="high" onError={() => setImageFailed(true)} className="absolute inset-0 -z-20 size-full object-cover object-[center_42%]" />}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0a251ddd] via-[#0b271f99] to-[#09181022] max-sm:to-[#0b271f99]" />
      <div className={`${wrap} py-24 sm:py-20`}>
        <SectionLabel light>African leadership. Sustainable impact.</SectionLabel>
        <h1 id="hero-heading" className="mt-6 max-w-[850px] font-display text-[clamp(2.75rem,5.7vw,5.125rem)] leading-[0.99] tracking-[-0.04em]">Building Sustainable<br className="hidden sm:block" /> Leaders for<br className="hidden sm:block" /> <em className="text-gold">Africa’s Future.</em></h1>
        <p className="mt-6 max-w-[525px] text-base leading-relaxed text-[#f2f4ed] sm:text-lg">An African-focused institute advancing professional development, leadership excellence and responsible business practices.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#academies" className={`${button} bg-gold text-[#182b21] hover:bg-[#f3d69b]`}>Explore Our Academies <Icon name="arrow" className="size-4" /></a>
          <a href="#about" className={`${button} border border-white/65 bg-[#132d2470] text-white hover:bg-pine`}>About RASLI</a>
        </div>
      </div>
      {!imageFailed && <p className="absolute right-6 bottom-5 flex items-center gap-2 rounded-sm bg-[#112b24e8] px-3 py-2 text-xs font-semibold tracking-wide text-white sm:right-[7%]"><Icon name="pin" className="size-4 text-gold" /> Inspired by Zimbabwe’s Eastern Highlands</p>}
    </section>
  )
}

function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-heading" className="bg-paper py-16 sm:py-20">
      <div className={wrap}>
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Welcome to RASLI</SectionLabel>
          <h2 id="about-heading" className={`${heading} mt-4 text-pine`}>Leadership for a sustainable Africa</h2>
          <p className="mt-5 text-base leading-relaxed text-ink sm:text-lg">Royal Africa Sustainability &amp; Leadership Institute (RASLI) is a professional training and development institution committed to advancing sustainability, strengthening institutions and promoting responsible business practices across Africa.</p>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink">We work with corporations, financial institutions, mining companies, government institutions, universities and development organisations to build the skills Africa’s future leaders need.</p>
        </div>
        <div className="mt-11 grid gap-4 md:grid-cols-2">
          {([
            ['eye', 'Our Vision', 'To become a leading African institution in sustainability education, professional development and transformative leadership.'],
            ['target', 'Our Mission', 'To equip individuals, organisations and institutions with practical knowledge, professional skills and leadership capabilities that promote sustainable economic growth, responsible governance and environmental stewardship.'],
          ] as const).map(([icon, title, copy]) => (
            <article key={title} className="flex items-start gap-5 rounded-sm border border-[#dedbd0] bg-[#f5f1e8] p-6 sm:p-8">
              <span className="grid size-12 shrink-0 place-items-center rounded-sm bg-pine text-gold"><Icon name={icon} /></span>
              <div><h3 className="font-display text-3xl leading-tight text-pine">{title}</h3><p className="mt-2 leading-relaxed text-ink">{copy}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Academies() {
  return (
    <section id="academies" tabIndex={-1} aria-labelledby="academies-heading" className="border-y border-[#dedbd0] bg-[#f1f3eb] py-16 sm:py-20">
      <div className={wrap}>
        <SectionLabel>Our training divisions</SectionLabel>
        <h2 id="academies-heading" className={`${heading} mt-4 text-pine`}>Explore our academies</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink">Seven specialist academies offer practical professional development across key sectors and disciplines.</p>
        <div className="mt-8 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {academies.map(({ name, icon, description }, index) => (
            <details key={name} className="group rounded-sm border border-[#d5ddd1] bg-paper open:border-[#789184]">
              <summary className="flex min-h-32 cursor-pointer list-none items-center gap-4 p-5 text-pine hover:bg-[#eef1e8] [&::-webkit-details-marker]:hidden">
                <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-[#e9eee3]"><Icon name={icon} /></span>
                <span className="flex-1"><span className="mb-1 block text-xs font-bold tracking-widest text-olive">{String(index + 1).padStart(2, '0')}</span><span className="block text-base leading-snug font-semibold">{name}</span></span>
                <Icon name="chevron" className="size-4 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="border-t border-[#dedbd0] px-5 pt-4 pb-3">
                <p className="text-sm leading-relaxed text-ink">{description}</p>
                <a href={`mailto:${email}?subject=${encodeURIComponent(`RASLI enquiry: ${name}`)}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-pine hover:underline">Enquire about this academy <Icon name="diagonal" className="size-4 shrink-0" /></a>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" tabIndex={-1} aria-labelledby="services-heading" className="bg-paper py-16 sm:py-20">
      <div className={`${wrap} grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
        <div>
          <SectionLabel>What we do</SectionLabel>
          <h2 id="services-heading" className={`${heading} mt-4 text-pine`}>Training and advisory services</h2>
          <p className="mt-5 max-w-md leading-relaxed text-ink">We help individuals, teams and institutions develop the skills to lead and operate responsibly.</p>
          <a href={`mailto:${email}?subject=RASLI%20training%20enquiry`} className={`${button} mt-6 bg-pine text-white hover:bg-[#275747]`}>Discuss your training needs <Icon name="arrow" className="size-4" /></a>
        </div>
        <ul className="border-t border-[#dedbd0]">
          {services.map(service => <li key={service} className="flex min-h-[51px] items-center gap-3 border-b border-[#dedbd0] py-2 text-sm font-semibold text-pine"><Icon name="check" className="size-4 shrink-0 text-olive" />{service}</li>)}
        </ul>
      </div>
    </section>
  )
}

function Partnerships() {
  return (
    <section id="partnerships" tabIndex={-1} aria-labelledby="partnerships-heading" className="relative isolate overflow-hidden bg-pine py-16 text-white sm:py-20">
      <svg aria-hidden="true" viewBox="0 0 550 330" className="absolute right-0 bottom-0 -z-10 hidden h-full w-[55%] text-gold/20 lg:block" preserveAspectRatio="xMaxYMid slice">
        {Array.from({ length: 12 }, (_, index) => <path key={index} d={`M ${30 + index * 14} 365 Q ${128 + index * 21} ${64 - index * 8} 560 ${48 + index * 18}`} fill="none" stroke="currentColor" />)}
      </svg>
      <div className={wrap}>
        <SectionLabel light>Our partnerships</SectionLabel>
        <h2 id="partnerships-heading" className={`${heading} mt-4`}>Working together for <em className="text-gold">Africa’s future</em></h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-[#e2ebe3]">RASLI seeks strategic partnerships with universities, financial institutions, mining companies, government institutions, international development organisations and the private sector. We believe collaboration is essential to building sustainable institutions and developing Africa’s future leaders.</p>
        <a href={`mailto:${email}?subject=RASLI%20partnership%20enquiry`} className={`${button} mt-7 bg-gold text-[#182b21] hover:bg-[#f3d69b]`}>Become a partner <Icon name="diagonal" className="size-4" /></a>
      </div>
    </section>
  )
}

function Contact() {
  const contact: { title: string; icon: IconName; links: [string, string][] }[] = [
    { title: 'Head office', icon: 'pin', links: [['https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address), address]] },
    { title: 'Email', icon: 'mail', links: [[`mailto:${email}`, email]] },
    { title: 'Telephone', icon: 'phone', links: [[tel, phone]] },
    { title: 'Websites', icon: 'globe', links: [['https://www.rasli.co.zw', 'www.rasli.co.zw'], ['https://www.rasli.com', 'www.rasli.com']] },
  ]
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-heading" className="bg-paper py-16 sm:py-20">
      <div className={wrap}>
        <SectionLabel>Contact us</SectionLabel>
        <h2 id="contact-heading" className={`${heading} mt-4 text-pine`}>Get in touch</h2>
        <p className="mt-4 max-w-xl leading-relaxed text-ink">Contact the Royal Africa Sustainability &amp; Leadership Institute about training, partnerships or general enquiries.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {contact.map(({ title, icon, links }) => <div key={title} className="rounded-sm border border-[#dedbd0] bg-[#f5f1e8] p-5">
            <Icon name={icon} className="size-5 text-olive" />
            <h3 className="mt-3 font-semibold text-pine">{title}</h3>
            {links.map(([href, label]) => <a href={href} key={href} className="flex min-h-11 items-center py-1.5 text-sm leading-relaxed break-words text-ink underline underline-offset-4 hover:text-pine">{label}</a>)}
          </div>)}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#102b23] text-[#e2ebe3]">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-5 py-7`}>
        <Brand dark />
        <p className="text-sm leading-relaxed">© {new Date().getFullYear()} Royal Africa Sustainability &amp; Leadership Institute.<br className="hidden sm:block" /> Registered company in Zimbabwe. Registration certificate available on request.</p>
        <a href="#home" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold hover:underline">Back to top <Icon name="diagonal" className="size-4" /></a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Academies />
        <Services />
        <Partnerships />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
