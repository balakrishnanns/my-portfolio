"use client";

import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  const email = "balakrishnan.srinivasan94@gmail.com";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setToast(null);

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );

      setToast({
        message: "Message sent successfully!",
        type: "success",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS error:", error);

      setToast({
        message: "Failed to send message. Please try again!",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed right-5 top-5 z-50 flex items-center gap-4 rounded-lg px-6 py-4 text-white shadow-lg ${
            toast.type === "success" ? "bg-green-600" : "bg-red-600"
          }`}
          role="status"
          aria-live="polite"
        >
          <span>{toast.message}</span>

          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-xl font-bold"
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      )}

      <div className="container-custom">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-400">
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            Let's Work <span className="gradient-text">Together</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-400">
            Ready to bring your next project to life? Let's discuss how my
            expertise in React.js and frontend development can help achieve your
            goals.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Left Side - Contact Information */}
          <div className="flex flex-col gap-6">
            {/* Email */}
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-5 rounded-2xl border border-gray-200/20 p-7 transition hover:border-indigo-500/60"
            >
              <Mail size={25} className="shrink-0 text-indigo-400" />

              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-gray-400 break-all">{email}</p>
              </div>
            </a>

            {/* Phone */}
            <div className="flex items-center gap-5 rounded-2xl border border-gray-200/20 p-7">
              <Phone size={25} className="shrink-0 text-indigo-400" />

              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-gray-400">9360465447</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-5 rounded-2xl border border-gray-200/20 p-7">
              <MapPin size={25} className="shrink-0 text-indigo-400" />

              <div>
                <h3 className="font-semibold">Location</h3>
                <p className="text-gray-400">Chennai</p>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="rounded-2xl border border-gray-200/20 p-7 sm:p-8">
            <h3 className="text-lg font-medium mb-7">Send a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg bg-gray-100 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition focus:ring-2 focus:ring-indigo-500"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg bg-gray-100 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Subject */}
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full rounded-lg bg-gray-100 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition focus:ring-2 focus:ring-indigo-500"
              />

              {/* Message */}
              <textarea
                name="message"
                placeholder="Your Message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full resize-none rounded-lg bg-gray-100 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition focus:ring-2 focus:ring-indigo-500"
              />

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white cursor-pointer transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send size={18} />

                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
