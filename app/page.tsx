/* eslint-disable @next/next/no-img-element */
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ArrowIcon, BugIcon, PalmIcon, ShieldIcon } from "@/components/Icons";
import { SmoothLink } from "@/components/SmoothLink";

export default function Home() {
  return (
    <main className="site-shell home-page">
      <Header variant="home" />

      <section className="home-hero" aria-labelledby="home-title">
        <div className="orb orb-one" aria-hidden="true" />
        <div className="orb orb-two" aria-hidden="true" />
        <div className="home-intro page-enter">
          <p className="eyebrow"><span /> Two sides. One trusted name.</p>
          <h1 id="home-title">Care, comfort<br />&amp; <em>protection.</em></h1>
          <p className="home-lead">
            From safeguarding homes and businesses to welcoming guests in Basseterre,
            Glimbaro is here for what matters.
          </p>
        </div>

        <div className="choice-grid" aria-label="Choose a Glimbaro service">
          <SmoothLink className="choice-card choice-pest" href="/pest-control">
            <img
              src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85"
              alt="Bright, protected modern home"
            />
            <span className="choice-overlay" />
            <span className="choice-index">01</span>
            <span className="choice-icon"><ShieldIcon /></span>
            <span className="choice-content">
              <span className="choice-label">Protect your space</span>
              <strong>Pest<br />Control</strong>
              <span className="choice-action">Explore services <ArrowIcon /></span>
            </span>
          </SmoothLink>

          <SmoothLink className="choice-card choice-guest" href="/guest-house">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
              alt="Warm and comfortable guest-house interior"
            />
            <span className="choice-overlay" />
            <span className="choice-index">02</span>
            <span className="choice-icon"><PalmIcon /></span>
            <span className="choice-content">
              <span className="choice-label">Stay in Basseterre</span>
              <strong>Guest<br />House</strong>
              <span className="choice-action">Discover your stay <ArrowIcon /></span>
            </span>
          </SmoothLink>
        </div>

        <div className="home-proof">
          <div><BugIcon /><span>Comprehensive pest solutions</span></div>
          <div className="proof-center"><strong>1985</strong><span>Serving St. Kitts &amp; Nevis since</span></div>
          <div><PalmIcon /><span>Comfort in central Basseterre</span></div>
        </div>
      </section>

      <section className="home-statement">
        <p className="eyebrow"><span /> Glimbaro International</p>
        <h2>A local name built around <em>peace of mind.</em></h2>
        <p>One trusted company. Two ways to take care of you, your property, and your stay.</p>
      </section>

      <Footer />
    </main>
  );
}
