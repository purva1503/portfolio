import { motion } from "framer-motion";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Tailwind CSS",
];

export default function Skills() {
  return (
    <section className="py-20 bg-white">
      {/* Heading */}
      <motion.h2
        className="text-3xl font-bold text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
      >
        Skills
      </motion.h2>

      {/* Accent line */}
      <motion.div
        className="w-20 h-1 bg-cyan-500 mx-auto mt-3 rounded-full"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
      />

      {/* Subtext */}
      <p className="text-center text-gray-600 mt-4 mb-12 max-w-xl mx-auto">
        Technologies I use to build modern, responsive web applications
      </p>

      {/* Skills grid */}
      <div className="max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-6 px-6">
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            className="
              border rounded-xl
              py-4 text-center
              font-medium
              text-gray-700
              bg-white
              cursor-default
            "
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.12, duration: 0.35 }}
            viewport={{ once: true }}
            whileHover={{
              y: -6,
              boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
            }}
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
