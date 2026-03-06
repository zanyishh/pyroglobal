"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { TrendingUp, Users, Globe } from "lucide-react";

interface CounterProps {
    target: number;
    suffix: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    duration?: number;
}

function AnimatedCounter({ target, suffix, label, icon: Icon, duration = 2.5 }: CounterProps) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (!isInView) return;
        let startTime: number;
        let animationId: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) {
                animationId = requestAnimationFrame(animate);
            } else {
                setCount(target);
            }
        };

        animationId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationId);
    }, [isInView, target, duration]);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            <div className="text-center py-16 px-8 border-b border-[#E0DED8] sm:border-b-0 sm:border-r last:border-r-0 last:border-b-0">
                <div className="w-12 h-12 border border-[#E0DED8] flex items-center justify-center mx-auto mb-8">
                    <Icon className="w-5 h-5 text-[#B8956A]" />
                </div>

                <div className="heading-mono text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] mb-4">
                    {count.toLocaleString()}<span className="text-[#B8956A]">{suffix}</span>
                </div>

                <p className="mono-label text-[#7A7A72]">{label}</p>
            </div>
        </motion.div>
    );
}

export default function SupplyCapacitySection() {
    return (
        <section id="supply-capacity" className="section-padding section-cream">
            <div className="max-w-[1440px] mx-auto">
                <SectionHeading
                    label="Supply Capacity"
                    title="NUMBERS THAT MATTER"
                    description="Our global operations by the numbers."
                />

                <div className="grid sm:grid-cols-3 border-t border-[#E0DED8]">
                    <AnimatedCounter target={50000} suffix="+" label="Tons Annual Supply" icon={TrendingUp} />
                    <AnimatedCounter target={200} suffix="+" label="Clients Worldwide" icon={Users} />
                    <AnimatedCounter target={10} suffix="+" label="Countries Served" icon={Globe} />
                </div>
            </div>
        </section>
    );
}
