/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ArrowIcon, BugIcon, PhoneIcon, ShieldIcon, WhatsAppIcon } from "@/components/Icons";
import { SmoothLink } from "@/components/SmoothLink";

export const metadata: Metadata = {
  title: "Pest Control in St. Kitts & Nevis",
  description: "Comprehensive residential and commercial pest control across St. Kitts & Nevis. Serving the Federation since 1985.",
};

const services = [
  ["01", "Insect baiting", "Targeted treatment placed where pests travel and nest."],
  ["02", "Structural fumigation", "Whole-structure solutions for serious infestations."],
  ["03", "Soil treatment", "Protection from below for new and existing properties."],
  ["04", "Perimeter injection", "A strong protective line around your property."],
  ["05", "Pre-construction", "Foundation treatment before your building goes up."],
  ["06", "Surface spraying", "Yard and exterior treatment for broad protection."],
  ["07", "Rodent control", "Practical solutions for homes and commercial spaces."],
  ["08", "Bee removal", "Responsive removal for safer outdoor areas."],
  ["09", "Barrier treatment", "Interior and exterior defense against common pests."],
];

const pests = ["Termites", "Rodents", "Roaches", "Ants", "Mosquitoes", "Bats", "Bed bugs", "Beetles", "Fleas", "Ticks", "Centipedes", "Millipedes", "Crickets", "Scorpions", "Spiders"];

const pestWhatsapp = "https://wa.me/18696630777?text=Hello%20Glimbaro%2C%20I%27d%20like%20help%20with%20a%20pest-control%20problem.";

export default function PestControlPage() {
  return (
    <main className="site-shell pest-page">
      <Header />

      <section className="service-hero pest-hero">
        <div className="service-hero-copy page-enter">
          <SmoothLink className="back-link" href="/"><ArrowIcon /> Back to Glimbaro</SmoothLink>
          <img
            className="pest-hero-logo"
            src="/glimbaro-logo-dark.svg?v=2"
            alt="Glimbaro Pest Control"
            style={{ background: "transparent", padding: 0, borderRadius: 0, boxShadow: "none" }}
          />
          <p className="eyebrow light"><span /> Pest Control · St. Kitts &amp; Nevis</p>
          <h1>Protection that<br /><em>doesn&apos;t quit.</em></h1>
          <p className="hero-copy">Comprehensive pest solutions for your family, your home, and your business—backed by local knowledge since 1985.</p>
          <div className="hero-actions">
            <a className="button button-gold" href={pestWhatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon /> Request service</a>
            <a className="button button-ghost" href="tel:+18694652935"><PhoneIcon /> Call (869) 465-2935</a>
          </div>
        </div>
        <div className="service-hero-media">
          <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=88" alt="Well-maintained Caribbean home protected by Glimbaro" />
          <div className="experience-badge"><strong>40+</strong><span>years of<br />local experience</span></div>
          <div className="hero-stamp"><ShieldIcon /><span>Comprehensive<br />pest solutions</span></div>
        </div>
      </section>

      <section className="marquee" aria-label="Glimbaro service promise">
        <div><span>Protect your family</span><i>✦</i><span>Protect your home</span><i>✦</i><span>Protect your business</span><i>✦</i><span>Protect your family</span><i>✦</i><span>Protect your home</span></div>
      </section>

      <section className="section intro-section">
        <div className="section-kicker"><span>01</span> What we protect</div>
        <div className="intro-heading">
          <h2>The small things shouldn&apos;t become <em>big problems.</em></h2>
          <p>We combine proven treatment methods with decades of local experience to help protect the spaces you depend on every day.</p>
        </div>
        <div className="protection-grid">
          <article><span>01</span><h3>Your family</h3><p>Keep indoor and outdoor spaces comfortable, so pests don&apos;t get in the way of everyday life.</p><BugIcon /></article>
          <article className="featured"><span>02</span><h3>Your home</h3><p>Protect your biggest investment from pest-related damage and unnecessary repairs.</p><ShieldIcon /></article>
          <article><span>03</span><h3>Your business</h3><p>Keep your workplace professional, safe, and welcoming for employees and customers.</p><ArrowIcon /></article>
        </div>
      </section>

      <section className="section service-menu">
        <div className="section-header">
          <div><div className="section-kicker"><span>02</span> Comprehensive service</div><h2>Every angle.<br /><em>Covered.</em></h2></div>
          <p>From the foundation beneath your property to the perimeter around it, Glimbaro offers a complete approach.</p>
        </div>
        <div className="service-list">
          {services.map(([number, title, description]) => (
            <article key={title}><span>{number}</span><h3>{title}</h3><p>{description}</p><ArrowIcon /></article>
          ))}
        </div>
      </section>

      <section className="pests-band">
        <div className="pests-copy">
          <div className="section-kicker light"><span>03</span> Common pests</div>
          <h2>If it&apos;s bothering you,<br /><em>talk to us.</em></h2>
          <p>Not sure what you&apos;re dealing with? Describe what you&apos;ve noticed on WhatsApp and let our team guide the next step.</p>
          <a className="button button-gold" href={pestWhatsapp} target="_blank" rel="noreferrer">Identify your pest <ArrowIcon /></a>
        </div>
        <div className="pest-cloud">
          {pests.map((pest, i) => <span className={i % 4 === 0 ? "pest-hot" : ""} key={pest}>{pest}</span>)}
        </div>
      </section>

      <section className="section faq-section">
        <div className="section-header">
          <div><div className="section-kicker"><span>04</span> Good to know</div><h2>Your questions,<br /><em>answered.</em></h2></div>
        </div>
        <Faq items={[
          { question: "Do you handle both homes and businesses?", answer: "Yes. Glimbaro provides pest-control solutions for residential and commercial customers across St. Kitts & Nevis." },
          { question: "What information should I send on WhatsApp?", answer: "Tell us where you are, what pest or signs you have noticed, and whether the property is residential or commercial. Photos can also help the team understand the issue." },
          { question: "Do you provide pre-construction treatment?", answer: "Yes. Glimbaro offers foundation and soil treatment for construction projects, along with perimeter and barrier solutions." },
          { question: "How do I arrange service?", answer: "Call (869) 465-2935 or send a WhatsApp message to +1 869 663 0777. The team will discuss your situation and the appropriate next step." },
        ]} />
      </section>

      <section className="cta-banner cta-pest">
        <p>Ready when you are.</p><h2>Put experience<br /><em>to work.</em></h2>
        <div><a className="button button-dark" href={pestWhatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon /> WhatsApp Glimbaro</a><a className="text-link" href="tel:+18694652935">or call (869) 465-2935 <ArrowIcon /></a></div>
      </section>

      <Footer />
    </main>
  );
}
