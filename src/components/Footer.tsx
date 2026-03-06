"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useContactForm } from "@/context/ContactFormContext";

export default function Footer() {
    const { openContactForm } = useContactForm();

    return (
        <footer className="bg-[#050505] text-[#F5F4F0] selection:bg-[#B8956A] selection:text-black">

            {/* Top CTA Section - Massive and Airy */}
            <div className="border-t border-[#1a1a1a] pt-32 pb-24 sm:pt-40 sm:pb-32 px-6 sm:px-10 lg:px-16">
                <div className="max-w-[1440px] mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
                    >
                        <h2
                            className="text-[clamp(3rem,8vw,8rem)] leading-[0.9] mb-8"
                            style={{ fontFamily: "var(--font-mono)", fontWeight: 900, textTransform: "uppercase" }}
                        >
                            ENGINEER YOUR <br className="hidden sm:block" />
                            <span className="text-[#B8956A]">ENERGY SUPPLY</span>
                        </h2>

                        <p className="text-[#666] text-lg sm:text-xl font-light max-w-2xl mx-auto mb-16 leading-relaxed">
                            Partner with PyroGlobal for reliable, high-efficiency biomass and solid fuel solutions scaled for industrial demands.
                        </p>

                        <button
                            onClick={openContactForm}
                            className="group relative inline-flex items-center justify-center gap-4 bg-[#F5F4F0] text-black px-12 py-6 overflow-hidden transition-all duration-500 hover:bg-[#B8956A]"
                        >
                            <span className="relative z-10 heading-mono tracking-widest text-sm sm:text-base group-hover:text-black uppercase">
                                Request a Quote
                            </span>
                            <ArrowUpRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Links Section */}
            <div className="border-t border-[#1a1a1a] bg-black py-20 px-6 sm:px-10 lg:px-16">
                <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 lg:gap-24">

                    {/* Brand Column (Spans 5) */}
                    <div className="md:col-span-5">
                        <Link href="#hero" className="flex items-center gap-4 mb-10 inline-block">
                            <div className="flex items-center gap-4">
                                <Image
                                    src="/images/logo.png"
                                    alt="PyroGlobal Logo"
                                    width={64}
                                    height={64}
                                    className="rounded-full border border-[#222]"
                                />
                                <span className="heading-mono text-3xl tracking-widest text-white">
                                    PYRO GLOBAL
                                </span>
                            </div>
                        </Link>

                        <div className="mb-10 text-[#666] font-light text-base leading-relaxed space-y-2">
                            <p className="serif-accent text-lg text-[#B8956A] italic">
                                A Brand of Sharmithra Enterprises Pvt. Ltd.
                            </p>
                            <p className="max-w-md">
                                Setting the global standard for industrial biomass and solid energy supply.
                            </p>
                        </div>
                    </div>

                    {/* Navigation Columns (Spans 7) */}
                    <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-12">

                        {/* Column 1: Explore */}
                        <div>
                            <h4 className="mono-label text-[#888] text-[10px] tracking-[0.2em] mb-8 uppercase">
                                Explore
                            </h4>
                            <ul className="space-y-5 text-[15px] font-light">
                                <li>
                                    <Link href="#about" className="text-[#555] hover:text-[#B8956A] transition-colors duration-300">About Us</Link>
                                </li>
                                <li>
                                    <Link href="#industries" className="text-[#555] hover:text-[#B8956A] transition-colors duration-300">Industries</Link>
                                </li>
                                <li>
                                    <Link href="#gallery" className="text-[#555] hover:text-[#B8956A] transition-colors duration-300">Facility Gallery</Link>
                                </li>
                            </ul>
                        </div>

                        {/* Column 2: Solutions */}
                        <div>
                            <h4 className="mono-label text-[#888] text-[10px] tracking-[0.2em] mb-8 uppercase">
                                Solutions
                            </h4>
                            <ul className="space-y-5 text-[15px] font-light">
                                <li>
                                    <Link href="#biomass" className="text-[#555] hover:text-[#B8956A] transition-colors duration-300">Biomass Fuels</Link>
                                </li>
                                <li>
                                    <Link href="#solid-energy" className="text-[#555] hover:text-[#B8956A] transition-colors duration-300">Solid Energy</Link>
                                </li>
                            </ul>
                        </div>

                        {/* Column 3: Contact */}
                        <div>
                            <h4 className="mono-label text-[#888] text-[10px] tracking-[0.2em] mb-8 uppercase">
                                Contact
                            </h4>
                            <ul className="space-y-6 text-[15px] font-light text-[#555]">
                                <li className="flex items-start gap-4 hover:text-[#B8956A] transition-colors duration-300 group">
                                    <MapPin className="w-5 h-5 shrink-0" />
                                    <span>
                                        Kochi, Kerala<br />
                                        India
                                    </span>
                                </li>
                                <li>
                                    <a href="mailto:sharmithraenterprises@gmail.com" className="flex items-center gap-4 hover:text-[#B8956A] transition-colors duration-300">
                                        <Mail className="w-5 h-5 shrink-0" />
                                        <span>Email Us</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="tel:+919942590200" className="flex items-center gap-4 hover:text-[#B8956A] transition-colors duration-300">
                                        <Phone className="w-5 h-5 shrink-0" />
                                        <span>+91 9942590200</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="tel:+918610150880" className="flex items-center gap-4 hover:text-[#B8956A] transition-colors duration-300">
                                        <Phone className="w-5 h-5 shrink-0" />
                                        <span>+91 8610150880</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                </div>

                {/* Sub-footer Copyright */}
                <div className="max-w-[1440px] mx-auto mt-24 pt-8 border-t border-[#1a1a1a] flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="mono-label text-[#444] text-[10px] tracking-[0.2em] uppercase">
                        © {new Date().getFullYear()} Sharmithra Enterprises Pvt. Ltd. All Rights Reserved.
                    </p>
                    <p className="mono-label text-[#444] text-[10px] tracking-[0.2em] uppercase">
                        Designed for Industry
                    </p>
                </div>
            </div>
        </footer>
    );
}
