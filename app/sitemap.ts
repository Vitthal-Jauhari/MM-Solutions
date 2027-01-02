import type { MetadataRoute } from "next"

const BASE = "https://www.mmsolutions.co.in"

const paths = [
    "", "/cmmi", "/cmmi/level-3", "/cmmi/level-5", "/cmmi/development", "/cmmi/services",
    "/contact", "/enquire", "/privacy-policy", "/disclaimer", "/about",
    ...["accreditations", "certifications-methodology", "corporate-profile",
        "policy", "training", "why-mm-solutions"].map((p) => `/about/${p}`),
    ...["9001", "14001", "20000", "22000", "27001", "28000", "31000",
        "45001", "50001"].map((n) => `/iso-certificates/iso-${n}`),
    ...["glp", "gmp", "haccp", "sa-8000"].map((p) => `/other-certificates/${p}`),
]

export default function sitemap(): MetadataRoute.Sitemap {
    return paths.map((path) => ({ url: `${BASE}${path}` }))
}