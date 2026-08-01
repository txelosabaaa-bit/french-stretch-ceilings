import { r as __toESM } from "../_runtime.mjs";
import { E as isRedirect, g as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime, i as useQueryClient, n as useSuspenseQuery, o as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { i as submitReview, n as heroImg, r as reviewsQueryOptions, t as MASTER_NAME_KA } from "./routes-DVljmBaA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CxGm9wyc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var CRITERIA_KEYS = [
	"quality",
	"timeliness",
	"cleanliness",
	"price_quality",
	"communication"
];
var g1 = "/images/gallery-1.jpg";
var g2 = "/images/gallery-2.jpg";
var g3 = "/images/gallery-3.jpg";
var g4 = "/images/gallery-4.jpg";
var MASTER_NAME_EN = "Giorgi Meladze";
var MASTER_PHONE = "+995 574 79 18 12";
var MASTER_PHONE_TEL = "+995574791812";
var MASTER_EMAIL = "Kapanadzesaba825@gmail.com";
var LangContext = (0, import_react.createContext)("ka");
var useLang = () => (0, import_react.useContext)(LangContext);
var T = {
	ka: {
		nav: {
			features: "უპირატესობა",
			types: "ტიპები",
			lighting: "განათება",
			gallery: "გალერეა",
			reviews: "შეფასებები",
			about: "ჩვენ შესახებ",
			contact: "კონტაქტი"
		},
		hero: {
			badge: "10+ წლიანი გამოცდილება · გარანტია 15 წელი",
			title1: "ფრანგული",
			title2: "გასაჭიმი ჭერი",
			title3: "შენი სახლისთვის",
			desc: "ევროპული მასალები, პროფესიონალური მონტაჟი 1 დღეში. გლანცი, მატი, ფოტობეჭდვა და ვარსკვლავური ცა — ყველაფერი ერთ ადგილზე.",
			cta1: "ჭერის ტიპები →",
			cta2: "დარეკე ახლავე",
			s1: "დასრულებული ობიექტი",
			s2: "გარანტია",
			s3: "მონტაჟი",
			s1v: "500+",
			s2v: "15 წელი",
			s3v: "1 დღე"
		},
		featuresTitle: {
			eyebrow: "რატომ ჩვენ",
			title: "უპირატესობები"
		},
		features: [
			{
				icon: "✦",
				title: "ევროპული მასალები",
				text: "გერმანული და ფრანგული PVC და ქსოვილოვანი მემბრანები"
			},
			{
				icon: "⚡",
				title: "მონტაჟი 1 დღეში",
				text: "სუფთა, უმტვერო პროცესი — ავეჯის გადატანის გარეშე"
			},
			{
				icon: "🛡",
				title: "15 წლიანი გარანტია",
				text: "ოფიციალური წერილობითი გარანტია მონტაჟზე და მასალაზე"
			},
			{
				icon: "💧",
				title: "წყალგაუმტარი",
				text: "1 მ²-ზე 100 ლ წყლის შეკავება — დაცვა მეზობლის დატბორვისგან"
			},
			{
				icon: "💡",
				title: "ხაზოვანი და მაგნიტური განათება",
				text: "LED ლენტი, პროფილი, მაგნიტური რელსი, სპოტები და ჭაღი"
			},
			{
				icon: "🎨",
				title: "20+ ფერი",
				text: "მატი, გლანცი, სატინი, ფოტობეჭდვა — შენი დიზაინისთვის"
			}
		],
		typesTitle: {
			eyebrow: "ჩვენი პროდუქცია",
			title: "ფრანგული ჭერის ტიპები"
		},
		types: [
			{
				id: "matte",
				name: "მატი (გერმანული)",
				icon: "◻",
				description: "კლასიკური მატი ზედაპირი — დახვეწილი და მშვიდი"
			},
			{
				id: "gloss",
				name: "გლანცი (ფრანგული)",
				icon: "✦",
				description: "სარკისებური ზედაპირი, ვიზუალურად ზრდის სივრცეს"
			},
			{
				id: "satin",
				name: "სატინი",
				icon: "◈",
				description: "ნაზი მოელვარე — მატსა და გლანცს შორის"
			},
			{
				id: "photo",
				name: "ფოტობეჭდვა",
				icon: "🎨",
				description: "ნებისმიერი ფოტო ან ნახატი მაღალი გარჩევადობით"
			},
			{
				id: "stars",
				name: "ვარსკვლავური ცა",
				icon: "✧",
				description: "ოპტოფიბრით ან LED-ით განათებული ცა"
			}
		],
		typesCta: "დაჯავშნე უფასო კონსულტაცია",
		lightingTitle: {
			eyebrow: "განათება",
			title: "ხაზოვანი და მაგნიტური განათება"
		},
		lighting: [{
			id: "linear",
			name: "ხაზოვანი განათება",
			icon: "━",
			description: "მინიმალისტური LED პროფილი — ზუსტი სინათლე ჭერის ხაზში"
		}, {
			id: "magnetic",
			name: "მაგნიტური რილსი",
			icon: "⊕",
			description: "მოქნილი მაგნიტური სისტემა — სპოტები, ლენტები და ჭაღი ერთ რილსზე"
		}],
		galleryTitle: {
			eyebrow: "ჩვენი ნამუშევრები",
			title: "გალერეა"
		},
		gallery: [
			{
				title: "მატი თეთრი ჭერი — წერტილოვანი სანათები",
				type: "მატი + წერტილოვანი LED"
			},
			{
				title: "სველი წერტილი — წერტილოვანი განათება",
				type: "სატინი + LED სპოტები"
			},
			{
				title: "სამზარეულო — გლანცი ჭერი",
				type: "გლანცი + წერტილოვანი"
			},
			{
				title: "სააბაზანო — წერტილოვანი სანათები",
				type: "მატი + LED სპოტები"
			}
		],
		reviewsTitle: {
			eyebrow: "შეფასებები",
			title: "კლიენტების შეფასების კრიტერიუმები"
		},
		reviewsMeta: (n) => `/ 5.0 · ${n}+ შეფასება`,
		criteria: [
			{
				key: "quality",
				label: "ხარისხი",
				score: 5
			},
			{
				key: "timeliness",
				label: "ვადები",
				score: 5
			},
			{
				key: "cleanliness",
				label: "სისუფთავე",
				score: 4.9
			},
			{
				key: "price_quality",
				label: "ფასი/ხარისხი",
				score: 4.9
			},
			{
				key: "communication",
				label: "კომუნიკაცია",
				score: 5
			}
		],
		reviewForm: {
			title: "დატოვე შენი შეფასება",
			sub: "შეაფასე ყველა კრიტერიუმი 1-დან 5 ვარსკვლავამდე",
			overall: "საშუალო",
			name: "თქვენი სახელი",
			project: "პროექტი (არასავალდებულო)",
			projectPh: "მაგ: საძინებელი, საბურთალო",
			comment: "კომენტარი",
			submit: "გაგზავნე შეფასება",
			sent: "მადლობა! შეფასება გაიგზავნა ✓",
			noReviews: "ჯერ შეფასება არ არის — იყავი პირველი"
		},
		aboutTitle: "ოსტატი",
		aboutText: "10+ წლიანი გამოცდილება ფრანგული გასაჭიმი ჭერების მონტაჟში. 500-ზე მეტი წარმატებული პროექტი თბილისში და შემოგარენში. პერსონალური მიდგომა თითოეულ კლიენტთან, უფასო კონსულტაცია და გაზომვა.",
		contactTitle: {
			eyebrow: "დაკავშირება",
			title: "დაჯავშნე უფასო გაზომვა"
		},
		contactRows: {
			phone: "ტელეფონი",
			email: "ელფოსტა",
			areaL: "მომსახურების ზონა",
			areaV: "თბილისი და შემოგარენი",
			hoursL: "სამუშაო საათები",
			hoursV: "ორშ–შაბ · 09:00 – 20:00",
			wa: "WhatsApp-ით მიწერა"
		},
		contactForm: {
			name: "თქვენი სახელი",
			phone: "ტელეფონი",
			msg: "შეტყობინება (არასავალდებულო)",
			submit: "გაგზავნა",
			sent: "გადამისამართდა WhatsApp-ზე ✓",
			hello: (n) => `გამარჯობა, მე ვარ ${n}.`
		},
		footer: "გასაჭიმი ჭერი"
	},
	en: {
		nav: {
			features: "Benefits",
			types: "Types",
			lighting: "Lighting",
			gallery: "Gallery",
			reviews: "Reviews",
			about: "About",
			contact: "Contact"
		},
		hero: {
			badge: "10+ years of experience · 15-year warranty",
			title1: "French",
			title2: "Stretch Ceilings",
			title3: "for your home",
			desc: "European materials, professional installation in 1 day. Gloss, matte, photo print, and starry sky — all in one place.",
			cta1: "See ceiling types →",
			cta2: "Call now",
			s1: "Completed projects",
			s2: "Warranty",
			s3: "Installation",
			s1v: "500+",
			s2v: "15 years",
			s3v: "1 day"
		},
		featuresTitle: {
			eyebrow: "Why us",
			title: "Our advantages"
		},
		features: [
			{
				icon: "✦",
				title: "European materials",
				text: "German and French PVC and fabric membranes"
			},
			{
				icon: "⚡",
				title: "Installed in 1 day",
				text: "Clean, dust-free process — no need to move furniture"
			},
			{
				icon: "🛡",
				title: "15-year warranty",
				text: "Official written warranty on installation and materials"
			},
			{
				icon: "💧",
				title: "Waterproof",
				text: "Holds 100 L of water per m² — protects from neighbor's flooding"
			},
			{
				icon: "💡",
				title: "Linear & magnetic lighting",
				text: "LED strips, profiles, magnetic rails, spots and chandeliers"
			},
			{
				icon: "🎨",
				title: "20+ colors",
				text: "Matte, gloss, satin, photo print — for your design"
			}
		],
		typesTitle: {
			eyebrow: "Our products",
			title: "French ceiling types"
		},
		types: [
			{
				id: "matte",
				name: "Matte (German)",
				icon: "◻",
				description: "Classic matte surface — refined and calm"
			},
			{
				id: "gloss",
				name: "Gloss (French)",
				icon: "✦",
				description: "Mirror-like surface, visually enlarges the space"
			},
			{
				id: "satin",
				name: "Satin",
				icon: "◈",
				description: "Soft sheen — between matte and gloss"
			},
			{
				id: "photo",
				name: "Photo print",
				icon: "🎨",
				description: "Any photo or artwork in high resolution"
			},
			{
				id: "stars",
				name: "Starry sky",
				icon: "✧",
				description: "Sky illuminated with optical fiber or LED"
			}
		],
		typesCta: "Book a free consultation",
		lightingTitle: {
			eyebrow: "Lighting",
			title: "Linear & magnetic lighting"
		},
		lighting: [{
			id: "linear",
			name: "Linear lighting",
			icon: "━",
			description: "Minimalist LED profile — precise light along the ceiling line"
		}, {
			id: "magnetic",
			name: "Magnetic rail",
			icon: "⊕",
			description: "Flexible magnetic system — spots, strips and chandeliers on one rail"
		}],
		galleryTitle: {
			eyebrow: "Our work",
			title: "Gallery"
		},
		gallery: [
			{
				title: "Matte white ceiling — spotlights",
				type: "Matte + spot LED"
			},
			{
				title: "Wet zone — spot lighting",
				type: "Satin + LED spots"
			},
			{
				title: "Kitchen — gloss ceiling",
				type: "Gloss + spots"
			},
			{
				title: "Bathroom — spotlights",
				type: "Matte + LED spots"
			}
		],
		reviewsTitle: {
			eyebrow: "Reviews",
			title: "Client rating criteria"
		},
		reviewsMeta: (n) => `/ 5.0 · ${n}+ reviews`,
		criteria: [
			{
				key: "quality",
				label: "Quality",
				score: 5
			},
			{
				key: "timeliness",
				label: "Timeliness",
				score: 5
			},
			{
				key: "cleanliness",
				label: "Cleanliness",
				score: 4.9
			},
			{
				key: "price_quality",
				label: "Price/Quality",
				score: 4.9
			},
			{
				key: "communication",
				label: "Communication",
				score: 5
			}
		],
		reviewForm: {
			title: "Leave your review",
			sub: "Rate each criterion from 1 to 5 stars",
			overall: "Average",
			name: "Your name",
			project: "Project (optional)",
			projectPh: "e.g., Bedroom, Saburtalo",
			comment: "Comment",
			submit: "Send review",
			sent: "Thank you! Review sent ✓",
			noReviews: "No reviews yet — be the first"
		},
		aboutTitle: "Master",
		aboutText: "10+ years of experience installing French stretch ceilings. Over 500 successful projects in Tbilisi and surroundings. Personal approach to every client, free consultation and measurement.",
		contactTitle: {
			eyebrow: "Contact",
			title: "Book a free measurement"
		},
		contactRows: {
			phone: "Phone",
			email: "Email",
			areaL: "Service area",
			areaV: "Tbilisi and surroundings",
			hoursL: "Working hours",
			hoursV: "Mon–Sat · 09:00 – 20:00",
			wa: "Message on WhatsApp"
		},
		contactForm: {
			name: "Your name",
			phone: "Phone",
			msg: "Message (optional)",
			submit: "Send",
			sent: "Redirected to WhatsApp ✓",
			hello: (n) => `Hello, I'm ${n}.`
		},
		footer: "Stretch Ceilings"
	}
};
var useT = () => T[useLang()];
var masterName = (l) => l === "ka" ? MASTER_NAME_KA : MASTER_NAME_EN;
var galleryImgs = [
	g1,
	g2,
	g3,
	g4
];
function Index() {
	const [lang, setLang] = (0, import_react.useState)("ka");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangContext.Provider, {
		value: lang,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-screen",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {
					lang,
					setLang
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Features, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CeilingTypes, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LightingTypes, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gallery, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reviews, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
			]
		})
	});
}
function LangToggle({ lang, setLang }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex items-center rounded-full border border-border p-0.5 text-xs font-semibold",
		children: ["ka", "en"].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: () => setLang(l),
			className: `rounded-full px-3 py-1 transition ${lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`,
			"aria-label": l === "ka" ? "ქართული" : "English",
			children: l === "ka" ? "ქარ" : "EN"
		}, l))
	});
}
function Nav({ lang, setLang }) {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-40 border-b border-border/50 bg-background/70 backdrop-blur-lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x flex h-16 items-center justify-between gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#top",
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground font-bold",
						children: "ჭ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-lg font-bold",
						children: lang === "ka" ? "გასაჭიმი ჭერი" : "Stretch Ceilings"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden gap-7 text-sm text-muted-foreground lg:flex",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#features",
							className: "hover:text-foreground",
							children: t.nav.features
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#types",
							className: "hover:text-foreground",
							children: t.nav.types
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#lighting",
							className: "hover:text-foreground",
							children: t.nav.lighting
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#gallery",
							className: "hover:text-foreground",
							children: t.nav.gallery
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#reviews",
							className: "hover:text-foreground",
							children: t.nav.reviews
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#about",
							className: "hover:text-foreground",
							children: t.nav.about
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#contact",
							className: "hover:text-foreground",
							children: t.nav.contact
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangToggle, {
						lang,
						setLang
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `tel:${MASTER_PHONE_TEL}`,
						className: "hidden rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90 sm:inline-block whitespace-nowrap shrink-0",
						children: MASTER_PHONE
					})]
				})
			]
		})
	});
}
function Hero() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "top",
		className: "relative overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x grid gap-12 py-16 md:grid-cols-2 md:py-24 md:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-primary" }), t.hero.badge]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl",
					children: [
						t.hero.title1,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "gold-text",
							children: t.hero.title2
						}),
						" ",
						t.hero.title3
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-lg text-lg text-muted-foreground",
					children: t.hero.desc
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#types",
						className: "rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:opacity-90",
						children: t.hero.cta1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `tel:${MASTER_PHONE_TEL}`,
						className: "rounded-full border border-border px-6 py-3 font-semibold text-foreground transition hover:bg-secondary",
						children: t.hero.cta2
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 flex flex-wrap gap-6 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							value: t.hero.s1v,
							label: t.hero.s1
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							value: t.hero.s2v,
							label: t.hero.s2
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							value: t.hero.s3v,
							label: t.hero.s3
						})
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/30 to-transparent blur-2xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: heroImg,
					alt: "French stretch ceiling",
					width: 1600,
					height: 1024,
					className: "relative aspect-[4/3] w-full rounded-2xl object-cover shadow-[var(--shadow-card)]"
				})]
			})]
		})
	});
}
function Stat({ value, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "font-display text-2xl font-bold gold-text",
		children: value
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "text-xs text-muted-foreground",
		children: label
	})] });
}
function Features() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "features",
		className: "py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { ...t.featuresTitle }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: t.features.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "surface-card rounded-2xl p-6 transition hover:-translate-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-xl text-primary",
							children: it.icon
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-display text-lg font-bold",
							children: it.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: it.text
						})
					]
				}, it.title))
			})]
		})
	});
}
function CeilingTypes() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "types",
		className: "py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { ...t.typesTitle }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
					children: t.types.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "surface-card rounded-2xl p-6 transition hover:-translate-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-2xl text-primary",
								children: x.icon
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 font-display text-xl font-bold",
								children: x.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: x.description
							})
						]
					}, x.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `tel:${MASTER_PHONE_TEL}`,
						className: "inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:opacity-90",
						children: t.typesCta
					})
				})
			]
		})
	});
}
function LightingTypes() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "lighting",
		className: "py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { ...t.lightingTitle }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: t.lighting.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "surface-card rounded-2xl p-6 transition hover:-translate-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-2xl text-primary",
							children: x.icon
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-display text-xl font-bold",
							children: x.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: x.description
						})
					]
				}, x.id))
			})]
		})
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mb-2 block text-sm font-medium",
			children: label
		}), children]
	});
}
function Gallery() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "gallery",
		className: "py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { ...t.galleryTitle }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-2",
				children: t.gallery.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "group relative overflow-hidden rounded-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: galleryImgs[i],
						alt: it.title,
						width: 1024,
						height: 768,
						loading: "lazy",
						className: "aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
						className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/70 to-transparent p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-lg font-semibold",
							children: it.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm text-primary",
							children: it.type
						})]
					})]
				}, i))
			})]
		})
	});
}
function averageOfReview(r) {
	return (r.quality + r.timeliness + r.cleanliness + r.price_quality + r.communication) / 5;
}
function Reviews() {
	const t = useT();
	const { data: reviews } = useSuspenseQuery(reviewsQueryOptions());
	const avg = reviews.length ? (reviews.reduce((s, r) => s + averageOfReview(r), 0) / reviews.length).toFixed(1) : "0.0";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "reviews",
		className: "py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { ...t.reviewsTitle }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-12 grid gap-8 lg:grid-cols-[1fr_1.4fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "surface-card rounded-2xl p-6 md:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-5xl font-bold gold-text",
									children: avg
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-muted-foreground",
									children: t.reviewsMeta(reviews.length)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 text-primary",
								children: "★".repeat(5)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 space-y-3",
								children: t.criteria.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: c.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold",
										children: c.score.toFixed(1)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 h-2 rounded-full bg-secondary/60",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-2 rounded-full bg-primary",
										style: { width: `${c.score / 5 * 100}%` }
									})
								})] }, c.key))
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: reviews.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: t.reviewForm.noReviews
						}) : reviews.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "surface-card rounded-2xl p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-primary",
									children: "★".repeat(Math.round(averageOfReview(r)))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 text-sm text-muted-foreground",
									children: [
										"\"",
										r.comment,
										"\""
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 border-t border-border pt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-semibold",
										children: r.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: r.project
									})]
								})
							]
						}, r.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewForm, {})
			]
		})
	});
}
function ReviewForm() {
	const t = useT();
	const f = t.reviewForm;
	const queryClient = useQueryClient();
	const submit = useServerFn(submitReview);
	const [scores, setScores] = (0, import_react.useState)(Object.fromEntries(CRITERIA_KEYS.map((k) => [k, 5])));
	const [sent, setSent] = (0, import_react.useState)(false);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const overall = CRITERIA_KEYS.reduce((s, k) => s + scores[k], 0) / CRITERIA_KEYS.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: async (e) => {
			e.preventDefault();
			setSubmitting(true);
			setError(null);
			const data = new FormData(e.currentTarget);
			try {
				await submit({ data: {
					name: String(data.get("name") || ""),
					project: String(data.get("project") || ""),
					comment: String(data.get("comment") || ""),
					scores: { ...scores }
				} });
				await queryClient.invalidateQueries({ queryKey: ["reviews"] });
				setSent(true);
				setScores(Object.fromEntries(CRITERIA_KEYS.map((k) => [k, 5])));
				e.currentTarget.reset();
			} catch (err) {
				setError(err instanceof Error ? err.message : "Failed to submit");
			} finally {
				setSubmitting(false);
			}
		},
		className: "surface-card mt-10 rounded-2xl p-6 md:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-2xl font-bold",
					children: f.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: f.sub
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs uppercase tracking-wider text-muted-foreground",
						children: f.overall
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-3xl font-bold gold-text",
						children: overall.toFixed(1)
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-2",
				children: t.criteria.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border bg-secondary/40 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-medium",
							children: c.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted-foreground",
							children: [scores[c.key], "/5"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex gap-1",
						children: [
							1,
							2,
							3,
							4,
							5
						].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setScores((s) => ({
								...s,
								[c.key]: n
							})),
							className: `text-2xl leading-none transition ${n <= scores[c.key] ? "text-primary" : "text-muted-foreground/40 hover:text-primary/60"}`,
							"aria-label": `${c.label} ${n}`,
							children: "★"
						}, n))
					})]
				}, c.key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: f.name,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "name",
						required: true,
						maxLength: 80,
						className: "w-full rounded-lg border border-border bg-input/50 px-4 py-2.5 outline-none focus:border-primary"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: f.project,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "project",
						maxLength: 80,
						placeholder: f.projectPh,
						className: "w-full rounded-lg border border-border bg-input/50 px-4 py-2.5 outline-none focus:border-primary"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: f.comment,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						name: "comment",
						rows: 3,
						maxLength: 500,
						className: "w-full rounded-lg border border-border bg-input/50 px-4 py-2.5 outline-none focus:border-primary"
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				disabled: submitting,
				className: "mt-6 w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60 sm:w-auto sm:px-8",
				children: submitting ? "..." : f.submit
			}),
			sent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-primary",
				children: f.sent
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-destructive",
				children: error
			})
		]
	});
}
function About() {
	const lang = useLang();
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "about",
		className: "py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container-x",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "surface-card grid gap-8 rounded-3xl p-8 md:grid-cols-[auto_1fr] md:p-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-28 w-28 place-items-center rounded-full bg-primary/15 text-5xl text-primary",
					children: "👷‍♂️"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						eyebrow: t.aboutTitle,
						title: masterName(lang),
						align: "left"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-2xl text-muted-foreground",
						children: t.aboutText
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `tel:${MASTER_PHONE_TEL}`,
							className: "rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground",
							children: ["📞 ", MASTER_PHONE]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `mailto:${MASTER_EMAIL}`,
							className: "rounded-full border border-border px-5 py-2.5 text-sm font-semibold",
							children: ["✉ ", MASTER_EMAIL]
						})]
					})
				] })]
			})
		})
	});
}
function Contact() {
	const t = useT();
	const c = t.contactRows;
	const cf = t.contactForm;
	const [sent, setSent] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { ...t.contactTitle }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 grid gap-8 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactRow, {
							icon: "📞",
							label: c.phone,
							value: MASTER_PHONE,
							href: `tel:${MASTER_PHONE_TEL}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactRow, {
							icon: "✉",
							label: c.email,
							value: MASTER_EMAIL,
							href: `mailto:${MASTER_EMAIL}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactRow, {
							icon: "📍",
							label: c.areaL,
							value: c.areaV
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactRow, {
							icon: "🕐",
							label: c.hoursL,
							value: c.hoursV
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `https://wa.me/${MASTER_PHONE_TEL.replace(/\D/g, "")}`,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-white",
							children: c.wa
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => {
						e.preventDefault();
						const data = new FormData(e.currentTarget);
						const name = String(data.get("name") || "");
						const phone = String(data.get("phone") || "");
						const msg = String(data.get("msg") || "");
						const text = `${cf.hello(name)} ${c.phone}: ${phone}. ${msg}`;
						window.open(`https://wa.me/${MASTER_PHONE_TEL.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`, "_blank");
						setSent(true);
					},
					className: "surface-card space-y-4 rounded-2xl p-6 md:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: cf.name,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "name",
								required: true,
								maxLength: 80,
								className: "w-full rounded-lg border border-border bg-input/50 px-4 py-2.5 outline-none focus:border-primary"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: cf.phone,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "phone",
								required: true,
								type: "tel",
								maxLength: 30,
								className: "w-full rounded-lg border border-border bg-input/50 px-4 py-2.5 outline-none focus:border-primary"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: cf.msg,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								name: "msg",
								rows: 4,
								maxLength: 500,
								className: "w-full rounded-lg border border-border bg-input/50 px-4 py-2.5 outline-none focus:border-primary"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground transition hover:opacity-90",
							children: cf.submit
						}),
						sent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-sm text-primary",
							children: cf.sent
						})
					]
				})]
			})]
		})
	});
}
function ContactRow({ icon, label, value, href }) {
	const inner = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "surface-card flex items-center gap-4 rounded-xl p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid h-11 w-11 place-items-center rounded-lg bg-primary/15 text-xl",
			children: icon
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-xs uppercase tracking-wider text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "font-semibold",
			children: value
		})] })]
	});
	return href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		className: "block transition hover:-translate-y-0.5",
		children: inner
	}) : inner;
}
function SectionTitle({ eyebrow, title, align = "center" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: align === "center" ? "text-center" : "",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-xs font-semibold uppercase tracking-[0.2em] text-primary",
			children: eyebrow
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-2 font-display text-3xl font-bold md:text-4xl",
			children: title
		})]
	});
}
function Footer() {
	const lang = useLang();
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "mt-12 border-t border-border/50 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" ",
				t.footer,
				" · ",
				masterName(lang)
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: `tel:${MASTER_PHONE_TEL}`,
				className: "font-semibold text-foreground hover:text-primary",
				children: MASTER_PHONE
			})]
		})
	});
}
//#endregion
export { Index as component };
