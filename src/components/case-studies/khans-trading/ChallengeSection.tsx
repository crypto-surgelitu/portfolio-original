"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const challenges = [
  {
    icon: "verified_user",
    iconClass: "text-error",
    title: "Conveying Trust at High Value",
    description:
      "Buying a vehicle is a high-value decision. The platform had to signal trust immediately: inspected vehicles, transparent pricing, and verified provenance.",
  },
  {
    icon: "directions_car",
    iconClass: "text-primary",
    title: "Premium Inventory Presentation",
    description:
      "Curated vehicles across body types \u2014 SUV, Sedan, Hatchback, Pickup, Van, and Luxury \u2014 needed a browsing experience that feels premium and stays effortless.",
  },
  {
    icon: "route",
    iconClass: "text-on-surface-variant",
    title: "Streamlining the Buying Journey",
    description:
      "From first enquiry to handover, the path had to be obvious: a clear buying process, NTSA documentation support, and trade-in options made visible.",
  },
];

function ChallengeCard({
  challenge,
  index,
}: {
  challenge: (typeof challenges)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
      transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
      className="flex-none w-[85vw] md:w-[450px] snap-start group relative bg-surface-elevated border border-border-subtle hover:border-primary transition-all duration-500 overflow-hidden rounded-xl smooth-hover"
    >
      <div className="p-8 relative z-10">
        <span className={`material-symbols-outlined ${challenge.iconClass} mb-4 text-4xl`}>
          {challenge.icon}
        </span>
        <h3 className="font-headline-md text-headline-md text-on-surface mb-3">
          {challenge.title}
        </h3>
        <p className="font-body-md text-body-md text-text-muted mb-6">
          {challenge.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function ChallengeSection() {
  const sectionRef = useRef(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const scrollByCard = (direction: 1 | -1) => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    scroller.scrollBy({
      left: direction * Math.min(scroller.clientWidth * 0.85, 474),
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="bg-surface py-section-v-mobile md:py-section-v border-y border-border-subtle"
    >
      <div className="max-w-container-preferred mx-auto px-gutter">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16"
        >
          <h2 className="font-headline-xl text-headline-xl text-on-surface mb-stack-md">
            The Challenge
          </h2>
          <p className="font-body-lg text-body-lg text-text-muted max-w-3xl">
            Building a premium, trustworthy automotive inventory system with transparent pricing
            &mdash; one that conveys trust and streamlines the buying journey from first enquiry to
            handover.
          </p>
        </motion.div>

        <div className="relative group/scroll">
          <div
            ref={scrollRef}
            className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {challenges.map((c, i) => (
              <ChallengeCard key={c.title} challenge={c} index={i} />
            ))}
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="h-[2px] flex-1 bg-surface-container-highest relative overflow-hidden rounded-full">
              <div className="absolute inset-0 bg-primary w-1/3 transition-all duration-500 rounded-full" />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Scroll challenges left"
                onClick={() => scrollByCard(-1)}
                className="p-2 border border-border-subtle hover:border-primary rounded-full text-on-surface-variant hover:text-primary transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-sm select-none">arrow_back</span>
              </button>
              <button
                type="button"
                aria-label="Scroll challenges right"
                onClick={() => scrollByCard(1)}
                className="p-2 border border-border-subtle hover:border-primary rounded-full text-on-surface-variant hover:text-primary transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-sm select-none">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
