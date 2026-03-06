"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const products = [
    {
        name: "Sawdust",
        description: "Premium quality industrial sawdust for biomass power generation. High calorific value, low moisture content.",
        specs: ["Moisture: <12%", "Calorific: 4,200 kcal/kg", "Ash: <2%"],
        image: "/images/sawdust.png",
    },
    {
        name: "Wood Chips",
        description: "Precision-cut hardwood and softwood chips. Ideal for industrial boilers and CHP plants.",
        specs: ["Size: 30-50mm", "Calorific: 3,800 kcal/kg", "Density: 250 kg/m³"],
        image: "/images/woodchips.png",
    },
    {
        name: "Indonesia Coal",
        description: "High-grade Indonesian thermal coal for industrial applications. Premium mines with strict quality control.",
        specs: ["GCV: 5,800 kcal/kg", "Sulphur: <0.8%", "Ash: <8%"],
        image: "/images/coal.png",
    },
    {
        name: "Pinewood Pellets",
        description: "ENplus certified pinewood pellets manufactured to the highest standards. Ultra-low emissions.",
        specs: ["Diameter: 6-8mm", "Calorific: 4,800 kcal/kg", "Moisture: <8%"],
        image: "/images/pinewood-pellets.png",
    },
    {
        name: "Coconut Pellets",
        description: "Sustainable coconut biomass pellets from plantation waste. Carbon-neutral fuel with excellent combustion.",
        specs: ["Calorific: 4,500 kcal/kg", "Ash: <3%", "Carbon neutral"],
        image: "/images/coconut-pellets.png",
    },
];

export default function ProductsSection() {
    return (
        <section id="products" className="section-padding section-black">
            <div className="max-w-[1400px] mx-auto">
                <SectionHeading
                    label="Our Products"
                    title="PREMIUM FUELS"
                    description="Industry-leading biomass fuels and solid energy solutions engineered for maximum efficiency and reliability."
                    dark
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#2A2A2A]">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="group bg-[#0A0A0A] p-8 sm:p-10 flex flex-col cursor-pointer hover:bg-[#111] transition-colors duration-500"
                        >
                            {/* Product Image */}
                            <div className="relative w-full aspect-square mb-8 overflow-hidden flex items-center justify-center">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    width={400}
                                    height={400}
                                    className="object-contain w-4/5 h-4/5 group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            {/* Name */}
                            <h3 className="heading-mono text-2xl text-[#F3F3F1] mb-4">
                                {product.name}
                            </h3>

                            {/* Description */}
                            <p className="text-[#888] text-sm leading-relaxed mb-6 flex-grow">
                                {product.description}
                            </p>

                            {/* Specs */}
                            <div className="space-y-2 mb-6 pt-6 border-t border-[#2A2A2A]">
                                {product.specs.map((spec) => (
                                    <div
                                        key={spec}
                                        className="mono-label text-[#666] flex items-center gap-2"
                                    >
                                        <div className="w-1 h-1 rounded-full bg-[#C8A45C]" />
                                        {spec}
                                    </div>
                                ))}
                            </div>

                            {/* CTA */}
                            <div className="flex items-center gap-2 mono-label text-[#C8A45C] group-hover:text-[#F3F3F1] transition-colors">
                                View Details
                                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </motion.div>
                    ))}
                    {/* Filler for 2 and 3 col layouts to prevent plain box */}
                    <div className="bg-[#0A0A0A] hidden md:block" aria-hidden="true" />
                </div>
            </div>
        </section>
    );
}
