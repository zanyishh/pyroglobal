"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useContactForm } from "@/context/ContactFormContext";

const navLinks = [
    { name: "Biomass", href: "/#biomass" },
    { name: "Solid Energy", href: "/#solid-energy" },
    { name: "About", href: "/#about" },
];

const navLinksRight = [
    { name: "Industries", href: "/#industries" },
    { name: "Gallery", href: "/#gallery" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const { openContactForm } = useContactForm();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isScrolled
                ? "bg-[#F5F4F0]/95 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.06)]"
                : "bg-white/40 backdrop-blur-md border-b border-white/20"
                }`}
        >
            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
                <div className="flex items-center justify-between h-24">
                    {/* Left Nav */}
                    <div className="hidden lg:flex items-center gap-10">
                        {navLinks.map((link, i) => (
                            <motion.div
                                key={link.name}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + i * 0.08 }}
                            >
                                <Link
                                    href={link.href}
                                    className="mono-label text-[#1A1A1A] hover:text-[#B8956A] transition-colors duration-500"
                                >
                                    {link.name}
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    {/* Center Logo */}
                    <Link href="/#hero" className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3">
                        <Image
                            src="/images/logo.png"
                            alt="PyroGlobal Logo"
                            width={48}
                            height={48}
                            className="rounded-full"
                        />
                        <span className="heading-mono text-lg text-[#1A1A1A] tracking-tight hidden sm:block">
                            PYRO GLOBAL
                        </span>
                    </Link>

                    {/* Right Nav */}
                    <div className="hidden lg:flex items-center gap-10">
                        {navLinksRight.map((link, i) => (
                            <motion.div
                                key={link.name}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + i * 0.08 }}
                            >
                                <Link
                                    href={link.href}
                                    className="mono-label text-[#1A1A1A] hover:text-[#B8956A] transition-colors duration-500"
                                >
                                    {link.name}
                                </Link>
                            </motion.div>
                        ))}
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.56 }}
                        >
                            <button
                                onClick={openContactForm}
                                className="mono-label text-[#1A1A1A] hover:text-[#B8956A] transition-colors duration-500"
                            >
                                Contact
                            </button>
                        </motion.div>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        className="lg:hidden text-[#1A1A1A] p-2 ml-auto"
                    >
                        {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                        className="lg:hidden bg-[#F5F4F0] border-t border-[#E0DED8]"
                    >
                        <div className="px-8 py-10 space-y-1">
                            {[...navLinks, ...navLinksRight].map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: -16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.04 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsMobileOpen(false)}
                                        className="block mono-label text-[#1A1A1A] py-4 hover:text-[#B8956A] transition-colors border-b border-[#E0DED8]"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                            {/* Contact as modal trigger in mobile */}
                            <motion.div
                                initial={{ opacity: 0, x: -16 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <button
                                    onClick={() => {
                                        setIsMobileOpen(false);
                                        openContactForm();
                                    }}
                                    className="block w-full text-left mono-label text-[#1A1A1A] py-4 hover:text-[#B8956A] transition-colors border-b border-[#E0DED8]"
                                >
                                    Contact
                                </button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
