export default function PoojaPage() {
  const poojas = [
    { time: "05:30 AM", name: "Temple Opening" },
    { time: "06:00 AM", name: "Morning Pooja" },
    { time: "12:00 PM", name: "Uchikala Pooja" },
    { time: "06:30 PM", name: "Evening Deeparadhana" },
    { time: "08:00 PM", name: "Temple Closing" },
  ];

  return (
    <main className="max-w-6xl mx-auto py-20 px-6">
      <h1 className="text-5xl font-bold text-center text-red-900">
        Daily Pooja Timings
      </h1>

      <div className="mt-12 overflow-hidden rounded-xl shadow-lg">
        <table className="w-full">
          <thead className="bg-red-900 text-white">
            <tr>
              <th className="p-4 text-left">Time</th>
              <th className="p-4 text-left">Pooja</th>
            </tr>
          </thead>

          <tbody>
            {poojas.map((pooja) => (
              <tr
                key={pooja.time}
                className="border-b hover:bg-orange-50"
              >
                <td className="p-4">{pooja.time}</td>
                <td className="p-4">{pooja.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}