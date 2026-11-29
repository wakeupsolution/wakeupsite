"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function EnquiryForm({ location }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
      },
    },
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const formData = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      service: form.service.value,
      message: form.message.value,

      // Location information
      location: location.name,
      location_slug: location.slug,
    };

    try {
      setIsSubmitting(true);
      setError("");

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      console.log("API Response:", data);

      if (data.success) {
        setIsModalOpen(true);
        form.reset();
      } else {
        setError(
          data.message || "Unable to submit your enquiry. Please try again."
        );
      }
    } catch (err) {
      console.error("Contact form error:", err);

      setError("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* CONTACT FORM */}

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="mb-7">

          <span className="text-xs font-black uppercase tracking-[0.2em] text-sky-600">
            Let's Discuss Your Project
          </span>

          <h2 className="mt-3 text-2xl font-black text-slate-950 sm:text-3xl">
            Get Your Webinar Website
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            Share your requirements with our team. We will
            contact you to discuss your webinar website project.
          </p>

        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* NAME */}

          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-bold text-slate-800"
            >
              Full Name *
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              required
              autoComplete="name"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10"
            />
          </div>

          {/* EMAIL AND PHONE */}

          <div className="grid gap-5 sm:grid-cols-2">

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-bold text-slate-800"
              >
                Email Address *
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email address"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-bold text-slate-800"
              >
                Mobile Number *
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Mobile number"
                required
                autoComplete="tel"
                pattern="[0-9+\-\s()]{8,20}"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10"
              />
            </div>

          </div>

          {/* SERVICE */}

          <div>
            <label
              htmlFor="service"
              className="mb-2 block text-sm font-bold text-slate-800"
            >
              Service Required *
            </label>

            <select
              id="service"
              name="service"
              required
              defaultValue="Webinar Website Development"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-sky-500 focus:bg-white"
            >
              <option value="Webinar Website Development">
                Webinar Website Development
              </option>

              <option value="YouTube Live Integration">
                YouTube Live Integration
              </option>

              <option value="Instagram Integration">
                Instagram Integration
              </option>

              <option value="Online Registration">
                Online Webinar Registration
              </option>

              <option value="Payment Gateway Integration">
                Payment Gateway Integration
              </option>

              <option value="Complete Webinar Website">
                Complete Webinar Website
              </option>
            </select>
          </div>

          {/* MESSAGE */}

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-bold text-slate-800"
            >
              Your Requirements *
            </label>

            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Tell us about your website requirements..."
              required
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-500/10"
            />
          </div>

          {/* LOCATION */}

          <div className="flex items-center justify-between rounded-xl bg-sky-50 px-4 py-3">

            <span className="text-sm font-semibold text-slate-600">
              Enquiry Location
            </span>

            <span className="text-sm font-black text-sky-700">
              {location.name}, {location.state}
            </span>

          </div>

          {/* ERROR */}

          {error && (
            <div className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          {/* SUBMIT */}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-sky-500 px-7 py-4 font-black text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Submitting..." : "Submit Your Enquiry →"}
          </button>

          <p className="text-center text-xs leading-6 text-slate-400">
            Your information will only be used to respond to your enquiry.
          </p>

        </form>
      </motion.div>

      {/* SUCCESS MODAL */}

      <AnimatePresence>

        {isModalOpen && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/70 px-5 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          >

            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 30 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl"
            >

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">
                ✓
              </div>

              <h3 className="mt-6 text-2xl font-black text-slate-950">
                Enquiry Submitted!
              </h3>

              <p className="mt-4 leading-7 text-slate-500">
                Thank you for contacting WakeUp Solution.
                We have received your webinar website enquiry
                for {location.name}. Our team will get in touch
                with you shortly.
              </p>

              <button
                onClick={() => setIsModalOpen(false)}
                className="mt-8 w-full rounded-xl bg-sky-500 px-7 py-4 font-bold text-white transition hover:bg-sky-600"
              >
                Continue →
              </button>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
}