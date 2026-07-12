const festivals = [
  "Tamil New Year",
  "Aadi Festival",
  "Navaratri",
  "Deepavali",
  "Karthigai Deepam",
  "Annual Temple Festival",
];

export default function FestivalsPage() {
  return (
    <main className="max-w-7xl mx-auto py-20 px-6">

      <h1 className="text-5xl font-bold text-center text-red-900">
        Temple Festivals
      </h1>

      <div className="grid md:grid-cols-3 gap-8 mt-14">

        {festivals.map((festival) => (

          <div
            key={festival}
            className="bg-white rounded-xl shadow-xl p-8 hover:-translate-y-2 transition"
          >
            <h2 className="text-2xl font-bold text-red-900">
              {festival}
            </h2>

            <p className="mt-4 text-gray-600">
              Festival details will be updated soon.
            </p>

          </div>

        ))}

      </div>

    </main>
  );
}