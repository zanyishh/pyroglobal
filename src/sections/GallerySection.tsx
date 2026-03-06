"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";

const galleryItems = [
    { title: "Premium Sawdust", subtitle: "100% Natural Biomass Fuel", image: "/images/gallery-sawdust.png" },
    { title: "Premium Wood Chips", subtitle: "100% Natural Biomass Fuel", image: "/images/gallery-wood-chips.jpg" },
    { title: "Premium Pinewood Pellets", subtitle: "100% Natural Biomass Fuel", image: "/images/gallery-pinewood-pellets.jpg" },
    { title: "Coconut Shell Briquettes", subtitle: "Carbon Neutral Biomass Fuel", image: "/images/gallery-coconut-briquettes.jpg" },
    { title: "Premium Rice Husk Briquettes", subtitle: "100% Natural Biomass Fuel", image: "/images/gallery-rice-husk.jpg" },
    { title: "Indonesian Coal", subtitle: "High Calorific Value", image: "/images/gallery-indonesian-coal.jpg" },
    { title: "African Coal", subtitle: "High Energy Output", image: "/images/gallery-african-coal.jpg" },
    { title: "Bottom Ash", subtitle: "Trusted Energy Partner", image: "/images/gallery-bottom-ash.jpg" },
    { title: "Fly Ash", subtitle: "High Cement Replacement Value", image: "/images/gallery-fly-ash.jpg" },
];

export default function GallerySection() {
    return (
        <section id="gallery" className="section-padding section-cream">
            <div className="max-w-[1440px] mx-auto">
                <SectionHeading
                    label="Gallery"
                    title="PRODUCT SHOWCASE"
                    description="A closer look at our premium packaged biomass and solid energy fuel range."
                />

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-[#E0DED8]">
                    {galleryItems.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.06, duration: 0.7 }}
                            className="group bg-[#F5F4F0] p-6 sm:p-8 cursor-pointer hover:bg-[#ECEAE4] transition-colors duration-600 flex flex-col justify-between"
                        >
                            <div className="relative w-full aspect-[3/4] mb-6 flex items-center justify-center img-hover-zoom overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    width={400}
                                    height={533}
                                    className="object-contain w-[90%] h-[90%]"
                                />
                            </div>

                            <div className="flex items-end justify-between mt-auto">
                                <div>
                                    <h3 className="heading-mono text-xs sm:text-sm text-[#1A1A1A] mb-1">
                                        {item.title}
                                    </h3>
                                    <p className="serif-accent text-xs text-[#7A7A72]">
                                        {item.subtitle}
                                    </p>
                                </div>
                                <span className="mono-label text-[#E0DED8] text-[9px]">
                                    0{index + 1}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                    {/* Filler for 2-column grid to prevent plain box */}
                    <div className="bg-[#F5F4F0] lg:hidden" aria-hidden="true" />
                </div>
            </div>
        </section>
    );
}
