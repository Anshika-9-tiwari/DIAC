"use client";

import Image from "next/image";
import { Star } from "lucide-react";

export default function CoursesSection() {
  const courses = [
    {
      title: "PLC & Automation",
      desc: "Hands-on training on PLC programming, ladder logic & automation systems.",
      img: "/plc_programming.jpeg",
      time: "3 Months",
      rating: 4.8,
    },
    {
      title: "SCADA & HMI",
      desc: "Learn SCADA systems, HMI design, and real-time industrial monitoring.",
      img: "/PLC_SCADA.jpeg",
      time: "2 Months",
      rating: 4.7,
    },
    {
      title: "Drives & Motors",
      desc: "Master industrial drives, motors, and motion control applications.",
      img: "/plc_programming.jpeg",
      time: "1.5 Months",
      rating: 4.6,
    },
    {
      title: "Process Instrumentation",
      desc: "Understand measurement instruments for flow, pressure & temperature.",
      img: "/PLC_SCADA.jpeg",
      time: "2.5 Months",
      rating: 4.9,
    },
    {
      title: "Industrial Networking",
      desc: "Learn protocols like Modbus, Profibus, and Ethernet/IP for PLCs.",
      img: "/plc_programming.jpeg",
      time: "2 Months",
      rating: 4.8,
    },
    {
      title: "Robotics & Smart Factory",
      desc: "Get trained in robotics, vision systems & Industry 4.0 solutions.",
      img: "/PLC_SCADA.jpeg",
      time: "4 Months",
      rating: 4.9,
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#262e54] mb-5">
          DIAC <span className="text-[#801717]">Top Courses</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[#801717] to-[#262e54] mx-auto mb-12 rounded-full"></div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg p-6 text-left transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="w-full h-40 relative mb-4">
                <Image
                  src={course.img}
                  alt={course.title}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-[#801717] mb-2">
                {course.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4">{course.desc}</p>

              {/* Time & Rating */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-[#262e54]">
                  ⏱ {course.time}
                </span>
                <span className="flex items-center text-sm font-medium text-yellow-500">
                  <Star className="w-4 h-4 fill-yellow-500 mr-1" />
                  {course.rating}
                </span>
              </div>

              {/* Button */}
              <button className="btn btn-sm w-full bg-[#801717] hover:bg-[#262e54] text-white rounded-lg">
                View Course
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
