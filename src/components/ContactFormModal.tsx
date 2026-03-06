"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle, AlertCircle } from "lucide-react";
import { useState, FormEvent, useEffect } from "react";
import { useContactForm } from "@/context/ContactFormContext";

export default function ContactFormModal() {
    const { isOpen, closeContactForm } = useContactForm();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
    const [requestSample, setRequestSample] = useState(false);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    // Close on Escape
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeContactForm();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [closeContactForm]);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus("idle");

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get("name") as string,
            company: formData.get("company") as string,
            email: formData.get("email") as string,
            phone: formData.get("phone") as string,
            fuelType: formData.get("fuelType") as string,
            quantity: formData.get("quantity") as string,
            requestSample: requestSample,
            sampleQuantity: requestSample ? (formData.get("sampleQuantity") as string) : "",
            message: formData.get("message") as string,
        };

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (res.ok) {
                setSubmitStatus("success");
                (e.target as HTMLFormElement).reset();
                setRequestSample(false);
            } else {
                setSubmitStatus("error");
            }
        } catch {
            setSubmitStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputClass =
        "w-full bg-transparent border-b border-[#333] text-[#F5F4F0] placeholder:text-[#555] px-0 py-5 text-lg font-light focus:border-[#B8956A] focus:outline-none transition-colors duration-300";

    const labelClass =
        "block mb-2 text-[11px] tracking-[0.2em] uppercase text-[#777] font-medium";

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    key="modal-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
                    onClick={closeContactForm}
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

                    {/* Modal Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-[880px] max-h-[90vh] overflow-y-auto bg-[#0C0C0C] border border-[#222] shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="sticky top-0 z-10 bg-[#0C0C0C]/95 backdrop-blur-sm border-b border-[#1A1A1A] px-8 sm:px-16 py-8 flex items-center justify-between">
                            <div>
                                <span
                                    className="text-[10px] tracking-[0.25em] uppercase text-[#B8956A] block mb-2"
                                    style={{ fontFamily: "var(--font-mono)" }}
                                >
                                    Get In Touch
                                </span>
                                <h2
                                    className="text-white text-2xl sm:text-3xl"
                                    style={{
                                        fontFamily: "var(--font-mono)",
                                        fontWeight: 900,
                                        textTransform: "uppercase",
                                        letterSpacing: "-0.02em",
                                    }}
                                >
                                    Request a Quote
                                </h2>
                            </div>
                            <button
                                onClick={closeContactForm}
                                className="w-10 h-10 flex items-center justify-center border border-[#333] hover:border-[#B8956A] hover:bg-[#B8956A]/10 transition-all duration-300"
                                aria-label="Close form"
                            >
                                <X className="w-4 h-4 text-[#888]" />
                            </button>
                        </div>

                        {/* Form Body */}
                        <div className="px-8 sm:px-16 py-10 sm:py-14">
                            <form onSubmit={handleSubmit} className="space-y-12">
                                {/* Row 1: Name & Company */}
                                <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
                                    <div>
                                        <label className={labelClass} style={{ fontFamily: "var(--font-mono)" }}>
                                            Full Name *
                                        </label>
                                        <input
                                            name="name"
                                            type="text"
                                            required
                                            placeholder="Your full name"
                                            className={inputClass}
                                        />
                                    </div>
                                    <div>
                                        <label className={labelClass} style={{ fontFamily: "var(--font-mono)" }}>
                                            Company
                                        </label>
                                        <input
                                            name="company"
                                            type="text"
                                            placeholder="Company name"
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                {/* Row 2: Email & Phone */}
                                <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
                                    <div>
                                        <label className={labelClass} style={{ fontFamily: "var(--font-mono)" }}>
                                            Email Address *
                                        </label>
                                        <input
                                            name="email"
                                            type="email"
                                            required
                                            placeholder="your@email.com"
                                            className={inputClass}
                                        />
                                    </div>
                                    <div>
                                        <label className={labelClass} style={{ fontFamily: "var(--font-mono)" }}>
                                            Phone Number
                                        </label>
                                        <input
                                            name="phone"
                                            type="tel"
                                            placeholder="+91 XXXXX XXXXX"
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                {/* Row 3: Fuel Type & Quantity */}
                                <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
                                    <div>
                                        <label className={labelClass} style={{ fontFamily: "var(--font-mono)" }}>
                                            Fuel Type
                                        </label>
                                        <select
                                            name="fuelType"
                                            className={inputClass + " appearance-none cursor-pointer bg-transparent"}
                                            defaultValue=""
                                        >
                                            <option value="" disabled className="bg-[#0C0C0C] text-[#555]">
                                                Select product type
                                            </option>
                                            <option value="wood-pellets" className="bg-[#0C0C0C]">Wood Pellets</option>
                                            <option value="sawdust" className="bg-[#0C0C0C]">Sawdust</option>
                                            <option value="coconut-shells" className="bg-[#0C0C0C]">Coconut Shell Products</option>
                                            <option value="biomass-briquettes" className="bg-[#0C0C0C]">Biomass Briquettes</option>
                                            <option value="coal" className="bg-[#0C0C0C]">Coal &amp; Carbon Products</option>
                                            <option value="fly-ash" className="bg-[#0C0C0C]">Fly Ash / Bottom Ash</option>
                                            <option value="other" className="bg-[#0C0C0C]">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass} style={{ fontFamily: "var(--font-mono)" }}>
                                            Estimated Quantity
                                        </label>
                                        <input
                                            name="quantity"
                                            type="text"
                                            placeholder="e.g. 500 tons/month"
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                {/* Request Sample Toggle */}
                                <div className="border-t border-[#1A1A1A] pt-6">
                                    <button
                                        type="button"
                                        onClick={() => setRequestSample(!requestSample)}
                                        className="flex items-center gap-4 group w-full text-left"
                                    >
                                        <div
                                            className={`w-5 h-5 border flex items-center justify-center transition-all duration-300 ${requestSample
                                                ? "bg-[#B8956A] border-[#B8956A]"
                                                : "border-[#444] group-hover:border-[#B8956A]"
                                                }`}
                                        >
                                            {requestSample && (
                                                <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                        </div>
                                        <div>
                                            <span
                                                className="text-[#F5F4F0] text-sm font-medium block"
                                                style={{ fontFamily: "var(--font-mono)" }}
                                            >
                                                REQUEST A SAMPLE
                                            </span>
                                            <span className="text-[#666] text-xs font-light">
                                                We&apos;ll send you a product sample before bulk ordering
                                            </span>
                                        </div>
                                    </button>

                                    {/* Sample Quantity (conditional) */}
                                    <AnimatePresence>
                                        {requestSample && (
                                            <motion.div
                                                key="sample-quantity"
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: "auto" }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="mt-6 pl-9">
                                                    <label className={labelClass} style={{ fontFamily: "var(--font-mono)" }}>
                                                        Sample Quantity
                                                    </label>
                                                    <input
                                                        name="sampleQuantity"
                                                        type="text"
                                                        placeholder="e.g. 50 kg, 1 ton"
                                                        className={inputClass + " max-w-xs"}
                                                    />
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Message */}
                                <div>
                                    <label className={labelClass} style={{ fontFamily: "var(--font-mono)" }}>
                                        Your Message
                                    </label>
                                    <textarea
                                        name="message"
                                        placeholder="Tell us about your requirements, delivery schedule, specifications..."
                                        rows={5}
                                        className={inputClass + " resize-none border border-[#333] px-5 pt-5 mt-2 rounded-sm bg-[#111] focus:bg-[#151515]"}
                                        style={{ borderBottom: "1px solid #333" }}
                                    />
                                </div>

                                {/* Status Messages */}
                                {submitStatus === "success" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex items-center gap-3 text-green-400 bg-green-400/10 border border-green-400/20 px-6 py-4"
                                    >
                                        <CheckCircle className="w-5 h-5 flex-shrink-0" />
                                        <span className="text-sm">
                                            Your request has been sent successfully! We&apos;ll respond within 24 hours.
                                        </span>
                                    </motion.div>
                                )}
                                {submitStatus === "error" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex items-center gap-3 text-red-400 bg-red-400/10 border border-red-400/20 px-6 py-4"
                                    >
                                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                        <span className="text-sm">
                                            Something went wrong. Please try again or call us directly.
                                        </span>
                                    </motion.div>
                                )}

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-6 mt-4 bg-[#B8956A] hover:bg-[#c9a47d] disabled:bg-[#B8956A]/50 text-black text-base tracking-[0.25em] uppercase font-bold transition-all duration-300 flex items-center justify-center gap-4 shadow-[0_0_30px_rgba(184,149,106,0.15)] hover:shadow-[0_0_40px_rgba(184,149,106,0.3)]"
                                    style={{ fontFamily: "var(--font-mono)" }}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-4 h-4" />
                                            Send Request
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </motion.div>
            )
            }
        </AnimatePresence >
    );
}
