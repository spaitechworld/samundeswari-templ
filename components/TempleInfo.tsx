export default function TempleInfo() {
  return (
    <section className="bg-orange-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-red-900">
          Temple Information
        </h2>

        <p className="text-center mt-4 text-gray-600">
          Important information about our temple
        </p>

        <div className="grid md:grid-cols-4 gap-8 mt-14">

          <div className="bg-white p-8 rounded-xl shadow-lg text-center">
            <h3 className="text-red-900 font-bold text-xl">📍 Location</h3>
            <p className="mt-3">Elavuvilai</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg text-center">
            <h3 className="text-red-900 font-bold text-xl">🛕 Main Deity</h3>
            <p className="mt-3">Samundeswari Amman</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg text-center">
            <h3 className="text-red-900 font-bold text-xl">🕉 Daily Pooja</h3>
            <p className="mt-3">Morning & Evening</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg text-center">
            <h3 className="text-red-900 font-bold text-xl">🎉 Festival</h3>
            <p className="mt-3">Annual Temple Festival</p>
          </div>

        </div>

      </div>
    </section>
  );
}