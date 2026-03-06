"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";

import Link from "next/link";
import { products } from "@/data/products";

const biomassProducts = products.filter((p) => p.category === "Biomass");

export default function BiomassSection() {
    return (
        <section id="biomass" className="section-padding section-cream">
            <div className="max-w-[1440px] mx-auto">
                <SectionHeading
                    label="Biomass Products"
                    title="BIOMASS FUELS"
                    description="Sustainable, high-performance biomass briquettes and raw materials for industrial energy generation."
                />

                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-px bg-[#E0DED8]">
                    {biomassProducts.map((product, index) => (
                        <Link key={product.slug} href={`/products/${product.slug}`} className="contents">
                            <motion.div
                                key={product.name}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ delay: index * 0.06, duration: 0.7 }}
                                className="group bg-[#F5F4F0] p-6 sm:p-8 cursor-pointer hover:bg-[#ECEAE4] transition-colors duration-600"
                            >
                                <div className="relative w-full aspect-square mb-6 flex items-center justify-center img-hover-zoom overflow-hidden">
                                    <Image
                                        src={product.imageUrl}
                                        alt={product.name}
                                        width={320}
                                        height={320}
                                        className="object-contain w-[85%] h-[85%]"
                                    />
                                </div>

                                <h3 className="heading-mono text-sm sm:text-base text-[#1A1A1A] mb-2 leading-tight">
                                    {product.name}
                                </h3>

                                <p className="mono-label text-[9px] text-[#B8956A]">
                                    {product.specifications["Calorific Value"] || "Premium Biomass"}
                                </p>
                            </motion.div>
                        </Link>
                    ))}
                    {/* Filler to prevent plain box in 2 and 3 col layouts */}
                    <div className="bg-[#F5F4F0] xl:hidden" aria-hidden="true" />
                </div>
            </div>
        </section>
    );
}
