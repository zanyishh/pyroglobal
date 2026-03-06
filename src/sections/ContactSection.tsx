"use client";

import { motion } from "framer-motion";
import { Phone, MapPin } from "lucide-react";
import Image from "next/image";
import { useContactForm } from "@/context/ContactFormContext";

export default function ContactSection() {
    const { openContactForm } = useContactForm();

    return (
        <section id="contact" className="relative bg-[#0C0C0C] overflow-hidden">
            {/* Subtle top border */}
            <div className="h-[1px] bg-gradient-to-r from-transparent via-[#B8956A]/30 to-transparent" />

            {/* Main Content */}
            <div className="max-w-[900px] mx-auto px-6 sm:px-10 lg:px-16 py-32 sm:py-40 lg:py-48 text-center">
                {/* Logo */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex justify-center mb-10"
                >
                    <Image
                        src="/images/logo.png"
                        alt="PyroGlobal Logo"
                        width={80}
                        height={80}
                        className="rounded-full"
                    />
                </motion.div>

                {/* Brand Name */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="heading-mono text-[clamp(2rem,4vw,3.5rem)] text-white mb-4 leading-[0.95]"
                >
                    PYRO GLOBAL
                </motion.h2>

                {/* Brand Tagline */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="serif-accent text-[#B8956A] text-lg sm:text-xl mb-16"
                >
                    A Brand of Sharmithra Enterprises Pvt. Ltd.
                </motion.p>

                {/* Divider */}
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: 60 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="h-[1px] bg-[#333] mx-auto mb-16"
                />

                {/* Contact Details */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.35 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-16 mb-20"
                >
                    {/* Location */}
                    <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4 text-[#B8956A]" />
                        <span className="text-[#999] text-sm font-light">Kochi, Kerala, India</span>
                    </div>

                    {/* Phone 1 */}
                    <a href="tel:+919942590200" className="flex items-center gap-3 hover:text-[#B8956A] transition-colors duration-300">
                        <Phone className="w-4 h-4 text-[#B8956A]" />
                        <span className="text-[#999] text-sm font-light">+91 9942590200</span>
                    </a>

                    {/* Phone 2 */}
                    <a href="tel:+918610150880" className="flex items-center gap-3 hover:text-[#B8956A] transition-colors duration-300">
                        <Phone className="w-4 h-4 text-[#B8956A]" />
                        <span className="text-[#999] text-sm font-light">+91 8610150880</span>
                    </a>
                </motion.div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.45 }}
                >
                    <button
                        onClick={openContactForm}
                        className="inline-flex items-center gap-3 px-14 py-5 bg-[#B8956A] hover:bg-[#c9a47d] text-black text-sm tracking-[0.2em] uppercase font-bold transition-all duration-300"
                        style={{ fontFamily: "var(--font-mono)" }}
                    >
                        Get In Touch
                    </button>
                </motion.div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-[#1A1A1A]">
                <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-6 text-center">
                    <p className="mono-label text-[#444] text-[9px]">
                        © {new Date().getFullYear()} Sharmithra Enterprises Pvt. Ltd. All Rights Reserved.
                    </p>
                </div>
            </div>
        </section>
    );
}
