import { c as createServerFn, i as TSS_SERVER_FUNCTION } from "./createServerFn-CIHAFgYl.mjs";
import { n as objectType, r as stringType, t as numberType } from "../_libs/zod.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-BiAyZOzv.mjs";
import { t as queryOptions } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DVljmBaA.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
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
var getReviews = createServerFn({ method: "GET" }).handler(createSsrRpc("cf1d26d18e9e78f249609337bf1306e0da42cd8cc5c2cbc2424fdc55d375fe27"));
var submitReview = createServerFn({ method: "POST" }).validator((input) => ReviewSchema.parse(input)).handler(createSsrRpc("ce6a536774dc23197ca25305cdef564d67785441a1af7032509a3acafaa472f0"));
var heroImg = "/images/hero-ceiling.jpg";
var reviewsQueryOptions = () => queryOptions({
	queryKey: ["reviews"],
	queryFn: () => getReviews(),
	staleTime: 6e5,
	gcTime: 18e5,
	refetchOnMount: false,
	refetchOnWindowFocus: false,
	refetchOnReconnect: false,
	retry: 1
});
var MASTER_NAME_KA = "გიორგი მელაძე";
//#endregion
export { submitReview as i, heroImg as n, reviewsQueryOptions as r, MASTER_NAME_KA as t };
