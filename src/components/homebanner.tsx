'use client';

import { useState } from "react";
import { motion } from "framer-motion";

export default function HomeBanner() {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    email: "",
    course: "",
    contact: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormData({ name: "", address: "", email: "", course: "", contact: "" });
    // For now, just log the form data
    console.log("Form Data:", formData);
  };

  return (
    <section
      className="py-16"
      style={{
        background: "linear-gradient(135deg, #262e54 40%, #801717 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-15 items-center">
        
        {/* Left Column: Title + Description */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-6 text-white"
        >
          <h1 className="text-4xl md:text-5xl font-bold">
            Welcome to DIAC
          </h1>
          <p className="text-lg opacity-90">
            Empowering industries with advanced automation training and solutions. 
            Join our professional courses to upgrade your skills and shape the future.
          </p>
        </motion.div>

        {/* Right Column: Form */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white shadow-2xl rounded-2xl p-8 border"
        >
          <h2 className="text-2xl font-semibold mb-6" style={{ color: "#262e54" }}>
            Get in Touch
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="input input-bordered w-full"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="input input-bordered w-full"
              required
            />

             <input
              type="tel"
              name="contact"
              placeholder="Contact Number"
              value={formData.contact}
              onChange={handleChange}
              className="input input-bordered w-full"
              required
            />

            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              className="input input-bordered w-full"
              required
            />

            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="select select-bordered w-full"
              required
            >
              <option value="" disabled>Select a Course</option>
              <option value="PLC Training">PLC Training</option>
              <option value="Industrial Automation">Industrial Automation</option>
              <option value="Drives & Motors">Drives & Motors</option>
              <option value="Summer/Winter Training">Summer/Winter Training</option>
              <option value="Servo and Motors">Servo and Motors</option>
              <option value="SCADA & HMI">SCADA & HMI</option>
            </select>

            <button
              type="submit"
              className="btn w-full text-white border-0"
              style={{ backgroundColor: "#801717" }}
            >
              Submit
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
