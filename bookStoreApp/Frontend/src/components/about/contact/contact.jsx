import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import Navbar from "../../Navbar";
import Footer from "../../Footer";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState("");

  useEffect(() => {
    emailjs.init("lZ4a4Pflui8885zq6");
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage("");

    try {
      await emailjs.send("service_w9a6uwp", "template_80ds5xh", {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: "rushi.thorat@gmail.com",
      });

      setStatusType("success");
      setStatusMessage("Message sent successfully! We'll get back to you soon.");
      setFormData({ name: "", email: "", message: "" });

      setTimeout(() => {
        setStatusMessage("");
      }, 5000);
    } catch (error) {
      setStatusType("error");
      setStatusMessage("Failed to send message. Please try again.");
      console.error("EmailJS error:", error);

      setTimeout(() => {
        setStatusMessage("");
      }, 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-r from-pink-50 via-white to-gray-50 px-6 py-20 transition-colors dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold text-slate-800 dark:text-slate-100">
              Get in <span className="text-pink-500">Touch</span>
            </h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              We&apos;d love to hear from you. Whether you have a question,
              feedback, or just want to say hello, feel free to reach out.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 text-3xl font-bold text-slate-800 dark:text-slate-100">
                Contact Information
              </h2>
              <p className="mb-6 leading-relaxed text-slate-600 dark:text-slate-300">
                Reach out to us using the details below, or simply fill out the
                form and we&apos;ll get back to you as soon as possible.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center">
                  <i className="fas fa-phone-alt mr-4 text-xl text-pink-500"></i>
                  <span className="text-slate-600 dark:text-slate-300">
                    +91 9594504417
                  </span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-envelope mr-4 text-xl text-pink-500"></i>
                  <span className="text-slate-600 dark:text-slate-300">
                    info@bookstore.com
                  </span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-map-marker-alt mr-4 text-xl text-pink-500"></i>
                  <span className="text-slate-600 dark:text-slate-300">
                    Thane, India
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/70 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/20">
              <h3 className="mb-6 text-2xl font-bold text-slate-800 dark:text-slate-100">
                Send Us a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-medium text-slate-700 dark:text-slate-200"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block font-medium text-slate-700 dark:text-slate-200"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
                    placeholder="Enter your email"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block font-medium text-slate-700 dark:text-slate-200"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
                    placeholder="Write your message here"
                    required
                  ></textarea>
                </div>

                {statusMessage && (
                  <div
                    className={`rounded-lg p-3 ${
                      statusType === "success"
                        ? "border border-green-300 bg-green-100 text-green-700 dark:border-green-800 dark:bg-green-950/60 dark:text-green-300"
                        : "border border-red-300 bg-red-100 text-red-700 dark:border-red-800 dark:bg-red-950/60 dark:text-red-300"
                    }`}
                  >
                    {statusMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full rounded-lg bg-pink-500 px-6 py-2 font-bold text-white shadow transition hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-400 ${
                    loading ? "cursor-not-allowed opacity-50" : ""
                  }`}
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-slate-500 dark:text-slate-400">
              We&apos;re here to help you with all your queries and concerns.
              Thank you for choosing <strong>Book Store</strong>.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Contact;
