"use client";

export default function HighlightsSection() {
  const stats = [
    { title: "Best Manpower & Services", value: "Reliable & Skilled" },
    { title: "Trained Students", value: "3 Lakh+" },
    { title: "Success Ratio", value: "99%" },
    { title: "Global Clients", value: "50+" },
    { title: "Years of Experience", value: "20+" },
    { title: "Job Assistance", value: "100%" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#262e54]">
          Why <span className="text-[#801717]">Choose DIAC</span>
        </h2>
         <div className="w-24 h-1 bg-gradient-to-r from-[#801717] to-[#262e54] mx-auto mt-4 rounded-full"></div>
        <div className="mt-15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold text-[#801717] mb-2">
                {item.title}
              </h3>
              <p className="text-2xl font-bold text-[#262e54]">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
