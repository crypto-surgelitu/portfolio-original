"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { projectLinks } from "@/config/site";

const LIVE_URL = projectLinks.khansTrading;

export default function HeroSection() {
  return (
    <section className="max-w-container-preferred mx-auto px-gutter pt-section-v-mobile md:pt-section-v pb-stack-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
        <div className="lg:col-span-6 flex flex-col gap-stack-md z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="font-label-caps text-label-caps text-primary uppercase tracking-widest"
          >
            Case Study &middot; 2026
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-surface"
          >
            Khans Trading Ltd: A Next.js Dealership Platform for Premium Vehicles
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="font-body-lg text-body-lg text-on-surface-variant max-w-xl"
          >
            Khans Trading Ltd is a premium vehicle dealership in Mombasa, Kenya, offering curated,
            inspected vehicles with transparent pricing, NTSA documentation support, and trade-in
            services. It needed a platform that conveys trust and streamlines the buying journey.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
            className="flex flex-wrap gap-stack-md"
          >
            <div>
              <p className="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-1">
                Role
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Frontend Development
              </p>
            </div>
            <div>
              <p className="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-1">
                Tech
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Next.js, TypeScript, shadcn/ui
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex bg-primary-container text-background-base font-button text-button px-8 py-4 rounded hover:bg-primary smooth-hover transition-all duration-300 items-center justify-center gap-2 mt-stack-sm min-h-[44px]"
            >
              Visit Live Site
              <span className="material-symbols-outlined text-sm select-none">open_in_new</span>
            </a>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="lg:col-span-12 mt-stack-lg"
        >
          <div className="rounded-xl overflow-hidden border border-border-subtle bg-surface-elevated smooth-hover">
            <Image
              alt="Screenshot of the Khans Trading Ltd website showing the hero headline &quot;Find the vehicle that fits your life&quot; over a black SUV with a vehicle search panel filtering by make, model, price, and body type."
              src="/assets/khans-trading.webp"
              width={1200}
              height={599}
              className="w-full h-auto object-cover opacity-90 transition-opacity duration-500 hover:opacity-100"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
