import { motion } from "framer-motion";
import {
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiShoppingBag,
} from "react-icons/fi";

// EthnobyteLanding.jsx
// Single-file React component (default export) that uses Tailwind CSS + Framer Motion.
// How to use:
// 1. Create a React app (Next.js recommended) and add Tailwind CSS following official docs.
// 2. Install framer-motion and react-icons: npm i framer-motion react-icons
// 3. Drop this file into your project and import <EthnobyteLanding /> in your page/App.

const saffron = "#FF9933"; // primary saffron/orange
const deepGreen = "#138808";
const navy = "#0A0A0A";

const waveVariant = {
  animate: {
    x: [0, -20, 0],
    transition: { repeat: Infinity, duration: 6, ease: "easeInOut" },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 1) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12 } }),
};

const PortfolioCard = ({ title, subtitle, img, index }) => {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      custom={index}
      className="bg-white/90 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden border border-gray-100"
    >
      <div className="h-56 md:h-64 lg:h-56 overflow-hidden">
        {/* Placeholder image — replace with real product photos */}
        <div
          className="w-full h-full flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${saffron}, #fff 40%, ${deepGreen})`,
          }}
        >
          <img src={img} alt={title} className="h-48 object-contain" />
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
          {subtitle}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <button className="px-4 py-2 rounded-full bg-linear-to-r from-orange-400 to-amber-300 text-white text-sm font-medium shadow-sm">
            View
          </button>
          <span className="text-xs text-gray-500">2025 · Collection</span>
        </div>
      </div>
    </motion.div>
  );
};

export default function EthnobyteLanding() {
  const portfolio = [
    {
      title: "Festive Fusion Collection",
      subtitle:
        "Hand-block prints meet modern silhouettes — vibrant festival wear.",
      img: "data:image/svg+xml;utf8, %3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='100%25' height='100%25' fill='%23ffffff'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='20' fill='%230a0a0a'%3EFestive Mock%3C/text%3E%3C/svg%3E",
    },
    {
      title: "Tribal Prints of Tripura",
      subtitle: "A tribute to Tripura artisans — limited edition prints.",
      img: "data:image/svg+xml;utf8, %3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='100%25' height='100%25' fill='%23ffffff'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='20' fill='%230a0a0a'%3ETripura Mock%3C/text%3E%3C/svg%3E",
    },
    {
      title: "Minimal Modern Wear",
      subtitle:
        "Everyday staples with a cultural heart — comfort-first design.",
      img: "data:image/svg+xml;utf8, %3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='100%25' height='100%25' fill='%23ffffff'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='20' fill='%230a0a0a'%3EMinimal Mock%3C/text%3E%3C/svg%3E",
    },
    {
      title: "Artisan Collab Series",
      subtitle: "Collaborations with local weavers and printmakers.",
      img: "data:image/svg+xml;utf8, %3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='100%25' height='100%25' fill='%23ffffff'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='20' fill='%230a0a0a'%3ECollab Mock%3C/text%3E%3C/svg%3E",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-orange-50 via-white to-green-50 text-gray-900">
      {/* Tiranga wave hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <motion.div
            variants={waveVariant}
            animate="animate"
            className="absolute top-0 left-0 w-[140%] h-64 md:h-96 opacity-90"
            style={{
              background: `linear-gradient(90deg, ${saffron}, #fff 45%, ${deepGreen})`,
              transform: "skewY(-3deg)",
            }}
          />
          <svg
            className="absolute bottom-0 w-full"
            viewBox="0 0 1440 120"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,80 C360,20 1080,140 1440,60 L1440,120 L0,120 Z"
              fill="#ffffff"
            />
          </svg>
        </div>

        <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md"
              style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}
            >
              <img src="https://media.licdn.com/dms/image/v2/D4E0BAQEqDdkK7zQkWQ/company-logo_200_200/B4EZb5RseFHIAM-/0/1747938892606?e=1762992000&v=beta&t=Jp1bmrGN6wUdEG0M_xoH6EyHa7YYlG2X5pQXK8iMACI" />
            </div>
            <div>
              <h1 className="text-lg font-bold" style={{ color: navy }}>
                Ethnobyte
              </h1>
              <div className="text-xs text-gray-600">Global LLP</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-sm hover:underline">
              About
            </a>
            <a href="#portfolio" className="text-sm hover:underline">
              Portfolio
            </a>
            <a href="#community" className="text-sm hover:underline">
              Community
            </a>
            <a
              href="#shop"
              className="flex items-center gap-2 bg-white px-3 py-2 rounded-full shadow-sm text-sm"
            >
              <FiShoppingBag /> Shop
            </a>
          </div>

          <div className="md:hidden">
            <button className="px-3 py-2 rounded-md bg-white shadow-sm">
              Menu
            </button>
          </div>
        </nav>

        <section className="max-w-7xl mx-auto px-6 py-12 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm uppercase tracking-wider text-gray-700">
              D2C • Founded 2025 • Tripura, India
            </p>
            <h2
              className="text-4xl md:text-5xl font-extrabold mt-4 leading-tight"
              style={{ color: "#0b1220" }}
            >
              Where <span style={{ color: saffron }}>Culture</span> Meets{" "}
              <span style={{ color: deepGreen }}>Contemporary</span>
            </h2>
            <p className="mt-6 text-gray-700 max-w-xl">
              Ethnobyte offers premium apparel that blends original
              Indian-inspired designs with modern silhouettes. Quality
              craftsmanship, ethical sourcing and sustainable packaging —
              crafted in Tripura.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <button className="px-6 py-3 rounded-full bg-linear-to-r from-orange-400 to-amber-300 text-white font-semibold shadow hover:scale-105 transform transition">
                Explore Collection
              </button>
              <a className="text-sm text-gray-700 hover:underline">
                Learn more →
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                <FiInstagram />
              </div>
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                <FiFacebook />
              </div>
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                <FiTwitter />
              </div>
            </div>
          </motion.div>

          {/* Anime-style character / illustration area */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center"
          >
            <div
              className="w-full max-w-md p-6 rounded-3xl"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.8), rgba(255,255,255,0.6))",
                boxShadow: "0 20px 50px rgba(10,10,10,0.08)",
              }}
            >
              {/* Simple stylized anime character SVG — replace with custom artwork for brand */}
              <svg viewBox="0 0 300 300" className="w-full h-72">
                <defs>
                  <linearGradient id="g1" x1="0" x2="1">
                    <stop offset="0" stopColor="#ff9a3c" />
                    <stop offset="1" stopColor="#13a44f" />
                  </linearGradient>
                </defs>
                <rect
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  rx="24"
                  fill="url(#g1)"
                  opacity="0.08"
                />
                <g transform="translate(30,20)">
                  <circle
                    cx="120"
                    cy="70"
                    r="44"
                    fill="#fff"
                    stroke="#0b1220"
                    strokeWidth="2"
                  />
                  <path
                    d="M70 140 Q120 180 170 140"
                    fill="#fff"
                    stroke="#0b1220"
                    strokeWidth="2"
                  />
                  <path
                    d="M50 120 C80 90 160 90 190 120"
                    stroke="#0b1220"
                    strokeWidth="2"
                    fill="none"
                  />
                  <text
                    x="120"
                    y="220"
                    textAnchor="middle"
                    fill="#0b1220"
                    fontSize="14"
                  >
                    Indian Anime — Concept
                  </text>
                </g>
              </svg>

              <div className="mt-3 text-center">
                <div className="text-sm text-gray-600">
                  Inspired Illustration
                </div>
                <div className="text-xs text-gray-500">
                  Replace with artist's vector for brand identity
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* About Section */}
        <section
          id="about"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
        >
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold">
              Born in Tripura, Crafted for the World
            </h3>
            <p className="mt-4 text-gray-700">
              Ethnobyte Global LLP is a digitally native D2C apparel brand
              founded in 2025. We combine traditional Indian aesthetics with
              contemporary tailoring — focusing on quality, ethical sourcing,
              and sustainable packaging.
            </p>
            <ul className="mt-6 space-y-3 text-gray-700">
              <li>• Original Indian-inspired designs</li>
              <li>• Ethical sourcing & artisan collaborations</li>
              <li>• Sustainable packaging & honest pricing</li>
            </ul>
          </motion.div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              className="p-6 rounded-2xl bg-white shadow"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold">Quality Craftsmanship</h4>
              <p className="text-sm text-gray-600 mt-2">
                Cutting-edge tailoring techniques with attention to detail —
                every piece is quality-checked.
              </p>
            </motion.div>

            <motion.div
              className="p-6 rounded-2xl bg-white shadow"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold">Ethical Sourcing</h4>
              <p className="text-sm text-gray-600 mt-2">
                We partner with local artisans ensuring fair pay and transparent
                supply chains.
              </p>
            </motion.div>

            <motion.div
              className="p-6 rounded-2xl bg-white shadow"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold">Sustainable Packaging</h4>
              <p className="text-sm text-gray-600 mt-2">
                Minimal, recyclable and compostable packaging to reduce
                environmental footprint.
              </p>
            </motion.div>

            <motion.div
              className="p-6 rounded-2xl bg-white shadow"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold">Community-First</h4>
              <p className="text-sm text-gray-600 mt-2">
                A community that values authenticity, creativity and cultural
                expression.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="mt-16">
          <motion.h3
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold"
          >
            Our Creations & Collaborations
          </motion.h3>
          <p className="text-gray-600 mt-2">
            A curated selection of collections and artisan collaborations that
            show the range of Ethnobyte.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((p, i) => (
              <PortfolioCard
                key={i}
                title={p.title}
                subtitle={p.subtitle}
                img={p.img}
                index={i + 1}
              />
            ))}
          </div>
        </section>

        {/* Community Section */}
        <section
          id="community"
          className="mt-20 bg-linear-to-r from-white to-orange-50 p-8 rounded-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <div>
              <h4 className="text-2xl font-bold">
                Join the Ethnobyte Community
              </h4>
              <p className="mt-3 text-gray-700">
                Share your looks, collaborate with us, and participate in
                limited drops and local workshops. We celebrate stories from
                Tripura and beyond.
              </p>

              <div className="mt-6 flex gap-3">
                <button className="px-5 py-3 rounded-full bg-linear-to-r from-orange-400 to-amber-300 text-white font-semibold">
                  Join Newsletter
                </button>
                <button className="px-5 py-3 rounded-full border border-gray-200">
                  Become a Contributor
                </button>
              </div>
            </div>

            <div className="rounded-xl p-6 bg-white shadow flex items-center justify-center">
              <svg width="280" height="200" viewBox="0 0 280 200">
                <rect width="100%" height="100%" rx="12" fill="#fff" />
                <g transform="translate(20,20)">
                  <circle cx="40" cy="40" r="28" fill="#ff9a3c" opacity="0.9" />
                  <circle
                    cx="120"
                    cy="40"
                    r="28"
                    fill="#13a44f"
                    opacity="0.9"
                  />
                  <rect
                    x="0"
                    y="90"
                    width="220"
                    height="70"
                    rx="10"
                    fill="#fff"
                    stroke="#f0f0f0"
                  />
                </g>
              </svg>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-16 bg-white border-t py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold">Ethnobyte Global LLP</div>
            <div className="text-xs text-gray-500 mt-1">
              © 2025 Ethnobyte Global LLP. Made in Tripura, India.
            </div>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 hover:text-gray-800">
              <FiInstagram />
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-800">
              <FiFacebook />
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-800">
              <FiTwitter />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
