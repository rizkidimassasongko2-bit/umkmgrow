import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LandingJasaUMKM() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-slate-50 text-slate-800">

      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-xl text-emerald-700">UMKMGrow</h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 text-sm font-medium">
            <li><a href="#tentang" className="hover:text-emerald-600">Tentang</a></li>
            <li><a href="#cara-kerja" className="hover:text-emerald-600">Alur Kerja</a></li>
            <li><a href="#layanan" className="hover:text-emerald-600">Layanan</a></li>
            <li><a href="#kontak" className="hover:text-emerald-600">Kontak</a></li>
          </ul>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1"
            onClick={() => setOpen(!open)}
          >
            <span className="w-6 h-0.5 bg-emerald-700"></span>
            <span className="w-6 h-0.5 bg-emerald-700"></span>
            <span className="w-6 h-0.5 bg-emerald-700"></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-white border-t"
            >
              <ul className="flex flex-col px-6 py-4 gap-4 text-sm font-medium">
                {[
                  ["Tentang", "#tentang"],
                  ["Alur Kerja", "#cara-kerja"],
                  ["Layanan", "#layanan"],
                  ["Kontak", "#kontak"],
                ].map(([label, link]) => (
                  <li key={label}>
                    <a
                      href={link}
                      onClick={() => setOpen(false)}
                      className="block py-2 hover:text-emerald-600"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ================= HERO ================= */}
      <section className="min-h-screen flex items-center bg-gradient-to-br from-emerald-700 via-teal-600 to-cyan-600 text-white pt-28">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Jasa Promosi UMKM  
              <span className="block text-emerald-200">
                Dirancang untuk Tumbuh Nyata
              </span>
            </h2>
            <p className="mt-6 text-lg text-emerald-100">
              Bukan sekadar posting. Kami membantu UMKM membangun promosi digital
              yang rapi, konsisten, dan relevan dengan target pasar.
            </p>
            <a
              href="#kontak"
              className="inline-block mt-8 px-8 py-3 bg-white text-emerald-700 font-semibold rounded-lg shadow hover:scale-105 transition"
            >
              Konsultasi Gratis
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/10 backdrop-blur rounded-2xl p-8"
          >
            <p className="text-sm uppercase tracking-wide text-emerald-200">
              Realita UMKM di Digital
            </p>
            <ul className="mt-4 space-y-3 text-emerald-100">
              <li>• Sudah promosi tapi sepi respon</li>
              <li>• Tidak konsisten membuat konten</li>
              <li>• Bingung target pasar</li>
              <li>• Tidak tahu apa yang efektif</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* ================= TENTANG ================= */}
      <section id="tentang" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold"
          >
            Promosi UMKM Butuh Arah yang Jelas
          </motion.h3>
          <p className="mt-6 text-slate-600">
            Banyak UMKM masuk ke dunia digital tanpa perencanaan yang matang.
            Akibatnya, promosi dilakukan secara acak dan tidak berdampak.
            UMKMGrow hadir untuk membantu UMKM membangun promosi yang terstruktur
            namun tetap realistis sesuai kapasitas usaha.
          </p>
        </div>
      </section>

      {/* ================= ALUR KERJA ================= */}
      <section id="cara-kerja" className="py-20 bg-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-16">
            Alur Pendampingan UMKM
          </h3>

          <div className="relative border-l-2 border-emerald-500 pl-10 space-y-12">
            {[
              ["Memahami Usaha", "Menggali produk, pasar, dan kondisi promosi UMKM saat ini."],
              ["Menentukan Arah", "Merancang konsep promosi dan gaya komunikasi yang tepat."],
              ["Menjalankan Promosi", "Konten dijalankan secara konsisten dan terukur."],
              ["Menyempurnakan", "Melihat respon pasar dan memperkuat yang efektif."]
            ].map(([title, desc], i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                <span className="absolute -left-[54px] top-1 w-6 h-6 bg-emerald-600 rounded-full"></span>
                <h4 className="font-semibold text-lg">{title}</h4>
                <p className="text-slate-600 mt-2">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LAYANAN ================= */}
      <section id="layanan" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center">Fokus Layanan Kami</h3>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {[
              "Branding & Identitas Digital UMKM",
              "Pengelolaan Konten Media Sosial",
              "Pendampingan Kampanye Promosi"
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="border rounded-xl p-6 hover:shadow-lg transition"
              >
                <h4 className="font-semibold text-lg">{service}</h4>
                <p className="mt-3 text-sm text-slate-600">
                  Dirancang untuk membantu UMKM tampil lebih profesional
                  dan dipercaya oleh calon pelanggan.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="kontak" className="py-20 bg-emerald-700 text-white">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center">
            Konsultasi Promosi UMKM
          </h3>
          <p className="mt-4 text-center text-emerald-100">
            Ceritakan usaha Anda. Kami bantu arahkan promosinya.
          </p>

          <form className="mt-10 bg-white text-slate-800 rounded-2xl p-8 shadow-lg space-y-6">
            <input
              type="text"
              placeholder="Nama Anda"
              className="w-full px-4 py-3 border rounded-lg"
            />
            <input
              type="tel"
              placeholder="Nomor WhatsApp"
              className="w-full px-4 py-3 border rounded-lg"
            />
            <textarea
              rows="4"
              placeholder="Ceritakan singkat usaha Anda"
              className="w-full px-4 py-3 border rounded-lg"
            />
            <button className="w-full py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition">
              Kirim Pesan
            </button>
          </form>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-6 text-center text-sm text-slate-500 bg-slate-100">
        © 2026 UMKMGrow — Jasa Promosi UMKM
      </footer>

    </div>
  );
}
