"use client";

import { useState, useEffect, useContext } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { ThemeContext } from "../components/context/ThemeContext";

/* ---------- sample data (10 artists) ---------- */
const SAMPLE = [
  {
    id: 1,
    name: "Kanye West",
    loc: "Mumbai, India",
    fee: 18000,
    feeText: "18,000 - 40,000",
    cat: "Singer",
    img: "/west.webp",
  },
  {
    id: 2,
    name: "Ella Mclovin",
    loc: "Delhi, India",
    fee: 12000,
    feeText: "12,000 - 28,000",
    cat: "Dancer",
    img: "/Dancer.webp",
  },
  {
    id: 3,
    name: "DJ Khalid",
    loc: "Karnataka, India",
    fee: 30000,
    feeText: "30,000 - 70,000",
    cat: "DJ",
    img: "/partydj.webp",
  },
  {
    id: 4,
    name: "Bruno Mars",
    loc: "Uttarakhand, India",
    fee: 22000,
    feeText: "22,000 - 48,000",
    cat: "Singer",
    img: "/rapper.webp",
  },
  {
    id: 5,
    name: "Sana Iqbal",
    loc: "Goa, India",
    fee: 10000,
    feeText: "10,000 - 25,000",
    cat: "Singer",
    img: "/west.webp",
  },
  {
    id: 6,
    name: "Ravi Shankar",
    loc: "Pune, India",
    fee: 8000,
    feeText: "8,000 - 18,000",
    cat: "Speaker",
    img: "/rapper.webp",
  },
  {
    id: 7,
    name: "Maya Roy",
    loc: "Bengaluru, India",
    fee: 15000,
    feeText: "15,000 - 35,000",
    cat: "Dancer",
    img: "/Dancer.webp",
  },
  {
    id: 8,
    name: "Arjun Dev",
    loc: "Hyderabad, India",
    fee: 20000,
    feeText: "20,000 - 42,000",
    cat: "DJ",
    img: "/west.webp",
  },
  {
    id: 9,
    name: "Priya Das",
    loc: "Chennai, India",
    fee: 9000,
    feeText: "9,000 - 20,000",
    cat: "Singer",
    img: "/west.webp",
  },
  {
    id: 10,
    name: "Vikram Rao",
    loc: "Kochi, India",
    fee: 25000,
    feeText: "25,000 - 55,000",
    cat: "Speaker",
    img: "/west.webp",
  },
];

const IconDots = ({ className = "" }) => (
  <svg
    className={className}
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden
  >
    <circle cx="5" cy="12" r="1.6" fill="currentColor" />
    <circle cx="12" cy="12" r="1.6" fill="currentColor" />
    <circle cx="19" cy="12" r="1.6" fill="currentColor" />
  </svg>
);

export default function ArtistDashboard() {
  const { theme } = useContext(ThemeContext || { theme: "light" });

  const [artists] = useState(SAMPLE);
  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [form, setForm] = useState({
    category: "",
    location: "",
    priceMax: 100000,
  });
  const [applied, setApplied] = useState({
    category: "",
    location: "",
    priceMax: 100000,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [theme]);

  const applyFilters = () => {
    setApplied({ ...form });
    setFiltersOpen(false);
  };

  const filtered = artists.filter((a) => {
    const q = query.trim().toLowerCase();
    if (
      q &&
      !(
        a.name.toLowerCase().includes(q) ||
        a.cat.toLowerCase().includes(q) ||
        a.loc.toLowerCase().includes(q)
      )
    )
      return false;
    if (applied.category && applied.category !== a.cat) return false;
    if (
      applied.location &&
      !a.loc.toLowerCase().includes(applied.location.toLowerCase())
    )
      return false;
    if (a.fee > applied.priceMax) return false;
    return true;
  });

  const listVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-100 dark:from-slate-950 dark:via-gray-950 dark:to-zinc-950">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-indigo-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-br from-purple-400/15 to-pink-500/15 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute -bottom-40 right-1/3 w-72 h-72 bg-gradient-to-br from-emerald-400/20 to-teal-500/20 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      <main className="max-w-[1150px] mx-auto px-6 py-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-100 dark:border-blue-800/20 mb-4">
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-300" />
            <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
              Premium Artist Directory
            </span>
          </div>

          <h1 className="text-6xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-violet-700 dark:from-white dark:to-white">
            Artist Submissions
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Review and manage all incoming profiles
          </p>
        </div>

        {/* Search + controls */}
        <div className="bg-white/90 dark:bg-gray-900/70 rounded-3xl p-6 mb-6 border border-white/20 dark:border-gray-700/20 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1 h-14 relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search artists by name, category, or location..."
                className="w-full h-full pl-14 pr-4 rounded-2xl border border-gray-200/50 dark:border-gray-700/50 bg-white dark:bg-[#0b0f16] text-gray-900 dark:text-slate-200 placeholder-gray-500 dark:placeholder-gray-400 transition-shadow duration-200"
              />
            </div>

            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setFiltersOpen((s) => !s)}
                className={`h-14 px-5 rounded-2xl font-semibold flex items-center gap-2 ${
                  filtersOpen
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                    : "bg-white dark:bg-gray-800 border border-gray-200/50 dark:border-gray-700/50 text-gray-700 dark:text-gray-300"
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Advanced Filters
              </motion.button>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div className="px-3 py-2 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-100 dark:border-blue-800/20">
              <span className="text-sm font-bold text-blue-700 dark:text-blue-300">
                {filtered.length} artist{filtered.length !== 1 ? "s" : ""} found
              </span>
            </div>
            <div className="text-sm bg-white dark:bg-gray-800 px-3 py-2 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
              Sorted by <strong className="ml-1">Featured</strong>
            </div>
          </div>
        </div>

        {/* Filters panel */}
        <AnimatePresence>
          {filtersOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 overflow-hidden"
            >
              <div className="bg-white/90 dark:bg-gray-900/70 p-5 rounded-2xl border border-white/20 dark:border-gray-700/20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Category
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, category: e.target.value }))
                      }
                      className="mt-2 w-full rounded-xl px-3 py-2 bg-white dark:bg-[#0b0f16] border border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow"
                    >
                      <option value="">All categories</option>
                      <option>Singer</option>
                      <option>Dancer</option>
                      <option>DJ</option>
                      <option>Speaker</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Location
                    </label>
                    <input
                      value={form.location}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, location: e.target.value }))
                      }
                      placeholder="Type location..."
                      className="mt-2 w-full rounded-xl px-3 py-2 bg-white dark:bg-[#0b0f16] border border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-shadow"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Max Price
                    </label>
                    <div className="mt-2 flex items-center gap-4">
                      <input
                        type="range"
                        min="0"
                        max="100000"
                        step="1000"
                        value={form.priceMax}
                        onChange={(e) =>
                          setForm((s) => ({
                            ...s,
                            priceMax: Number(e.target.value),
                          }))
                        }
                        className="w-full"
                      />
                      <div className="whitespace-nowrap font-semibold text-green-600 dark:text-green-400">
                        ₹{form.priceMax.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex justify-end gap-3">
                  <button
                    onClick={() =>
                      setForm({ category: "", location: "", priceMax: 100000 })
                    }
                    className="px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-200/50 dark:border-gray-700/50"
                  >
                    Reset
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={applyFilters}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                  >
                    Apply
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- LARGE / TABULAR VIEW (lg+) --- */}
        <div className="hidden lg:block">
          <motion.div
            variants={listVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {filtered.map((a) => (
              <motion.div
                key={a.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/12 to-purple-500/12 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />

                  <div
                    className="flex items-stretch gap-6 rounded-2xl overflow-visible p-0 h-44"
                    style={{
                      background:
                        theme === "dark"
                          ? "linear-gradient(90deg, rgba(17,13,21,0.85), rgba(58,33,57,0.7))"
                          : "linear-gradient(90deg, rgba(255,255,255,0.98), rgba(245,245,250,0.98))",
                      boxShadow:
                        theme === "dark"
                          ? "0 6px 30px rgba(0,0,0,0.45)"
                          : "0 6px 30px rgba(15,23,42,0.06)",
                    }}
                  >
                    <div className="w-14 flex items-center justify-center">
                      <div className="text-xl font-semibold text-gray-600 dark:text-slate-200">
                        {a.id}
                      </div>
                    </div>

                    <div className="relative w-[160px] h-full flex-shrink-0">
                      <Image
                        src={a.img}
                        alt={a.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 p-6">
                      <div className="grid grid-cols-[1fr_auto_auto] items-center h-full gap-6">
                        <div className="flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-3">
                              <div className="text-2xl font-extrabold text-gray-900 dark:text-white">
                                {a.name}
                              </div>
                              <div className="px-3 py-1 bg-slate-900 text-white rounded-full text-sm font-medium dark:bg-[#0f1720]">
                                {a.cat}
                              </div>
                            </div>
                            <div className="text-sm text-gray-600 dark:text-slate-300 mt-1">
                              {a.loc}
                            </div>
                          </div>

                          <div className="mt-2">
                            <motion.button
                              whileHover={{ scale: 1.04 }}
                              whileTap={{ scale: 0.98 }}
                              className="w-[300px] max-w-full px-6 py-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-medium text-sm shadow-md"
                            >
                              Onboard Artist →
                            </motion.button>
                          </div>
                        </div>

                        <div>
                          <div className="w-[240px] p-3 rounded-2xl bg-white/6 dark:bg-white/5 backdrop-blur-sm border border-white/10 dark:border-white/5 h-full flex flex-col justify-between">
                            <div className="text-sm text-gray-500 dark:text-slate-400">
                              Fee Range
                            </div>
                            <div className="text-xl lg:text-2xl font-semibold text-green-600 dark:text-green-400 whitespace-nowrap">
                              {a.feeText}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col items-end justify-center gap-3">
                          <motion.button
                            whileHover={{ scale: 1.15, rotate: 15 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-10 h-10 rounded-full bg-slate-700 dark:bg-[#0f1720] flex items-center justify-center text-white hover:shadow-lg hover:shadow-purple-500/30 transition-shadow"
                            aria-label="Options"
                          >
                            <IconDots />
                          </motion.button>
                        </div>
                      </div>
                    </div>

                    <div className="w-6" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* --- COMPACT / CARD VIEW (mobile) --- */}
        <div className="block lg:hidden">
          <motion.div
            variants={listVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-4"
          >
            {filtered.map((a) => (
              <motion.div
                key={a.id}
                variants={itemVariants}
                whileHover={{ scale: 1.01, y: -2 }}
                transition={{ duration: 0.18 }}
              >
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <div
                    className="flex items-center gap-4 rounded-2xl p-4"
                    style={{
                      background:
                        theme === "dark"
                          ? "linear-gradient(180deg, rgba(17,13,21,0.85), rgba(34,24,34,0.7))"
                          : "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(248,249,250,0.98))",
                      boxShadow:
                        theme === "dark"
                          ? "0 6px 20px rgba(0,0,0,0.4)"
                          : "0 6px 18px rgba(15,23,42,0.06)",
                    }}
                  >
                    <div className="relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden">
                      <Image
                        src={a.img}
                        alt={a.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-lg font-bold text-gray-900 dark:text-white">
                            {a.name}
                          </div>
                          <div className="px-2 py-0.5 bg-slate-900 text-white rounded-full text-xs font-medium dark:bg-[#0f1720]">
                            {a.cat}
                          </div>
                        </div>

                        <div className="text-sm text-gray-500 dark:text-slate-400">
                          Fee Range
                        </div>
                      </div>

                      <div className="text-sm text-gray-600 dark:text-slate-300 mt-1">
                        {a.loc}
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.98 }}
                          className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-medium text-sm"
                        >
                          Onboard
                        </motion.button>

                        <div className="flex items-center gap-3">
                          <div className="text-lg font-semibold text-green-600 dark:text-green-400">
                            {a.feeText}
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.15, rotate: 15 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-8 h-8 rounded-full bg-slate-700 dark:bg-[#0f1720] flex items-center justify-center text-white hover:shadow-md hover:shadow-purple-500/30 transition-shadow"
                            aria-label="Options"
                          >
                            <IconDots />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
