
"use client";

import Link from "next/link";

const services = [
  {
    id: "web-dev",
    number: "01",
    label: "WEBSITE DESIGN & DEVELOPMENT",
    title: "Professional Website Design & Development Services",
    description:
      "Looking for a professional website for your business? We design and develop modern, responsive and SEO-friendly websites that help businesses establish a strong online presence. Our website development solutions focus on user experience, mobile responsiveness, loading performance and clear communication. Whether you need a corporate website, business website or custom web application, we build digital solutions around your business requirements.",
    highlight: "Responsive Design • SEO-Friendly Structure • Custom Development",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Professional website design and development displayed on a computer",
    color: "sky",
    link: "/website-design-development",
    features: [
      "Custom Website Design",
      "Responsive Website Development",
      "WordPress Website Development",
      "Business Website Development",
      "Custom Web Application Development",
      "Website Maintenance & Support",
    ],
    faqs: [
      {
        question: "Why does my business need a professional website?",
        answer:
          "A professional website helps customers learn about your business, explore your services, check your contact information and understand what makes your company different. It also provides an online platform where potential customers can discover and contact your business.",
      },
      {
        question: "Can you create a mobile-friendly website?",
        answer:
          "Yes. We develop responsive websites that automatically adjust to mobile phones, tablets and desktop computers. This helps visitors browse your website comfortably across different screen sizes.",
      },
      {
        question: "Will my website appear on Google?",
        answer:
          "We follow SEO-friendly development practices, including proper heading structures, metadata, responsive layouts and performance optimization. Google rankings depend on additional factors such as content quality, competition, relevance and website authority.",
      },
      {
        question: "Can I update my website content later?",
        answer:
          "Yes. Depending on the website technology, we can provide an administration dashboard that allows you to update text, images, services and other website information without editing the source code.",
      },
    ],
  },

  {
    id: "app-dev",
    number: "02",
    label: "ANDROID & IOS MOBILE APP DEVELOPMENT",
    title: "Custom Android & iOS Mobile App Development Services",
    description:
      "Want to connect with your customers through a mobile application? We develop custom mobile applications for Android and iOS based on your business requirements. Our solutions help businesses manage customer interactions, online orders, appointment bookings, notifications and everyday operations. From application planning and UI/UX design to development and publishing assistance, we help turn your app idea into a practical digital product.",
    highlight: "Android & iOS • Custom Features • Easy App Management",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Smartphone displaying a modern mobile application interface",
    color: "green",
    link: "/mobile-app-development",
    features: [
      "Android Application Development",
      "iOS Application Development",
      "Cross-Platform App Development",
      "Mobile App UI/UX Design",
      "API & Backend Integration",
      "App Maintenance & Support",
    ],
    faqs: [
      {
        question: "Can you develop applications for both Android and iPhone?",
        answer:
          "Yes. We develop applications for Android and iOS platforms. The development approach depends on your application features, budget, performance requirements and target audience.",
      },
      {
        question: "Can I manage orders and customers through my mobile app?",
        answer:
          "Yes. We can integrate an administration dashboard that allows business owners to manage customer information, orders, bookings, notifications and other application activities.",
      },
      {
        question: "Can you publish my application on Google Play Store?",
        answer:
          "Yes. We provide publishing assistance for Google Play Store and Apple App Store. App submission must meet the respective platform guidelines and approval requirements.",
      },
      {
        question: "Can you develop a mobile app based on my business idea?",
        answer:
          "Yes. We can discuss your business requirements, identify the necessary features and develop a custom application based on your objectives and expected user experience.",
      },
    ],
  },

  {
    id: "seo",
    number: "03",
    label: "SEARCH ENGINE OPTIMIZATION",
    title: "Professional SEO Services to Improve Google Search Visibility",
    description:
      "Want your business to reach customers through Google search? Our search engine optimization services help improve your website's organic visibility through keyword research, technical SEO, on-page optimization, content improvements and local SEO. We focus on understanding your business, identifying relevant search opportunities and creating an SEO strategy that helps potential customers discover your products and services.",
    highlight: "Organic Search Visibility • Local SEO • Technical Optimization",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "SEO analytics dashboard showing website traffic and search performance",
    color: "indigo",
    link: "/seo-services",
    features: [
      "On-Page SEO Optimization",
      "Technical SEO Services",
      "Local SEO Optimization",
      "Google Business Profile Optimization",
      "Keyword Research & Analysis",
      "SEO Content Optimization",
    ],
    faqs: [
      {
        question: "How can I get my website on the first page of Google?",
        answer:
          "Improving Google rankings requires relevant content, keyword targeting, technical website optimization, a good user experience and website authority. We analyze your website and develop an SEO strategy based on your business and target search terms. However, no SEO provider can guarantee a specific Google ranking.",
      },
      {
        question: "How long does SEO take to show results?",
        answer:
          "SEO is a long-term process. Some improvements may become visible within a few months, while competitive keywords can take longer. Results depend on your website condition, industry competition, content quality and optimization efforts.",
      },
      {
        question: "Can you improve my Google Maps business visibility?",
        answer:
          "Yes. We help optimize your Google Business Profile by improving business information, categories, services, descriptions and other relevant details. Local visibility also depends on relevance, distance and prominence.",
      },
      {
        question: "What is the difference between SEO and Google Ads?",
        answer:
          "SEO focuses on improving unpaid organic search visibility over time. Google Ads uses paid advertising to display your business for selected searches. Both approaches can support your digital marketing strategy.",
      },
      {
        question: "Do you provide monthly SEO reports?",
        answer:
          "Yes. SEO reporting can include keyword performance, organic traffic, website visibility, completed optimization activities and recommendations for future improvements.",
      },
    ],
  },

  {
    id: "marketing",
    number: "04",
    label: "DIGITAL MARKETING & ONLINE ADVERTISING",
    title: "Digital Marketing Services to Reach Your Target Customers",
    description:
      "Looking for more customer enquiries through online advertising? We create digital marketing campaigns that help businesses reach relevant audiences through Google Ads, Facebook Ads and Instagram Ads. Our approach includes campaign planning, audience targeting, advertisement creation, landing page recommendations and performance monitoring. We focus on helping businesses improve online visibility and generate relevant enquiries within their advertising budgets.",
    highlight: "Google Ads • Facebook Ads • Instagram Marketing",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Digital marketing team analyzing online advertising campaign performance",
    color: "amber",
    link: "/digital-marketing",
    features: [
      "Google Ads Management",
      "Facebook Advertising",
      "Instagram Advertising",
      "Social Media Marketing",
      "Lead Generation Campaigns",
      "Campaign Performance Analysis",
    ],
    faqs: [
      {
        question: "How can I get customers through Facebook and Instagram Ads?",
        answer:
          "We create targeted advertising campaigns using relevant audience locations, interests and campaign objectives. Advertisements can direct potential customers to your WhatsApp account, website or enquiry form.",
      },
      {
        question: "Can Google Ads help my business get more enquiries?",
        answer:
          "Yes. Google Search Ads can display your advertisements to people searching for relevant products and services. Campaign performance depends on keyword selection, competition, advertising budget and landing page quality.",
      },
      {
        question: "Can I control my advertising budget?",
        answer:
          "Yes. Advertising platforms allow you to configure campaign budgets and monitor spending. We help manage campaign settings and review performance to make informed adjustments.",
      },
      {
        question: "How do you measure digital marketing performance?",
        answer:
          "Campaign performance can be measured through impressions, clicks, website visits, calls, form submissions, WhatsApp enquiries and conversion data, depending on the campaign tracking setup.",
      },
    ],
  },

  {
    id: "ecommerce",
    number: "05",
    label: "E-COMMERCE WEBSITE DEVELOPMENT",
    title: "Custom E-Commerce Website Development for Online Businesses",
    description:
      "Planning to sell your products online? We develop custom e-commerce websites that allow businesses to display products, receive online orders, manage inventory and accept digital payments. Our e-commerce solutions include product catalogues, shopping carts, payment gateway integration, order management and customer account features. Whether you are starting a new online store or upgrading an existing shopping website, we build solutions based on your selling requirements.",
    highlight: "Online Shopping • Payment Integration • Order Management",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Customer shopping online through an e-commerce website",
    color: "sky",
    link: "/ecommerce-website-development",
    features: [
      "Custom E-Commerce Development",
      "Shopping Cart Integration",
      "Payment Gateway Integration",
      "Product & Inventory Management",
      "Order Management System",
      "E-Commerce Website Maintenance",
    ],
    faqs: [
      {
        question: "Can I sell my products online through my own website?",
        answer:
          "Yes. We develop e-commerce websites where customers can browse products, view prices, add products to their shopping carts and place orders directly through your online store.",
      },
      {
        question: "Can my e-commerce website accept UPI and online payments?",
        answer:
          "Yes. We can integrate supported payment gateways that accept available payment methods such as UPI, debit cards, credit cards and net banking, depending on the payment provider.",
      },
      {
        question: "Can I manage products and orders myself?",
        answer:
          "Yes. Your e-commerce website can include an administration dashboard to add products, update prices, manage inventory, process orders and view customer information.",
      },
      {
        question: "Can customers shop through mobile phones?",
        answer:
          "Yes. We develop mobile-responsive e-commerce websites that allow customers to browse products and complete purchases through smartphones, tablets and desktop computers.",
      },
      {
        question: "Can I offer discounts and promotional coupons?",
        answer:
          "Yes. We can integrate discount codes, promotional offers and coupon management features based on your online store requirements.",
      },
    ],
  },
];

const colorStyles = {
  sky: {
    badge: "bg-sky-50 text-sky-700 border-sky-200",
    accent: "text-sky-600",
    button: "bg-sky-600 hover:bg-sky-700",
    icon: "bg-sky-100 text-sky-700",
    line: "bg-sky-500",
  },
  green: {
    badge: "bg-green-50 text-green-700 border-green-200",
    accent: "text-green-600",
    button: "bg-green-600 hover:bg-green-700",
    icon: "bg-green-100 text-green-700",
    line: "bg-green-500",
  },
  indigo: {
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
    accent: "text-indigo-600",
    button: "bg-indigo-600 hover:bg-indigo-700",
    icon: "bg-indigo-100 text-indigo-700",
    line: "bg-indigo-500",
  },
  amber: {
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    accent: "text-amber-600",
    button: "bg-amber-600 hover:bg-amber-700",
    icon: "bg-amber-100 text-amber-700",
    line: "bg-amber-500",
  },
};

export default function ServicesClient() {
  const allFaqs = services.flatMap((service) =>
    service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    }))
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      ...services.map((service) => ({
        "@type": "Service",
        name: service.title,
        description: service.description,
        serviceType: service.label,
        url: `https://YOURDOMAIN.com${service.link}`,
        provider: {
          "@type": "Organization",
          name: "YOUR COMPANY NAME",
          url: "https://YOURDOMAIN.com",
        },
      })),
      {
        "@type": "FAQPage",
        mainEntity: allFaqs,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#f5f8fc] text-slate-900 font-sans">

      {/* STRUCTURED DATA */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section className="relative overflow-hidden bg-white px-4 sm:px-6 pt-24 pb-20 border-b border-slate-200">

        <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(37,137,181,0.14),rgba(22,163,74,0.07)_50%,transparent_80%)]" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-5 py-2 text-xs font-extrabold uppercase tracking-widest text-sky-700 mb-6">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Our Professional Digital Services
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-slate-900 mb-6">
            Digital Solutions & IT Services for{" "}
            <span className="bg-gradient-to-r from-[#2589b5] to-[#16a34a] bg-clip-text text-transparent">
              Growing Businesses
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed">
            Looking for reliable digital solutions for your business?
            We provide website development, mobile applications,
            SEO, digital marketing and e-commerce development
            services to help businesses build their online presence
            and connect with customers.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-9">

            <Link
              href="/contact"
              className="rounded-xl bg-sky-600 hover:bg-sky-700 px-8 py-4 text-white font-bold shadow-lg transition"
            >
              Discuss Your Project →
            </Link>

            <a
              href="#our-services"
              className="rounded-xl border border-slate-300 bg-white px-8 py-4 text-slate-800 font-bold hover:bg-slate-50 transition"
            >
              Explore Services
            </a>

          </div>

          <div className="flex flex-wrap justify-center gap-3 mt-10">

            {[
              "Website Development",
              "Mobile Applications",
              "SEO Services",
              "Digital Marketing",
              "E-Commerce",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-600"
              >
                {item}
              </span>
            ))}

          </div>

        </div>
      </section>

      {/* =========================================
          SERVICES INTRODUCTION
      ========================================= */}

      <section
        id="our-services"
        className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-5"
      >

        <div className="text-center max-w-3xl mx-auto">

          <span className="text-sm font-extrabold uppercase tracking-widest text-sky-600">
            What We Offer
          </span>

          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 mb-5">
            Complete Digital Services for Your Business
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Every business has different digital requirements.
            Explore our services to understand how the right
            technology, marketing and online solutions can
            support your business goals.
          </p>

        </div>

      </section>

      {/* =========================================
          SERVICE SECTIONS
      ========================================= */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-20 sm:space-y-28">

        {services.map((service, index) => {

          const isReversed = index % 2 === 1;
          const style = colorStyles[service.color];

          return (

            <article
              key={service.id}
              id={service.id}
              className="relative bg-white rounded-3xl border border-slate-200 shadow-[0_15px_50px_rgba(15,23,42,0.05)] overflow-hidden"
            >

              {/* TOP ACCENT */}

              <div className={`h-1.5 w-full ${style.line}`} />

              <div className="p-6 sm:p-9 lg:p-12">

                <div
                  className={`flex flex-col ${
                    isReversed
                      ? "lg:flex-row-reverse"
                      : "lg:flex-row"
                  } items-center gap-10 lg:gap-14`}
                >

                  {/* CONTENT */}

                  <div className="flex-1 w-full">

                    <div className="flex items-center gap-3 mb-5">

                      <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-black ${style.icon}`}>
                        {service.number}
                      </span>

                      <span className={`rounded-full border px-3 py-2 text-[10px] sm:text-xs font-extrabold tracking-wide ${style.badge}`}>
                        {service.label}
                      </span>

                    </div>

                    <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-black leading-tight tracking-tight text-slate-900 mb-5">
                      {service.title}
                    </h2>

                    <p className="text-slate-600 text-base leading-8 mb-6">
                      {service.description}
                    </p>

                    {/* BENEFIT HIGHLIGHT */}

                    <div className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs sm:text-sm font-bold text-white mb-7">
                      <span className="text-green-400">✓</span>
                      {service.highlight}
                    </div>

                    {/* SERVICE FEATURES */}

                    <h3 className="text-lg font-extrabold text-slate-900 mb-4">
                      What Does This Service Include?
                    </h3>

                    <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-4 mb-8">

                      {service.features.map((feature) => (

                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm font-semibold text-slate-700"
                        >

                          <span className={`${style.accent} font-black text-base`}>
                            ✓
                          </span>

                          <span>{feature}</span>

                        </li>

                      ))}

                    </ul>

                    <Link
                      href={service.link}
                      className={`inline-flex items-center justify-center gap-3 rounded-xl px-7 py-4 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-1 ${style.button}`}
                    >
                      Explore This Service
                      <span>→</span>
                    </Link>

                  </div>

                  {/* IMAGE */}

                  <div className="flex-1 w-full">

                    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xl">

                      <div className="flex items-center justify-between bg-white px-4 py-3 border-b border-slate-200">

                        <div className="flex gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                        </div>

                        <span className="text-xs font-bold text-slate-600">
                          {service.label}
                        </span>

                        <span className="w-8" />

                      </div>

                      <div className="aspect-[5/4] overflow-hidden">

                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        />

                      </div>

                    </div>

                  </div>

                </div>

              </div>

              {/* =========================================
                  CUSTOMER QUESTIONS & ANSWERS
              ========================================= */}

              <div className="border-t border-slate-200 bg-[#f8fafc] px-6 py-9 sm:px-10 lg:px-12">

                <div className="max-w-4xl">

                  <span className={`text-xs font-extrabold uppercase tracking-widest ${style.accent}`}>
                    Customer Questions & Answers
                  </span>

                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-3 mb-3">
                    Frequently Asked Questions About{" "}
                    {service.label.toLowerCase()}
                  </h3>

                  <p className="text-sm text-slate-500 mb-7 leading-relaxed">
                    Have questions about this service? Find clear
                    answers to common questions before choosing
                    the right solution for your business.
                  </p>

                  <div className="space-y-3">

                    {service.faqs.map((faq, faqIndex) => (

                      <details
                        key={faqIndex}
                        className="group rounded-xl border border-slate-200 bg-white p-5 transition-all open:shadow-md"
                      >

                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm sm:text-base font-bold text-slate-800">

                          <span>
                            {faq.question}
                          </span>

                          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${style.icon} transition-transform group-open:rotate-45`}>
                            +
                          </span>

                        </summary>

                        <div className="pt-4">

                          <p className="text-sm leading-7 text-slate-600">
                            {faq.answer}
                          </p>

                        </div>

                      </details>

                    ))}

                  </div>

                </div>

              </div>

            </article>

          );

        })}

      </section>

      {/* =========================================
          WHY CHOOSE US
      ========================================= */}

      <section className="bg-white border-y border-slate-200 py-20 px-4 sm:px-6">

        <div className="max-w-6xl mx-auto">

          <div className="text-center max-w-3xl mx-auto mb-14">

            <span className="text-sm font-extrabold uppercase tracking-widest text-green-600">
              Why Work With Us
            </span>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 mb-5">
              Digital Solutions Built Around Your Business Needs
            </h2>

            <p className="text-slate-600 leading-relaxed">
              We focus on understanding your business requirements
              and providing practical digital solutions with
              reliable development and ongoing support.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              {
                icon: "01",
                title: "Custom Solutions",
                text: "Digital services planned around your business goals and requirements.",
              },
              {
                icon: "02",
                title: "User-Friendly Design",
                text: "Simple and responsive digital experiences for your customers.",
              },
              {
                icon: "03",
                title: "Modern Technology",
                text: "Practical technology choices for performance and future growth.",
              },
              {
                icon: "04",
                title: "Ongoing Support",
                text: "Assistance with maintenance, improvements and technical requirements.",
              },
            ].map((item) => (

              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-7 transition-all hover:-translate-y-2 hover:shadow-lg"
              >

                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700 font-black mb-5">
                  {item.icon}
                </span>

                <h3 className="text-lg font-extrabold text-slate-900 mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-600 leading-7">
                  {item.text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =========================================
          FINAL CTA
      ========================================= */}

      <section className="px-4 sm:px-6 py-20">

        <div className="relative max-w-6xl mx-auto overflow-hidden rounded-3xl bg-slate-950 px-7 py-16 sm:px-14 text-center shadow-2xl">

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,137,181,0.35),transparent_55%)]" />

          <div className="relative z-10">

            <span className="inline-block rounded-full border border-green-400/30 bg-green-400/10 px-5 py-2 text-xs font-extrabold uppercase tracking-widest text-green-400 mb-6">
              Let's Build Something Great
            </span>

            <h2 className="max-w-4xl mx-auto text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white mb-6">
              Looking for the Right Digital Solution for Your Business?
            </h2>

            <p className="max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-slate-300 mb-9">
              Tell us about your business goals and requirements.
              Our team will help you understand the available
              digital solutions and identify a suitable approach
              for your project.
            </p>

            <div className="flex flex-wrap justify-center gap-4">

              <Link
                href="/contact"
                className="rounded-xl bg-gradient-to-r from-[#2589b5] to-[#16a34a] px-9 py-4 text-base font-extrabold text-white shadow-lg transition hover:brightness-110"
              >
                Talk to Our Team →
              </Link>

              <Link
                href="/package"
                className="rounded-xl border border-white/20 bg-white/10 px-9 py-4 text-base font-bold text-white transition hover:bg-white/20"
              >
                View Our Packages
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
