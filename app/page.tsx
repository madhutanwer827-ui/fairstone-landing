"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 2);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("User Details:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const scrollToForm = () => {
    const formSection = document.getElementById("stay-updated");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="bg-gradient-to-br from-red-600 via-pink-500 to-purple-700 text-white min-h-screen flex flex-col scroll-smooth">
      {/* ===== HERO SECTION ===== */}
      <section
        className="relative flex flex-col justify-center items-center text-center min-h-screen px-6"
        style={{
          backgroundImage: "url('/city-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 space-y-6 max-w-2xl">
          {/* Countdown Timer */}
          <div className="text-2xl sm:text-3xl font-semibold mb-4 bg-white/20 px-6 py-3 rounded-full inline-block">
            ⏰ {timeLeft.days}d : {timeLeft.hours}h : {timeLeft.minutes}m :{" "}
            {timeLeft.seconds}s
          </div>

          <h1 className="text-6xl font-extrabold drop-shadow-lg tracking-wide">
            Fairstone
          </h1>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white drop-shadow-md">
            🚀 Coming Soon
          </h2>
          <p className="text-white/90 text-lg leading-relaxed">
            Discover premium properties, luxury apartments, and exclusive real
            estate destinations across the UAE — launching soon.
          </p>

          <button
            onClick={scrollToForm}
            className="mt-6 bg-white text-pink-600 font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-pink-600 hover:text-white transition duration-300"
          >
            Explore Now
          </button>
        </div>
      </section>

      {/* ===== PROPERTY DETAILS ===== */}
      <section className="py-20 bg-white text-gray-800 text-center px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-red-600">
            Property Highlights
          </h2>
          <p className="text-gray-600 mb-12">
            Explore luxury properties and investment opportunities in the UAE’s
            most exclusive destinations.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              {
                title: "Dubai Marina",
                desc: "Waterfront lifestyle with skyline views.",
              },
              {
                title: "Palm Jumeirah",
                desc: "Luxury villas with private beach access.",
              },
              {
                title: "Downtown Dubai",
                desc: "Premium apartments near Burj Khalifa.",
              },
              {
                title: "Abu Dhabi",
                desc: "Modern living and cultural heritage combined.",
              },
              {
                title: "Sharjah",
                desc: "Affordable luxury with serene neighborhoods.",
              },
              {
                title: "Business Bay",
                desc: "Perfect blend of work and lifestyle.",
              },
            ].map((city) => (
              <div
                key={city.title}
                className="bg-gray-100 rounded-2xl p-8 shadow-md hover:shadow-2xl hover:scale-105 transition-transform duration-300 border-t-4 border-pink-500"
              >
                <h3 className="text-xl font-semibold mb-2 text-pink-600">
                  {city.title}
                </h3>
                <p className="text-gray-600">{city.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STAY UPDATED FORM ===== */}
      <section
        id="stay-updated"
        className="py-20 bg-gradient-to-br from-red-600 via-pink-500 to-purple-700 text-white px-6 text-center"
      >
        <div className="max-w-xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-white/80 mb-8">
            Subscribe now to get early updates about our launch and exclusive
            property offers.
          </p>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-6 space-y-4 shadow-2xl text-left text-gray-900"
          >
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows={3}
              className="w-full px-4 py-2 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-black text-white font-semibold px-6 py-2 rounded-full hover:bg-gray-900 transition"
            >
              Subscribe
            </button>

            {submitted && (
              <p className="text-green-600 text-center mt-2 font-medium">
                ✅ Thank you! We’ll keep you updated.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-black text-white text-center py-6 text-sm">
        © {new Date().getFullYear()} Fairstone — All Rights Reserved.
      </footer>

      {/* Font Awesome CDN */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
    </main>
  );
}
