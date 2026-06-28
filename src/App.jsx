// App.jsx  — paste this into your existing App.jsx or use as reference
import { useRef } from "react";
import Hero from "./components/Hero";
import CashServices from "./components/CashServices";
import SocialMedia from "./components/SocialMedia";

function App() {
  const servicesRef = useRef(null);

  const scrollToServices = () => {
    servicesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen font-sans antialiased">
      {/* 1. Hero */}
      <Hero
        name="Ebrahem Kenawy"
        title="Mobile Tech & Accessories Expert"
        subtitle="Your trusted destination for phone repair, maintenance, and accessories."
        avatarUrl={null} // ← replace with your image URL, e.g. "/avatar.jpg"
        ctaText="Explore Services"
        onCtaClick={scrollToServices}
      />
      {/* 3. Cash Services */}
      <CashServices
        title="Cash Transfer Numbers"
        subtitle="Send payments via these mobile wallet services."
      />
      {/* 4. Social Media */}`{" "}
      <SocialMedia
        title="Find Me Online"
        subtitle="Connect with me on social media."
      />
    </div>
  );
}

export default App;
