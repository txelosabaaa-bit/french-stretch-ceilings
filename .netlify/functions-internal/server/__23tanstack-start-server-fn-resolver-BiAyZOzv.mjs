//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-BiAyZOzv.js
var manifest = {
	"ce6a536774dc23197ca25305cdef564d67785441a1af7032509a3acafaa472f0": {
		functionName: "submitReview_createServerFn_handler",
		importer: () => import("./_ssr/reviews.functions-DnUbh5jk.mjs")
	},
	"cf1d26d18e9e78f249609337bf1306e0da42cd8cc5c2cbc2424fdc55d375fe27": {
		functionName: "getReviews_createServerFn_handler",
		importer: () => import("./_ssr/reviews.functions-DnUbh5jk.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ?? await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
