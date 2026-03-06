"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Factory, Flame, Building2, Cog, UtensilsCrossed } from "lucide-react";

const industries = [
    {
        name: "Power Plants",
        description: "Biomass co-firing and dedicated biomass power generation with continuous bulk supply.",
        icon: Flame,
    },
    {
        name: "Industrial Boilers",
        description: "Steam and hot water boiler systems running on pellets, sawdust, and biomass blends.",
        icon: Factory,
    },
    {
        name: "Brick Kilns",
        description: "Cost-effective solid fuel for brick manufacturing kilns with consistent heat output.",
        icon: Building2,
    },
    {
        name: "Manufacturing",
        description: "Process heat and steam generation for diverse manufacturing operations.",
        icon: Cog,
    },
    {
        name: "Food Processing",
        description: "Clean-burning biomass fuels for food-grade heating and drying applications.",
        icon: UtensilsCrossed,
    },
];

export default function IndustriesSection() {
    return (
        <section id="industries" className="section-padding section-cream">
            <div className="max-w-[1440px] mx-auto">
                <SectionHeading
                    label="Industries Served"
                    title="POWERING EVERY SECTOR"
                    description="Trusted energy partner across diverse industries with customized fuel solutions."
                />

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 lg:gap-y-24">
                    {industries.map((industry, index) => (
                        <motion.div
                            key={industry.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ delay: index * 0.1, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                            className="group cursor-pointer border-t border-[#DEDCD5] pt-8"
                        >
                            <div className="mb-8">
                                <industry.icon className="w-8 h-8 text-[#B8956A] group-hover:scale-110 transition-transform duration-500" strokeWidth={1.5} />
                            </div>

                            <span className="mono-label text-[#7A7A72] text-[10px] block mb-4">
                                0{index + 1}
                            </span>

                            <h3 className="heading-mono text-xl sm:text-2xl text-[#1A1A1A] mb-4">
                                {industry.name}
                            </h3>

                            <p className="text-[#555] text-base leading-relaxed font-light">
                                {industry.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
