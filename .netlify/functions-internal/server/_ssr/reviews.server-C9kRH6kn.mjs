//#region node_modules/.nitro/vite/services/ssr/assets/reviews.server-C9kRH6kn.js
var TTL_MS = 9e5;
var cache = null;
function invalidateReviewsCache() {
	cache = null;
}
async function loadReviews() {
	if (cache && Date.now() - cache.at < TTL_MS) return cache.data;
	const { supabaseAdmin } = await import("./client.server-CvEeoowS.mjs");
	const { data, error } = await supabaseAdmin.from("reviews").select("id, name, project, comment, quality, timeliness, cleanliness, price_quality, communication, created_at").order("created_at", { ascending: false }).limit(50);
	if (error) {
		console.error("Failed to load reviews:", error);
		if (cache) return cache.data;
		throw new Error("Failed to load reviews");
	}
	const rows = data ?? [];
	cache = {
		data: rows,
		at: Date.now()
	};
	return rows;
}
//#endregion
export { invalidateReviewsCache, loadReviews };
