import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields");
      return;
    }

    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });

    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
  <section className="py-16">
    <h2 className="text-3xl font-semibold text-center mb-10">
      Contact
    </h2>

    <form
      onSubmit={handleSubmit}
      className="
        max-w-lg
        mx-auto
        bg-white
        dark:bg-gray-800
        p-6
        rounded-xl
        shadow-md
        flex
        flex-col
        gap-5
      "
    >
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={form.name}
        onChange={handleChange}
        className="
          border
          rounded-md
          px-4
          py-2.5
          text-base
          focus:outline-none
          focus:ring-2
          focus:ring-cyan-500
        "
      />

      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={form.email}
        onChange={handleChange}
        className="
          border
          rounded-md
          px-4
          py-2.5
          text-base
          focus:outline-none
          focus:ring-2
          focus:ring-cyan-500
        "
      />

      <textarea
        name="message"
        placeholder="Your Message"
        rows="4"
        value={form.message}
        onChange={handleChange}
        className="
          border
          rounded-md
          px-4
          py-2.5
          text-base
          resize-none
          focus:outline-none
          focus:ring-2
          focus:ring-cyan-500
        "
      />

      <button
        type="submit"
        className="
          bg-cyan-600
          text-white
          py-3
          rounded-md
          text-base
          font-medium
          hover:bg-cyan-700
          transition
        "
      >
        Send Message
      </button>

      {submitted && (
        <p className="text-green-600 text-center text-sm">
          Message sent successfully ✅
        </p>
      )}
    </form>
  </section>
);

}

export default Contact;
