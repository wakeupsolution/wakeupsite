import Link from "next/link";
import { notFound } from "next/navigation";
import { webinarLocations } from "../locationsData";
import EnquiryForm from "../EnquiryForm";

const BASE_URL = "https://wakeupsolution.in";
const COMMON_IMAGE = "/WebinarWebsite.webp";

// ======================================================
// SERVICE SECTIONS
// ======================================================

const serviceSections = [
  {
    number: "01",
    eyebrow: "YouTube Influencer Marketing",
    title: "YouTube Creator & Influencer Webinar Promotion",
    description:
      "Promote your webinars, online classes, workshops and business events through YouTube creator collaborations. YouTube influencers can introduce your webinar to their audiences through sponsored videos, promotional integrations and campaign-based content. We help plan promotional requirements based on your webinar topic, target audience and marketing objectives.",
    details: [
      {
        title: "YouTuber Collaboration",
        description:
          "Plan collaborations with relevant YouTube creators whose content and audience match your webinar subject.",
      },
      {
        title: "Sponsored Video Promotion",
        description:
          "Promote webinar announcements through sponsored videos, creator integrations and promotional content.",
      },
      {
        title: "Creator Campaign Planning",
        description:
          "Organize campaign messaging, promotional schedules, creator requirements and deliverables.",
      },
      {
        title: "Webinar Awareness",
        description:
          "Introduce your webinar, speakers, topics and registration opportunities through creator-led promotions.",
      },
    ],
  },

  {
    number: "02",
    eyebrow: "Instagram Influencer Marketing",
    title: "Instagram Reels, Stories & Influencer Campaigns",
    description:
      "Instagram is an important platform for visual promotions and creator-led marketing. Promote your webinars through Instagram influencers, Reels, Stories and sponsored posts. These promotional formats can help introduce your online sessions to audiences who follow relevant creators and content categories.",
    details: [
      {
        title: "Instagram Reels Promotion",
        description:
          "Create short-form promotional campaigns to introduce webinar topics, speakers and registration details.",
      },
      {
        title: "Instagram Stories",
        description:
          "Share webinar announcements, event reminders and registration links through Instagram Stories.",
      },
      {
        title: "Influencer Collaboration",
        description:
          "Plan promotional partnerships with suitable Instagram creators based on content relevance and audience.",
      },
      {
        title: "Sponsored Posts",
        description:
          "Use promotional posts to communicate webinar information and direct interested visitors to registration pages.",
      },
    ],
  },

  {
    number: "03",
    eyebrow: "Social Media Advertising",
    title: "YouTube Ads & Instagram Webinar Advertising",
    description:
      "Reach potential webinar participants through paid social media advertising. We help plan YouTube and Instagram advertising campaigns with suitable promotional creatives, audience targeting and landing page connections. Campaigns can be designed for webinar awareness, registrations, online classes and business events.",
    details: [
      {
        title: "YouTube Advertising",
        description:
          "Promote webinar videos and announcements through suitable YouTube advertising placements.",
      },
      {
        title: "Instagram Advertising",
        description:
          "Plan Instagram advertising campaigns using suitable placements, promotional creatives and audience targeting.",
      },
      {
        title: "Campaign Strategy",
        description:
          "Define campaign objectives, audience requirements, advertising formats and promotional schedules.",
      },
      {
        title: "Campaign Tracking",
        description:
          "Connect advertising campaigns with suitable landing pages and registration tracking methods.",
      },
    ],
  },

  {
    number: "04",
    eyebrow: "Website & Landing Page Development",
    title: "Professional Webinar Website & Landing Page Development",
    description:
      "A dedicated webinar website or landing page gives your promotional campaigns a central destination. Visitors can understand the webinar topic, explore speaker details, check session timings and complete their registration. We develop responsive pages for webinar promotions, YouTube advertisements, Instagram campaigns and influencer collaborations.",
    details: [
      {
        title: "Webinar Landing Pages",
        description:
          "Create dedicated landing pages with webinar information, event schedules and clear registration actions.",
      },
      {
        title: "YouTube Ad Landing Pages",
        description:
          "Connect YouTube advertising campaigns to focused landing pages designed around webinar registrations.",
      },
      {
        title: "Influencer Campaign Pages",
        description:
          "Create landing pages that receive visitors from YouTube creators and Instagram influencer promotions.",
      },
      {
        title: "Mobile-Friendly Design",
        description:
          "Provide a responsive browsing and registration experience across smartphones, tablets and computers.",
      },
    ],
  },

  {
    number: "05",
    eyebrow: "Registration & Lead Generation",
    title: "Webinar Registration, Payment & Lead Generation Solutions",
    description:
      "Convert interested visitors into webinar participants through an organized registration process. Your landing page can include participant forms, session details, payment options and confirmation workflows. These features help businesses, educators and trainers collect enquiries and registrations from their promotional campaigns.",
    details: [
      {
        title: "Online Registration Forms",
        description:
          "Collect participant names, email addresses, mobile numbers and other required registration details.",
      },
      {
        title: "Payment Gateway Integration",
        description:
          "Integrate supported payment gateways for paid webinars, online workshops and training sessions.",
      },
      {
        title: "Lead Collection",
        description:
          "Capture interested visitors and webinar enquiries through dedicated forms and landing pages.",
      },
      {
        title: "Registration Experience",
        description:
          "Organize webinar information, registration steps and confirmation messages for participants.",
      },
    ],
  },
];

// ======================================================
// PROCESS STEPS
// ======================================================

const processSteps = [
  {
    number: "01",
    title: "Understand Your Webinar",
    description:
      "Understand your webinar topic, business objectives, target audience, promotional requirements and expected registrations.",
  },
  {
    number: "02",
    title: "Plan Marketing Activities",
    description:
      "Plan suitable YouTube creators, Instagram influencers, advertising formats and promotional campaign activities.",
  },
  {
    number: "03",
    title: "Develop Landing Pages",
    description:
      "Create a dedicated webinar website or landing page with event information, registration forms and payment options.",
  },
  {
    number: "04",
    title: "Launch Your Campaign",
    description:
      "Launch the approved promotional activities and direct interested audiences to your webinar registration page.",
  },
];

// ======================================================
// WHO CAN USE THIS SERVICE
// ======================================================

const targetAudiences = [
  {
    title: "Educational Institutions",
    description:
      "Promote online educational programmes, academic workshops, guest lectures and virtual learning sessions.",
  },
  {
    title: "Coaching Centres",
    description:
      "Advertise online coaching classes, educational webinars, entrance exam sessions and training programmes.",
  },
  {
    title: "Business Consultants",
    description:
      "Promote business webinars, professional discussions, knowledge-sharing sessions and online presentations.",
  },
  {
    title: "Independent Trainers",
    description:
      "Reach potential participants for online training, skill development sessions and paid webinars.",
  },
  {
    title: "Brands & Businesses",
    description:
      "Use influencer collaborations and social media advertisements to promote product demonstrations and business events.",
  },
  {
    title: "Content Creators",
    description:
      "Build an audience for online workshops, creator-led webinars, live learning sessions and digital events.",
  },
];

// ======================================================
// REUSABLE SECTION HEADING
// ======================================================

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}) {
  return (
    <div className="mb-12 max-w-3xl">
      <span
        className={`text-xs font-extrabold uppercase tracking-[0.2em] ${
          light ? "text-sky-400" : "text-sky-600"
        }`}
      >
        {eyebrow}
      </span>

      <h2
        className={`mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-[42px] ${
          light ? "text-white" : "text-slate-950"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-base leading-8 ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

// ======================================================
// STATIC PARAMS
// ======================================================

export function generateStaticParams() {
  return webinarLocations.map((item) => ({
    location: item.slug,
  }));
}

// ======================================================
// SEO METADATA
// ======================================================

export async function generateMetadata({ params }) {
  const { location: slug } = await params;

  const location = webinarLocations.find(
    (item) => item.slug === slug
  );

  if (!location) {
    return {};
  }

  const pageUrl =
    `${BASE_URL}/special-services/webinar/${location.slug}`;

  const imageUrl = `${BASE_URL}${location.image || COMMON_IMAGE}`;

  return {
    title: location.title,
    description: location.description,

    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      title: location.title,
      description: location.description,
      url: pageUrl,
      siteName: "WakeUp Solution",
      type: "website",
      locale: "en_IN",

      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `Webinar promotion and influencer marketing services in ${location.name}`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: location.title,
      description: location.description,
      images: [imageUrl],
    },
  };
}

// ======================================================
// MAIN LOCATION PAGE
// ======================================================

export default async function WebinarLocationPage({
  params,
}) {
  const { location: slug } = await params;

  const location = webinarLocations.find(
    (item) => item.slug === slug
  );

  if (!location) {
    notFound();
  }

  const pageUrl =
    `${BASE_URL}/special-services/webinar/${location.slug}`;

  const imageUrl = `${BASE_URL}${location.image || COMMON_IMAGE}`;

  // ====================================================
  // STRUCTURED DATA
  // ====================================================

  const structuredData = {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,

        name: location.heading,

        description: location.description,

        url: pageUrl,

        image: imageUrl,

        serviceType: [
          "Webinar Promotion",
          "YouTube Influencer Marketing",
          "YouTube Webinar Advertising",
          "Instagram Influencer Marketing",
          "Instagram Advertising",
          "Influencer Collaboration",
          "Webinar Website Development",
          "Webinar Landing Page Development",
          "Webinar Registration",
          "Webinar Lead Generation",
        ],

        provider: {
          "@type": "Organization",
          "@id": `${BASE_URL}/#organization`,
          name: "WakeUp Solution",
          url: BASE_URL,
        },

        areaServed: {
          "@type": "Place",
          name: location.name,
          containedInPlace: {
            "@type": "State",
            name: location.state,
            containedInPlace: {
              "@type": "Country",
              name: "India",
            },
          },
        },
      },

      {
        "@type": "BreadcrumbList",

        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: BASE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Special Services",
            item: `${BASE_URL}/special-services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Webinar Promotion",
            item: `${BASE_URL}/special-services/webinar`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: location.name,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <main className="overflow-hidden bg-white font-sans text-slate-900">

      {/* ==================================================
          STRUCTURED DATA
      ================================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* ==================================================
          01. HERO SECTION + CONTACT FORM
      ================================================== */}

      <section className="relative isolate overflow-hidden bg-slate-950">

        {/* BACKGROUND IMAGE */}

        <div className="absolute inset-0 -z-10">
          <img
            src={location.image || COMMON_IMAGE}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-20"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-blue-950/80" />
        </div>

        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:py-24">

          {/* BREADCRUMB */}

          <nav
            aria-label="Breadcrumb"
            className="mb-12 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-400 sm:text-sm"
          >
            <Link href="/" className="transition hover:text-sky-400">
              Home
            </Link>

            <span>/</span>

            <Link
              href="/special-services"
              className="transition hover:text-sky-400"
            >
              Special Services
            </Link>

            <span>/</span>

            <Link
              href="/special-services/webinar"
              className="transition hover:text-sky-400"
            >
              Webinar Promotion
            </Link>

            <span>/</span>

            <span className="text-sky-400">
              {location.name}
            </span>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">

            {/* LEFT HERO CONTENT */}

            <div className="py-4">

              <span className="inline-flex items-center gap-3 rounded-full border border-sky-400/30 bg-sky-400/10 px-5 py-3 text-xs font-black uppercase tracking-widest text-sky-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />

                Webinar Promotion & Digital Marketing
              </span>

              <h1 className="mt-8 text-4xl font-black leading-[1.13] tracking-tight text-white sm:text-5xl lg:text-[58px]">
                {location.heading}
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                {location.description}
              </p>

              {/* SERVICE HIGHLIGHT */}

              <div className="mt-9 rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm">

                <p className="text-xs font-bold uppercase tracking-widest text-sky-400">
                  Our Core Services
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">

                  {[
                    "YouTube Influencer Promotion",
                    "Instagram Influencer Marketing",
                    "YouTube & Instagram Ads",
                    "Webinar Landing Pages",
                    "Influencer Collaborations",
                    "Webinar Lead Generation",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 text-sm font-semibold text-slate-200"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-400/15 text-xs text-green-400">
                        ✓
                      </span>

                      {item}
                    </div>
                  ))}

                </div>
              </div>

              {/* PACKAGE PRICE */}

              <div className="mt-8 flex flex-wrap items-center gap-6">

                <div>
                  <span className="block text-sm font-semibold text-slate-400">
                    Webinar Website Package
                  </span>

                  <span className="mt-1 block text-4xl font-black text-white sm:text-5xl">
                    ₹5,500
                  </span>
                </div>

                <span className="rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-sm font-bold text-green-400">
                  Website Package
                </span>

              </div>

              <p className="mt-3 max-w-md text-xs leading-6 text-slate-400">
                Influencer fees, creator collaboration charges and advertising budgets are separate and depend on campaign requirements.
              </p>

              {/* HERO CTA */}

              <div className="mt-9 flex flex-wrap items-center gap-5">

                <a
                  href="#enquiry-form"
                  className="inline-flex items-center justify-center rounded-xl bg-sky-500 px-7 py-4 text-sm font-black text-white shadow-lg shadow-sky-500/20 transition hover:-translate-y-1 hover:bg-sky-400"
                >
                    Discuss Your Campaign →
                    </a>

                <a
                  href="#services"
                  className="font-bold text-sky-300 transition hover:text-white"
                >
                  Explore Our Services
                </a>

              </div>

            </div>

            {/* RIGHT CONTACT FORM */}

            <div
              id="enquiry-form"
              className="scroll-mt-24"
            >
              <EnquiryForm location={location} />
            </div>

          </div>
        </div>
      </section>

      {/* ==================================================
          02. ABOUT WEBINAR PROMOTION
      ================================================== */}

      <section className="px-5 py-20 sm:px-8 lg:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          {/* CONTENT */}

          <div>

            <SectionHeading
              eyebrow="About Our Service"
              title={`Webinar Promotion & Influencer Marketing in ${location.name}`}
              description="Connect your webinar with the right audiences through creator marketing, social media advertising and dedicated landing pages."
            />

            <p className="leading-8 text-slate-600">
              {location.introduction}
            </p>

            <p className="mt-6 leading-8 text-slate-600">
              {location.localContent}
            </p>

            <p className="mt-6 leading-8 text-slate-600">
              WakeUp Solution combines digital marketing and website development to help businesses, educators, trainers and organizations promote their online sessions.
            </p>

            <p className="mt-6 leading-8 text-slate-600">
              From YouTube creator collaborations and Instagram influencer promotions to webinar advertising and registration landing pages, we help organize the different parts of your webinar marketing campaign.
            </p>

            <Link
              href="#enquiry-form"
              className="mt-8 inline-flex items-center gap-2 font-black text-sky-600 transition hover:text-blue-800"
            >
              Discuss Your Webinar Requirements
              <span>→</span>
            </Link>

          </div>

          {/* IMAGE */}

          <div className="relative">

            <img
              src={location.image || COMMON_IMAGE}
              alt={`Webinar promotion and digital marketing services in ${location.name}`}
              loading="lazy"
              className="h-[350px] w-full rounded-3xl object-cover shadow-xl sm:h-[460px]"
            />

            <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-xl sm:left-10 sm:right-10">

              <p className="text-xs font-black uppercase tracking-widest text-sky-600">
                WakeUp Solution
              </p>

              <h3 className="mt-2 text-xl font-black text-slate-950">
                Complete Webinar Marketing Solutions
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Creator promotion, social media advertising and professional webinar landing pages.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================
          03. OUR SERVICES
      ================================================== */}

      <section
        id="services"
        className="scroll-mt-20 bg-slate-50 px-5 py-20 sm:px-8 lg:py-28"
      >

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Our Services"
            title="Complete Webinar Promotion & Marketing Solutions"
            description="Explore our services for promoting webinars through YouTube creators, Instagram influencers, social media advertising and professional landing pages."
          />

          <div className="space-y-7">

            {serviceSections.map((section) => (

              <article
                key={section.number}
                className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-lg sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:p-12"
              >

                {/* LEFT SIDE */}

                <div>

                  <span className="text-5xl font-black text-sky-100">
                    {section.number}
                  </span>

                  <p className="mt-6 text-xs font-black uppercase tracking-widest text-sky-600">
                    {section.eyebrow}
                  </p>

                  <h3 className="mt-4 text-2xl font-black leading-tight text-slate-950 sm:text-3xl">
                    {section.title}
                  </h3>

                </div>

                {/* RIGHT SIDE */}

                <div>

                  <p className="leading-8 text-slate-600">
                    {section.description}
                  </p>

                  <div className="mt-8 grid gap-7 sm:grid-cols-2">

                    {section.details.map((detail) => (

                      <div key={detail.title}>

                        <div className="flex items-center gap-3">

                          <span className="h-2 w-2 shrink-0 rounded-full bg-sky-500" />

                          <h4 className="font-black text-slate-900">
                            {detail.title}
                          </h4>

                        </div>

                        <p className="mt-3 text-sm leading-7 text-slate-500">
                          {detail.description}
                        </p>

                      </div>

                    ))}

                  </div>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* ==================================================
          04. HOW IT WORKS
      ================================================== */}

      <section className="px-5 py-20 sm:px-8 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Our Working Process"
            title="How We Plan and Promote Your Webinar"
            description="A structured process connects your promotional activities, marketing campaigns and registration website."
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {processSteps.map((step) => (

              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >

                <span className="text-4xl font-black text-sky-500">
                  {step.number}
                </span>

                <h3 className="mt-6 text-xl font-black text-slate-950">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ==================================================
          05. SOCIAL MEDIA PROMOTION
      ================================================== */}

      <section className="bg-slate-950 px-5 py-20 sm:px-8 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Social Media Promotion"
            title="Promote Your Webinar Across YouTube & Instagram"
            description="Choose suitable creator collaborations and promotional formats based on your webinar topic, audience and campaign objectives."
            light
          />

          <div className="grid gap-8 lg:grid-cols-2">

            {/* YOUTUBE */}

            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 sm:p-10">

              <span className="text-xs font-black uppercase tracking-widest text-red-400">
                YouTube Promotion
              </span>

              <h3 className="mt-5 text-2xl font-black text-white sm:text-3xl">
                YouTuber & Video Creator Collaborations
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                Introduce your webinar through relevant YouTube creators and video promotional campaigns. Depending on creator availability and campaign agreements, promotions may include sponsored integrations, dedicated videos and webinar announcements.
              </p>

              <div className="mt-8 space-y-4">

                {[
                  "YouTube influencer collaborations",
                  "Sponsored video integrations",
                  "Webinar announcement videos",
                  "YouTube advertising campaigns",
                  "Video-to-landing-page promotion",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm font-semibold text-slate-200"
                  >

                    <span className="text-red-400">✓</span>

                    {item}

                  </div>

                ))}

              </div>

            </div>

            {/* INSTAGRAM */}

            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 sm:p-10">

              <span className="text-xs font-black uppercase tracking-widest text-pink-400">
                Instagram Promotion
              </span>

              <h3 className="mt-5 text-2xl font-black text-white sm:text-3xl">
                Instagram Influencer & Reels Campaigns
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                Promote webinar announcements through Instagram creators, Reels, Stories and sponsored posts. Select promotional formats according to the campaign requirements and the type of audience you want to reach.
              </p>

              <div className="mt-8 space-y-4">

                {[
                  "Instagram influencer collaborations",
                  "Instagram Reels promotion",
                  "Instagram Stories campaigns",
                  "Sponsored promotional posts",
                  "Instagram advertising campaigns",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm font-semibold text-slate-200"
                  >

                    <span className="text-pink-400">✓</span>

                    {item}

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================
          06. WHO CAN USE OUR SERVICES
      ================================================== */}

      <section className="px-5 py-20 sm:px-8 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Who Can Use Our Services?"
            title="Webinar Marketing Solutions for Different Industries"
            description="Our services can support different organizations and professionals planning online classes, training programmes, business webinars and virtual events."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {targetAudiences.map((item, index) => (

              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg"
              >

                <span className="text-3xl font-black text-sky-100">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-5 text-xl font-black text-slate-950">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ==================================================
          07. LOCAL AREA INFORMATION
      ================================================== */}

      <section className="bg-slate-950 px-5 py-20 sm:px-8 lg:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          {/* LEFT CONTENT */}

          <div>

            <span className="text-xs font-black uppercase tracking-[0.2em] text-sky-400">
              Local Service Information
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight text-white sm:text-4xl">
              Webinar Promotion & Influencer Marketing in{" "}
              {location.name}
            </h2>

            <p className="mt-7 leading-8 text-slate-300">
              {location.localContent}
            </p>

            <p className="mt-5 leading-8 text-slate-300">
              Businesses, educators, training organizations and independent professionals can use digital promotional campaigns to introduce their webinars to relevant audiences.
            </p>

            <p className="mt-5 leading-8 text-slate-300">
              WakeUp Solution can help plan YouTube creator collaborations, Instagram influencer promotions, paid advertising and dedicated webinar registration pages for campaigns targeting {location.name}.
            </p>

            <Link
              href="#enquiry-form"
              className="mt-8 inline-flex items-center gap-2 font-black text-sky-400 transition hover:text-white"
            >
              Discuss Your Local Campaign
              <span>→</span>
            </Link>

          </div>

          {/* RIGHT CONTENT */}

          <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 sm:p-10">

            <span className="text-xs font-black uppercase tracking-widest text-sky-400">
              Campaign Opportunities
            </span>

            <div className="mt-8 space-y-7">

              {[
                {
                  title: "YouTube Creators",
                  description:
                    "Plan creator collaborations and sponsored video promotions relevant to your webinar topic.",
                },
                {
                  title: "Instagram Influencers",
                  description:
                    "Use Reels, Stories and sponsored posts to introduce your webinar.",
                },
                {
                  title: "Social Media Advertising",
                  description:
                    "Plan paid YouTube and Instagram campaigns for webinar awareness and registrations.",
                },
                {
                  title: "Registration Landing Pages",
                  description:
                    "Direct interested visitors to a dedicated page with webinar details and registration options.",
                },
              ].map((item) => (

                <div
                  key={item.title}
                  className="border-b border-white/10 pb-6 last:border-0 last:pb-0"
                >

                  <h3 className="font-black text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================
          08. FAQ
      ================================================== */}

      <section className="px-5 py-20 sm:px-8 lg:py-28">

        <div className="mx-auto max-w-5xl">

          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title={`Webinar Promotion & Influencer Marketing in ${location.name}`}
            description={`Find answers about YouTube influencer promotion, Instagram marketing, webinar advertisements, website development and registration services in ${location.name}.`}
          />

          <div className="space-y-4">

            {location.faqs.map((faq, index) => (

              <details
                key={faq.question}
                className="group border-b border-slate-200 py-5"
              >

                <summary className="flex cursor-pointer list-none items-start justify-between gap-5">

                  <span className="flex gap-4">

                    <span className="text-sm font-black text-sky-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-base font-bold leading-7 text-slate-900 sm:text-lg">
                      {faq.question}
                    </span>

                  </span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-50 text-xl font-bold text-sky-600 transition group-open:rotate-45">
                    +
                  </span>

                </summary>

                <div className="pl-9 pr-10 pt-5">

                  <p className="text-sm leading-8 text-slate-600">
                    {faq.answer}
                  </p>

                </div>

              </details>

            ))}

          </div>

        </div>

      </section>

      {/* ==================================================
          09. FINAL CTA
      ================================================== */}

      <section className="px-5 pb-20 sm:px-8 lg:pb-28">

        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-sky-700 via-blue-900 to-slate-950 px-7 py-14 text-center sm:px-14 sm:py-20">

          <span className="text-xs font-black uppercase tracking-widest text-sky-200">
            Let's Promote Your Webinar
          </span>

          <h2 className="mx-auto mt-5 max-w-4xl text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Promote Your Webinar in{" "}
            {location.name}?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-sky-100">
            Discuss your webinar marketing requirements with WakeUp Solution. Plan YouTube creator collaborations, Instagram influencer promotions, social media advertising and professional webinar landing pages.
          </p>

          <Link
            href="#enquiry-form"
            className="mt-9 inline-flex rounded-xl bg-white px-9 py-4 font-black text-sky-800 transition hover:-translate-y-1 hover:bg-sky-50"
          >
            Enquire About Your Campaign →
          </Link>

        </div>

      </section>

    </main>
  );
}