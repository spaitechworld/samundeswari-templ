import { festivals } from "../data/festivals";

export default function FestivalCard() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {festivals.map((festival) => (
        <div
          key={festival.name}
          className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition"
        >
          <h2 className="text-2xl font-bold text-red-900">
            {festival.name}
          </h2>

          <p className="mt-4 text-gray-600">
            {festival.month}
          </p>
        </div>
      ))}
    </div>
  );
}