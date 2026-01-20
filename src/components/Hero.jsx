import { motion } from "framer-motion";
import profile from "../assets/images/profile.jpg";

function Hero() {
  return (
    <section className="py-16">
      <div className="flex flex-col-reverse md:flex-row gap-8 items-start md:items-center">

        {/* TEXT */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm text-cyan-600 mb-2">HELLO, I'M</p>

          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Purva <span className="text-cyan-600">Gawade</span>
          </h1>

          <p className="font-medium mb-3">
           Web Developer Intern focused on React and modern UI development

          </p>

          <p className="text-gray-600 max-w-md">
            MCA student specializing in web development with hands-on experience
            building responsive and user-friendly web applications.
          </p>
        </motion.div>

        {/* IMAGE — SIZE NOT CHANGED */}
        <motion.div
          style={{
            width: "400px",
            height: "400px",
            overflow: "hidden",
            borderRadius: "12px",
            flexShrink: 0,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <img
            src={profile}
            alt="Profile"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
