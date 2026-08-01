import { r as __toESM } from "../_runtime.mjs";
import { c as HeadContent, d as Outlet, f as lazyRouteComponent, g as useRouter, h as Link, m as createRootRouteWithContext, p as createFileRoute, s as Scripts, u as createRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { a as require_jsx_runtime, o as require_react, r as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { n as heroImg, r as reviewsQueryOptions, t as MASTER_NAME_KA } from "./routes-DVljmBaA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BL0pTesY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-AvfpGjtL.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$2 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{
				name: "google-site-verification",
				content: "google285553e68fe4c1f6"
			},
			{ title: "ფრანგული გასაჭიმი ჭერი თბილისში — French Stretch Ceilings Tbilisi" },
			{
				name: "description",
				content: "ფრანგული გასაჭიმი ჭერი თბილისში. Premium French stretch ceilings in Tbilisi — gloss, matte, satin, photo print, starry sky. 15-year warranty."
			},
			{
				property: "og:title",
				content: "ფრანგული გასაჭიმი ჭერი თბილისში — French Stretch Ceilings Tbilisi"
			},
			{
				property: "og:description",
				content: "ფრანგული გასაჭიმი ჭერი თბილისში. Premium French stretch ceilings in Tbilisi — gloss, matte, satin, photo print, starry sky. 15-year warranty."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: "ფრანგული გასაჭიმი ჭერი თბილისში — French Stretch Ceilings Tbilisi"
			},
			{
				name: "twitter:description",
				content: "ფრანგული გასაჭიმი ჭერი თბილისში. Premium French stretch ceilings in Tbilisi — gloss, matte, satin, photo print, starry sky. 15-year warranty."
			},
			{
				property: "og:image",
				content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/e41a4c4c-c889-47c5-b4fe-47260ef88173"
			},
			{
				name: "twitter:image",
				content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/e41a4c4c-c889-47c5-b4fe-47260ef88173"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;500;600;700&family=Noto+Serif+Georgian:wght@600;700;800&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "ka",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$2.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitNotFoundComponentImporter = () => import("./routes-4NxZ8GA8.mjs");
var $$splitErrorComponentImporter = () => import("./routes-B1tr9snH.mjs");
var $$splitComponentImporter = () => import("./routes-CxGm9wyc.mjs");
var SITE_URL = "https://gasawimi-cheri.lovable.app";
var Route$1 = createFileRoute("/")({
	head: () => ({
		meta: [
			{ title: "ფრანგული გასაჭიმი ჭერი თბილისში — French Stretch Ceilings Tbilisi" },
			{
				name: "description",
				content: "ფრანგული გასაჭიმი ჭერი თბილისში. Premium French stretch ceilings in Tbilisi — gloss, matte, satin, photo print, starry sky. 15-year warranty."
			},
			{
				name: "keywords",
				content: "ფრანგული გასაჭიმი ჭერი, გასაჭიმი ჭერი თბილისი, French stretch ceiling Tbilisi, stretch ceiling Georgia, gloss ceiling, matte ceiling, starry sky ceiling"
			},
			{
				name: "author",
				content: MASTER_NAME_KA
			},
			{
				name: "geo.region",
				content: "GE"
			},
			{
				name: "geo.placename",
				content: "Tbilisi"
			},
			{
				property: "og:title",
				content: "ფრანგული გასაჭიმი ჭერი თბილისში — French Stretch Ceilings Tbilisi"
			},
			{
				property: "og:description",
				content: "ფრანგული გასაჭიმი ჭერი თბილისში. Premium French stretch ceilings in Tbilisi — gloss, matte, satin, photo print, starry sky. 15-year warranty."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:locale",
				content: "ka_GE"
			},
			{
				property: "og:locale:alternate",
				content: "en_US"
			},
			{
				property: "og:url",
				content: "/"
			},
			{
				property: "og:image",
				content: `${SITE_URL}${heroImg}`
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: `${SITE_URL}${heroImg}`
			}
		],
		links: [{
			rel: "canonical",
			href: "/"
		}]
	}),
	loader: ({ context }) => context.queryClient.ensureQueryData(reviewsQueryOptions()),
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
var BASE_URL = "https://gasawimi-cheri.lovable.app";
var Route = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: async () => {
	return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${BASE_URL}/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`, { headers: {
		"Content-Type": "application/xml",
		"Cache-Control": "public, max-age=3600"
	} });
} } } });
var rootRouteChildren = {
	IndexRoute: Route$1.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$2
	}),
	SitemapDotxmlRoute: Route.update({
		id: "/sitemap.xml",
		path: "/sitemap.xml",
		getParentRoute: () => Route$2
	})
};
var routeTree = Route$2._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient({ defaultOptions: { queries: {
		staleTime: 3e5,
		gcTime: 18e5,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
		refetchInterval: false,
		retry: 1
	} } });
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
