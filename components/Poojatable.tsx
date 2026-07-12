import { poojaTimings } from "../data/pooja";

export default function PoojaTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-300 rounded-lg">
        <thead className="bg-red-900 text-white">
          <tr>
            <th className="p-4">Pooja</th>
            <th className="p-4">Time</th>
          </tr>
        </thead>

        <tbody>
          {poojaTimings.map((item) => (
            <tr key={item.name} className="border-t">
              <td className="p-4">{item.name}</td>
              <td className="p-4">{item.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}