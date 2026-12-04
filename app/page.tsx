import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Work from "./components/Work";
import SystemWalkthroughs from "./components/SystemWalkthroughs";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      <main id="main">
        <Hero />
        <Work />
        <SystemWalkthroughs />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
