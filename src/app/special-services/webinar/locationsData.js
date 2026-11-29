const webinarImage = "/WebinarWebsite.webp";

const createLocation = ({
  slug,
  name,
  service,
  focus,
  audience,
  description,
}) => ({
  slug,
  name,
  state: "Tamil Nadu",

  title: `${service} in ${name} | Wakeup Solution`,

  description,

  heading: `${service} in ${name}`,

  introduction: `
    Promote your webinars, online events, workshops and educational
    sessions with professional digital marketing solutions in ${name}.
    Wakeup Solution helps businesses, educators, coaches and organizations
    plan webinar promotions through YouTube advertising, Instagram
    influencer campaigns, creator collaborations and dedicated landing pages.
  `,

  image: webinarImage,

  localContent: `
    Businesses and professionals looking to reach audiences in ${name}
    can use a combination of social media promotion, creator marketing
    and online advertising to increase webinar visibility.

    Our webinar marketing solutions focus on ${focus}.

    We help plan promotional campaigns, prepare webinar landing pages,
    organize registration journeys and create digital experiences that
    make it easier for interested participants to discover and register
    for your online sessions.

    Depending on your campaign goals, we can help with ${audience}.
  `,

  faqs: [
    {
      question: `Do you provide webinar promotion services in ${name}?`,
      answer: `Yes. We provide webinar promotion solutions for businesses, educators, trainers and organizations targeting audiences in ${name}. Services can include YouTube advertising, Instagram promotion, influencer campaigns and webinar landing pages.`,
    },
    {
      question: `Can you arrange YouTube influencer promotion in ${name}?`,
      answer: `We can help plan YouTube creator promotion campaigns, identify suitable creator profiles based on your target audience and coordinate promotional requirements. Creator availability and collaboration terms depend on the campaign.`,
    },
    {
      question: `Do you provide Instagram influencer marketing?`,
      answer: `Yes. Instagram promotion campaigns can include creator collaborations, Reels promotions, Stories and sponsored content, depending on the selected campaign and creator.`,
    },
    {
      question: `Can you create a landing page for my webinar?`,
      answer: `Yes. We develop dedicated webinar landing pages with event information, speaker details, registration forms, payment integration options and clear calls to action.`,
    },
    {
      question: `Can you run YouTube and Instagram advertisements for webinars?`,
      answer: `Yes. We can help set up and manage suitable YouTube and Instagram advertising campaigns to promote your webinar and reach your intended audience. Advertising budget is separate from service charges.`,
    },
    {
      question: `Can participants register and pay online?`,
      answer: `Yes. Your webinar landing page can include an online registration form and supported payment gateway integration for paid webinars.`,
    },
  ],
});

export const webinarLocations = [

  // 1. Chennai
  createLocation({
    slug: "chennai",
    name: "Chennai",
    service: "Webinar Promotion & YouTube Influencer Marketing",
    focus:
      "YouTube creator collaborations, Instagram influencer promotions, webinar advertisements and registration landing pages",
    audience:
      "YouTube promotional campaigns, Instagram Reels and Stories promotions, webinar registration pages and online advertising",
    description:
      "Promote your webinars in Chennai with YouTube influencer marketing, Instagram creator collaborations, social media advertising and professional webinar landing page development.",
  }),

  // 2. Nungambakkam
  createLocation({
    slug: "nungambakkam",
    name: "Nungambakkam",
    service: "Instagram Influencer Promotion & YouTube Marketing",
    focus:
      "Instagram creator collaborations, YouTube promotional videos, sponsored content and webinar advertising",
    audience:
      "Instagram influencer campaigns, YouTube creator promotions, webinar advertisements and landing page development",
    description:
      "Grow webinar visibility in Nungambakkam through Instagram influencer promotion, YouTube advertising, creator collaborations and webinar landing pages.",
  }),

  // 3. T. Nagar
  createLocation({
    slug: "t-nagar",
    name: "T. Nagar",
    service: "Instagram Influencer Marketing & Webinar Promotion",
    focus:
      "Instagram Reels promotion, influencer collaborations, YouTube advertisements and webinar registration campaigns",
    audience:
      "Instagram sponsored content, YouTube promotions, webinar advertisements and registration landing pages",
    description:
      "Promote online webinars in T. Nagar with Instagram influencer marketing, YouTube advertising and professional webinar registration pages.",
  }),

  // 4. Anna Nagar
  createLocation({
    slug: "anna-nagar",
    name: "Anna Nagar",
    service: "Influencer Collaboration & Webinar Promotion",
    focus:
      "YouTube creator partnerships, Instagram influencer campaigns and online event promotion",
    audience:
      "Creator collaborations, social media campaigns, webinar advertisements and dedicated registration pages",
    description:
      "Reach your target audience in Anna Nagar through influencer collaborations, YouTube webinar promotion and Instagram marketing campaigns.",
  }),

  // 5. Adyar
  createLocation({
    slug: "adyar",
    name: "Adyar",
    service: "YouTube Creator Promotion & Instagram Marketing",
    focus:
      "YouTube creator promotions, Instagram Reels campaigns, sponsored posts and online webinar advertising",
    audience:
      "YouTube promotional content, Instagram creator campaigns and webinar landing pages",
    description:
      "Promote your online classes and webinars in Adyar with YouTube creator marketing, Instagram influencer campaigns and webinar landing page development.",
  }),

  // 6. Besant Nagar
  createLocation({
    slug: "besant-nagar",
    name: "Besant Nagar",
    service: "Instagram Influencer Campaigns & Webinar Marketing",
    focus:
      "Instagram influencer collaborations, lifestyle creator promotions, YouTube advertising and social media campaigns",
    audience:
      "Instagram Reels, influencer promotions, YouTube campaigns and webinar registration pages",
    description:
      "Build awareness for your webinars in Besant Nagar through Instagram influencer campaigns, YouTube promotion and digital marketing solutions.",
  }),

  // 7. Alwarpet
  createLocation({
    slug: "alwarpet",
    name: "Alwarpet",
    service: "YouTube Creator Promotion & Influencer Marketing",
    focus:
      "YouTube creator collaborations, Instagram influencer promotions and sponsored webinar campaigns",
    audience:
      "YouTube video promotions, Instagram sponsored content and webinar landing pages",
    description:
      "Promote your webinars in Alwarpet with YouTube creator collaborations, Instagram influencer marketing and online advertising.",
  }),

  // 8. Kodambakkam
  createLocation({
    slug: "kodambakkam",
    name: "Kodambakkam",
    service: "YouTuber Collaboration & Influencer Marketing",
    focus:
      "YouTuber collaborations, video promotions, creator-led campaigns and Instagram marketing",
    audience:
      "YouTube creator promotions, Instagram Reels campaigns and webinar advertisements",
    description:
      "Promote webinars and online events in Kodambakkam through YouTuber collaborations, Instagram influencer marketing and digital campaigns.",
  }),

  // 9. Vadapalani
  createLocation({
    slug: "vadapalani",
    name: "Vadapalani",
    service: "YouTube Video Promotion & Instagram Influencer Marketing",
    focus:
      "YouTube video promotion, creator collaborations, Instagram Reels and webinar advertising",
    audience:
      "YouTube promotional videos, Instagram campaigns and webinar registration landing pages",
    description:
      "Increase webinar visibility in Vadapalani with YouTube video promotion, Instagram influencer marketing and dedicated webinar landing pages.",
  }),

  // 10. Saligramam
  createLocation({
    slug: "saligramam",
    name: "Saligramam",
    service: "YouTube Creator Advertising & Webinar Promotion",
    focus:
      "YouTube creator advertising, influencer collaborations, Instagram promotions and webinar campaigns",
    audience:
      "YouTube promotional content, Instagram Reels and online webinar advertisements",
    description:
      "Promote your webinars in Saligramam through YouTube creator advertising, Instagram influencer campaigns and webinar marketing.",
  }),

  // 11. Virugambakkam
  createLocation({
    slug: "virugambakkam",
    name: "Virugambakkam",
    service: "Instagram Influencer Promotion & Webinar Marketing",
    focus:
      "Instagram influencer collaborations, Reels promotions, YouTube advertisements and webinar campaigns",
    audience:
      "Instagram creator promotions, YouTube advertising and webinar landing pages",
    description:
      "Reach potential webinar participants in Virugambakkam through Instagram influencer marketing, YouTube promotions and online campaigns.",
  }),

  // 12. Ashok Nagar
  createLocation({
    slug: "ashok-nagar",
    name: "Ashok Nagar",
    service: "Influencer Collaboration & YouTube Advertising",
    focus:
      "YouTube creator partnerships, Instagram sponsored posts, influencer promotions and webinar advertising",
    audience:
      "YouTube advertisements, Instagram collaborations and webinar registration pages",
    description:
      "Promote webinars in Ashok Nagar with influencer collaborations, YouTube advertising and Instagram marketing services.",
  }),

  // 13. K. K. Nagar
  createLocation({
    slug: "kk-nagar",
    name: "K. K. Nagar",
    service: "Instagram Marketing & YouTube Webinar Promotion",
    focus:
      "Instagram Reels campaigns, YouTube creator promotions, sponsored content and webinar advertisements",
    audience:
      "Instagram influencer marketing, YouTube video campaigns and webinar landing pages",
    description:
      "Market your webinars in K. K. Nagar through Instagram promotions, YouTube advertising and professional webinar landing page development.",
  }),

  // 14. Mylapore
  createLocation({
    slug: "mylapore",
    name: "Mylapore",
    service: "Instagram Creator Promotion & Webinar Marketing",
    focus:
      "Instagram creator collaborations, educational content promotion, YouTube campaigns and online event marketing",
    audience:
      "Instagram Reels, creator promotions, YouTube advertisements and registration pages",
    description:
      "Promote educational webinars and online events in Mylapore with Instagram creator marketing and YouTube promotional campaigns.",
  }),

  // 15. Royapettah
  createLocation({
    slug: "royapettah",
    name: "Royapettah",
    service: "YouTube Influencer Advertising & Webinar Promotion",
    focus:
      "YouTube influencer advertising, Instagram collaborations, promotional videos and webinar campaigns",
    audience:
      "YouTube creator campaigns, Instagram influencer promotions and webinar landing pages",
    description:
      "Increase webinar awareness in Royapettah through YouTube influencer advertising, Instagram promotions and online marketing.",
  }),

  // 16. Egmore
  createLocation({
    slug: "egmore",
    name: "Egmore",
    service: "Influencer Marketing & YouTube Promotional Campaigns",
    focus:
      "Influencer collaborations, YouTube video promotions, Instagram campaigns and webinar advertisements",
    audience:
      "YouTube promotions, Instagram sponsored content and webinar registration pages",
    description:
      "Promote your webinars in Egmore through influencer marketing, YouTube promotional campaigns and professional registration pages.",
  }),

  // 17. Kilpauk
  createLocation({
    slug: "kilpauk",
    name: "Kilpauk",
    service: "Instagram Influencer Campaigns & Webinar Promotion",
    focus:
      "Instagram influencer marketing, educational creator collaborations, YouTube advertising and online campaigns",
    audience:
      "Instagram Reels promotions, YouTube creator campaigns and webinar landing pages",
    description:
      "Promote online classes, workshops and webinars in Kilpauk with Instagram influencer campaigns and YouTube marketing.",
  }),

  // 18. Guindy
  createLocation({
    slug: "guindy",
    name: "Guindy",
    service: "YouTube Advertising & Influencer Marketing",
    focus:
      "YouTube advertisements, Instagram influencer campaigns, business webinar promotion and lead generation",
    audience:
      "YouTube advertising, Instagram sponsored content and webinar registration campaigns",
    description:
      "Generate webinar awareness and registrations in Guindy through YouTube advertising, influencer marketing and landing page development.",
  }),

  // 19. Velachery
  createLocation({
    slug: "velachery",
    name: "Velachery",
    service: "Instagram Influencer Promotion & YouTube Marketing",
    focus:
      "Instagram Reels promotions, influencer collaborations, YouTube creator advertising and webinar marketing",
    audience:
      "Instagram promotions, YouTube campaigns and dedicated webinar registration pages",
    description:
      "Promote your webinars in Velachery using Instagram influencer marketing, YouTube advertising and online registration pages.",
  }),

  // 20. OMR
  createLocation({
    slug: "omr",
    name: "OMR",
    service: "YouTube Creator Marketing & Instagram Webinar Promotion",
    focus:
      "YouTube creator campaigns, Instagram influencer marketing, professional webinar advertising and lead generation",
    audience:
      "YouTube promotional campaigns, Instagram advertisements and webinar landing pages",
    description:
      "Promote business webinars and online training sessions along OMR through YouTube creator marketing, Instagram promotion and webinar landing pages.",
  }),

  // 21. Perungudi
  createLocation({
    slug: "perungudi",
    name: "Perungudi",
    service: "Influencer Collaboration & YouTube Advertising",
    focus:
      "YouTube creator collaborations, Instagram marketing, business webinar promotion and digital advertising",
    audience:
      "Influencer collaborations, YouTube advertisements and webinar registration landing pages",
    description:
      "Reach professional and business audiences in Perungudi with YouTube advertising, Instagram influencer collaborations and webinar marketing.",
  }),

  // 22. Thoraipakkam
  createLocation({
    slug: "thoraipakkam",
    name: "Thoraipakkam",
    service: "Instagram Influencer Marketing & Webinar Promotion",
    focus:
      "Instagram creator promotions, YouTube video advertising, influencer campaigns and webinar registrations",
    audience:
      "Instagram Reels, YouTube promotions and webinar landing page development",
    description:
      "Promote online events in Thoraipakkam with Instagram influencer marketing, YouTube advertising and dedicated webinar landing pages.",
  }),

  // 23. Sholinganallur
  createLocation({
    slug: "sholinganallur",
    name: "Sholinganallur",
    service: "YouTube Influencer Campaigns & Webinar Marketing",
    focus:
      "YouTube creator marketing, Instagram influencer promotions, online training advertisements and lead generation",
    audience:
      "YouTube promotions, Instagram campaigns and webinar registration websites",
    description:
      "Market your webinars in Sholinganallur through YouTube influencer campaigns, Instagram promotions and professional landing pages.",
  }),

  // 24. Pallikaranai
  createLocation({
    slug: "pallikaranai",
    name: "Pallikaranai",
    service: "Instagram Promotion & YouTube Creator Advertising",
    focus:
      "Instagram creator campaigns, YouTube promotional videos, influencer marketing and webinar advertisements",
    audience:
      "Instagram Reels promotions, YouTube campaigns and webinar registration pages",
    description:
      "Promote your online webinars in Pallikaranai with Instagram marketing, YouTube creator advertising and webinar landing pages.",
  }),

  // 25. Medavakkam
  createLocation({
    slug: "medavakkam",
    name: "Medavakkam",
    service: "Influencer Marketing & Webinar Promotion",
    focus:
      "Instagram influencer collaborations, YouTube video campaigns, educational webinar marketing and lead generation",
    audience:
      "Instagram promotions, YouTube advertising and online webinar registration",
    description:
      "Increase webinar registrations in Medavakkam through influencer marketing, YouTube advertising and professional landing page development.",
  }),

  // 26. ECR
  createLocation({
    slug: "ecr",
    name: "ECR",
    service: "Instagram Influencer Collaboration & YouTube Promotion",
    focus:
      "Lifestyle creator collaborations, Instagram influencer promotions, YouTube campaigns and webinar advertising",
    audience:
      "Instagram Reels, influencer promotions, YouTube advertisements and webinar landing pages",
    description:
      "Promote your webinars along ECR through Instagram influencer collaborations, YouTube creator promotions and digital marketing.",
  }),

  // 27. Injambakkam
  createLocation({
    slug: "injambakkam",
    name: "Injambakkam",
    service: "YouTube Creator Promotion & Instagram Marketing",
    focus:
      "Instagram creator campaigns, YouTube promotional videos, influencer collaborations and online webinar marketing",
    audience:
      "Instagram influencer promotions, YouTube advertisements and webinar landing pages",
    description:
      "Promote online webinars in Injambakkam through YouTube creator marketing, Instagram influencer campaigns and landing page solutions.",
  }),

  // 28. Thiruvanmiyur
  createLocation({
    slug: "thiruvanmiyur",
    name: "Thiruvanmiyur",
    service: "Instagram Influencer Campaigns & YouTube Webinar Promotion",
    focus:
      "Instagram Reels marketing, creator collaborations, YouTube promotions and webinar advertising",
    audience:
      "Instagram campaigns, YouTube creator promotions and registration landing pages",
    description:
      "Promote webinars in Thiruvanmiyur with Instagram influencer campaigns, YouTube advertising and professional webinar registration pages.",
  }),

  // 29. Pallavaram
  createLocation({
    slug: "pallavaram",
    name: "Pallavaram",
    service: "YouTube Advertising & Influencer Collaboration",
    focus:
      "YouTube advertisements, Instagram influencer campaigns, webinar promotion and online lead generation",
    audience:
      "YouTube promotions, Instagram sponsored posts and webinar landing pages",
    description:
      "Reach webinar audiences in Pallavaram through YouTube advertising, influencer collaborations and online marketing solutions.",
  }),

  // 30. Tambaram
  createLocation({
    slug: "tambaram",
    name: "Tambaram",
    service: "Instagram Creator Marketing & Webinar Promotion",
    focus:
      "Instagram influencer campaigns, YouTube creator advertising, educational webinar promotions and registration marketing",
    audience:
      "Instagram Reels promotions, YouTube advertisements and webinar registration pages",
    description:
      "Promote educational webinars and online workshops in Tambaram through Instagram creator marketing and YouTube advertising.",
  }),

  // 31. Chromepet
  createLocation({
    slug: "chromepet",
    name: "Chromepet",
    service: "Influencer Promotion & YouTube Advertising",
    focus:
      "Instagram influencer collaborations, YouTube video advertising and webinar marketing campaigns",
    audience:
      "Influencer promotions, YouTube campaigns and webinar landing page development",
    description:
      "Promote your webinars in Chromepet through Instagram influencer marketing, YouTube advertising and online registration solutions.",
  }),

  // 32. Porur
  createLocation({
    slug: "porur",
    name: "Porur",
    service: "YouTube Influencer Marketing & Webinar Campaigns",
    focus:
      "YouTube creator collaborations, Instagram promotions, business webinar advertising and lead generation",
    audience:
      "YouTube promotions, Instagram campaigns and webinar registration landing pages",
    description:
      "Build webinar awareness in Porur through YouTube influencer marketing, Instagram promotions and dedicated landing pages.",
  }),

  // 33. Mogappair
  createLocation({
    slug: "mogappair",
    name: "Mogappair",
    service: "Instagram Marketing & YouTube Creator Promotion",
    focus:
      "Instagram Reels promotions, creator collaborations, YouTube advertising and webinar registration campaigns",
    audience:
      "Instagram influencer campaigns, YouTube promotions and webinar landing pages",
    description:
      "Promote webinars and online events in Mogappair with Instagram marketing, YouTube creator promotion and registration page development.",
  }),

  // 34. Ambattur
  createLocation({
    slug: "ambattur",
    name: "Ambattur",
    service: "YouTube Advertising & Influencer Collaboration",
    focus:
      "YouTube promotional campaigns, Instagram influencer marketing, business webinars and online advertising",
    audience:
      "YouTube ads, Instagram creator collaborations and webinar landing pages",
    description:
      "Promote business webinars in Ambattur with YouTube advertising, Instagram influencer campaigns and webinar website development.",
  }),

  // 35. Poonamallee
  createLocation({
    slug: "poonamallee",
    name: "Poonamallee",
    service: "Instagram Influencer Promotion & Webinar Marketing",
    focus:
      "Instagram creator collaborations, YouTube promotions, online training campaigns and webinar advertising",
    audience:
      "Instagram promotions, YouTube advertising and webinar registration pages",
    description:
      "Promote online classes and webinars in Poonamallee through Instagram influencer marketing and YouTube advertising.",
  }),

  // 36. Avadi
  createLocation({
    slug: "avadi",
    name: "Avadi",
    service: "YouTube Creator Advertising & Instagram Marketing",
    focus:
      "YouTube video promotions, Instagram influencer collaborations and online webinar campaigns",
    audience:
      "YouTube creator advertising, Instagram Reels and webinar landing pages",
    description:
      "Reach your target audience in Avadi through YouTube creator advertising, Instagram marketing and webinar promotion services.",
  }),

  // 37. Kotturpuram
  createLocation({
    slug: "kotturpuram",
    name: "Kotturpuram",
    service: "Instagram Influencer Promotion & YouTube Marketing",
    focus:
      "Instagram influencer collaborations, YouTube creator promotions and educational webinar marketing",
    audience:
      "Instagram Reels campaigns, YouTube advertisements and webinar landing pages",
    description:
      "Promote webinars in Kotturpuram through Instagram influencer marketing, YouTube creator promotion and online advertising.",
  }),

  // 38. Neelankarai
  createLocation({
    slug: "neelankarai",
    name: "Neelankarai",
    service: "Influencer Collaboration & YouTube Webinar Advertising",
    focus:
      "Instagram influencer campaigns, lifestyle creator collaborations, YouTube advertising and webinar promotions",
    audience:
      "Instagram sponsored content, YouTube promotions and webinar registration pages",
    description:
      "Promote your webinars in Neelankarai through influencer collaborations, YouTube advertising and Instagram marketing campaigns.",
  }),

  // 39. Thiruvallur
  createLocation({
    slug: "thiruvallur",
    name: "Thiruvallur",
    service: "YouTube Influencer Promotion & Instagram Marketing",
    focus:
      "YouTube creator promotions, Instagram influencer campaigns, online webinar advertising and registration pages",
    audience:
      "YouTube promotions, Instagram campaigns and webinar landing page development",
    description:
      "Promote online webinars in Thiruvallur with YouTube influencer marketing, Instagram promotions and professional registration landing pages.",
  }),

  // 40. Chengalpattu
  createLocation({
    slug: "chengalpattu",
    name: "Chengalpattu",
    service: "Webinar Promotion & Influencer Marketing",
    focus:
      "YouTube creator campaigns, Instagram influencer collaborations, online event advertising and webinar lead generation",
    audience:
      "Instagram creator promotions, YouTube advertisements and webinar registration websites",
    description:
      "Promote webinars and online events in Chengalpattu through YouTube influencer campaigns, Instagram marketing and webinar landing page development.",
  }),

];