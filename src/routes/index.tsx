import { createFileRoute } from "@tanstack/react-router";
import { useState, createContext, useContext } from "react";
import { queryOptions, useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getReviews, submitReview, CRITERIA_KEYS, type CriterionKey } from "@/lib/reviews.functions";
const SITE_URL = "https://gasawimi-cheri.lovable.app";
const heroImg = "/images/hero-ceiling.jpg";
const g1 = "/images/gallery-1.jpg";
const g2 = "/images/gallery-2.jpg";
const g3 = "/images/gallery-3.jpg";
const g4 = "/images/gallery-4.jpg";

const reviewsQueryOptions = () =>
  queryOptions({
    queryKey: ["reviews"],
    queryFn: () => getReviews(),
    // Fetch once on mount; only refetch after an explicit user action (review submit).
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 1,
  });

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ფრანგული გასაჭიმი ჭერი თბილისში — French Stretch Ceilings Tbilisi" },
      { name: "description", content: "ფრანგული გასაჭიმი ჭერი თბილისში. Premium French stretch ceilings in Tbilisi — gloss, matte, satin, photo print, starry sky. 15-year warranty." },
      { name: "keywords", content: "ფრანგული ჭერი, გასაჭიმი ჭერი, ჭერის გასაჭიმი, ფრანგული ჭერის მონტაჟი, გასაჭიმი ჭერის მონტაჟი, ფრანგული ჭერის გაკეთება, ჭერის მონტაჟი, ჭერის გაკეთება, ჭერის ხელოსანი, ფრანგული ჭერის ხელოსანი, ფრანგული ჭერის ფასი, გასაჭიმი ჭერის ფასი, ფრანგული ჭერი იაფად, ფრანგული ჭერის კალკულატორი, ფრანგული ჭერის შეკვეთა, ფრანგული ჭერის შეკეთება, ფრანგული ჭერის რესტავრაცია, ფრანგული ჭერი გარანტიით, პრიალა ფრანგული ჭერი, მატე ფრანგული ჭერი, სატინის ფრანგული ჭერი, განათებული ფრანგული ჭერი, ფრანგული ჭერი განათებით, 3D ფრანგული ჭერი, ორდონიანი ფრანგული ჭერი, მანათობელი ჭერი, ფრანგული ჭერი ლედ განათებით, ფრანგული ჭერი თბილისში, გასაჭიმი ჭერი თბილისში, ფრანგული ჭერი რუსთავში, გასაჭიმი ჭერი რუსთავში, ფრანგული ჭერი მცხეთაში, გასაჭიმი ჭერი მცხეთაში, ფრანგული ჭერი წყნეთში, ფრანგული ჭერი საგურამოში, ფრანგული ჭერი კოჯორში, ფრანგული ჭერი ტაბახმელაში, franguli cheri, gasachimi cheri, franguli cheris montaji, gasachimi cheris montaji, franguli cheris fasi, gasachimi cheris fasi, franguli cheri tbilissi, gasachimi cheri tbilissi, French stretch ceiling Tbilisi, stretch ceiling Georgia" },
      { name: "author", content: MASTER_NAME_KA },
      { name: "geo.region", content: "GE" },
      { name: "geo.placename", content: "Tbilisi" },
      { property: "og:title", content: "ფრანგული გასაჭიმი ჭერი თბილისში — French Stretch Ceilings Tbilisi" },
      { property: "og:description", content: "ფრანგული გასაჭიმი ჭერი თბილისში. Premium French stretch ceilings in Tbilisi — gloss, matte, satin, photo print, starry sky. 15-year warranty." },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ka_GE" },
      { property: "og:locale:alternate", content: "en_US" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: `${SITE_URL}${heroImg}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}${heroImg}` },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(reviewsQueryOptions()),
  component: Index,
  errorComponent: ({ error }) => (
    <div className="flex min-h-screen items-center justify-center px-4 text-destructive">
      Error loading page: {error.message}
    </div>
  ),
  notFoundComponent: () => <div className="flex min-h-screen items-center justify-center px-4">Page not found</div>,
});

// ===== EDIT HERE =====
const MASTER_NAME_KA = "გიორგი მელაძე";
const MASTER_NAME_EN = "Giorgi Meladze";
const MASTER_PHONE = "+995 574 79 18 12";
const MASTER_PHONE_TEL = "+995574791812";
const MASTER_EMAIL = "Kapanadzesaba825@gmail.com";
// =====================

type Lang = "ka" | "en";
const LangContext = createContext<Lang>("ka");
const useLang = () => useContext(LangContext);

const T = {
  ka: {
    nav: { features: "უპირატესობა", types: "ტიპები", lighting: "განათება", gallery: "გალერეა", reviews: "შეფასებები", about: "ჩვენ შესახებ", contact: "კონტაქტი" },
    hero: {
      badge: "10+ წლიანი გამოცდილება · გარანტია 15 წელი",
      title1: "ფრანგული",
      title2: "გასაჭიმი ჭერი",
      title3: "შენი სახლისთვის",
      desc: "ევროპული მასალები, პროფესიონალური მონტაჟი 1 დღეში. გლანცი, მატი, ფოტობეჭდვა და ვარსკვლავური ცა — ყველაფერი ერთ ადგილზე.",
      cta1: "ჭერის ტიპები →",
      cta2: "დარეკე ახლავე",
      s1: "დასრულებული ობიექტი", s2: "გარანტია", s3: "მონტაჟი",
      s1v: "500+", s2v: "15 წელი", s3v: "1 დღე",
    },
    featuresTitle: { eyebrow: "რატომ ჩვენ", title: "უპირატესობები" },
    features: [
      { icon: "✦", title: "ევროპული მასალები", text: "გერმანული და ფრანგული PVC და ქსოვილოვანი მემბრანები" },
      { icon: "⚡", title: "მონტაჟი 1 დღეში", text: "სუფთა, უმტვერო პროცესი — ავეჯის გადატანის გარეშე" },
      { icon: "🛡", title: "15 წლიანი გარანტია", text: "ოფიციალური წერილობითი გარანტია მონტაჟზე და მასალაზე" },
      { icon: "💧", title: "წყალგაუმტარი", text: "1 მ²-ზე 100 ლ წყლის შეკავება — დაცვა მეზობლის დატბორვისგან" },
      { icon: "💡", title: "ხაზოვანი და მაგნიტური განათება", text: "LED ლენტი, პროფილი, მაგნიტური რელსი, სპოტები და ჭაღი" },
      { icon: "🎨", title: "20+ ფერი", text: "მატი, გლანცი, სატინი, ფოტობეჭდვა — შენი დიზაინისთვის" },
    ],
    typesTitle: { eyebrow: "ჩვენი პროდუქცია", title: "ფრანგული ჭერის ტიპები" },
    types: [
      { id: "matte", name: "მატი (გერმანული)", icon: "◻", description: "კლასიკური მატი ზედაპირი — დახვეწილი და მშვიდი" },
      { id: "gloss", name: "გლანცი (ფრანგული)", icon: "✦", description: "სარკისებური ზედაპირი, ვიზუალურად ზრდის სივრცეს" },
      { id: "satin", name: "სატინი", icon: "◈", description: "ნაზი მოელვარე — მატსა და გლანცს შორის" },
      { id: "photo", name: "ფოტობეჭდვა", icon: "🎨", description: "ნებისმიერი ფოტო ან ნახატი მაღალი გარჩევადობით" },
      { id: "stars", name: "ვარსკვლავური ცა", icon: "✧", description: "ოპტოფიბრით ან LED-ით განათებული ცა" },
    ],
    typesCta: "დაჯავშნე უფასო კონსულტაცია",
    lightingTitle: { eyebrow: "განათება", title: "ხაზოვანი და მაგნიტური განათება" },
    lighting: [
      { id: "linear", name: "ხაზოვანი განათება", icon: "━", description: "მინიმალისტური LED პროფილი — ზუსტი სინათლე ჭერის ხაზში" },
      { id: "magnetic", name: "მაგნიტური რილსი", icon: "⊕", description: "მოქნილი მაგნიტური სისტემა — სპოტები, ლენტები და ჭაღი ერთ რილსზე" },
    ],
    galleryTitle: { eyebrow: "ჩვენი ნამუშევრები", title: "გალერეა" },
    gallery: [
      { title: "მატი თეთრი ჭერი — წერტილოვანი სანათები", type: "მატი + წერტილოვანი LED" },
      { title: "სველი წერტილი — წერტილოვანი განათება", type: "სატინი + LED სპოტები" },
      { title: "სამზარეულო — გლანცი ჭერი", type: "გლანცი + წერტილოვანი" },
      { title: "სააბაზანო — წერტილოვანი სანათები", type: "მატი + LED სპოტები" },
    ],
    reviewsTitle: { eyebrow: "შეფასებები", title: "კლიენტების შეფასების კრიტერიუმები" },
    reviewsMeta: (n: number) => `/ 5.0 · ${n}+ შეფასება`,
    criteria: [
      { key: "quality", label: "ხარისხი", score: 5.0 },
      { key: "timeliness", label: "ვადები", score: 5.0 },
      { key: "cleanliness", label: "სისუფთავე", score: 4.9 },
      { key: "price_quality", label: "ფასი/ხარისხი", score: 4.9 },
      { key: "communication", label: "კომუნიკაცია", score: 5.0 },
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
      noReviews: "ჯერ შეფასება არ არის — იყავი პირველი",
    },
    aboutTitle: "ოსტატი",
    aboutText: "10+ წლიანი გამოცდილება ფრანგული გასაჭიმი ჭერების მონტაჟში. 500-ზე მეტი წარმატებული პროექტი თბილისში და შემოგარენში. პერსონალური მიდგომა თითოეულ კლიენტთან, უფასო კონსულტაცია და გაზომვა.",
    contactTitle: { eyebrow: "დაკავშირება", title: "დაჯავშნე უფასო გაზომვა" },
    contactRows: {
      phone: "ტელეფონი", email: "ელფოსტა",
      areaL: "მომსახურების ზონა", areaV: "თბილისი და შემოგარენი",
      hoursL: "სამუშაო საათები", hoursV: "ორშ–შაბ · 09:00 – 20:00",
      wa: "WhatsApp-ით მიწერა",
    },
    contactForm: {
      name: "თქვენი სახელი", phone: "ტელეფონი",
      msg: "შეტყობინება (არასავალდებულო)",
      submit: "გაგზავნა",
      sent: "გადამისამართდა WhatsApp-ზე ✓",
      hello: (n: string) => `გამარჯობა, მე ვარ ${n}.`,
    },
    seoText: "გთავაზობთ ფრანგული ჭერის და გასაჭიმი ჭერის პროფესიონალურ მონტაჟს, შეკვეთას, შეკეთებასა და რესტავრაციას თბილისში, რუსთავში, მცხეთაში, წყნეთში, საგურამოში, კოჯორსა და ტაბახმელაში. ჩვენი გამოცდილი ჭერის ხელოსანი დაგეხმარებათ ჭერის გაკეთებაში — იქნება ეს ფრანგული ჭერის მონტაჟი, გასაჭიმი ჭერის მონტაჟი, ჭერის შეკეთება თუ ფრანგული ჭერის შეკეთება. ვმუშაობთ მატე, პრიალა, სატინის, განათებული, მანათობელი, 3D და ორდონიანი ფრანგული ჭერის ტექნოლოგიებით, ასევე ფოტობეჭდვის, ვარსკვლავური ცისა და ლედ განათების ვარიანტებით. გაგიწევთ კონსულტაციას ფრანგული ჭერის ფასზე და გასაჭიმი ჭერის ფასზე, გაგიკეთებთ ინდივიდუალურ ფრანგული ჭერის კალკულატორს და შემოგთავაზებთ ფრანგულ ჭერს იაფად, გარანტიით 15 წელი. დაგვიკავშირდით ფრანგული ჭერის ხელოსანთან უფასო გაზომვისთვის.",
    footer: "გასაჭიმი ჭერი",
  },
  en: {
    nav: { features: "Benefits", types: "Types", lighting: "Lighting", gallery: "Gallery", reviews: "Reviews", about: "About", contact: "Contact" },
    hero: {
      badge: "10+ years of experience · 15-year warranty",
      title1: "French",
      title2: "Stretch Ceilings",
      title3: "for your home",
      desc: "European materials, professional installation in 1 day. Gloss, matte, photo print, and starry sky — all in one place.",
      cta1: "See ceiling types →",
      cta2: "Call now",
      s1: "Completed projects", s2: "Warranty", s3: "Installation",
      s1v: "500+", s2v: "15 years", s3v: "1 day",
    },
    featuresTitle: { eyebrow: "Why us", title: "Our advantages" },
    features: [
      { icon: "✦", title: "European materials", text: "German and French PVC and fabric membranes" },
      { icon: "⚡", title: "Installed in 1 day", text: "Clean, dust-free process — no need to move furniture" },
      { icon: "🛡", title: "15-year warranty", text: "Official written warranty on installation and materials" },
      { icon: "💧", title: "Waterproof", text: "Holds 100 L of water per m² — protects from neighbor's flooding" },
      { icon: "💡", title: "Linear & magnetic lighting", text: "LED strips, profiles, magnetic rails, spots and chandeliers" },
      { icon: "🎨", title: "20+ colors", text: "Matte, gloss, satin, photo print — for your design" },
    ],
    typesTitle: { eyebrow: "Our products", title: "French ceiling types" },
    types: [
      { id: "matte", name: "Matte (German)", icon: "◻", description: "Classic matte surface — refined and calm" },
      { id: "gloss", name: "Gloss (French)", icon: "✦", description: "Mirror-like surface, visually enlarges the space" },
      { id: "satin", name: "Satin", icon: "◈", description: "Soft sheen — between matte and gloss" },
      { id: "photo", name: "Photo print", icon: "🎨", description: "Any photo or artwork in high resolution" },
      { id: "stars", name: "Starry sky", icon: "✧", description: "Sky illuminated with optical fiber or LED" },
    ],
    typesCta: "Book a free consultation",
    lightingTitle: { eyebrow: "Lighting", title: "Linear & magnetic lighting" },
    lighting: [
      { id: "linear", name: "Linear lighting", icon: "━", description: "Minimalist LED profile — precise light along the ceiling line" },
      { id: "magnetic", name: "Magnetic rail", icon: "⊕", description: "Flexible magnetic system — spots, strips and chandeliers on one rail" },
    ],
    galleryTitle: { eyebrow: "Our work", title: "Gallery" },
    gallery: [
      { title: "Matte white ceiling — spotlights", type: "Matte + spot LED" },
      { title: "Wet zone — spot lighting", type: "Satin + LED spots" },
      { title: "Kitchen — gloss ceiling", type: "Gloss + spots" },
      { title: "Bathroom — spotlights", type: "Matte + LED spots" },
    ],
    reviewsTitle: { eyebrow: "Reviews", title: "Client rating criteria" },
    reviewsMeta: (n: number) => `/ 5.0 · ${n}+ reviews`,
    criteria: [
      { key: "quality", label: "Quality", score: 5.0 },
      { key: "timeliness", label: "Timeliness", score: 5.0 },
      { key: "cleanliness", label: "Cleanliness", score: 4.9 },
      { key: "price_quality", label: "Price/Quality", score: 4.9 },
      { key: "communication", label: "Communication", score: 5.0 },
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
      noReviews: "No reviews yet — be the first",
    },
    aboutTitle: "Master",
    aboutText: "10+ years of experience installing French stretch ceilings. Over 500 successful projects in Tbilisi and surroundings. Personal approach to every client, free consultation and measurement.",
    contactTitle: { eyebrow: "Contact", title: "Book a free measurement" },
    contactRows: {
      phone: "Phone", email: "Email",
      areaL: "Service area", areaV: "Tbilisi and surroundings",
      hoursL: "Working hours", hoursV: "Mon–Sat · 09:00 – 20:00",
      wa: "Message on WhatsApp",
    },
    contactForm: {
      name: "Your name", phone: "Phone",
      msg: "Message (optional)",
      submit: "Send",
      sent: "Redirected to WhatsApp ✓",
      hello: (n: string) => `Hello, I'm ${n}.`,
    },
    seoText: "We offer professional French stretch ceiling installation, ordering, repair, and restoration in Tbilisi, Rustavi, Mtskheta, Tskneti, Saguramo, Kojori, and Tabakhmela. Our experienced ceiling specialist can help with any stretch ceiling project — matte, glossy, satin, illuminated, luminous, 3D, or two-level — including photo print, starry sky, and LED lighting options, plus ceiling repair and French stretch ceiling repair. We provide transparent French stretch ceiling pricing, a personalized French stretch ceiling calculator, affordable options, and a 15-year warranty. Contact our French stretch ceiling specialist for a free consultation and measurement.",
    footer: "Stretch Ceilings",
  },
} as const;

const useT = () => T[useLang()];
const masterName = (l: Lang) => (l === "ka" ? MASTER_NAME_KA : MASTER_NAME_EN);

const galleryImgs = [g1, g2, g3, g4];

function Index() {
  const [lang, setLang] = useState<Lang>("ka");
  return (
    <LangContext.Provider value={lang}>
      <div className="min-h-screen">
        <Nav lang={lang} setLang={setLang} />
        <Hero />
        <Features />
        <CeilingTypes />
        <LightingTypes />
        <Gallery />
        <Reviews />
        <About />
        <Contact />
        <SeoText />
        <Footer />
      </div>
    </LangContext.Provider>
  );
}

function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="flex items-center rounded-full border border-border p-0.5 text-xs font-semibold">
      {(["ka", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded-full px-3 py-1 transition ${
            lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
          aria-label={l === "ka" ? "ქართული" : "English"}
        >
          {l === "ka" ? "ქარ" : "EN"}
        </button>
      ))}
    </div>
  );
}

function Nav({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const t = useT();
  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/70 backdrop-blur-lg">
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground font-bold">ჭ</span>
          <span className="font-display text-lg font-bold">{lang === "ka" ? "გასაჭიმი ჭერი" : "Stretch Ceilings"}</span>
        </a>
        <nav className="hidden gap-7 text-sm text-muted-foreground lg:flex">
          <a href="#features" className="hover:text-foreground">{t.nav.features}</a>
          <a href="#types" className="hover:text-foreground">{t.nav.types}</a>
          <a href="#lighting" className="hover:text-foreground">{t.nav.lighting}</a>
          <a href="#gallery" className="hover:text-foreground">{t.nav.gallery}</a>
          <a href="#reviews" className="hover:text-foreground">{t.nav.reviews}</a>
          <a href="#about" className="hover:text-foreground">{t.nav.about}</a>
          <a href="#contact" className="hover:text-foreground">{t.nav.contact}</a>
        </nav>
        <div className="flex items-center gap-3">
          <LangToggle lang={lang} setLang={setLang} />
          <a
            href={`tel:${MASTER_PHONE_TEL}`}
            className="hidden rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90 sm:inline-block whitespace-nowrap shrink-0"
          >
            {MASTER_PHONE}
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const t = useT();
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 md:py-24 md:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {t.hero.badge}
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            {t.hero.title1} <span className="gold-text">{t.hero.title2}</span> {t.hero.title3}
          </h1>
          <p className="mt-5 max-lg text-lg text-muted-foreground">{t.hero.desc}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#types" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:opacity-90">
              {t.hero.cta1}
            </a>
            <a href={`tel:${MASTER_PHONE_TEL}`} className="rounded-full border border-border px-6 py-3 font-semibold text-foreground transition hover:bg-secondary">
              {t.hero.cta2}
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm">
            <Stat value={t.hero.s1v} label={t.hero.s1} />
            <Stat value={t.hero.s2v} label={t.hero.s2} />
            <Stat value={t.hero.s3v} label={t.hero.s3} />
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/30 to-transparent blur-2xl" />
          <img src={heroImg} alt="French stretch ceiling" width={1600} height={1024} className="relative aspect-[4/3] w-full rounded-2xl object-cover shadow-[var(--shadow-card)]" />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-bold gold-text">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function Features() {
  const t = useT();
  return (
    <section id="features" className="py-16 md:py-24">
      <div className="container-x">
        <SectionTitle {...t.featuresTitle} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.map((it) => (
            <div key={it.title} className="surface-card rounded-2xl p-6 transition hover:-translate-y-1">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-xl text-primary">{it.icon}</div>
              <h3 className="mt-4 font-display text-lg font-bold">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CeilingTypes() {
  const t = useT();
  return (
    <section id="types" className="py-16 md:py-24">
      <div className="container-x">
        <SectionTitle {...t.typesTitle} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.types.map((x) => (
            <article key={x.id} className="surface-card rounded-2xl p-6 transition hover:-translate-y-1">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-2xl text-primary">{x.icon}</div>
              <h3 className="mt-4 font-display text-xl font-bold">{x.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{x.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href={`tel:${MASTER_PHONE_TEL}`} className="inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:opacity-90">
            {t.typesCta}
          </a>
        </div>
      </div>
    </section>
  );
}

function LightingTypes() {
  const t = useT();
  return (
    <section id="lighting" className="py-16 md:py-24">
      <div className="container-x">
        <SectionTitle {...t.lightingTitle} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.lighting.map((x) => (
            <article key={x.id} className="surface-card rounded-2xl p-6 transition hover:-translate-y-1">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-2xl text-primary">{x.icon}</div>
              <h3 className="mt-4 font-display text-xl font-bold">{x.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{x.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

function Gallery() {
  const t = useT();
  return (
    <section id="gallery" className="py-16 md:py-24">
      <div className="container-x">
        <SectionTitle {...t.galleryTitle} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
          {t.gallery.map((it, i) => (
            <figure key={i} className="group relative overflow-hidden rounded-2xl">
              <img src={galleryImgs[i]} alt={it.title} width={1024} height={768} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/70 to-transparent p-5">
                <div className="font-display text-lg font-semibold">{it.title}</div>
                <div className="text-sm text-primary">{it.type}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function averageOfReview(r: { quality: number; timeliness: number; cleanliness: number; price_quality: number; communication: number }) {
  return (r.quality + r.timeliness + r.cleanliness + r.price_quality + r.communication) / 5;
}

function Reviews() {
  const t = useT();
  const { data: reviews } = useSuspenseQuery(reviewsQueryOptions());
  const avg = reviews.length
    ? (reviews.reduce((s, r) => s + averageOfReview(r), 0) / reviews.length).toFixed(1)
    : "0.0";
  return (
    <section id="reviews" className="py-16 md:py-24">
      <div className="container-x">
        <SectionTitle {...t.reviewsTitle} />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="surface-card rounded-2xl p-6 md:p-8">
            <div className="flex items-baseline gap-3">
              <div className="font-display text-5xl font-bold gold-text">{avg}</div>
              <div className="text-sm text-muted-foreground">{t.reviewsMeta(reviews.length)}</div>
            </div>
            <div className="mt-1 text-primary">{"★".repeat(5)}</div>
            <div className="mt-6 space-y-3">
              {t.criteria.map((c) => (
                <div key={c.key}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{c.label}</span>
                    <span className="font-semibold">{c.score.toFixed(1)}</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-secondary/60">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${(c.score / 5) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {reviews.length === 0 ? (
              <p className="text-sm text-muted-foreground">{t.reviewForm.noReviews}</p>
            ) : (
              reviews.map((r) => (
                <article key={r.id} className="surface-card rounded-2xl p-6">
                  <div className="text-primary">{"★".repeat(Math.round(averageOfReview(r)))}</div>
                  <p className="mt-3 text-sm text-muted-foreground">"{r.comment}"</p>
                  <div className="mt-4 border-t border-border pt-3">
                    <div className="font-semibold">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.project}</div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>

        <ReviewForm />
      </div>
    </section>
  );
}

function ReviewForm() {
  const t = useT();
  const f = t.reviewForm;
  const queryClient = useQueryClient();
  const submit = useServerFn(submitReview);
  const [scores, setScores] = useState<Record<CriterionKey, number>>(
    Object.fromEntries(CRITERIA_KEYS.map((k) => [k, 5])) as Record<CriterionKey, number>
  );
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const overall = CRITERIA_KEYS.reduce((s, k) => s + scores[k], 0) / CRITERIA_KEYS.length;

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);
        const data = new FormData(e.currentTarget);
        try {
          await submit({
            data: {
              name: String(data.get("name") || ""),
              project: String(data.get("project") || ""),
              comment: String(data.get("comment") || ""),
              scores: { ...scores },
            },
          });
          await queryClient.invalidateQueries({ queryKey: ["reviews"] });
          setSent(true);
          setScores(Object.fromEntries(CRITERIA_KEYS.map((k) => [k, 5])) as Record<CriterionKey, number>);
          (e.currentTarget as HTMLFormElement).reset();
        } catch (err) {
          setError(err instanceof Error ? err.message : "Failed to submit");
        } finally {
          setSubmitting(false);
        }
      }}
      className="surface-card mt-10 rounded-2xl p-6 md:p-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-bold">{f.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{f.sub}</p>
        </div>
        <div className="text-right">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{f.overall}</div>
          <div className="font-display text-3xl font-bold gold-text">{overall.toFixed(1)}</div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {t.criteria.map((c) => (
          <div key={c.key} className="rounded-xl border border-border bg-secondary/40 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{c.label}</span>
              <span className="text-xs text-muted-foreground">{scores[c.key]}/5</span>
            </div>
            <div className="mt-2 flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button" key={n}
                  onClick={() => setScores((s) => ({ ...s, [c.key]: n }))}
                  className={`text-2xl leading-none transition ${
                    n <= scores[c.key] ? "text-primary" : "text-muted-foreground/40 hover:text-primary/60"
                  }`}
                  aria-label={`${c.label} ${n}`}
                >★</button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label={f.name}>
          <input name="name" required maxLength={80} className="w-full rounded-lg border border-border bg-input/50 px-4 py-2.5 outline-none focus:border-primary" />
        </Field>
        <Field label={f.project}>
          <input name="project" maxLength={80} placeholder={f.projectPh} className="w-full rounded-lg border border-border bg-input/50 px-4 py-2.5 outline-none focus:border-primary" />
        </Field>
      </div>

      <div className="mt-4">
        <Field label={f.comment}>
          <textarea name="comment" rows={3} maxLength={500} className="w-full rounded-lg border border-border bg-input/50 px-4 py-2.5 outline-none focus:border-primary" />
        </Field>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60 sm:w-auto sm:px-8"
      >
        {submitting ? "..." : f.submit}
      </button>
      {sent && <p className="mt-3 text-sm text-primary">{f.sent}</p>}
      {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
    </form>
  );
}


function About() {
  const lang = useLang();
  const t = useT();
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="container-x">
        <div className="surface-card grid gap-8 rounded-3xl p-8 md:grid-cols-[auto_1fr] md:p-12">
          <div className="grid h-28 w-28 place-items-center rounded-full bg-primary/15 text-5xl text-primary">👷‍♂️</div>
          <div>
            <SectionTitle eyebrow={t.aboutTitle} title={masterName(lang)} align="left" />
            <p className="mt-4 max-w-2xl text-muted-foreground">{t.aboutText}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${MASTER_PHONE_TEL}`} className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">📞 {MASTER_PHONE}</a>
              <a href={`mailto:${MASTER_EMAIL}`} className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold">✉ {MASTER_EMAIL}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const t = useT();
  const c = t.contactRows;
  const cf = t.contactForm;
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container-x">
        <SectionTitle {...t.contactTitle} />
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <ContactRow icon="📞" label={c.phone} value={MASTER_PHONE} href={`tel:${MASTER_PHONE_TEL}`} />
            <ContactRow icon="✉" label={c.email} value={MASTER_EMAIL} href={`mailto:${MASTER_EMAIL}`} />
            <ContactRow icon="📍" label={c.areaL} value={c.areaV} />
            <ContactRow icon="🕐" label={c.hoursL} value={c.hoursV} />
            <a
              href={`https://wa.me/${MASTER_PHONE_TEL.replace(/\D/g, "")}`}
              target="_blank" rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-white"
            >
              {c.wa}
            </a>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const name = String(data.get("name") || "");
              const phone = String(data.get("phone") || "");
              const msg = String(data.get("msg") || "");
              const text = `${cf.hello(name)} ${c.phone}: ${phone}. ${msg}`;
              window.open(`https://wa.me/${MASTER_PHONE_TEL.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`, "_blank");
              setSent(true);
            }}
            className="surface-card space-y-4 rounded-2xl p-6 md:p-8"
          >
            <Field label={cf.name}>
              <input name="name" required maxLength={80} className="w-full rounded-lg border border-border bg-input/50 px-4 py-2.5 outline-none focus:border-primary" />
            </Field>
            <Field label={cf.phone}>
              <input name="phone" required type="tel" maxLength={30} className="w-full rounded-lg border border-border bg-input/50 px-4 py-2.5 outline-none focus:border-primary" />
            </Field>
            <Field label={cf.msg}>
              <textarea name="msg" rows={4} maxLength={500} className="w-full rounded-lg border border-border bg-input/50 px-4 py-2.5 outline-none focus:border-primary" />
            </Field>
            <button type="submit" className="w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground transition hover:opacity-90">
              {cf.submit}
            </button>
            {sent && <p className="text-center text-sm text-primary">{cf.sent}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon, label, value, href }: { icon: string; label: string; value: string; href?: string }) {
  const inner = (
    <div className="surface-card flex items-center gap-4 rounded-xl p-4">
      <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary/15 text-xl">{icon}</div>
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="font-semibold">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href} className="block transition hover:-translate-y-0.5">{inner}</a> : inner;
}

function SectionTitle({ eyebrow, title, align = "center" }: { eyebrow: string; title: string; align?: "center" | "left" }) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</div>
      <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">{title}</h2>
    </div>
  );
}

function SeoText() {
  const t = useT();
  return (
    <section className="border-t border-border/50 bg-secondary/20 py-12">
      <div className="container-x max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground">
        <p>{t.seoText}</p>
      </div>
    </section>
  );
}

function Footer() {
  const lang = useLang();
  const t = useT();
  return (
    <footer className="mt-12 border-t border-border/50 py-10">
      <div className="container-x flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
        <div>© {new Date().getFullYear()} {t.footer} · {masterName(lang)}</div>
        <a href={`tel:${MASTER_PHONE_TEL}`} className="font-semibold text-foreground hover:text-primary">{MASTER_PHONE}</a>
      </div>
    </footer>
  );
}
