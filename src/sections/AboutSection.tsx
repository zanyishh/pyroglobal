"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { useContactForm } from "@/context/ContactFormContext";

const stats = [
    { value: "15+", label: "Years of Excellence" },
    { value: "500K+", label: "Tons Delivered" },
    { value: "99.5%", label: "Quality Rate" },
    { value: "48hr", label: "Avg. Dispatch" },
];

export default function AboutSection() {
    const { openContactForm } = useContactForm();
    return (
        <section id="about" className="relative">
            {/* ═══════════════════════════════════════
                PART 1 — Dark Header & Stats Box
            ═══════════════════════════════════════ */}
            <div className="section-black section-padding pb-20 sm:pb-24 lg:pb-32">
                <div className="max-w-[1440px] mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-end">
                        {/* Who We Are Title */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="mono-label text-[#B8956A] block mb-6">About Us</span>
                            <div className="h-[1px] w-12 bg-[#B8956A] mb-10" />
                            <h2 className="heading-mono text-[clamp(2.5rem,5vw,5rem)] text-white mb-6 leading-[0.95]">
                                WHO WE ARE
                            </h2>
                            <p className="serif-accent text-2xl sm:text-3xl text-[#D4B896] leading-snug">
                                Global Leaders in Biomass <br />
                                &amp; Solid Energy Solutions
                            </p>
                        </motion.div>

                        {/* Stats Dark Box */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="bg-[#1A1A1A] p-10 sm:p-14 border border-[#2A2A2A]"
                        >
                            <div className="grid grid-cols-2 gap-y-12 gap-x-8">
                                {stats.map((stat) => (
                                    <div key={stat.label} className="text-center">
                                        <div className="heading-mono text-4xl sm:text-5xl text-white mb-3">
                                            {stat.value}
                                        </div>
                                        <div className="mono-label text-[#B8956A]">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* ═══════════════════════════════════════
                PART 2 — Mission Text & Factory Image
            ═══════════════════════════════════════ */}
            <div className="section-cream section-padding">
                <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">

                    {/* Left: Text Content (6 cols) */}
                    <div className="lg:col-span-6 order-2 lg:order-1">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="mono-label text-[#B8956A] block mb-5">Our Mission</span>
                            <div className="h-[1px] w-12 bg-[#B8956A] mb-10" />
                            <h3 className="serif-accent text-[clamp(2rem,3vw,3rem)] text-[#1A1A1A] leading-[1.3] mb-8">
                                Powering industries worldwide with premium, sustainably sourced biomass energy.
                            </h3>
                            <p className="text-[#7A7A72] text-lg leading-[1.9] font-light mb-6">
                                PyroGlobal Energy Solutions is a leading supplier and manufacturer of premium solid biofuels and industrial energy materials. We specialize in high-efficiency biomass fuels used in power plants, boilers, and industrial heating systems worldwide.
                            </p>
                            <p className="text-[#9A9A92] text-lg leading-[1.9] font-light">
                                From raw biomass materials to engineered briquettes and pellets, we deliver reliable energy solutions at industrial scale across 10+ countries. Our vertically integrated supply chain ensures quality control from source to delivery.
                            </p>

                            <button
                                onClick={openContactForm}
                                className="mt-14 inline-block border border-[#1A1A1A] px-10 py-5 mono-label hover:bg-[#1A1A1A] hover:text-white transition-colors duration-400 cursor-pointer"
                            >
                                Learn More
                            </button>
                        </motion.div>
                    </div>

                    {/* Right: Framed Image (6 cols) */}
                    <div className="lg:col-span-6 order-1 lg:order-2">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="relative aspect-[4/3] w-full"
                        >
                            <Image
                                src="/images/about-facility-4k.png"
                                alt="Modern industrial biomass facility"
                                fill
                                className="object-cover border-[6px] border-[#F5F4F0] shadow-xl z-10"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            {/* Decorative framing lines behind image */}
                            <div className="absolute -inset-4 sm:-inset-6 border border-[#D4B896]/40 z-0" />
                            <div className="absolute -inset-8 sm:-inset-12 border border-[#D4B896]/20 z-0 hidden sm:block" />
                        </motion.div>
                    </div>

                </div>
            </div>

            {/* ═══════════════════════════════════════
                PART 3 — Operations Pillars
            ═══════════════════════════════════════ */}
            <div className="bg-[#EEEDEA] section-padding pt-16 sm:pt-20 lg:pt-24 border-t border-[#D6D5D0]">
                <div className="max-w-[1440px] mx-auto">

                    <div className="flex flex-col mb-16 sm:mb-20">
                        <span className="mono-label text-[#7A7A72] block mb-4">The Process</span>
                        <h3 className="heading-mono text-3xl sm:text-4xl text-[#1A1A1A]">HOW WE OPERATE</h3>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12 lg:gap-20">
                        {[
                            {
                                num: "01",
                                title: "SUSTAINABLE SOURCING",
                                text: "Partnering with certified suppliers to source raw biomass responsibly, ensuring strong environmental compliance and tracking."
                            },
                            {
                                num: "02",
                                title: "INDUSTRIAL ENGINEERING",
                                text: "State-of-the-art facilities transform raw materials into clean, premium briquettes, pellets, and high-grade energy fuels."
                            },
                            {
                                num: "03",
                                title: "GLOBAL LOGISTICS",
                                text: "Reliable delivery network spanning across 10+ countries with an average rapid dispatch time of just 48 hours for bulk orders."
                            }
                        ].map((pillar, i) => (
                            <motion.div
                                key={pillar.num}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15, duration: 0.8 }}
                                className="relative group"
                            >
                                {/* Giant background number */}
                                <div className="absolute top-0 left-0 text-[100px] sm:text-[140px] leading-none heading-mono text-[#D6D5D0]/30 -z-10 -ml-4 sm:-ml-8 -mt-8 sm:-mt-12 group-hover:text-[#D6D5D0]/80 transition-colors duration-500">
                                    {pillar.num}
                                </div>
                                <div className="h-[2px] w-12 bg-[#B8956A] mb-6 sm:mb-8" />
                                <h4 className="heading-mono text-lg sm:text-xl text-[#1A1A1A] mb-4 tracking-wide">
                                    {pillar.title}
                                </h4>
                                <p className="text-[#7A7A72] text-sm sm:text-base leading-[1.8] font-light">
                                    {pillar.text}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ═══════════════════════════════════════
                PART 4 — Tagline Strip
            ═══════════════════════════════════════ */}
            <div className="bg-[#1A1A1A] py-16 sm:py-20">
                <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-20 text-center">
                    <p className="serif-accent text-xl sm:text-2xl text-[#D4B896] tracking-wide">
                        &ldquo;Energy that fuels progress, sustainably.&rdquo;
                    </p>
                </div>
            </div>
        </section>
    );
}
