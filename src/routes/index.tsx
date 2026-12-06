import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Headphones,
  Instagram,
  MapPin,
  Menu,
  Music2,
  Phone,
  Play,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import consoleImage from "@/assets/dj-console.webp";
import stageImage from "@/assets/night-stage.webp";
import crowdImage from "@/assets/night-crowd.webp";
import djShashLogo from "@/assets/dj-shash-logo.webp";
import galleryMedia from "@/lib/gallery-media.json";
import { buildBookingWhatsAppUrl, type BookingEnquiry } from "@/lib/booking-message";

const navigation = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "VENUES", href: "#venues" },
  { label: "EVENTS", href: "#events" },
  { label: "GALLERY", href: "#gallery" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT", href: "#contact" },
];

const services = [
  {
    number: "01",
    title: "DJ PERFORMANCE",
    description: "Live music experiences and energetic DJ performances.",
    image: stageImage,
    alt: "Blue and violet lights over a concert crowd",
    imageClass: "service-photo--stage",
  },
  {
    number: "02",
    title: "PRIVATE EVENTS",
    description: "Special celebrations and private parties.",
    image: consoleImage,
    alt: "Hands working a DJ console under blue lights",
    imageClass: "service-photo--console",
  },
  {
    number: "03",
    title: "CORPORATE EVENTS",
    description: "Professional music experiences for corporate gatherings.",
    image: crowdImage,
    alt: "A crowd at an indoor music event",
    imageClass: "service-photo--crowd",
  },
  {
    number: "04",
    title: "FESTIVAL EXPERIENCE",
    description: "High-energy music and unforgettable event atmospheres.",
    image: stageImage,
    alt: "A distant performer in a beam-lit concert hall",
    imageClass: "service-photo--festival",
  },
];

const venues = [
  { name: "Dakkhan", location: "Ambegaon" },
  { name: "Thikana", location: "Susgaon" },
  { name: "Atettoroca", location: "Hinjewadi" },
  { name: "The Upper Deck", location: "NIBM Road" },
  { name: "Nirvana", location: "Hinjewadi" },
  { name: "Spice Factory", location: "Baner" },
  { name: "AND MANY MORE...", location: "Pune and beyond" },
];

function barStyle(index: number, count: number): CSSProperties {
  const envelope = Math.sin(Math.PI * (index + 1) / (count + 1));
  return {
    "--bar-height": `${12 + envelope * (26 + (index * 31) % 60)}%`,
    "--delay": `-${index * 0.13}s`,
  } as CSSProperties;
}

function moveWithPointer(event: PointerEvent<HTMLElement>, tilt: boolean) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  event.currentTarget.style.setProperty("--move-x", tilt ? `${x * 13}deg` : `${x * 12}px`);
  event.currentTarget.style.setProperty("--move-y", tilt ? `${-y * 13}deg` : `${y * 12}px`);
}

function resetPointer(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--move-x");
  event.currentTarget.style.removeProperty("--move-y");
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DJ SHASH | DJ Artist & Event Sound in Pune" },
      {
        name: "description",
        content:
          "DJ performances, private celebrations and event experiences with Sachin Dattatray Chavan in Pune, Maharashtra.",
      },
      { property: "og:title", content: "DJ SHASH | DJ Artist in Pune" },
      {
        property: "og:description",
        content: "Experience the rhythm. Feel the energy. Create unforgettable memories.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/dj-shash-logo.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/dj-shash-logo.webp" },
    ],
  }),
  component: Index,
});

function Index() {
  const [isLoading, setIsLoading] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingUrl, setBookingUrl] = useState<string | null>(null);
  const [galleryType, setGalleryType] = useState<"video" | "image">("video");
  const [activeVideo, setActiveVideo] = useState<{ src: string; name: string } | null>(null);
  const photoCount = galleryMedia.filter((item) => item.kind === "image").length;
  const videoCount = galleryMedia.filter((item) => item.kind === "video").length;
  const shell = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const updateScroll = () => setIsScrolled(window.scrollY > 26);
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setIsLoading(!window.location.hash && window.scrollY < 30);
    const timer = window.setTimeout(() => setIsLoading(false), 720);
    let cleanup: (() => void) | undefined;
    let disposed = false;
    void import("@/lib/nightlife-motion").then(({ animateNightlife }) => {
      if (!disposed && shell.current) cleanup = animateNightlife(shell.current);
    });
    return () => {
      disposed = true;
      window.clearTimeout(timer);
      cleanup?.();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    if (!activeVideo) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveVideo(null);
    }
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeVideo]);

  function handleBookingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const value = (key: keyof BookingEnquiry) => {
      const field = formData.get(key);
      return typeof field === "string" ? field.trim() : "";
    };
    const enquiry: BookingEnquiry = {
      fullName: value("fullName"),
      contactNumber: value("contactNumber"),
      eventType: value("eventType"),
      eventDate: value("eventDate"),
      eventVenue: value("eventVenue"),
      message: value("message"),
    };
    const url = buildBookingWhatsAppUrl(enquiry);
    setBookingUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div
      className="site-shell"
      ref={shell}
      onPointerMove={(event) => {
        if (window.matchMedia("(pointer: fine)").matches) {
          event.currentTarget.style.setProperty("--pointer-x", `${event.clientX}px`);
          event.currentTarget.style.setProperty("--pointer-y", `${event.clientY}px`);
        }
      }}
    >
      <div className={`loading-screen${isLoading ? " is-active" : ""}`} aria-hidden="true">
        <div className="loading-mark">SC<span> / </span>SACHIN CHAVAN</div>
        <div className="loading-track"><span /></div>
      </div>
      <div className="cursor-glow" aria-hidden="true" />

      <header className={`site-header${isScrolled ? " site-header--scrolled" : ""}`}>
        <a className="brand-lockup" href="#home" aria-label="Sachin Chavan home">
          <img className="brand-logo" src={djShashLogo} alt="DJ Shash" />
        </a>
        <nav id="main-navigation" className={`desktop-nav${menuOpen ? " desktop-nav--open" : ""}`} aria-label="Main">
          {navigation.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <Button asChild className="header-book" size="sm">
            <a href="#contact" onClick={() => setMenuOpen(false)}>BOOK NOW <ArrowUpRight aria-hidden="true" /></a>
          </Button>
          <Button
            className="menu-toggle"
            variant="outline"
            size="icon"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            ref={menuButton}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-image" aria-hidden="true"><img src={stageImage} alt="" /></div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-laser hero-laser--one" aria-hidden="true" />
          <div className="hero-laser hero-laser--two" aria-hidden="true" />
          <div className="hero-particles" aria-hidden="true">
            {Array.from({ length: 14 }, (_, index) => (
              <i style={{ "--x": `${(index * 31) % 94 + 3}%`, "--y": `${(index * 17) % 82 + 8}%`, "--delay": `-${index * 0.4}s` } as CSSProperties} key={index} />
            ))}
          </div>
          <motion.div className="hero-content" initial={false}
            animate={isLoading && !reducedMotion ? { opacity: 0.4, y: 18 } : { opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.65 }}>
            <p className="eyebrow hero-eyebrow"><span /> DJ ARTIST <span className="eyebrow-divider">—</span> PUNE, INDIA</p>
            <h1 id="hero-title">THE NIGHT<br /><span>IS YOURS.</span></h1>
            <p className="hero-copy">Experience the rhythm. Feel the energy.<br className="desktop-break" /> Create unforgettable memories.</p>
            <div className="hero-actions">
              <Button asChild size="lg" className="hero-button">
                <a href="#sound" onPointerMove={(event) => moveWithPointer(event, false)} onPointerLeave={resetPointer}>EXPLORE MORE <ArrowRight aria-hidden="true" /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="hero-button hero-button--outline">
                <a href="#contact" onPointerMove={(event) => moveWithPointer(event, false)} onPointerLeave={resetPointer}>BOOK YOUR EVENT</a>
              </Button>
            </div>
            <a className="hero-play" href="#sound" aria-label="Explore the sound section">
              <span><Play aria-hidden="true" fill="currentColor" /></span>
              <small>ENTER THE SOUND</small>
            </a>
          </motion.div>
          <div className="hero-side-note">SACHIN DATTATRAY CHAVAN <span>—</span> LIVE IN THE MOMENT</div>
          <a className="scroll-cue" href="#sound" aria-label="Scroll to the next section">
            <span>SCROLL TO FEEL IT</span><ArrowDown aria-hidden="true" />
          </a>
          <div className="hero-index"><span>01</span><i /> 06</div>
        </section>

        <section className="sound-section section-pad" id="sound" aria-labelledby="sound-title">
          <div className="sound-inner content-width">
            <div className="sound-copy reveal">
              <p className="section-kicker"><span>SECTION 01</span> — THE SOUND</p>
              <h2 className="section-title" id="sound-title">FEEL THE<br /><span>FREQUENCY.</span></h2>
              <p className="section-description">Every beat creates a feeling.<br />Every rhythm creates a memory.</p>
              <div className="sound-signature"><Music2 aria-hidden="true" /><span>THE SOUND IS THE STORY</span></div>
            </div>
            <div className="frequency-visual reveal" aria-label="Animated music frequency display">
              <div className="frequency-orbit frequency-orbit--one" />
              <div className="frequency-orbit frequency-orbit--two" />
              <svg className="frequency-svg" viewBox="0 0 760 260" role="img" aria-hidden="true">
                <defs>
                  <linearGradient id="frequencyGradient" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="var(--color-magenta)" />
                    <stop offset="0.5" stopColor="var(--color-electric)" />
                    <stop offset="1" stopColor="var(--color-aqua)" />
                  </linearGradient>
                </defs>
                <path className="frequency-line frequency-line--back" d="M0 130 C70 130 82 90 140 90 S220 170 280 170 350 45 410 45 480 210 540 210 625 110 680 110 730 130 760 130" />
                <path className="frequency-line frequency-line--mid" d="M0 130 C72 130 95 160 148 160 S218 80 275 80 340 190 400 190 472 66 532 66 602 160 660 160 726 130 760 130" />
                <path className="frequency-line frequency-line--front" d="M0 130 C70 130 90 112 145 112 S218 145 278 145 345 106 402 106 475 150 533 150 608 118 664 118 726 130 760 130" />
              </svg>
              <div className="wave-bars" aria-hidden="true">
                {Array.from({ length: 56 }, (_, index) => <span style={barStyle(index, 56)} key={index} />)}
              </div>
              <span className="frequency-caption">SOUND IS A FEELING</span>
            </div>
          </div>
        </section>

        <section className="artist-section section-pad" id="about" aria-labelledby="artist-title">
          <div className="artist-grid content-width">
            <div className="artist-visual reveal">
              <div className="artist-photo-frame">
                <img src={consoleImage} alt="DJ console illuminated in blue and violet light" loading="lazy" />
                <div className="artist-photo-wash" />
                <span className="photo-index">SC / 01</span>
              </div>
              <div className="artist-note"><Headphones aria-hidden="true" /><span>MADE FOR THE MOMENT</span></div>
            </div>
            <div className="artist-copy reveal">
              <p className="section-kicker"><span>SECTION 02</span> — THE ARTIST</p>
              <h2 className="section-title" id="artist-title">DJ / ARTIST<br /><span>EXPERIENCE</span></h2>
              <p className="section-description artist-description">Sachin Dattatray Chavan brings music, energy, and unforgettable moments to every performance. From club nights to private celebrations and large-scale events, the focus is always on creating an incredible atmosphere.</p>
              <a className="text-link" href="#events">DISCOVER THE EXPERIENCE <ArrowRight aria-hidden="true" /></a>
              <div className="artist-location"><MapPin aria-hidden="true" /><span>PUNE, MAHARASHTRA, INDIA</span></div>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="events" aria-labelledby="services-title">
          <div className="content-width">
            <div className="section-heading-row reveal">
              <div>
                <p className="section-kicker"><span>SECTION 03</span> — MAKE IT A NIGHT</p>
                <h2 className="section-title section-title--small" id="services-title">EVENT <span>SERVICES</span></h2>
              </div>
              <p className="section-description">Bring people together.<br />Make the moment matter.</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <a className="service-card reveal" href="#contact" key={service.number}
                  onPointerMove={(event) => moveWithPointer(event, true)} onPointerLeave={resetPointer}>
                  <div className={`service-photo ${service.imageClass}`}><img src={service.image} alt={service.alt} loading="lazy" /></div>
                  <div className="service-overlay" />
                  <span className="service-number">{service.number}</span>
                  <div className="service-card-copy">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <span className="service-arrow" aria-hidden="true"><ArrowUpRight /></span>
                  </div>
                </a>
              ))}
            </div>
            <div className="swipe-note"><span /> SWIPE TO EXPLORE <ArrowRight aria-hidden="true" /></div>
          </div>
        </section>

        <section className="venues-section section-pad" id="venues" aria-labelledby="venues-title">
          <div className="content-width">
            <div className="venue-heading reveal">
              <p className="section-kicker"><span>SECTION 04</span> — THE PLACES</p>
              <h2 className="section-title section-title--small" id="venues-title">WHERE THE MUSIC<br /><span>COMES ALIVE.</span></h2>
              <p className="section-description">A FEW PLACES. COUNTLESS MEMORIES.</p>
            </div>
            <div className="venue-grid">
              {venues.map((venue, index) => (
                <article className={`venue-item reveal${index === venues.length - 1 ? " venue-item--more" : ""}`} key={venue.name}>
                  <span className="venue-number">0{index + 1}</span>
                  <div className="venue-copy">
                    <h3>{venue.name}</h3>
                    <p>{venue.location}</p>
                  </div>
                  <MapPin className="venue-arrow" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery" aria-labelledby="gallery-title">
          <div className="content-width">
            <div className="section-heading-row reveal"><div><p className="section-kicker"><span>REAL MOMENTS</span> — BEHIND THE DECKS</p><h2 className="section-title section-title--small" id="gallery-title">THE <span>GALLERY.</span></h2></div><p className="section-description">Real moments from the booth, the crowd and beyond.</p></div>
            <div className="gallery-tabs" role="tablist" aria-label="Gallery media type">
              <button type="button" role="tab" aria-selected={galleryType === "video"} className={galleryType === "video" ? "is-active" : ""} onClick={() => setGalleryType("video")}>Live clips <span>{videoCount}</span></button>
              <button type="button" role="tab" aria-selected={galleryType === "image"} className={galleryType === "image" ? "is-active" : ""} onClick={() => setGalleryType("image")}>Photos <span>{photoCount}</span></button>
            </div>
            <div className="gallery-grid" role="tabpanel">
              {galleryMedia.filter((item) => item.kind === galleryType).map((item)=>item.kind==="image" ? <figure className="gallery-card reveal" key={item.src}><img src={item.src} alt={item.name} loading="lazy"/><figcaption>{item.name}</figcaption></figure> : <figure className="gallery-card gallery-video-card reveal" key={item.src} role="button" tabIndex={0} aria-label={`Play ${item.name}`} onClick={() => setActiveVideo({src:item.src,name:item.name})} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActiveVideo({src:item.src,name:item.name}); } }}><video playsInline muted preload="none" poster={item.poster} aria-hidden="true"><source src={item.src}/></video><span className="gallery-video-play" aria-hidden="true"><Play fill="currentColor" /></span><figcaption>{item.name}</figcaption></figure>)}
            </div>
            {activeVideo && <div className="gallery-lightbox" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveVideo(null); }}><section className="gallery-lightbox-panel" role="dialog" aria-modal="true" aria-label={activeVideo.name}><button className="gallery-lightbox-close" type="button" aria-label="Close video" onClick={() => setActiveVideo(null)}><X aria-hidden="true" /></button><video key={activeVideo.src} controls autoPlay playsInline><source src={activeVideo.src}/></video><p>{activeVideo.name}</p></section></div>}
          </div>
        </section>
        <section className="experience-section" id="experience" aria-labelledby="experience-title">
          <img className="experience-image" src={crowdImage} alt="Crowd gathered beneath blue and violet event lights" loading="lazy" />
          <div className="experience-shade" />
          <div className="experience-content content-width reveal">
            <p className="section-kicker"><span>SECTION 05</span> — THE FEELING</p>
            <h2 className="section-title" id="experience-title">MORE THAN<br /><span>MUSIC.</span></h2>
            <p className="experience-caption">Creating moments that live beyond the music.</p>
            <div className="sound-bars" aria-hidden="true">{Array.from({ length: 22 }, (_, index) => <i style={barStyle(index, 22)} key={index} />)}</div>
          </div>
          <span className="experience-side-note">FEEL IT. REMEMBER IT.</span>
        </section>

        <section className="booking-callout" aria-labelledby="callout-title">
          <img className="callout-image" src={stageImage} alt="Concert stage and crowd under neon lights" loading="lazy" />
          <div className="callout-shade" />
          <div className="callout-content reveal">
            <p className="section-kicker"><span>PREMIUM NIGHTS</span> — MADE TO REMEMBER</p>
            <h2 className="section-title" id="callout-title">READY TO START<br />THE NIGHT?</h2>
            <p className="section-description">Let's make your next event unforgettable.</p>
            <a className="neon-orbit-link" href="#contact">
              <span className="neon-orbit"><span className="orbit-spark orbit-spark--one" /><span className="orbit-spark orbit-spark--two" /></span>
              <span className="orbit-center"><ArrowRight aria-hidden="true" /><small>BOOK YOUR EVENT</small></span>
            </a>
          </div>
          <div className="callout-index"><span>SC</span><i /> 06</div>
        </section>

        <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
          <div className="content-width">
            <div className="contact-heading reveal">
              <p className="section-kicker"><span>SECTION 06</span> — LET'S MAKE IT HAPPEN</p>
              <h2 className="section-title section-title--small" id="contact-title">START THE<br /><span>CONVERSATION.</span></h2>
            </div>
            <div className="contact-grid">
              <div className="booking-panel reveal">
                <div className="panel-heading">
                  <div><span className="panel-index">01 / BOOKING</span><h3>Tell us about your event.</h3></div>
                  <Music2 aria-hidden="true" />
                </div>
                <form className="booking-form" onSubmit={handleBookingSubmit}>
                  <div className="form-row">
                    <label className="form-field"><span>FULL NAME</span><Input name="fullName" autoComplete="name" placeholder="Your name" required /></label>
                    <label className="form-field"><span>CONTACT NUMBER</span><Input name="contactNumber" type="tel" autoComplete="tel" inputMode="tel" placeholder="Your number" required /></label>
                  </div>
                  <div className="form-row">
                    <label className="form-field"><span>EVENT TYPE</span>
                      <select className="booking-select" name="eventType" required defaultValue="">
                        <option value="" disabled>Select an event</option>
                        <option>DJ Performance</option><option>Private Event</option><option>Corporate Event</option><option>Festival Experience</option><option>Other</option>
                      </select>
                    </label>
                    <label className="form-field"><span>EVENT DATE</span><Input name="eventDate" type="date" required /></label>
                  </div>
                  <label className="form-field"><span>EVENT VENUE</span><Input name="eventVenue" placeholder="Venue or city" required /></label>
                  <label className="form-field"><span>MESSAGE <small>OPTIONAL</small></span><Textarea name="message" placeholder="Share a few details about the night..." rows={3} /></label>
                  <Button className="submit-button" type="submit" size="lg">SEND ENQUIRY <ArrowRight aria-hidden="true" /></Button>
                  {bookingUrl && <p className="booking-confirmation" role="status">Your enquiry is ready. <a href={bookingUrl} target="_blank" rel="noreferrer">Continue to WhatsApp <ArrowUpRight aria-hidden="true" /></a></p>}
                  <p className="form-note">Your message opens in WhatsApp, ready to send.</p>
                </form>
              </div>

              <aside className="contact-details reveal" aria-label="Contact details">
                <div className="contact-detail-intro"><span className="panel-index">02 / CONTACT</span><h3>Good music.<br />Great energy.<br /><span>Unforgettable nights.</span></h3></div>
                <div className="contact-detail-list">
                  <div className="contact-detail"><span className="contact-icon"><Phone aria-hidden="true" /></span><div><small>CALL / WHATSAPP</small><a href="tel:+917709321788">+91 77093 21788</a><a href="tel:+917276721788">+91 72767 21788</a></div></div>
                  <div className="contact-detail"><span className="contact-icon"><MapPin aria-hidden="true" /></span><div><small>BASED IN</small><p>Pune, Maharashtra, India</p></div></div>
                  <div className="contact-detail"><span className="contact-icon"><Instagram aria-hidden="true" /></span><div><small>FOLLOW ALONG</small><a href="https://www.instagram.com/sachinchavan3638/" target="_blank" rel="noreferrer">@sachinchavan3638 <ArrowUpRight aria-hidden="true" /></a></div></div>
                </div>
                <a className="whatsapp-link" href="https://wa.me/917709321788" target="_blank" rel="noreferrer">CHAT ON WHATSAPP <ArrowUpRight aria-hidden="true" /></a>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main content-width">
          <a className="footer-brand" href="#home"><img className="footer-logo" src={djShashLogo} alt="DJ Shash" /><small>DJ ARTIST · PUNE</small></a>
          <p className="footer-tagline">GOOD MUSIC.<br /><span>GREAT ENERGY.</span><br />UNFORGETTABLE NIGHTS.</p>
          <div className="footer-right">
            <nav className="footer-nav" aria-label="Footer">
              {navigation.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}
            </nav>
            <a className="footer-instagram" href="https://www.instagram.com/sachinchavan3638/" target="_blank" rel="noreferrer" aria-label="Open Sachin Chavan on Instagram"><Instagram aria-hidden="true" /></a>
          </div>
        </div>
        <div className="footer-bottom content-width"><span>© {new Date().getFullYear()} SACHIN CHAVAN</span><span>GOOD SOUND. GOOD PEOPLE. GOOD NIGHTS.</span><a href="#home">BACK TO TOP <ArrowUpRight aria-hidden="true" /></a></div>
      </footer>
    </div>
  );
}
