"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function SolutionOutcome() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="max-w-container-preferred mx-auto px-gutter py-section-v-mobile md:py-section-v border-t border-border-subtle"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="font-headline-xl text-headline-xl text-on-surface mb-stack-lg text-center"
      >
        The Solution &amp; Outcome
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="md:col-span-8 bg-surface rounded-xl border border-border-subtle overflow-hidden flex flex-col smooth-hover"
        >
          <div className="p-stack-lg flex-grow flex flex-col justify-end">
            <h3 className="font-headline-lg text-headline-lg text-on-surface mb-4">
              Browse, Understand, Enquire
            </h3>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              A category-based browsing UI, a clear 4-step buying process, and integrated direct
              enquiry and reservation flows &mdash; a premium dealership experience built around
              transparency and trust, from body-type and make browsing to direct WhatsApp and
              phone contact.
            </p>
          </div>
        </motion.div>

        <div className="md:col-span-4 flex flex-col gap-gutter">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="bg-surface rounded-xl border border-border-subtle p-stack-md flex-grow flex flex-col justify-center items-center text-center smooth-hover relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="material-symbols-outlined text-primary text-5xl mb-4">
              handshake
            </span>
            <h4 className="font-headline-md text-headline-md text-on-surface">
              Frictionless to Handover
            </h4>
            <p className="font-body-md text-body-md text-text-muted mt-2">
              Buyers enquire or reserve directly via WhatsApp and phone, reducing friction from
              first enquiry to handover.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="bg-surface rounded-xl border border-border-subtle p-stack-md flex-grow flex flex-col justify-center smooth-hover"
          >
            <span className="material-symbols-outlined text-primary text-4xl mb-4">
              verified
            </span>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Verified provenance, honest dealing, and end-to-end support &mdash; including NTSA
              documentation and trade-ins &mdash; are visible at every step.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
