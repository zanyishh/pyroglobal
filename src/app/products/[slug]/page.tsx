import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { products, getProductBySlug } from "@/data/products";

// Ensure this page is statically generated for all product slugs
export async function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const product = getProductBySlug(slug);

    if (!product) return {};

    return {
        title: `${product.name} | Bulk Suppliers India | PyroGlobal`,
        description: product.seoDescription,
        keywords: [
            product.name.toLowerCase(),
            `buy ${product.name.toLowerCase()}`,
            `${product.name.toLowerCase()} supplier`,
            "bulk biomass",
            `${product.category.toLowerCase()} supplier`,
        ],
        openGraph: {
            title: `${product.name} - PyroGlobal`,
            description: product.description,
            url: `https://www.pyroglobal.com/products/${slug}`,
            images: [
                {
                    url: product.imageUrl,
                    width: 800,
                    height: 600,
                    alt: `${product.name} bulk supplier`,
                },
            ],
        },
    };
}

export default async function ProductPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const product = getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    // 1. Breadcrumb Schema
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.pyroglobal.com",
            },
            {
                "@type": "ListItem",
                position: 2,
                name: product.category,
                item: `https://www.pyroglobal.com/#${product.category.toLowerCase().replace(" ", "-")}`,
            },
            {
                "@type": "ListItem",
                position: 3,
                name: product.name,
                item: `https://www.pyroglobal.com/products/${slug}`,
            },
        ],
    };

    // 2. Product Schema
    const productSchema = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        image: `https://www.pyroglobal.com${product.imageUrl}`,
        description: product.description,
        brand: {
            "@type": "Brand",
            name: "PyroGlobal",
        },
        offers: {
            "@type": "AggregateOffer",
            url: `https://www.pyroglobal.com/products/${slug}`,
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            seller: {
                "@type": "Organization",
                name: "Sharmithra Enterprises Pvt Ltd",
            },
        },
    };

    return (
        <div className="min-h-screen bg-[#050505] text-[#F5F4F0] pt-32 pb-24 selection:bg-[#B8956A] selection:text-black">
            {/* Schemas */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
            />

            <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
                {/* Breadcrumb Navigation */}
                <nav className="mb-12 flex items-center gap-4 text-sm font-mono text-[#888]">
                    <Link href="/" className="hover:text-[#B8956A] transition-colors flex items-center gap-2">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>
                    <span>/</span>
                    <span>{product.category}</span>
                    <span>/</span>
                    <span className="text-white">{product.name}</span>
                </nav>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-[1.5fr_1fr] gap-16 xl:gap-24 items-start">

                    {/* Left Column: Details */}
                    <div className="space-y-12">
                        {/* Header */}
                        <div>
                            <span className="inline-block border border-[#333] tracking-[0.2em] text-[10px] uppercase px-4 py-1.5 mb-6 font-mono text-[#B8956A]">
                                {product.category}
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-6 font-mono">
                                {product.name}
                            </h1>
                            <h2 className="text-xl md:text-2xl text-[#AAA] font-serif italic font-light max-w-2xl leading-relaxed">
                                {product.tagline}
                            </h2>
                        </div>

                        {/* Description */}
                        <div className="prose prose-invert prose-lg max-w-none prose-p:text-[#CCC] prose-p:leading-relaxed prose-p:font-light">
                            <p>{product.description}</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-12 pt-8 border-t border-[#1A1A1A]">
                            {/* Benefits */}
                            <div>
                                <h3 className="text-sm tracking-[0.2em] font-mono text-[#666] uppercase mb-6">Key Benefits</h3>
                                <ul className="space-y-4">
                                    {product.benefits.map((benefit, idx) => (
                                        <li key={idx} className="flex items-start gap-4 text-[#EEE] font-light">
                                            <CheckCircle2 className="w-5 h-5 text-[#B8956A] shrink-0 mt-0.5" />
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Applications */}
                            <div>
                                <h3 className="text-sm tracking-[0.2em] font-mono text-[#666] uppercase mb-6">Ideal Applications</h3>
                                <ul className="space-y-4">
                                    {product.applications.map((app, idx) => (
                                        <li key={idx} className="flex items-start gap-4 text-[#EEE] font-light">
                                            <div className="w-1.5 h-1.5 bg-[#B8956A] mt-2 shrink-0"></div>
                                            {app}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Sticky Image & Specs */}
                    <div className="lg:sticky lg:top-32 space-y-10 order-first lg:order-last">
                        {/* Image Container */}
                        <div className="relative aspect-square w-full bg-[#111] overflow-hidden border border-[#222]">
                            <Image
                                src={product.imageUrl}
                                alt={`${product.name} bulk supplier india`}
                                fill
                                priority
                                className="object-cover transition-transform duration-700 hover:scale-105"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 ring-1 ring-inset ring-black/10"></div>
                        </div>

                        {/* Specifications Card */}
                        <div className="bg-[#0C0C0C] border border-[#1A1A1A] p-8">
                            <h3 className="text-sm tracking-[0.2em] font-mono text-[#B8956A] uppercase mb-6">Technical Specifications</h3>
                            <div className="space-y-4">
                                {Object.entries(product.specifications).map(([key, value], idx) => (
                                    <div key={idx} className="flex justify-between items-center py-3 border-b border-[#222] last:border-0 last:pb-0">
                                        <span className="text-[#888] font-light text-sm">{key}</span>
                                        <span className="font-mono text-white text-sm text-right px-4">{value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CTA */}
                        <Link
                            href="/#contact"
                            className="block w-full py-6 bg-[#B8956A] hover:bg-[#c9a47d] text-center text-black text-sm tracking-[0.2em] uppercase font-bold transition-all duration-300"
                            style={{ fontFamily: "var(--font-mono)" }}
                        >
                            Request Quote & Pricing
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
}
