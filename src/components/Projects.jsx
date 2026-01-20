import { motion } from "framer-motion";
import project1 from "../assets/images/project1.jpg";

function Projects() {
  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold mb-8 text-center">Project</h2>

      <motion.div
        className="flex gap-6 items-start"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {/* IMAGE — SIZE UNCHANGED */}
        <div
          style={{
            width: "520px",
            height: "300px",
            overflow: "hidden",
            borderRadius: "14px",
            flexShrink: 0,
          }}
        >
          <img
            src={project1}
            alt="Recipe Finder"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              display: "block",
            }}
          />
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2">
            Recipe Finder Web App
          </h3>

          <p className="text-gray-600 max-w-md mb-3">
            <h3 className="text-xl font-semibold mb-2">
  Recipe Finder Web App
</h3>

<p className="text-gray-600">
  Built a responsive recipe search application using React, featuring
  category-based filtering, reusable components, and a clean,
  user-friendly interface.
</p>

          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default Projects;
