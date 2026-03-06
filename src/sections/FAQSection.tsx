"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const faqs = [
    {
        question: "What is the minimum order quantity for bulk biomass fuel?",
        answer: "Our minimum order quantity (MOQ) depends on the specific fuel type and shipping method. For containerized shipments, the MOQ is typically one 20ft or 40ft container (approx. 15-25 tons). For bulk vessel shipments, the MOQ starts at 1,000 metric tons.",
    },
    {
        question: "Do you supply customized fuel blends or specific particle sizes?",
        answer: "Yes. PyroGlobal offers engineered biomass solutions. We can tailor the moisture content, particle size, and blending ratios of our wood chips, sawdust, and briquettes to match the exact intake requirements of your industrial boilers or power plants.",
    },
    {
        question: "How do you ensure consistent quality across large shipments?",
        answer: "We maintain a vertically integrated supply chain with strict quality control checkpoints. Every batch is tested for calorific value, moisture, ash content, and density before dispatch. We also provide third-party SGS inspection reports upon request.",
    },
    {
        question: "What logistics support do you provide for international solid energy deliveries?",
        answer: "We offer end-to-end logistics solutions including FOB, CIF, and DDP terms depending on your location. We handle all export documentation, customs clearance, and real-time tracking for both containerized and breakbulk cargo.",
    },
    {
        question: "Are your biomass products sustainably sourced?",
        answer: "Absolutely. Sustainability is a core pillar of our operations. Our wood chips and sawdust are sourced from FSC-certified or sustainably managed forestry operations, while our briquettes utilize upcycled agricultural residues like rice husk and coconut shells.",
    },
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    // 1. Generate JSON-LD for FAQ Schema
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer,
            },
        })),
    };

    return (
        <section id="faqs" className="section-padding section-cream">
            {/* Search Engine Native FAQ Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <div className="max-w-[1000px] mx-auto">
                <SectionHeading
                    label="Common Queries"
                    title="FREQUENTLY ASKED QUESTIONS"
                    description="Find answers to the most common questions about our biomass supply, quality standards, and global logistics."
                />

                <div className="mt-24 sm:mt-32 space-y-6 sm:space-y-8">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className={`border border-[#E0DED8] bg-[#F5F4F0] transition-colors duration-400 ${openIndex === index ? "border-[#B8956A] shadow-sm bg-white" : "hover:border-[#C4C2BC]"
                                }`}
                        >
                            <button
                                onClick={() => toggleAccordion(index)}
                                className="w-full flex items-center justify-between p-6 sm:p-8 text-left focus:outline-none"
                            >
                                <span className="heading-mono text-lg sm:text-xl text-[#1A1A1A] pr-8">
                                    {faq.question}
                                </span>
                                <span className="shrink-0 text-[#B8956A]">
                                    {openIndex === index ? <Minus className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
                                </span>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 sm:px-8 pb-8 text-[#7A7A72] text-base sm:text-lg leading-relaxed font-light">
                                            <div className="w-12 h-[1px] bg-[#E0DED8] mb-6" />
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
