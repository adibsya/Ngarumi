import React from "react";
import { motion } from "framer-motion";
import { fadeIn, textVariant, slideIn } from "../utils/motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="hero-pattern min-h-screen flex items-center pt-24 pb-10 md:pb-24 overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.div
              variants={fadeIn("up", 0.2)}
              className="inline-block px-4 py-2 bg-[#f5f1fe] text-[#673de6] rounded-full text-sm font-medium mb-6"
            >
              #1 Jasa Pembuatan Website Terpercaya
            </motion.div>
            <motion.h1
              variants={textVariant(0.3)}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              Wujudkan <span className="text-[#673de6]">Website Impian</span>{" "}
              untuk Bisnis Anda
            </motion.h1>
            <motion.p
              variants={fadeIn("up", 0.4)}
              className="text-lg text-gray-600 mb-8 leading-relaxed"
            >
              NgarumiSoft membantu bisnis Anda tampil profesional di dunia
              digital dengan solusi website modern, responsif, dan SEO-friendly
              yang meningkatkan konversi.
            </motion.p>
            <motion.div
              variants={fadeIn("up", 0.5)}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#kontak"
                className="btn-primary px-8 py-4 rounded-md font-semibold"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                Konsultasi Gratis
              </motion.a>
              <motion.a
                href="#layanan"
                className="btn-outline px-8 py-4 rounded-md font-semibold"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                Lihat Layanan
              </motion.a>
            </motion.div>

            <motion.div
              variants={fadeIn("up", 0.6)}
              className="flex flex-wrap gap-4 md:gap-6 mt-10"
            >
              {[
                { text: "99.9% Uptime" },
                { text: "Support 24/7" },
                { text: "100+ Klien Puas" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-[#673de6]">
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="ml-2 text-sm font-medium">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero Image Section - Desktop & Tablet */}
          <motion.div
            className="relative hidden md:block"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {/* Background gradients */}
            <motion.div
              variants={fadeIn("", 0.2)}
              className="absolute top-10 left-10 w-64 h-64 bg-[#673de6]/10 rounded-full filter blur-3xl"
            ></motion.div>
            <motion.div
              variants={fadeIn("", 0.3)}
              className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#00b090]/10 rounded-full filter blur-3xl"
            ></motion.div>

            {/* Hero image container with proper positioning */}
            <div className="relative z-10 mx-auto max-w-lg">
              {/* Top floating card */}
              <motion.div
                variants={slideIn("left", "tween", 0.4, 0.5)}
                className="absolute top-0 md:-top-16 lg:-top-16 -left-8 md:-left-16 lg:-left-16 bg-white p-4 rounded-lg shadow-lg z-20"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#f5f1fe] rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-[#673de6]"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M8 12L11 15L16 9"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Respon Cepat</div>
                    <div className="text-sm font-medium">1-3 hari kerja</div>
                  </div>
                </div>
              </motion.div>

              {/* Bottom floating card */}
              <motion.div
                variants={slideIn("right", "tween", 0.4, 0.5)}
                className="absolute -bottom-10 -right-8 md:-right-10 lg:-right-10 bg-white p-4 rounded-lg shadow-lg z-20"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#f5f1fe] rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-[#673de6]"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M19.5 12C19.5 13.3807 19.0731 14.7279 18.3171 15.8923C17.5611 17.0568 16.5 18.0054 15.25 18.6066C14 19.2077 12.6025 19.4342 11.2289 19.2612C9.85536 19.0881 8.57106 18.5249 7.54505 17.6424C6.51903 16.7599 5.80364 15.5994 5.49806 14.3099C5.19247 13.0204 5.30783 11.6686 5.82922 10.4494C6.3506 9.23022 7.25466 8.2059 8.41158 7.51677C9.56849 6.82764 10.9178 6.5 12.3 6.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Harga Mulai</div>
                    <div className="text-sm font-medium">Rp 999K</div>
                  </div>
                </div>
              </motion.div>

              {/* Main image */}
              <motion.div variants={fadeIn("left", 0.5)} className="relative">
                <motion.div
                  className="relative overflow-hidden rounded-lg shadow-xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                    alt="Website Development & Technology"
                    className="w-full h-auto rounded-lg"
                    style={{
                      transform:
                        "perspective(1000px) rotateY(-10deg) rotateX(5deg)",
                      transformOrigin: "center center",
                    }}
                    whileHover={{
                      rotateY: 0,
                      rotateX: 0,
                      transition: { duration: 0.6 },
                    }}
                    initial={{ opacity: 0.8 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Mobile version of the hero image */}
          <motion.div
            className="relative block md:hidden mt-8"
            variants={fadeIn("up", 0.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div className="relative mx-auto max-w-xs">
              <motion.img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                alt="Website Development & Technology"
                className="w-full rounded-lg shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              />

              <motion.div
                className="absolute top-0 -right-4 bg-white p-3 rounded-lg shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-[#f5f1fe] rounded-full flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-[#673de6]"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M8 12L11 15L16 9"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="text-xs">
                    <div className="text-gray-500 text-[10px]">
                      Respon Cepat
                    </div>
                    <div className="font-medium">1-3 hari</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
