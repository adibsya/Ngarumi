import React from "react";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer, iconHover } from "../utils/motion";

const Technologies = () => {
  const technologies = [
    "WordPress",
    "Laravel",
    "React.js",
    "Vue.js",
    "Node.js",
    "PHP",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "Tailwind CSS",
    "Bootstrap",
    "RESTful API",
    "GraphQL",
    "Docker",
    "AWS",
    "Google Cloud",
  ];

  return (
    <section className="py-24">
      <motion.div
        className="container mx-auto px-6"
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div
          className="max-w-3xl mx-auto text-center mb-12"
          variants={fadeIn("up", 0.1)}
        >
          <motion.span
            className="section-heading text-[#673de6] uppercase font-bold tracking-wider text-sm"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Teknologi Modern
          </motion.span>
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4"
            variants={fadeIn("up", 0.2)}
          >
            Dibangun dengan{" "}
            <span className="text-[#673de6]">Stack Terkini</span>
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600"
            variants={fadeIn("up", 0.3)}
          >
            Kami menggunakan tools dan framework terbaik untuk memastikan
            website Anda optimal, aman, dan cepat
          </motion.p>
        </motion.div>

        <motion.div
          className="bg-[#f9f7fe] rounded-2xl p-10 mb-8"
          variants={fadeIn("up", 0.4)}
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="flex flex-wrap justify-center gap-3"
            variants={staggerContainer(0.05, 0.02)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {technologies.map((tech, index) => (
              <motion.span
                key={index}
                className="tech-badge"
                variants={fadeIn("up", index * 0.02)}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "#673de6",
                  color: "white",
                }}
                transition={{ duration: 0.2 }}
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8 mt-12"
          variants={staggerContainer(0.2, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div className="text-center" variants={fadeIn("up", 0.1)}>
            <motion.div
              className="w-20 h-20 mx-auto mb-4 gradient-primary rounded-xl flex items-center justify-center"
              initial="rest"
              whileHover="hover"
              variants={iconHover}
            >
              <motion.svg
                className="w-10 h-10 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                whileHover={{ rotate: 5 }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </motion.svg>
            </motion.div>
            <motion.h3
              className="text-lg font-bold mb-2"
              variants={fadeIn("up", 0.2)}
            >
              Performa Tinggi
            </motion.h3>
            <motion.p className="text-gray-600" variants={fadeIn("up", 0.3)}>
              Website cepat dengan optimasi dan kompresi terbaik
            </motion.p>
          </motion.div>

          <motion.div className="text-center" variants={fadeIn("up", 0.3)}>
            <motion.div
              className="w-20 h-20 mx-auto mb-4 gradient-secondary rounded-xl flex items-center justify-center"
              initial="rest"
              whileHover="hover"
              variants={iconHover}
            >
              <motion.svg
                className="w-10 h-10 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                whileHover={{ rotate: 5 }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </motion.svg>
            </motion.div>
            <motion.h3
              className="text-lg font-bold mb-2"
              variants={fadeIn("up", 0.4)}
            >
              Keamanan Terjamin
            </motion.h3>
            <motion.p className="text-gray-600" variants={fadeIn("up", 0.5)}>
              Proteksi dari serangan dan kerentanan web
            </motion.p>
          </motion.div>

          <motion.div className="text-center" variants={fadeIn("up", 0.5)}>
            <motion.div
              className="w-20 h-20 mx-auto mb-4 gradient-accent rounded-xl flex items-center justify-center"
              initial="rest"
              whileHover="hover"
              variants={iconHover}
            >
              <motion.svg
                className="w-10 h-10 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                whileHover={{ rotate: 5 }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </motion.svg>
            </motion.div>
            <motion.h3
              className="text-lg font-bold mb-2"
              variants={fadeIn("up", 0.6)}
            >
              SEO Optimized
            </motion.h3>
            <motion.p className="text-gray-600" variants={fadeIn("up", 0.7)}>
              Dioptimalkan untuk peringkat terbaik di mesin pencari
            </motion.p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Technologies;
