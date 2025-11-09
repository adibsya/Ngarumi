import React from "react";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer, cardHover } from "../utils/motion";

const Process = () => {
  const processSteps = [
    {
      icon: "/icons/consultation.svg",
      title: "Konsultasi & Analisis",
      description:
        "Memahami kebutuhan dan tujuan website Anda untuk hasil yang sesuai harapan",
      step: "01",
    },
    {
      icon: "/icons/design.svg",
      title: "Desain UI/UX",
      description:
        "Rancangan visual dan pengalaman pengguna yang menarik sesuai brand Anda",
      step: "02",
    },
    {
      icon: "/icons/development.svg",
      title: "Pengembangan",
      description:
        "Implementasi kode dan fitur dengan teknologi modern dan terbaik",
      step: "03",
    },
    {
      icon: "/icons/launch.svg",
      title: "Peluncuran & Support",
      description:
        "Publikasi website dan dukungan teknis berkelanjutan untuk bisnis Anda",
      step: "04",
    },
  ];

  return (
    <section id="proses" className="py-20 bg-white">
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
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            Proses Kerja
          </motion.span>
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4 text-slate-800"
            variants={fadeIn("up", 0.2)}
          >
            Bagaimana Kami <span className="text-primary">Bekerja</span>
          </motion.h2>
          <motion.p
            className="text-slate-600 md:text-lg max-w-2xl mx-auto"
            variants={fadeIn("up", 0.3)}
          >
            Pendekatan sistematis dan terstruktur untuk memastikan hasil yang
            memuaskan dan sesuai dengan kebutuhan bisnis Anda
          </motion.p>
        </motion.div>

        <motion.div
          className="relative mt-16 max-w-5xl mx-auto"
          variants={fadeIn("up", 0.4)}
        >
          <div className="hidden md:block">
            <motion.img
              src="/patterns/process-line.svg"
              alt="Process Line"
              className="w-full absolute top-24"
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              viewport={{ once: true }}
            />
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer(0.1, 0.2)}
          >
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                className="process-card bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex flex-col items-start relative"
                variants={fadeIn("up", 0.1 * (index + 1))}
                initial="rest"
                whileHover="hover"
                custom={cardHover}
              >
                <motion.span
                  className="text-xs font-semibold text-primary uppercase tracking-wider mb-4 absolute right-5 top-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                >
                  {step.step}
                </motion.span>

                <motion.img
                  src={step.icon}
                  alt={step.title}
                  className="mb-5 w-12 h-12"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                />

                <motion.h3
                  className="text-xl font-bold mb-3 text-slate-800"
                  variants={fadeIn("up", 0.3 + 0.1 * index)}
                >
                  {step.title}
                </motion.h3>
                <motion.p
                  className="text-slate-600"
                  variants={fadeIn("up", 0.4 + 0.1 * index)}
                >
                  {step.description}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="text-center mt-16"
          variants={fadeIn("up", 0.5)}
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="btn-outline-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            Konsultasi Gratis
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Process;
