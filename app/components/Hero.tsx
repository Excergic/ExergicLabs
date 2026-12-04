import { siteConfig } from "../site-config";

export default function Hero() {
  return (
    <section className="hero wrap" id="top" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <h1 id="hero-heading">Data to <span className="accent-word">Deal</span></h1>
        <p className="intro">Help B2B businesses make <span className="accent-word">intelligent GTM systems</span> with their data</p>
        <div className="actions">
          <a className="button" href={siteConfig.calendar} target="_blank" rel="noopener noreferrer">Book a call</a>
        </div>
        <p className="hero-note">AI-assisted systems. Inside the tools you already use.</p>
      </div>
    </section>
  );
}
