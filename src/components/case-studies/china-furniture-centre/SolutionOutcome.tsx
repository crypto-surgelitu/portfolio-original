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
              Curated Catalog, Direct Enquiries
            </h3>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              A curated catalog system with seamless WhatsApp click-to-chat flows for direct trade
              enquiries &mdash; a premium, minimalist experience that organizes home, office, and
              outdoor furniture into collections and turns browsing into conversations with the
              showroom.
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
              storefront
            </span>
            <h4 className="font-headline-md text-headline-md text-on-surface">
              A Direct Inbound Channel
            </h4>
            <p className="font-body-md text-body-md text-text-muted mt-2">
              Enquiries now arrive through WhatsApp and a contact form, giving the showroom a
              direct inbound channel.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="bg-surface rounded-xl border border-border-subtle p-stack-md flex-grow flex flex-col justify-center smooth-hover"
          >
            <span className="material-symbols-outlined text-primary text-4xl mb-4">
              diamond
            </span>
            <p className="font-body-md text-body-md text-on-surface-variant">
              A production site that presents the brand professionally and structures the catalog
              by category.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
