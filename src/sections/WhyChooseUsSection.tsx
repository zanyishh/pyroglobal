"use client";

import { motion } from "framer-motion";
import { Zap, Leaf, Globe2, Truck, Settings } from "lucide-react";

const features = [
    {
        icon: Zap,
        title: "High Energy Efficiency",
        description: "Superior calorific value with optimized burn characteristics for maximum energy output per ton.",
    },
    {
        icon: Leaf,
        title: "Sustainable & Low Emissions",
        description: "Engineered for clean combustion. Meet and exceed environmental compliance standards effortlessly.",
    },
    {
        icon: Globe2,
        title: "Global Bulk Supply",
        description: "Established supply chains across 10+ countries. Container loads to vessel-sized bulk shipments.",
    },
    {
        icon: Truck,
        title: "Reliable Logistics",
        description: "End-to-end logistics with real-time tracking. Guaranteed delivery timelines, every time.",
    },
    {
        icon: Settings,
        title: "Custom Specifications",
        description: "Tailored fuel specs to match your exact requirements. Custom particle sizes, moisture, and blending.",
    },
];

export default function WhyChooseUsSection() {
    return (
        <section id="why-choose-us" className="section-padding section-black">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
                <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">

                    {/* Left Column: Sticky Header */}
                    <div className="lg:col-span-5 relative">
                        <div className="lg:sticky lg:top-32">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <span className="mono-label text-[#B8956A] block mb-6">Why Choose Us</span>
                                <div className="h-[1px] w-12 bg-[#B8956A] mb-10" />
                                <h2 className="heading-mono text-[clamp(2.5rem,5vw,5rem)] text-white mb-8 leading-[0.95]">
                                    THE<br />ADVANTAGE
                                </h2>
                                <p className="text-[#7A7A72] text-lg sm:text-xl leading-[1.8] font-light max-w-md">
                                    What sets PyroGlobal apart in the global biomass and solid fuel industry. We don't just supply fuel; we engineer predictable, high-performance energy solutions.
                                </p>
                            </motion.div>
                        </div>
                    </div>

                    {/* Right Column: Features List */}
                    <div className="lg:col-span-7">
                        <div className="border-t border-[#252525]">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ delay: index * 0.1, duration: 0.7 }}
                                    className="group flex flex-col sm:flex-row items-start gap-6 sm:gap-10 py-12 sm:py-16 border-b border-[#252525] hover:bg-[#111] -mx-6 px-6 sm:mx-0 sm:px-0 sm:hover:bg-transparent transition-colors duration-500"
                                >
                                    {/* Number & Icon Container */}
                                    <div className="flex items-center sm:items-start gap-6 shrink-0">
                                        <span className="heading-mono text-[#333] text-2xl sm:text-3xl pt-1 w-10 sm:w-12 group-hover:text-[#555] transition-colors duration-400">
                                            0{index + 1}
                                        </span>

                                        <div className="w-14 h-14 sm:w-16 sm:h-16 border border-[#252525] flex items-center justify-center shrink-0 group-hover:border-[#B8956A] bg-[#0C0C0C] transition-all duration-400 group-hover:scale-110">
                                            <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#B8956A]" />
                                        </div>
                                    </div>

                                    {/* Text Content */}
                                    <div className="flex-1 mt-2 sm:mt-1">
                                        <h3 className="heading-mono text-xl sm:text-2xl text-[#F5F4F0] mb-4 group-hover:text-[#B8956A] transition-colors duration-400 tracking-wide uppercase">
                                            {feature.title}
                                        </h3>
                                        <p className="text-[#888] text-base sm:text-lg leading-[1.8] max-w-xl font-light">
                                            {feature.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
