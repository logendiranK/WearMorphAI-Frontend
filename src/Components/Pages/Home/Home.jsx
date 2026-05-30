import React from "react";
import { Link } from "react-router-dom";
import {
  BsStars,
  BsMagic,
  BsShop,
  BsArrowRight,
  BsCamera,
  BsPalette,
} from "react-icons/bs";
import "./Home.css";

const features = [
  {
    icon: <BsMagic />,
    title: "AI Morph Room",
    description:
      "Transform fabrics, colors, and silhouettes in seconds with generative AI tailored for fashion.",
  },
  {
    icon: <BsCamera />,
    title: "Virtual Try-On",
    description:
      "See how garments drape and fit before you buy — realistic previews powered by computer vision.",
  },
  {
    icon: <BsShop />,
    title: "Curated Shop",
    description:
      "Browse designer pieces and indie labels, all ready to morph and personalize in your style.",
  },
];

const steps = [
  {
    number: "01",
    title: "Upload or browse",
    description: "Start with your own garment photo or pick from our curated catalog.",
  },
  {
    number: "02",
    title: "Morph with AI",
    description: "Adjust texture, pattern, and fit in the Morph Room until it feels right.",
  },
  {
    number: "03",
    title: "Shop & wear",
    description: "Save your look, add to cart, and order pieces made for your vision.",
  },
];

const Home = () => {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero-glow home-hero-glow--left" aria-hidden="true" />
        <div className="home-hero-glow home-hero-glow--right" aria-hidden="true" />

        <div className="home-container home-hero-inner">
          <div className="home-hero-content">
            <span className="home-badge">
              <BsStars /> AI-Powered Fashion
            </span>

            <h1>
              Design the future of{" "}
              <span className="text-gradient">what you wear</span>
            </h1>

            <p className="home-hero-subtitle">
              WearMorphAI lets you create, morph, and visualize garments in
              real time. From concept to closet — your style, reimagined.
            </p>

            <div className="home-hero-actions">
              <Link to="/morph-room" className="home-btn home-btn--primary">
                Enter Morph Room
                <BsArrowRight />
              </Link>
              <Link to="/shop" className="home-btn home-btn--secondary">
                Explore Shop
              </Link>
            </div>

            <div className="home-hero-stats">
              <div>
                <strong>10k+</strong>
                <span>Looks morphed</span>
              </div>
              <div>
                <strong>500+</strong>
                <span>Designers</span>
              </div>
              <div>
                <strong>Real-time</strong>
                <span>AI previews</span>
              </div>
            </div>
          </div>

          <div className="home-hero-visual" aria-hidden="true">
            <div className="home-visual-card home-visual-card--main">
              <BsPalette />
              <span>Morph preview</span>
            </div>
            <div className="home-visual-card home-visual-card--accent">
              <BsMagic />
              <span>AI styling</span>
            </div>
          </div>
        </div>
      </section>

      <section className="home-features">
        <div className="home-container">
          <header className="home-section-header">
            <h2>Why WearMorph<span>AI</span></h2>
            <p>
              Everything you need to experiment with fashion — without leaving
              your browser.
            </p>
          </header>

          <div className="home-features-grid">
            {features.map((feature) => (
              <article key={feature.title} className="home-feature-card">
                <div className="home-feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-how">
        <div className="home-container">
          <header className="home-section-header">
            <h2>How it works</h2>
            <p>Three simple steps from inspiration to your wardrobe.</p>
          </header>

          <ol className="home-steps">
            {steps.map((step) => (
              <li key={step.number} className="home-step">
                <span className="home-step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-cta">
        <div className="home-container home-cta-inner">
          <div>
            <h2>Ready to morph your style?</h2>
            <p>
              Join WearMorphAI and start creating looks that are uniquely yours.
            </p>
          </div>
          <div className="home-cta-actions">
            <Link to="/register" className="home-btn home-btn--primary">
              Get started free
            </Link>
            <Link to="/about" className="home-btn home-btn--ghost">
              Learn more
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
