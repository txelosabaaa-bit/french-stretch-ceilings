import { c as createServerFn, i as TSS_SERVER_FUNCTION } from "./createServerFn-CIHAFgYl.mjs";
import { n as objectType, r as stringType, t as numberType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reviews.functions-DnUbh5jk.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var ReviewSchema = objectType({
	name: stringType().trim().min(1).max(80),
	project: stringType().trim().max(80).nullable().optional(),
	comment: stringType().trim().max(500).nullable().optional(),
	scores: objectType({
		quality: numberType().int().min(1).max(5),
		timeliness: numberType().int().min(1).max(5),
		cleanliness: numberType().int().min(1).max(5),
		price_quality: numberType().int().min(1).max(5),
		communication: numberType().int().min(1).max(5)
	})
});
var getReviews_createServerFn_handler = createServerRpc({
	id: "cf1d26d18e9e78f249609337bf1306e0da42cd8cc5c2cbc2424fdc55d375fe27",
	name: "getReviews",
	filename: "src/lib/reviews.functions.ts"
}, (opts) => getReviews.__executeServer(opts));
var getReviews = createServerFn({ method: "GET" }).handler(getReviews_createServerFn_handler, async () => {
	const { loadReviews } = await import("./reviews.server-C9kRH6kn.mjs");
	return await loadReviews();
});
var submitReview_createServerFn_handler = createServerRpc({
	id: "ce6a536774dc23197ca25305cdef564d67785441a1af7032509a3acafaa472f0",
	name: "submitReview",
	filename: "src/lib/reviews.functions.ts"
}, (opts) => submitReview.__executeServer(opts));
var submitReview = createServerFn({ method: "POST" }).validator((input) => ReviewSchema.parse(input)).handler(submitReview_createServerFn_handler, async ({ data }) => {
	const { invalidateReviewsCache } = await import("./reviews.server-C9kRH6kn.mjs");
	const { supabaseAdmin } = await import("./client.server-CvEeoowS.mjs");
	const { error } = await supabaseAdmin.from("reviews").insert({
		name: data.name,
		project: data.project || null,
		comment: data.comment || null,
		quality: data.scores.quality,
		timeliness: data.scores.timeliness,
		cleanliness: data.scores.cleanliness,
		price_quality: data.scores.price_quality,
		communication: data.scores.communication
	});
	if (error) {
		console.error("Failed to submit review:", error);
		throw new Error("Failed to submit review");
	}
	invalidateReviewsCache();
	return { ok: true };
});
//#endregion
export { getReviews_createServerFn_handler, submitReview_createServerFn_handler };
