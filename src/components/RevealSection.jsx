import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function RevealSection({ title, text, image }) {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const textRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // IMAGE MASK REVEAL (REPLAYS NATURALLY)
      gsap.fromTo(
        imageRef.current,
        { y: "100%", scale: 1.2 },
        {
          y: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "top center",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );

      // TEXT PARALLAX
      gsap.from(textRefs.current, {
        y: 80,
        opacity: 0,
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "top center",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="reveal-section">
      <div className="content">
        <h2 ref={(el) => (textRefs.current[0] = el)}>{title}</h2>
        <p ref={(el) => (textRefs.current[1] = el)}>{text}</p>
      </div>

      <div className="image-wrapper">
        <img ref={imageRef} src={image} />
      </div>
    </section>
  );
}
