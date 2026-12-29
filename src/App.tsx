import { useId, useState } from 'react'
import * as Accordion from '@radix-ui/react-accordion'
import * as Dialog from '@radix-ui/react-dialog'
import {
  Check,
  Hammer,
  HardHat,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  Ruler,
  X,
} from 'lucide-react'

const images = {
  house: '/images/mj-house-front.png',
  kitchen: '/images/mj-kitchen-front.png',
  living: '/images/mj-living-front.png',
}

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
]

const services = [
  {
    title: 'New Homes & Building',
    label: 'Build your next chapter',
    details: ['New home construction', 'Workmanship & finishing'],
    text: 'From the first conversation to the finishing details, we focus on strong, neat and professional construction. Tell us what you want to build, and let’s define the way forward.',
    image: images.house,
    alt: 'Front view of a contemporary double-storey home with black gables and a wide glazed façade',
  },
  {
    title: 'Renovations & Improvements',
    label: 'Make more of your space',
    details: ['Home alterations', 'Interior improvements'],
    text: 'Rethink an existing home with considered alterations and careful finishing. We work around your requirements to create practical spaces with attention to the details that matter.',
    image: images.kitchen,
    alt: 'Straight-on view of a grey kitchen island with timber stairs and large-format tiled flooring',
  },
  {
    title: 'Prefab & Precast Solutions',
    label: 'Explore your building options',
    details: ['Prefab houses', 'Deck & precast options'],
    text: 'Discuss prefab and deck/precast house options alongside other construction requirements. The right approach depends on your site, budget and agreed project scope.',
    image: null,
    alt: '',
  },
]

const commitments = [
  [
    'Quality workmanship',
    'Strong, neat and professional construction, with care at every stage.',
  ],
  [
    'Complete building solutions',
    'New homes, renovations, prefab and deck/precast houses, and other construction projects.',
  ],
  [
    'Options for your budget',
    'Different budgets considered, with flexible payment arrangements where applicable.',
  ],
  [
    'Clear agreements & pricing',
    'Project scope, payment terms and responsibilities can be documented before construction starts.',
  ],
  [
    'Professional communication',
    'We keep you informed of progress throughout your project.',
  ],
  [
    'Attention to detail',
    'Proper finishing and work carried out according to the agreed requirements.',
  ],
]

const steps = [
  {
    title: 'Tell us your vision',
    detail: 'Your plans, priorities and budget',
    text: 'Share your plans, location, priorities and budget. We start by understanding what you want to achieve.',
    icon: MessageCircle,
  },
  {
    title: 'Agree on the details',
    detail: 'A shared understanding before work starts',
    text: 'Discuss the scope, pricing, responsibilities and payment arrangements so everyone understands the proposed work.',
    icon: Ruler,
  },
  {
    title: 'Build with care',
    detail: 'Progress updates and careful finishing',
    text: 'Follow progress through clear communication, with attention to workmanship and the agreed finishing requirements.',
    icon: HardHat,
  },
]

const projects = [
  {
    title: 'A striking first impression',
    label: 'House exterior',
    image: images.house,
    alt: services[0].alt,
    description:
      'A contemporary façade with twin gables, dark-framed glazing and a generous connection to the garden.',
  },
  {
    title: 'Space to come together',
    label: 'Kitchen & open-plan spaces',
    image: images.kitchen,
    alt: services[1].alt,
    description:
      'An open-plan interior with a central kitchen island, timber staircase and continuous tiled floor.',
  },
  {
    title: 'The details that finish a home',
    label: 'Interior finishes',
    image: images.living,
    alt: 'Front view of an unfurnished living space with a marble-look feature wall and timber wall panels',
    description:
      'Large-format flooring, a marble-look feature wall and timber detailing bring the completed space together.',
  },
]

const faqs = [
  [
    'What building services do you offer?',
    'MJ Construction offers new homes, renovations, prefab and deck/precast houses, and other construction projects. Your requirements help define the services included in the agreed scope.',
  ],
  [
    'Which areas do you serve?',
    'We serve clients around Pretoria, Centurion and surrounding areas. Share your project location when you enquire so availability can be confirmed.',
  ],
  [
    'Can you work with my budget?',
    'We consider different budgets and can discuss suitable options for your requirements. Flexible payment arrangements may be available where applicable; the terms need to be agreed for your project.',
  ],
  [
    'How are pricing and payment terms agreed?',
    'Project scope, pricing, payment terms and responsibilities can be documented before construction starts. Ask for clarity on what is included and how any changes will be handled.',
  ],
  [
    'How long will my project take?',
    'Timing depends on the site, project size, scope, materials and any required approvals. Share your target dates so a suitable schedule can be discussed.',
  ],
  [
    'What should I prepare for an enquiry?',
    'Your location, a short description of the work, any available plans or photos, an indicative budget and your preferred timing are useful starting points.',
  ],
]

function Brand({ large = false }: { large?: boolean }) {
  return (
    <a
      className={large ? 'mj-footer-brand' : 'wordmark mj-wordmark'}
      href="#home"
      aria-label="MJ Construction home"
    >
      <img
        className="mj-brand-logo"
        src="/images/mj-logo-transparent.png"
        width={1536}
        height={1024}
        alt=""
      />
      <span className="mj-brand-copy">
        <strong>{large ? 'CONSTRUCTION' : 'MJ CONSTRUCTION'}</strong>
        <small>
          {large ? 'YOUR PROJECT, OUR COMMITMENT.' : 'BUILDING WITH CARE'}
        </small>
      </span>
    </a>
  )
}

function ContactActions() {
  return (
    <div className="mj-contact-actions">
      <a
        className="mj-contact-button mj-contact-whatsapp"
        href="https://wa.me/27759692751"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MJ Construction on WhatsApp"
        title="WhatsApp"
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.7a8.5 8.5 0 1 1 16.1-4.2Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="m8.1 7.2 1.2 2.5-.9 1.1c.7 1.5 1.8 2.6 3.4 3.3l1.1-1 2.6 1.2c.2.1.3.4.2.7-.4 1.4-1.4 1.9-2.8 1.6-3.5-.8-6.6-3.9-7.1-7.1-.2-1.3.4-2.3 1.5-2.6.4-.1.6 0 .8.3Z"
            fill="currentColor"
            transform="translate(1 0)"
          />
        </svg>
      </a>
      <a
        className="mj-contact-button mj-contact-call"
        href="tel:+27759692751"
        aria-label="Call MJ Construction on 075 969 2751"
        title="Call us"
      >
        <Phone size={23} strokeWidth={1.8} aria-hidden="true" />
      </a>
      <a
        className="mj-contact-button"
        href="https://www.tiktok.com/@mj.construction0"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View MJ Construction on TikTok"
        title="TikTok"
        style={{ isolation: 'isolate' }}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M14 2h3c.2 2.4 1.6 3.8 4 4.1v3.1a9 9 0 0 1-4-1.3V16a6 6 0 1 1-6-6h.8v3.2A2.8 2.8 0 1 0 14 16Z"
            fill="#25f4ee"
            transform="translate(-.7 .6)"
          />
          <path
            d="M14 2h3c.2 2.4 1.6 3.8 4 4.1v3.1a9 9 0 0 1-4-1.3V16a6 6 0 1 1-6-6h.8v3.2A2.8 2.8 0 1 0 14 16Z"
            fill="#fe2c55"
            transform="translate(.7 -.3)"
          />
          <path
            d="M14 2h3c.2 2.4 1.6 3.8 4 4.1v3.1a9 9 0 0 1-4-1.3V16a6 6 0 1 1-6-6h.8v3.2A2.8 2.8 0 1 0 14 16Z"
            fill="white"
          />
        </svg>
      </a>
    </div>
  )
}

function QuoteButton({
  className = 'pill',
  label = 'Request a Quote',
}: {
  className?: string
  label?: string
}) {
  const formId = useId()
  const phonePattern = String.raw`\+?\(?(?:[0-9][\s\(\)\.\-]*){7,15}`
  const [details, setDetails] = useState({
    fullName: '',
    phone: '',
    whatsapp: '',
    location: '',
  })
  const [sameAsPhone, setSameAsPhone] = useState(true)
  const whatsappNumber = sameAsPhone ? details.phone : details.whatsapp
  const message = `Hello MJ Construction, I would like to enquire about a project.\n\nFull name: ${details.fullName.trim()}\nPhone: ${details.phone.trim()}\nWhatsApp: ${whatsappNumber.trim()}\nLocation: ${details.location.trim()}`

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button type="button" className={className}>
          {label}
          <Plus size={16} aria-hidden="true" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="consultation-dialog mj-enquiry-modal">
          <Dialog.Close
            className="icon-button dialog-close"
            aria-label="Close enquiry"
          >
            <X size={22} />
          </Dialog.Close>
          <p className="dialog-eyebrow">MJ Construction · Project enquiry</p>
          <Dialog.Title>Tell us about your project.</Dialog.Title>
          <Dialog.Description>
            Share your contact details and location to start your enquiry.
          </Dialog.Description>
          <form
            className="mj-enquiry-form"
            action="https://wa.me/27759692751"
            method="get"
            target="_blank"
            rel="noopener noreferrer"
          >
            <input type="hidden" name="text" value={message} />
            <div className="mj-form-field">
              <label htmlFor={`${formId}-name`}>
                Full name <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${formId}-name`}
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                required
                minLength={2}
                maxLength={100}
                pattern=".*\S.*"
                value={details.fullName}
                onChange={(event) =>
                  setDetails({ ...details, fullName: event.target.value })
                }
              />
            </div>
            <div className="mj-form-field">
              <label htmlFor={`${formId}-phone`}>
                Phone number <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${formId}-phone`}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="e.g. 075 123 4567"
                required
                pattern={phonePattern}
                title="Enter 7–15 digits. Spaces, brackets, hyphens and a leading plus sign are allowed."
                maxLength={32}
                value={details.phone}
                onChange={(event) =>
                  setDetails({ ...details, phone: event.target.value })
                }
              />
            </div>
            <div className="mj-form-field">
              <label htmlFor={`${formId}-whatsapp`}>
                WhatsApp number <span aria-hidden="true">*</span>
              </label>
              <label className="mj-same-number" htmlFor={`${formId}-same`}>
                <input
                  id={`${formId}-same`}
                  type="checkbox"
                  checked={sameAsPhone}
                  onChange={(event) => setSameAsPhone(event.target.checked)}
                />
                Same as phone number
              </label>
              <input
                id={`${formId}-whatsapp`}
                type="tel"
                inputMode="tel"
                autoComplete="off"
                placeholder={
                  sameAsPhone
                    ? 'Uses your phone number above'
                    : 'Your WhatsApp number'
                }
                required={!sameAsPhone}
                disabled={sameAsPhone}
                pattern={phonePattern}
                title="Enter 7–15 digits. Spaces, brackets, hyphens and a leading plus sign are allowed."
                maxLength={32}
                value={whatsappNumber}
                onChange={(event) =>
                  setDetails({ ...details, whatsapp: event.target.value })
                }
              />
            </div>
            <div className="mj-form-field">
              <label htmlFor={`${formId}-location`}>
                Project location <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${formId}-location`}
                type="text"
                autoComplete="address-level2"
                placeholder="Suburb or town, e.g. Centurion"
                required
                minLength={2}
                maxLength={160}
                pattern=".*\S.*"
                value={details.location}
                onChange={(event) =>
                  setDetails({ ...details, location: event.target.value })
                }
              />
            </div>
            <p className="mj-form-note" id={`${formId}-handoff`}>
              Opens WhatsApp with your details. Send the message there to
              complete your enquiry.
            </p>
            <button
              type="submit"
              className="pill mj-form-submit"
              aria-describedby={`${formId}-handoff`}
            >
              Continue on WhatsApp
              <MessageCircle size={18} aria-hidden="true" />
            </button>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <section className="hero mj-hero" id="home" aria-labelledby="hero-heading">
      <img
        className="hero-image"
        src={images.house}
        width={1672}
        height={941}
        alt={services[0].alt}
        fetchPriority="high"
      />
      <div className="hero-shade" />
      <header className="site-header">
        <Brand />
        <nav className="desktop-navigation" aria-label="Main navigation">
          {navigation.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
          <a href="#contact">Contact</a>
        </nav>
        <div className="mj-header-quote">
          <QuoteButton className="pill header-cta" />
        </div>
        <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <Dialog.Trigger asChild>
            <button className="menu-button" aria-label="Open navigation">
              <Menu size={24} />
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="dialog-overlay" />
            <Dialog.Content className="mobile-menu">
              <Dialog.Title className="sr-only">
                MJ Construction navigation
              </Dialog.Title>
              <Dialog.Description className="sr-only">
                Explore the website sections.
              </Dialog.Description>
              <div className="mobile-menu-header">
                <Dialog.Close asChild>
                  <a
                    className="mj-mobile-brand"
                    href="#home"
                    aria-label="MJ Construction home"
                  >
                    MJ CONSTRUCTION
                  </a>
                </Dialog.Close>
                <Dialog.Close
                  className="icon-button"
                  aria-label="Close navigation"
                >
                  <X size={24} />
                </Dialog.Close>
              </div>
              <nav aria-label="Mobile navigation">
                {[...navigation, { label: 'Contact', href: '#contact' }].map(
                  (link) => (
                    <Dialog.Close asChild key={link.href}>
                      <a href={link.href}>{link.label}</a>
                    </Dialog.Close>
                  ),
                )}
              </nav>
              <p>Your project, our commitment.</p>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </header>
      <div className="hero-content">
        <div>
          <p className="mj-hero-location">
            <MapPin size={15} aria-hidden="true" /> Pretoria · Centurion ·
            Surrounding areas
          </p>
          <h1 id="hero-heading" tabIndex={-1}>
            <span>Building Your Vision.</span>
            <span className="mj-hero-accent">Delivering Quality.</span>
          </h1>
        </div>
        <div className="hero-intro">
          <p>
            New homes. Thoughtful renovations. Complete building solutions, with
            your project at the centre.
          </p>
          <div className="mj-hero-actions">
            <QuoteButton />
            <a className="mj-project-link" href="#projects">
              Explore our work
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function App() {
  const [showMoreProjects, setShowMoreProjects] = useState(false)

  return (
    <div className="site-shell mj-site">
      <a className="skip-link" href="#hero-heading">
        Skip to content
      </a>
      <main>
        <Hero />
        <section
          className="about-section mj-about"
          id="about"
          aria-labelledby="about-heading"
        >
          <div className="about-introduction">
            <div>
              <p className="section-eyebrow">About MJ Construction</p>
              <h2 id="about-heading">
                Built on quality.
                <span>Focused on you.</span>
              </h2>
            </div>
            <div className="mj-about-copy">
              <p>
                From the first conversation to the finishing details, your
                vision guides the work. We build new homes, renovate existing
                spaces and offer prefab and precast building solutions.
              </p>
              <p>
                Serving Pretoria, Centurion and surrounding areas with clear
                communication, careful workmanship and a practical approach to
                your budget.
              </p>
              <a className="pill pill-dark mj-about-link" href="#why-us">
                Why MJ Construction?
                <Plus size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="about-gallery">
            <figure>
              <img
                src={images.house}
                width={1672}
                height={941}
                alt={services[0].alt}
                loading="lazy"
              />
              <figcaption>
                <span>From the outside</span>A considered first impression.
              </figcaption>
            </figure>
            <figure>
              <img
                src={images.kitchen}
                width={1672}
                height={941}
                alt={services[1].alt}
                loading="lazy"
              />
              <figcaption>
                <span>To the finishing details</span>
                Spaces made for everyday living.
              </figcaption>
            </figure>
          </div>
          <dl className="about-principles" aria-label="Our commitments">
            {[
              {
                title: 'Quality workmanship',
                text: 'Strong, neat and professional construction.',
                icon: HardHat,
              },
              {
                title: 'Clear agreements',
                text: 'Scope, pricing and responsibilities discussed upfront.',
                icon: Ruler,
              },
              {
                title: 'Care in the details',
                text: 'Attention to the finish and agreed requirements.',
                icon: Check,
              },
              {
                title: 'Open communication',
                text: 'Keeping you informed as your project progresses.',
                icon: MessageCircle,
              },
            ].map(({ title, text, icon: Icon }) => (
              <div key={title}>
                <dt>
                  <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  {title}
                </dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section
          className="services-section mj-services"
          id="services"
          aria-labelledby="services-heading"
        >
          <div className="services-heading">
            <div>
              <p className="mj-eyebrow">What we do</p>
              <h2 id="services-heading">
                Your vision.
                <br />
                Our building expertise.
              </h2>
            </div>
            <p>
              A new home, a fresh start or a better way to use your space.
              Explore building solutions shaped around your requirements.
            </p>
          </div>
          <div className="services-list">
            {services.map((service, index) => (
              <article className="service-row" key={service.title}>
                <div className="mj-service-media">
                  <span className="mj-service-number" aria-hidden="true">
                    0{index + 1}
                  </span>
                  {service.image ? (
                    <img
                      src={service.image}
                      width={1672}
                      height={941}
                      alt={service.alt}
                      loading="lazy"
                    />
                  ) : (
                    <div className="mj-service-graphic">
                      <Hammer size={64} strokeWidth={1} aria-hidden="true" />
                      <p>More ways to build.</p>
                      <span>Prefab & precast solutions</span>
                    </div>
                  )}
                </div>
                <div className="service-copy">
                  <p className="service-eyebrow">{service.label}</p>
                  <h3>{service.title}</h3>
                  <p className="service-description">{service.text}</p>
                  <ul
                    className="mj-service-details"
                    aria-label={`${service.title} includes`}
                  >
                    {service.details.map((detail) => (
                      <li key={detail}>
                        <Check size={15} aria-hidden="true" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <QuoteButton
                    className="pill service-button"
                    label="Discuss this service"
                  />
                </div>
              </article>
            ))}
          </div>
          <div className="mj-services-note">
            <span>
              <Ruler size={22} strokeWidth={1.5} aria-hidden="true" />A
              practical approach to your budget.
            </span>
            <p>
              Scope and pricing discussed upfront. Flexible payment arrangements
              where applicable.
            </p>
          </div>
        </section>
        <section
          className="process-section mj-process"
          id="process"
          aria-labelledby="process-heading"
        >
          <div className="process-introduction">
            <p className="section-eyebrow">How we work</p>
            <h2 id="process-heading">
              From your first idea.<span>To the final detail.</span>
            </h2>
            <p>
              A clear plan makes a strong foundation. We work with you to
              understand the brief, agree on the scope and keep your project
              moving with care.
            </p>
            <figure className="mj-process-photo">
              <img
                src={images.living}
                width={1672}
                height={941}
                alt={projects[2].alt}
                loading="lazy"
              />
              <figcaption>
                <Ruler size={18} strokeWidth={1.5} aria-hidden="true" />
                Every detail starts with a conversation.
              </figcaption>
            </figure>
          </div>
          <div className="mj-process-steps">
            <ol className="process-timeline" aria-label="Our building process">
              {steps.map(({ title, text, detail, icon: Icon }, index) => (
                <li className="process-step" key={title}>
                  <span className="process-node" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div className="process-card">
                    <span className="process-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.5} />
                    </span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <p className="mj-process-detail">
                      <Check size={15} aria-hidden="true" />
                      {detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mj-process-start">
              <p>
                Have a project in mind?
                <span>Let’s start with your vision.</span>
              </p>
              <QuoteButton
                className="pill pill-dark"
                label="Start a conversation"
              />
            </div>
          </div>
        </section>
        <section
          className="projects-section mj-projects"
          id="projects"
          aria-labelledby="projects-heading"
        >
          <div className="projects-heading">
            <div>
              <p className="mj-eyebrow">Project showcase</p>
              <h2 id="projects-heading">
                The bigger picture.
                <br />
                The finer details.
              </h2>
            </div>
            <p>
              From a striking exterior to considered interiors. Take a closer
              look at the spaces and finishes in our house showcase.
            </p>
          </div>
          <div className="projects-grid mj-projects-grid" id="project-gallery">
            {projects.map((project, index) => (
              <Dialog.Root key={project.title}>
                <article
                  className="project-card"
                  hidden={index > 0 && !showMoreProjects}
                >
                  <Dialog.Trigger asChild>
                    <button
                      className="project-trigger"
                      aria-label={`View ${project.label}`}
                    >
                      <span className="project-image-wrap">
                        <span className="mj-project-badge">
                          {index === 0 ? 'Featured showcase' : project.label}
                        </span>
                        <img
                          src={project.image}
                          width={1672}
                          height={941}
                          alt={project.alt}
                          loading="lazy"
                        />
                        <span className="project-open" aria-hidden="true">
                          <Plus size={22} />
                        </span>
                      </span>
                      <span className="project-caption">
                        <span className="mj-project-index" aria-hidden="true">
                          0{index + 1}
                        </span>
                        <span className="mj-project-caption-copy">
                          <span className="project-title">{project.title}</span>
                          <span className="project-category">
                            {project.label}
                          </span>
                        </span>
                      </span>
                    </button>
                  </Dialog.Trigger>
                </article>
                <Dialog.Portal>
                  <Dialog.Overlay className="dialog-overlay" />
                  <Dialog.Content className="project-dialog">
                    <Dialog.Close
                      className="icon-button project-dialog-close"
                      aria-label="Close image"
                    >
                      <X size={22} />
                    </Dialog.Close>
                    <img
                      src={project.image}
                      width={1672}
                      height={941}
                      alt={project.alt}
                    />
                    <div className="project-dialog-copy">
                      <p className="project-category">{project.label}</p>
                      <Dialog.Title>{project.title}</Dialog.Title>
                      <Dialog.Description>
                        {project.description}
                      </Dialog.Description>
                      <p className="project-concept-note">
                        Demo image · AI-prepared from supplied references.
                      </p>
                    </div>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
            ))}
          </div>
          <div className="projects-footer">
            <div className="mj-projects-more">
              <p>
                There’s more to a home than its first impression.
                <span>Explore the interior spaces and finishing details.</span>
              </p>
              <button
                className="pill mj-view-more"
                type="button"
                aria-expanded={showMoreProjects}
                aria-controls="project-gallery"
                onClick={() => setShowMoreProjects((shown) => !shown)}
              >
                {showMoreProjects ? 'Show less' : 'View more'}
                <Plus
                  size={18}
                  aria-hidden="true"
                  className={showMoreProjects ? 'is-expanded' : undefined}
                />
              </button>
            </div>
            <p>
              Demo imagery prepared from supplied references. Original project
              photography can replace these images.
            </p>
          </div>
        </section>
        <section
          className="mj-commitments"
          id="why-us"
          aria-labelledby="commitments-heading"
        >
          <div className="mj-commitments-intro">
            <p className="section-eyebrow">Why choose MJ Construction?</p>
            <h2 id="commitments-heading">
              Your project.
              <span>Our commitment.</span>
            </h2>
            <p>
              A focus on the things that matter: the quality of the work, the
              clarity of the agreement, and the people we build for.
            </p>
            <div className="mj-commitment-promise">
              <HardHat size={30} strokeWidth={1.3} aria-hidden="true" />
              <p>
                Building your vision.<span>Delivering quality.</span>
              </p>
              <div>
                <MapPin size={16} aria-hidden="true" />
                Pretoria, Centurion & surrounding areas
              </div>
            </div>
            <QuoteButton
              className="pill pill-dark"
              label="Let’s discuss your build"
            />
          </div>
          <div className="mj-commitments-list">
            {commitments.map(([title, text], index) => (
              <article key={title}>
                <div className="mj-commitment-card-top">
                  <span className="mj-commitment-check">
                    <Check size={18} aria-hidden="true" />
                  </span>
                  <span aria-hidden="true">0{index + 1}</span>
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section
          className="mj-planning"
          id="planning"
          aria-labelledby="planning-heading"
        >
          <div className="mj-planning-heading">
            <div>
              <p className="mj-eyebrow">Before the first brick</p>
              <h2 id="planning-heading">
                A better build starts
                <br />
                with a clear brief.
              </h2>
            </div>
            <p>
              A few details now can make the next conversation more useful.
              Here’s what to think about before we talk.
            </p>
          </div>
          <div className="mj-planning-grid">
            {[
              {
                title: 'Start with your priorities',
                text: 'Think about how you want the space to work. Separate the essentials from the ideas you’re still exploring.',
                detail: 'A short list of needs and ideas',
                icon: MessageCircle,
              },
              {
                title: 'Bring the bigger picture',
                text: 'Share your site location, existing spaces and any plans or photos. Consider access, everyday use and preferred finishes.',
                detail: 'Location, photos and available plans',
                icon: Ruler,
              },
              {
                title: 'Set the practical details',
                text: 'Have an idea of your budget and preferred timing. We can discuss the scope and payment expectations together.',
                detail: 'Budget range and preferred dates',
                icon: HardHat,
              },
            ].map(({ title, text, detail, icon: Icon }, index) => (
              <article key={title}>
                <div className="mj-planning-card-top">
                  <Icon size={25} strokeWidth={1.5} aria-hidden="true" />
                  <span aria-hidden="true">0{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <p className="mj-planning-takeaway">
                  <Check size={15} aria-hidden="true" />
                  {detail}
                </p>
              </article>
            ))}
          </div>
          <div className="mj-planning-cta">
            <p>
              You don’t need every answer yet.
              <span>
                Bring your ideas. We’ll discuss the next steps together.
              </span>
            </p>
            <QuoteButton
              className="pill mj-planning-button"
              label="Talk about your project"
            />
          </div>
        </section>
        <section
          className="faq-section mj-faq"
          id="faqs"
          aria-labelledby="faq-heading"
        >
          <div className="faq-introduction">
            <p className="section-eyebrow">A little clarity</p>
            <h2 id="faq-heading">
              Good questions.<span>Clear answers.</span>
            </h2>
            <p>
              From building options to budgets, here are a few things to know
              before your project begins.
            </p>
            <div className="mj-faq-help">
              <MessageCircle size={26} strokeWidth={1.5} aria-hidden="true" />
              <h3>Something else on your mind?</h3>
              <p>
                Every build is different. Tell us about yours and we can discuss
                the details together.
              </p>
              <QuoteButton
                className="pill pill-dark"
                label="Ask about your build"
              />
            </div>
          </div>
          <Accordion.Root
            className="faq-list"
            type="single"
            defaultValue="faq-0"
            collapsible
          >
            {faqs.map(([question, answer], index) => (
              <Accordion.Item
                className="faq-item"
                value={`faq-${index}`}
                key={question}
              >
                <Accordion.Header className="faq-question">
                  <Accordion.Trigger className="faq-trigger">
                    <span className="mj-faq-number" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span className="mj-faq-question-text">{question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <Plus size={16} />
                    </span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="faq-answer">
                  <div>
                    <p>{answer}</p>
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </section>
      </main>
      <footer
        className="site-footer mj-footer"
        id="contact"
        aria-labelledby="footer-heading"
      >
        <div className="mj-footer-heading">
          <div className="footer-invitation">
            <p className="section-eyebrow">Let’s build what’s next</p>
            <h2 id="footer-heading">
              Your next chapter.<span>Built together.</span>
            </h2>
          </div>
          <div className="mj-footer-connect">
            <p>
              New home, renovation or a fresh idea? Let’s talk about what you
              want to build.
            </p>
            <ContactActions />
          </div>
        </div>
        <div className="footer-top">
          <div className="mj-footer-summary">
            <Brand />
            <p className="mj-footer-location">
              <MapPin size={16} aria-hidden="true" />
              Pretoria, Centurion & surrounding areas.
            </p>
          </div>
          <nav className="footer-navigation" aria-label="Footer navigation">
            <div className="footer-link-group">
              <h3>Explore</h3>
              <ul>
                {navigation.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer-link-group">
              <h3>Good to know</h3>
              <ul>
                {[
                  { label: 'Our Process', href: '#process' },
                  { label: 'Why MJ Construction', href: '#why-us' },
                  { label: 'Plan Your Project', href: '#planning' },
                  { label: 'Common Questions', href: '#faqs' },
                ].map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} MJ Construction.</p>
          <p>Your project, our commitment.</p>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </div>
  )
}

export default App
