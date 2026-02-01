import RevealSection from "./components/RevealSection";

export default function App() {
  return (
    <>
      <section className="hero">
        <h1>Hi, I’m Snehal 👋</h1>
        <p>Frontend Developer | GSAP Animations</p>
      </section>

      {/*  <section className="spacer">
        <h1>Scroll Down ⬇️</h1>
      </section> */}

      <RevealSection
        title="Nature"
        text="Scroll-based storytelling experience."
        image="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
      />

      <RevealSection
        title="Mountains"
        text="GSAP makes animations smooth and powerful."
        image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
      />

      <RevealSection
        title="Adventure"
        text="Perfect for portfolio and product pages."
        image="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"
      />

      {/* <section className="spacer" /> */}
    </>
  );
}
