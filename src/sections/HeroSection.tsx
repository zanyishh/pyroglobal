"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useContactForm } from "@/context/ContactFormContext";

export default function HeroSection() {
    const { openContactForm } = useContactForm();
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Full-width Background Image Optimized for LCP */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero-power-plant.jpg"
                    alt="PyroGlobal Industrial Biomass Facility and Solid Energy Supply"
                    fill
                    priority
                    quality={90}
                    className="object-cover object-center bg-black"
                    sizes="100vw"
                />
            </div>

            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/80" />

            {/* Content */}
            <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-16 w-full text-center pt-32 pb-24">
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mono-label text-[#B8956A] block mb-8 text-[11px] tracking-[0.25em]"
                >
                    Biomass &amp; Solid Energy Solutions
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 1 }}
                    className="text-white mb-8 leading-[0.95]"
                    style={{
                        fontFamily: "var(--font-mono)",
                        fontWeight: 900,
                        textTransform: "uppercase",
                        letterSpacing: "-0.03em",
                        fontSize: "clamp(2.8rem, 7vw, 7rem)",
                    }}
                >
                    POWERING
                    <br />
                    <span
                        className="text-[#B8956A] block mt-2"
                        style={{
                            fontFamily: "var(--font-serif)",
                            fontStyle: "italic",
                            fontWeight: 400,
                            letterSpacing: "0.01em",
                            fontSize: "clamp(2rem, 5vw, 5rem)",
                            lineHeight: 1.15,
                        }}
                    >
                        the World&apos;s
                    </span>
                    INDUSTRY
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="text-white/70 text-base sm:text-lg max-w-lg mx-auto leading-relaxed mb-12 font-light"
                >
                    Global supplier of premium biomass fuels and solid energy materials.
                    Engineered for maximum efficiency, delivered at scale.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="flex flex-wrap gap-4 justify-center"
                >
                    <button
                        onClick={openContactForm}
                        className="inline-flex items-center gap-3 px-10 py-5 bg-[#B8956A] hover:bg-[#c9a47d] text-black font-semibold text-sm tracking-widest uppercase transition-all duration-300"
                        style={{ fontFamily: "var(--font-mono)" }}
                    >
                        Request Quote
                        <ArrowRight className="w-4 h-4" />
                    </button>
                    <Link
                        href="/#biomass"
                        className="inline-flex items-center gap-3 px-10 py-5 border border-white/30 hover:border-white hover:bg-white/10 text-white font-medium text-sm tracking-widest uppercase transition-all duration-300"
                        style={{ fontFamily: "var(--font-mono)" }}
                    >
                        Our Products
                    </Link>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="mt-20 flex justify-center gap-12 sm:gap-20 border-t border-white/15 pt-10 max-w-2xl mx-auto"
                >
                    {[
                        { value: "50K+", label: "Tons Annually" },
                        { value: "200+", label: "Global Clients" },
                        { value: "10+", label: "Countries" },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center">
                            <div
                                className="text-white text-2xl sm:text-3xl mb-1"
                                style={{
                                    fontFamily: "var(--font-mono)",
                                    fontWeight: 900,
                                }}
                            >
                                {stat.value}
                            </div>
                            <div className="mono-label text-white/50 text-[9px]">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <ChevronDown className="w-6 h-6 text-white/40" />
                </motion.div>
            </motion.div>
        </section>
    );
}
