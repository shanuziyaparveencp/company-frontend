import { useState, useEffect } from "react";
import { Mail, Phone, Send } from "lucide-react";

interface ContactFormProps {
  title: string;
  subtitle: string;
  email: string;
  phone: string;
}

export default function ContactForm({
  title,
  subtitle,
  email,
  phone,
}: ContactFormProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
    budget: "",
    services: [] as string[],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById("contact-form");
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      const target = e.target as HTMLInputElement;
      const checked = target.checked;
      setFormData((prev) => ({
        ...prev,
        services: checked
          ? [...prev.services, value]
          : prev.services.filter((s) => s !== value),
      }));
    } else if (type === "radio") {
      setFormData((prev) => ({ ...prev, [name]: value }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setSubmitStatus("success");
      setIsSubmitting(false);
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        message: "",
        budget: "",
        services: [],
      });

      setTimeout(() => setSubmitStatus("idle"), 3000);
    }, 1000);
  };

  const budgets = ["3-5 Lakhs", "5-8 Lakhs", "8-10 Lakhs", "Above 10 Lakhs"];
  const services = [
    "Software Development",
    "Web Development",
    "App Development",
    "UI/UX Design + Development",
    "Digital Marketing & SEO",
    "Digital Growth Consulting",
    "Growth Marketing",
  ];

  return (
    <section id="contact-form" className="py-20 text-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Title Section */}
        <div className="text-center mb-16">
          <h2
            className={`text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {title}
          </h2>
          <p
            className={`text-gray-400 text-lg lg:text-xl transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {subtitle}
          </p>
        </div>

        <div className="lg:flex lg:gap-12">
          {/* Contact Info */}
          <div
            className={`lg:w-1/3 space-y-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors p-4 bg-slate-800/30 rounded-lg backdrop-blur-sm shadow-md"
            >
              <Mail className="w-6 h-6 text-purple-400" />
              <span className="text-lg font-medium">{email}</span>
            </a>
            <a
              href={`tel:${phone}`}
              className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors p-4 bg-slate-800/30 rounded-lg backdrop-blur-sm shadow-md"
            >
              <Phone className="w-6 h-6 text-purple-400" />
              <span className="text-lg font-medium">{phone}</span>
            </a>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className={`lg:w-2/3 mt-10 lg:mt-0 grid gap-6 md:grid-cols-2 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name*"
              required
              className="bg-slate-800/30 placeholder-gray-400 text-gray-100 border border-slate-700 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Company Name"
              className="bg-slate-800/30 placeholder-gray-400 text-gray-100 border border-slate-700 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email*"
              required
              className="bg-slate-800/30 placeholder-gray-400 text-gray-100 border border-slate-700 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number*"
              required
              className="bg-slate-800/30 placeholder-gray-400 text-gray-100 border border-slate-700 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message"
              rows={4}
              className="md:col-span-2 bg-slate-800/30 placeholder-gray-400 text-gray-100 border border-slate-700 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none resize-none"
            />

            {/* Budget */}
            <div className="md:col-span-2 space-y-3">
              <p className="text-gray-300 font-medium">What’s your budget?</p>
              <div className="flex flex-wrap gap-6">
                {budgets.map((b) => (
                  <label key={b} className="flex items-center gap-2 text-gray-400">
                    <input
                      type="radio"
                      name="budget"
                      value={b}
                      checked={formData.budget === b}
                      onChange={handleChange}
                      className="accent-purple-500 w-4 h-4"
                    />
                    {b}
                  </label>
                ))}
              </div>
            </div>

            {/* Services */}
            <div className="md:col-span-2 space-y-3">
              <p className="text-gray-300 font-medium">What are you looking for?</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {services.map((s) => (
                  <label key={s} className="flex items-center gap-2 text-gray-400">
                    <input
                      type="checkbox"
                      value={s}
                      checked={formData.services.includes(s)}
                      onChange={handleChange}
                      className="accent-purple-500 w-4 h-4"
                    />
                    {s}
                  </label>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="md:col-span-2 flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg px-6 py-3 transition-transform duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              <Send className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            {submitStatus === "success" && (
              <div className="md:col-span-2 mt-2 p-4 bg-green-900/20 border border-green-600 rounded-lg text-green-400 text-center">
                Thank you! Your submission has been received!
              </div>
            )}
            {submitStatus === "error" && (
              <div className="md:col-span-2 mt-2 p-4 bg-red-900/20 border border-red-600 rounded-lg text-red-400 text-center">
                Oops! Something went wrong while submitting the form.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
