import { MetadataRoute } from "next";
import { KEEP_COMMERCIAL_HUBS } from "@/lib/seo/indexable-services";
import { SEO_PAGES } from "@/lib/content/seo-service-pages";

const SITE_URL = "https://www.hooperandsonsconcrete.com";

// Fixed lastmod — only update when content actually changes
const LASTMOD = new Date("2026-09-29");

/**
 * Builds the full list of URLs that belong in the sitemap.
 * Only indexable, HTTP 200, canonical URLs are included.
 */
function getAllUrls(): { url: string; lastModified: Date }[] {
	const urls: { url: string; lastModified: Date }[] = [];

	// Static pages
	const staticPages = [
		"",
		"about",
		"contact",
		"gallery",
		"testimonials",
		"commercial-concrete",
		"residential-concrete",
		"concrete-contractor-tampa",
	];

	for (const slug of staticPages) {
		urls.push({
			url: slug === "" ? SITE_URL : `${SITE_URL}/${slug}`,
			lastModified: LASTMOD,
		});
	}

	for (const serviceId of KEEP_COMMERCIAL_HUBS) {
		urls.push({
			url: `${SITE_URL}/commercial-locations/${serviceId}`,
			lastModified: LASTMOD,
		});
	}

	for (const page of SEO_PAGES) {
		urls.push({
			url: `${SITE_URL}/${page.slug}`,
			lastModified: new Date("2026-12-08"),
		});
	}

	return urls;
}

/**
 * Default export generates the sitemap URL list.
 * Rules applied:
 *   - No <changefreq> or <priority> (Google ignores them)
 *   - <lastmod> reflects actual content update date
 *   - Every <loc> uses canonical www format, no trailing slash
 *   - Only indexable HTTP 200 pages included
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	return getAllUrls();
}
