import { FaUsers, FaCalendarAlt, FaPrayingHands, FaLandmark } from "react-icons/fa";

export default function TemplesStats() {
  const stats = [
    { icon: <FaLandmark />, value: "100+", label: "Years" },
    { icon: <FaUsers />, value: "5000+", label: "Devotees" },
    { icon: <FaCalendarAlt />, value: "25+", label: "Festivals" },
    { icon: <FaPrayingHands />, value: "365", label: "Poojas / Year" },
  ];

  return (
    <section className="bg-red-900 text-white py-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 px-6">

        {stats.map((item) => (
          <div
            key={item.label}
            className="text-center"
          >
            <div className="text-5xl text-yellow-300 flex justify-center mb-4">
              {item.icon}
            </div>

            <h2 className="text-4xl font-bold">
              {item.value}
            </h2>

            <p className="mt-2">
              {item.label}
            </p>

          </div>
        ))}

      </div>
    </section>
  );
}