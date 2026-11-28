"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  Headphones,
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

// =====================================
// SHOP DETAILS
// =====================================

// Apna 10 digit mobile number yahan add karein.
// Example: "8709950815"
const SHOP_PHONE = "8709950815";

// Email address
const SHOP_EMAIL = "support@mediheal.com";

// Google Maps location
const SHOP_MAP_LINK = "https://maps.app.goo.gl/WhE2hxz3q4oBZGgi8";

const SHOP_MAP_EMBED =
  "https://www.google.com/maps?q=Panda+Multispeciality+Care+Hospital+and+Research+Center,+NPTTC+Road,+Bharra,+Chira+Chas,+Bokaro+Steel+City,+Jharkhand+827013&output=embed";

// =====================================
// WHATSAPP NUMBER VALIDATION
// =====================================

const getWhatsAppNumber = () => {
  const digits = SHOP_PHONE.replace(/\D/g, "");

  if (digits.length === 10) {
    return `91${digits}`;
  }

  if (digits.length === 12 && digits.startsWith("91")) {
    return digits;
  }

  return "";
};

// =====================================
// CONTACT PAGE
// =====================================

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =====================================
  // OPEN WHATSAPP
  // =====================================

  const openWhatsApp = (message: string) => {
    const whatsappNumber = getWhatsAppNumber();

    if (!whatsappNumber) {
      toast.error("Please add a valid WhatsApp number first.");
      return;
    }

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  // =====================================
  // CONTACT FORM SUBMIT
  // =====================================

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    const whatsappNumber = getWhatsAppNumber();

    if (!whatsappNumber) {
      toast.error("Please add a valid WhatsApp number first.");
      return;
    }

    setLoading(true);

    const whatsappMessage = `
Hello MediHeal Pharmacy!

I want to contact your pharmacy.

Customer Details:

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}

Subject:
${formData.subject}

Message:
${formData.message}
    `.trim();

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setLoading(false);
  };

  // =====================================
  // WHATSAPP BUTTON
  // =====================================

  const handleWhatsApp = () => {
    openWhatsApp(
      "Hello MediHeal Pharmacy! I want to know more about your products and services.",
    );
  };

  // =====================================
  // CALL BUTTON
  // =====================================

  const handleCall = () => {
    const digits = SHOP_PHONE.replace(/\D/g, "");

    if (digits.length !== 10) {
      toast.error("Please add your shop phone number first.");
      return;
    }

    window.location.href = `tel:+91${digits}`;
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-emerald-900 py-20 text-white">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
              <MessageCircle size={16} />
              We are here to help
            </div>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Get In Touch
              <span className="block text-emerald-300">With Us</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
              Have questions about medicines, healthcare products or your
              orders? Our team is ready to help you.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={handleWhatsApp}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/20 transition hover:bg-emerald-400"
              >
                <MessageCircle size={18} />
                WhatsApp Message
              </button>

              <button
                type="button"
                onClick={handleCall}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <Phone size={18} />
                Call Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          CONTACT INFORMATION
      ===================================== */}

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Contact Information
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            We Would Love To Hear From You
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Contact our pharmacy using any of the options below.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* PHONE CARD */}

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Phone size={25} />
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-900">Call Us</h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Speak directly with our pharmacy support team.
            </p>

            <button
              type="button"
              onClick={handleCall}
              className="mt-5 inline-flex items-center gap-2 font-bold text-blue-600 hover:text-blue-800"
            >
              {SHOP_PHONE ? `+91 ${SHOP_PHONE}` : "8709950815"}
              <ArrowUpRight size={17} />
            </button>
          </div>

          {/* EMAIL CARD */}

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <Mail size={25} />
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-900">Email Us</h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Send us your questions and suggestions.
            </p>

            <a
              href={`mailto:${SHOP_EMAIL}`}
              className="mt-5 inline-flex items-center gap-2 break-all font-bold text-emerald-600 hover:text-emerald-800"
            >
              {SHOP_EMAIL}
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* LOCATION CARD */}

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
              <MapPin size={25} />
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-900">Visit Us</h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Find our location and get directions.
            </p>

            <a
              href={SHOP_MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 font-bold text-orange-600 hover:text-orange-800"
            >
              Get Directions
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================
          CONTACT FORM + SUPPORT
      ===================================== */}

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* CONTACT FORM */}

          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
              Send A Message
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Contact Our Team
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              Fill out the form below. Your message will open in WhatsApp so you
              can send it directly to our pharmacy.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {/* NAME + EMAIL */}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              {/* PHONE + SUBJECT */}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Subject *
                  </label>

                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  >
                    <option value="">Select Subject</option>
                    <option value="Medicine Inquiry">Medicine Inquiry</option>
                    <option value="Order Related">Order Related</option>
                    <option value="Product Availability">
                      Product Availability
                    </option>
                    <option value="Delivery Related">Delivery Related</option>
                    <option value="Other Inquiry">Other Inquiry</option>
                  </select>
                </div>
              </div>

              {/* MESSAGE */}

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={6}
                  required
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-700 px-6 py-4 font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <Send size={18} />
                {loading ? "Opening WhatsApp..." : "Send Message"}
              </button>

              <p className="text-xs leading-5 text-slate-400">
                Your message will be prepared in WhatsApp. You will need to
                press Send in WhatsApp to deliver it.
              </p>
            </form>
          </div>

          {/* SUPPORT INFORMATION */}

          <div className="space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-blue-950 to-emerald-900 p-8 text-white sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <Headphones size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-extrabold">Need Assistance?</h3>

              <p className="mt-4 leading-7 text-blue-100">
                Our support team is here to help you with medicine inquiries,
                product information and order-related questions.
              </p>

              <button
                type="button"
                onClick={handleWhatsApp}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 font-bold text-white transition hover:bg-emerald-400"
              >
                <MessageCircle size={18} />
                Chat On WhatsApp
              </button>
            </div>

            {/* SUPPORT FEATURES */}

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <h3 className="text-xl font-bold text-slate-900">
                Why Contact Us?
              </h3>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-4">
                  <CheckCircle2
                    className="mt-1 shrink-0 text-emerald-600"
                    size={21}
                  />
                  <div>
                    <h4 className="font-bold text-slate-800">
                      Customer Support
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      Get help with your general pharmacy inquiries.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <ShieldCheck
                    className="mt-1 shrink-0 text-emerald-600"
                    size={21}
                  />
                  <div>
                    <h4 className="font-bold text-slate-800">
                      Trusted Assistance
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      Contact us for product and order information.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="mt-1 shrink-0 text-emerald-600" size={21} />
                  <div>
                    <h4 className="font-bold text-slate-800">
                      Contact Availability
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      Send your query anytime through our contact form.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          GOOGLE MAP
      ===================================== */}

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Our Location
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
            Find Us On The Map
          </h2>

          <p className="mt-3 text-slate-500">
            View the location and get directions through Google Maps.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
          <iframe
            src={SHOP_MAP_EMBED}
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            title="MediHeal Pharmacy Location"
            className="block w-full"
          />

          <div className="flex flex-col items-center justify-between gap-4 p-5 sm:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <MapPin size={21} />
              </div>

              <div>
                <p className="font-bold text-slate-900">MediHeal Pharmacy</p>
                <p className="text-sm text-slate-500">
                  View our location on Google Maps
                </p>
              </div>
            </div>

            <a
              href={SHOP_MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
            >
              Get Directions
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
