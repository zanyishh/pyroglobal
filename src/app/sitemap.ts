import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://www.pyroglobal.com";

    // Dynamic products that we will create in the next phase
    const products = [
        "saw-dust",
        "wood-chips",
        "pinewood-pellets",
        "coconut-shell-briquettes",
        "rice-husk-briquettes",
        "indonesian-coal",
        "african-coal",
        "fly-ash",
        "bottom-ash",
    ];

    const productUrls = products.map((slug) => ({
        url: `${baseUrl}/products/${slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8,
    }));

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: "weekly" as const,
            priority: 1,
        },
        ...productUrls,
    ];
}
