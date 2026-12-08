import { m } from "framer-motion";

// Fades content in and slides it up a little the first time it scrolls into
// view. It wraps a card instead of animating the card itself, so the card's own
// CSS hover transform (e.g. .hover-lift) keeps working after the animation.
// Visitors who ask their system for reduced motion get a plain fade
// (see MotionConfig in App.jsx).
export default function Reveal({ children, delay = 0, className }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </m.div>
  );
}
