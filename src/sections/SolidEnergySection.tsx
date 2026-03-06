"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";

import Link from "next/link";
import { products } from "@/data/products";

const solidEnergyProducts = products.filter((p) => p.category === "Solid Energy");

export default function SolidEnergySection() {
    return (
        <section id="solid-energy" className="section-padding section-black">
            <div className="max-w-[1440px] mx-auto">
                <SectionHeading
                    label="Solid Energy"
                    title="SOLID FUELS &amp; ASH"
                    description="Premium coal, industrial pellets, and combustion byproducts for power generation and construction."
                    dark
                />

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#252525]">
                    {solidEnergyProducts.map((product, index) => (
                        <Link key={product.slug} href={`/products/${product.slug}`} className="contents">
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ delay: index * 0.08, duration: 0.7 }}
                                className="group bg-[#0C0C0C] p-8 sm:p-10 cursor-pointer hover:bg-[#141414] transition-colors duration-600 h-full flex flex-col"
                            >
                                <div className="relative w-full aspect-square mb-8 flex flex-col items-center justify-center img-hover-zoom overflow-hidden">
                                    <Image
                                        src={product.imageUrl}
                                        alt={product.name}
                                        width={400}
                                        height={400}
                                        className="object-contain w-[80%] h-[80%]"
                                    />
                                </div>

                                <h3 className="heading-mono text-base sm:text-lg text-[#F5F4F0] mb-3 leading-tight">
                                    {product.name}
                                </h3>

                                <p className="mono-label text-[9px] text-[#B8956A] mt-auto">
                                    {product.specifications["Gross Calorific Value"] || product.specifications["Class"] || "Premium Quality"}
                                </p>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
