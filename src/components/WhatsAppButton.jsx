
"use client";

import { motion } from "framer-motion";

export default function FloatingContact() {
  const phoneNumber = "9944956709";

  const socialLinks = [
    {
      name: "WhatsApp",
      url: `https://wa.me/91${phoneNumber}?text=${encodeURIComponent(
        "Hello Wakeup Solution, I would like to know more about your services."
      )}`,
      bg: "#25D366",
      mobileOnly: false,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.52 3.48A11.87 11.87 0 0012.05 0C5.47 0 .12 5.35.12 11.93c0 2.1.55 4.15 1.6 5.96L0 24l6.28-1.65a11.9 11.9 0 005.77 1.47h.01c6.58 0 11.93-5.35 11.93-11.93a11.87 11.87 0 00-3.47-8.41zM12.05 21.8a9.9 9.9 0 01-5.05-1.38l-.36-.21-3.73.98.99-3.64-.23-.37a9.86 9.86 0 01-1.52-5.25c0-5.46 4.45-9.91 9.91-9.91 2.65 0 5.14 1.03 7.01 2.9a9.86 9.86 0 012.9 7.01c0 5.46-4.45 9.87-9.92 9.87zm5.44-7.41c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.08 4.5.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z" />
        </svg>
      ),
    },

    {
      name: "Call Us",
      url: `tel:+91${phoneNumber}`,
      bg: "#2563EB",
      mobileOnly: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.56 3.57.56.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.19 2.45.56 3.57a1 1 0 01-.25 1.02l-2.19 2.2z" />
        </svg>
      ),
    },

    {
      name: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61589296780950",
      bg: "#1877F2",
      mobileOnly: false,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14A22.6 22.6 0 0014.3 3c-2.47 0-4.16 1.51-4.16 4.29V9.6H7.35v3.2h2.79V21h3.36z" />
        </svg>
      ),
    },

    {
      name: "Instagram",
      url: "https://www.instagram.com/wakeupsolution/",
      bg: "linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5)",
      mobileOnly: false,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },

    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/wakup-solution-064843405/",
      bg: "#0A66C2",
      mobileOnly: false,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M5.2 3a2.2 2.2 0 100 4.4 2.2 2.2 0 000-4.4zM3.3 9h3.8v12H3.3zM9.4 9H13v1.64h.05a4.05 4.05 0 013.65-1.94c3.9 0 4.62 2.57 4.62 5.91V21h-3.8v-5.67c0-1.35-.02-3.09-1.88-3.09-1.89 0-2.18 1.47-2.18 2.99V21H9.4z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="fixed bottom-6 right-5 md:right-7 z-[9999] flex flex-col gap-3">

      {socialLinks.map((item, index) => (
        <motion.a
          key={item.name}
          href={item.url}
          target={item.name === "Call Us" ? "_self" : "_blank"}
          rel="noopener noreferrer"
          aria-label={item.name}
          title={item.name}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: index * 0.08 }}
          whileHover={{ scale: 1.12, x: -5 }}
          whileTap={{ scale: 0.92 }}
          className={`
            group relative
            w-12 h-12 md:w-14 md:h-14
            rounded-full
            flex items-center justify-center
            text-white
            shadow-lg
            hover:shadow-xl
            transition-shadow duration-300
            ${item.mobileOnly ? "md:hidden" : ""}
          `}
          style={{ background: item.bg }}
        >

          <span className="w-6 h-6 md:w-7 md:h-7">
            {item.icon}
          </span>

          {/* Tooltip */}
          <span className="
            absolute right-[70px]
            px-3 py-2
            rounded-md
            bg-gray-900
            text-white text-xs font-semibold
            whitespace-nowrap
            opacity-0 invisible
            group-hover:opacity-100
            group-hover:visible
            transition-all duration-300
            pointer-events-none
          ">
            {item.name}
          </span>

        </motion.a>
      ))}

    </div>
  );
}
