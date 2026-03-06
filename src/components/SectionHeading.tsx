"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
    label: string;
    title: string;
    description?: string;
    dark?: boolean;
}

export default function SectionHeading({ label, title, description, dark = false }: SectionHeadingProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="mb-16 sm:mb-20"
        >
            <span className={`mono-label block mb-4 ${dark ? "text-[#B8956A]" : "text-[#7A7A72]"}`}>
                {label}
            </span>
            <div className="divider mb-8" />
            <h2 className={`heading-mono text-[clamp(2rem,5vw,4.5rem)] ${dark ? "text-[#F5F4F0]" : "text-[#1A1A1A]"} mb-6`}>
                {title}
            </h2>
            {description && (
                <p className={`text-base sm:text-lg max-w-2xl leading-relaxed font-light ${dark ? "text-[#666]" : "text-[#7A7A72]"}`}>
                    {description}
                </p>
            )}
        </motion.div>
    );
}
