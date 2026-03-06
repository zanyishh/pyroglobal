export interface Product {
    slug: string;
    name: string;
    category: "Biomass" | "Solid Energy";
    tagline: string;
    description: string;
    seoDescription: string;
    benefits: string[];
    applications: string[];
    specifications: Record<string, string>;
    imageUrl: string;
    isPopular?: boolean;
}

export const products: Product[] = [
    {
        slug: "saw-dust",
        name: "Premium Saw Dust",
        category: "Biomass",
        tagline: "High-grade loose biomass for immediate combustion.",
        description: "Our premium saw dust is sourced from sustainable forestry operations and high-quality timber processing. It serves as an excellent, readily ignitable biomass fuel suitable for boilers and custom briquetting.",
        seoDescription: "Buy premium saw dust in bulk from PyroGlobal. Sustainable biomass supplier in India for industrial boilers and heating.",
        benefits: ["Rapid ignition rate", "Low ash content", "100% natural and untreated", "Cost-effective heating"],
        applications: ["Industrial Boilers", "Briquette Manufacturing", "Animal Bedding", "MDF Production"],
        specifications: {
            "Moisture Content": "< 12%",
            "Ash Content": "< 2%",
            "Calorific Value": "3800 - 4000 kcal/kg",
        },
        imageUrl: "/images/sawdust.png",
    },
    {
        slug: "wood-chips",
        name: "Industrial Wood Chips",
        category: "Biomass",
        tagline: "Consistent size and combustion for heavy industry.",
        description: "Screened and properly dried wood chips designed for automated industrial feeding systems. Sourced ethically to provide a steady, reliable thermal output.",
        seoDescription: "Industrial wood chips supplier in India. High calorific value wood chips for biomass power plants and industrial boilers.",
        benefits: ["Consistent sizing", "Predictable burn rates", "Low moisture", "Sustainable sourcing"],
        applications: ["Biomass Power Plants", "Large Scale Industrial Boilers", "Paper and Pulp Industry"],
        specifications: {
            "Moisture Content": "15% - 25%",
            "Size": "20mm - 40mm",
            "Calorific Value": "3500 - 4200 kcal/kg",
        },
        imageUrl: "/images/woodchips.png",
    },
    {
        slug: "pinewood-pellets",
        name: "Pinewood Pellets",
        category: "Biomass",
        tagline: "Maximum energy density, pristine combustion.",
        description: "Premium compressed pinewood pellets offering the highest energy density among raw biomass fuels. They burn extremely clean with minimal ash residue.",
        seoDescription: "Premium pinewood biomass pellets bulk supplier in India. High energy density, low ash wood pellets for industrial heating.",
        benefits: ["Ultra-high density", "Extremely low ash (< 1%)", "Easy to store and transport", "Automated feeding compatible"],
        applications: ["Commercial Heating", "Power Generation", "Residential Pellet Stoves"],
        specifications: {
            "Diameter": "6mm - 8mm",
            "Moisture Content": "< 8%",
            "Ash Content": "< 1%",
            "Calorific Value": "4500 - 4800 kcal/kg",
        },
        imageUrl: "/images/pinewood-pellets.png",
        isPopular: true,
    },
    {
        slug: "coconut-shell-briquettes",
        name: "Coconut Shell Briquettes",
        category: "Biomass",
        tagline: "Intense, long-lasting, smoke-free heat.",
        description: "Manufactured from carbonized coconut shells, these briquettes offer extraordinary burn times and intense heat with virtually zero smoke or sparks.",
        seoDescription: "Wholesale coconut shell briquettes supplier. Long-lasting, high-heat, smokeless biomass briquettes for industrial and commercial use.",
        benefits: ["Smokeless and odorless", "Exceptionally long burn time", "High thermal output", "Eco-friendly upcycling"],
        applications: ["Metallurgical Processes", "Commercial Grilling/BBQ", "Industrial Heating"],
        specifications: {
            "Carbon Content": "> 75%",
            "Moisture Content": "< 5%",
            "Ash Content": "< 5%",
            "Calorific Value": "6500 - 7200 kcal/kg",
        },
        imageUrl: "/images/coconut-briquettes.png",
    },
    {
        slug: "rice-husk-briquettes",
        name: "Rice Husk Briquettes",
        category: "Biomass",
        tagline: "The economical, widespread industrial staple.",
        description: "Utilizing abundant agricultural byproducts, our rice husk briquettes provide a highly economical and thoroughly sustainable fuel source for general industry.",
        seoDescription: "Bulk rice husk briquettes supplier. Cost-effective and sustainable agricultural biomass fuel for brick kilns and boilers.",
        benefits: ["Highly cost-effective", "Abundant and sustainable", "Uniform cylindrical shape", "Replaces fossil coal"],
        applications: ["Brick Kilns", "Textile Mills", "Food Processing Boilers"],
        specifications: {
            "Moisture Content": "< 10%",
            "Ash Content": "15% - 18%",
            "Calorific Value": "3400 - 3800 kcal/kg",
        },
        imageUrl: "/images/rice-husk-briquettes.png",
    },
    {
        slug: "indonesian-coal",
        name: "Indonesian Coal",
        category: "Solid Energy",
        tagline: "Reliable, high-volatile thermal power.",
        description: "Imported directly from premium Indonesian mines, this sub-bituminous to bituminous coal offers excellent ignition characteristics and steady thermal output.",
        seoDescription: "Indonesian coal importer and supplier in India. High volatile thermal coal for power plants and cement industries.",
        benefits: ["Excellent ignition", "Consistent quality", "High volatile matter", "Competitive pricing"],
        applications: ["Thermal Power Plants", "Cement Manufacturing", "Steel Industry"],
        specifications: {
            "Gross Calorific Value": "4200 - 5800 GAR",
            "Total Moisture": "15% - 30%",
            "Ash Content": "6% - 15%",
            "Sulfur": "0.1% - 1.0%",
        },
        imageUrl: "/images/coal.png",
        isPopular: true,
    },
    {
        slug: "african-coal",
        name: "African Coal",
        category: "Solid Energy",
        tagline: "High-grade, low-moisture energy powerhouse.",
        description: "Sourced primarily from South African basins, known globally for their low moisture and high calorific value, making it ideal for the most demanding thermal applications.",
        seoDescription: "South African coal supplier in India. RB1, RB2, RB3 grade high calorific value coal for heavy industries.",
        benefits: ["Very high energy output", "Low total moisture", "Stable combustion", "Excellent handling properties"],
        applications: ["Sponge Iron Plants", "Heavy Manufacturing", "Power Generation"],
        specifications: {
            "Gross Calorific Value": "5500 - 6000 NAR",
            "Total Moisture": "8% - 12%",
            "Ash Content": "12% - 16%",
            "Sulfur": "< 1.0%",
        },
        imageUrl: "/images/african-coal.png",
    },
    {
        slug: "fly-ash",
        name: "Fly Ash",
        category: "Solid Energy",
        tagline: "Essential supplementary cementitious material.",
        description: "A fine, glass-like powder recovered from the gases of burning coal. It is a critical component in modern concrete, enhancing strength and durability while reducing CO2 emissions.",
        seoDescription: "Class C and Class F Fly Ash supplier for construction and cement industries. Enhance concrete durability with our premium fly ash.",
        benefits: ["Increases concrete strength", "Improves workability", "Reduces permeability", "Environmentally beneficial recycling"],
        applications: ["Portland Cement Manufacturing", "Ready-Mix Concrete", "Road Base Construction", "Embankments"],
        specifications: {
            "Fineness (Retained on 45µm)": "< 34%",
            "Loss on Ignition (LOI)": "< 5%",
            "Class": "Available in Class C & F",
        },
        imageUrl: "/images/fly-ash.png",
    },
    {
        slug: "bottom-ash",
        name: "Bottom Ash",
        category: "Solid Energy",
        tagline: "Coarse, granular material for structural applications.",
        description: "Heavier ash particles collected from the bottom of coal furnaces. Its porous, granular nature makes it an excellent aggregate substitute and drainage material.",
        seoDescription: "Bottom ash bulk supplier. Ideal granular material for road construction, embankments, and aggregate replacement.",
        benefits: ["Lightweight aggregate", "Excellent drainage properties", "High shear strength", "Cost-effective filler"],
        applications: ["Structural Fill", "Road Construction Base", "Snow and Ice Control", "Concrete Block Manufacturing"],
        specifications: {
            "Moisture Content": "Variable (often moist)",
            "Particle Size": "Sand to gravel size",
            "Color": "Dark gray to black",
        },
        imageUrl: "/images/bottom-ash.png",
    },
];

export function getProductBySlug(slug: string): Product | undefined {
    return products.find((p) => p.slug === slug);
}
