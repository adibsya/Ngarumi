import React from "react";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "../utils/motion";

const Pricing = () => {
  const pricingPlans = [
    {
      name: "Starter",
      price: "1.499K",
      period: "one-time payment",
      description: "Solusi dasar untuk bisnis kecil dan personal",
      features: [
        "1 Landing Page",
        "Desain Responsif",
        "Domain .com (1 tahun)",
        "Hosting Shared (1 tahun)",
        "Support 7 hari",
        "Revisi 1x",
      ],
      popular: false,
      badge: "",
      btnClass: "btn-outline-primary",
    },
    {
      name: "Business",
      price: "2.999K",
      period: "one-time payment",
      description: "Pilihan terbaik untuk usaha berkembang",
      features: [
        "Website 5 halaman",
        "Desain Premium Responsif",
        "Domain .com (1 tahun)",
        "Hosting SSD (1 tahun)",
        "Optimasi SEO Dasar",
        "Support 30 hari",
        "Revisi 3x",
        "Google Analytics",
      ],
      popular: true,
      badge: "TERLARIS",
      btnClass: "btn-primary",
    },
    {
      name: "Enterprise",
      price: "5.999K+",
      period: "one-time payment",
      description: "Solusi lengkap untuk perusahaan besar",
      features: [
        "Website Unlimited Page",
        "Desain Custom Premium",
        "Domain .com (1 tahun)",
        "Hosting VPS (1 tahun)",
        "Full SEO Optimization",
        "Support 90 hari",
        "Revisi 5x",
        "Social Media Integration",
        "Google Analytics",
        "Custom Features",
      ],
      popular: false,
      badge: "",
      btnClass: "btn-outline-primary",
    },
  ];

  return (
    <section id="harga" className="py-20 bg-linear-to-b from-white to-slate-50">
      <motion.div
        className="container mx-auto px-4 md:px-6"
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div className="text-center mb-12" variants={fadeIn("up", 0.1)}>
          <motion.span
            className="badge-purple mb-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Investasi
          </motion.span>
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4 text-slate-800"
            variants={fadeIn("up", 0.2)}
          >
            Pilih <span className="text-primary">Paket</span> Anda
          </motion.h2>
          <motion.p
            className="text-slate-600 md:text-lg max-w-2xl mx-auto"
            variants={fadeIn("up", 0.3)}
          >
            Investasi tepat untuk kehadiran online bisnis Anda dengan paket yang
            sesuai kebutuhan
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto"
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              className={`pricing-card bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden ${
                plan.popular
                  ? "border-2 border-primary transform scale-[1.02]"
                  : "border border-slate-100"
              }`}
              variants={fadeIn("up", 0.1 * (index + 1))}
              whileHover={{
                y: -10,
                boxShadow:
                  "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                transition: { duration: 0.3 },
              }}
            >
              {plan.badge && (
                <motion.div
                  className="bg-primary text-white text-xs font-semibold text-center py-1.5"
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  {plan.badge}
                </motion.div>
              )}

              <div className="p-6 pb-0">
                <motion.h3
                  className="text-xl font-bold mb-1 text-slate-800"
                  variants={fadeIn("up", 0.2 + 0.1 * index)}
                >
                  {plan.name}
                </motion.h3>
                <motion.p
                  className="text-slate-500 text-sm mb-4"
                  variants={fadeIn("up", 0.3 + 0.1 * index)}
                >
                  {plan.description}
                </motion.p>
                <motion.div
                  className="mb-6 flex items-baseline"
                  variants={fadeIn("up", 0.4 + 0.1 * index)}
                >
                  <motion.span
                    className="text-3xl md:text-4xl font-bold text-primary"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    Rp {plan.price}
                  </motion.span>
                  <span className="text-slate-500 text-xs ml-2">
                    {plan.period}
                  </span>
                </motion.div>
              </div>

              <div className="p-6 pt-0">
                <motion.ul
                  className="mb-8 space-y-3"
                  variants={staggerContainer(0.05, 0.1)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                >
                  {plan.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      className="flex items-start"
                      variants={fadeIn("left", 0.05 * i)}
                    >
                      <motion.img
                        src="/icons/check-circle.svg"
                        alt="Check"
                        className="w-5 h-5 mt-0.5 mr-3 shrink-0"
                        whileHover={{ scale: 1.2, rotate: 5 }}
                        transition={{ duration: 0.2 }}
                      />
                      <span className="text-slate-700 text-sm">{feature}</span>
                    </motion.li>
                  ))}
                </motion.ul>
                <motion.a
                  href="#kontak"
                  className={`block text-center py-3 px-6 rounded-lg font-medium ${plan.btnClass} w-full`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  Pilih Paket
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-14 text-center"
          variants={fadeIn("up", 0.5)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.p
            className="mb-4 text-slate-600"
            variants={fadeIn("up", 0.6)}
          >
            Butuh solusi yang lebih kustom?
          </motion.p>
          <motion.a
            href="#kontak"
            className="inline-flex items-center font-medium text-primary hover:underline"
            variants={fadeIn("up", 0.7)}
            whileHover={{ scale: 1.05, x: 5 }}
            transition={{ duration: 0.2 }}
          >
            Hubungi kami untuk paket khusus
            <motion.svg
              className="w-4 h-4 ml-1"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
              animate={{ x: [0, 5, 0] }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 1.5,
                ease: "easeInOut",
              }}
            >
              <path
                fillRule="evenodd"
                d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              ></path>
            </motion.svg>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Pricing;
