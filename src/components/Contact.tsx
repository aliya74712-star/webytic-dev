"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import confetti from "canvas-confetti";
import { Mail, Calendar, Send, CheckCircle2, MessageSquare, Linkedin, Github, Globe } from "lucide-react";

import axios from "axios";
import toast from "react-hot-toast";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid business email address."),
  businessType: z.string().min(1, "Please select your business industry."),
  message: z.string().min(10, "Please describe your project requirements (at least 10 characters)."),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      businessType: "Local Business",
    }
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await axios.post("/api/contact", data);

      if (!response.data.success) {
        toast.error(
          response.data.message || "Unable to submit your inquiry."
        );
        return;
      }

      toast.success(
        response.data.message || "Your inquiry was submitted successfully."
      );

      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (error) {
        console.error("Confetti error:", error);
      }

      setSubmitted(true);
      reset();
    } catch (error) {
      console.error("Contact form submission error:", error);

      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
          "Something went wrong while submitting your inquiry."
        );
      } else {
        toast.error(
          "Unable to submit your inquiry. Please try again later."
        );
      }
    }
  };

  return (
    <section id="contact" className="py-24 bg-white/30 dark:bg-slate-900/30 border-t border-slate-200 dark:border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* Left Column - Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase font-mono font-bold text-emerald-700 dark:text-emerald-400 tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-3">
                Let's Partner Up
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Ready To Transform Your Digital Presence?
              </h1>
              <p className="text-slate-800 dark:text-slate-300 text-base mt-3 font-medium leading-relaxed">
                Whether you need a new business website, a high-converting landing page, or a complete redesign — let's discuss your project goals.
              </p>
            </div>

            {/* Quick Contact Cards */}
            <div className="space-y-4">

              <a
                href="mailto:webytic@gmail.com"
                className="glass-panel p-4 rounded-2xl border-card-border hover:border-emerald-500/40 flex items-center gap-4 group transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-slate-700 dark:text-slate-400 uppercase">Direct Email</div>
                  <div className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    webytic@gmail.com
                  </div>
                </div>
              </a>

              <a
                href="https://wa.me/918419928354?text=Hi%20Mohd%20Jahid,%20I'd%20like%20to%20discuss%20a%20website%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel p-4 rounded-2xl border-card-border hover:border-emerald-500/40 flex items-center gap-4 group transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-slate-700 dark:text-slate-400 uppercase">Instant WhatsApp Chat</div>
                  <div className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    Quick Response & Audio Notes
                  </div>
                </div>
              </a>

              <div className="glass-panel p-4 rounded-2xl border-card-border flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-700 dark:text-cyan-400">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-slate-700 dark:text-slate-400 uppercase">Video Meeting Support</div>
                  <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Google Meet & Zoom Discovery Calls
                  </div>
                </div>
              </div>

            </div>

            {/* Social & Freelance Platforms */}
            <div className="pt-4 border-t border-slate-300 dark:border-slate-700/60">
              <div className="text-xs font-mono font-bold text-slate-700 dark:text-slate-400 uppercase mb-3">
                Verified Social & Platforms:
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/zahid7470"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-panel text-xs font-bold text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:border-emerald-500/40 transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/mohd-jahid-shaikh-900351386"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-panel text-xs font-bold text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:border-emerald-500/40 transition-all"
                >
                  <Linkedin className="w-4 h-4 text-sky-700 dark:text-sky-400" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://www.fiverr.com/jahidbuilds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-panel text-xs font-bold text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/10 transition-all"
                >
                  <Globe className="w-4 h-4" />
                  <span>Fiverr Escrow Support</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column - Interactive Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-10 rounded-3xl border-emerald-500/30 shadow-2xl relative">

              {submitted ? (
                <div className="text-center py-12 space-y-6 animate-in zoom-in-95 duration-300">
                  <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-700 dark:text-emerald-400 mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                      Strategy Session Inquiry Received!
                    </h3>
                    <p className="text-sm text-slate-800 dark:text-slate-300 font-medium max-w-md mx-auto">
                      Thank you for reaching out. Mohd Jahid Shaikh will review your project details and respond via email within 12 to 24 hours. Don't forgot to check spam folder
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl glass-panel text-xs font-bold text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      Start A Conversation
                    </h3>
                    <p className="text-xs text-slate-700 dark:text-slate-400 font-bold">
                      Fill out this quick form for a tailored project estimate and strategy breakdown.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-mono font-extrabold text-slate-900 dark:text-slate-200">
                        Your Full Name *
                      </label>
                      <input
                        id="name"
                        {...register("name")}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-medium text-sm focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-slate-500 dark:placeholder:text-slate-400"
                      />
                      {errors.name && (
                        <p role="alert" className="text-xs text-rose-600 font-bold">{errors.name.message}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-mono font-extrabold text-slate-900 dark:text-slate-200">
                        Business Email Address *
                      </label>
                      <input
                        id="email"
                        {...register("email")}
                        type="email"
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-medium text-sm focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-slate-500 dark:placeholder:text-slate-400"
                      />
                      {errors.email && (
                        <p role="alert" className="text-xs text-rose-600 font-bold">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    {/* Industry */}
                    <div className="space-y-2">
                      <label htmlFor="businessType" className="text-xs font-mono font-extrabold text-slate-900 dark:text-slate-200">
                        Industry / Business Type *
                      </label>
                      <select
                        id="businessType"
                        {...register("businessType")}
                        className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-medium text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                      >
                        <option value="Local Business">Local Business</option>
                        <option value="Medical Clinic or Doctor">Medical Clinic or Doctor</option>
                        <option value="Real Estate Agency">Real Estate Agency</option>
                        <option value="Restaurant & Dining">Restaurant & Dining</option>
                        <option value="Consultant or Coach">Consultant or Coach</option>
                        <option value="Tech Startup / SaaS">Tech Startup / SaaS</option>
                        <option value="Corporate Enterprise">Corporate Enterprise</option>
                        <option value="Other">Other Web Project</option>
                      </select>
                    </div>

                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-mono font-extrabold text-slate-900 dark:text-slate-200">
                      Project Details & Goals *
                    </label>
                    <textarea
                      id="message"
                      {...register("message")}
                      rows={4}
                      placeholder="Describe your primary business goals, desired timeline, or any existing website URL..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-medium text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none placeholder:text-slate-500 dark:placeholder:text-slate-400"
                    />
                    {errors.message && (
                      <p role="alert" className="text-xs text-rose-600 font-bold">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-base shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Sending Strategy Inquiry...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 stroke-[2.5]" />
                        <span>Send Strategy Inquiry</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-slate-700 dark:text-slate-400 font-bold">
                    🔒 Zero spam guarantee. Your details remain 100% confidential.
                  </p>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
