export default function GoogleMap() {
  return (
    <section className="bg-orange-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-red-900">
          Temple Location
        </h2>

        <p className="text-center mt-3 text-gray-600">
          Sree Samundeswari Amman Temple
          <br />
          Elavuvilai, Kanyakumari District - 629171
        </p>

        <div className="mt-10 rounded-2xl overflow-hidden shadow-xl">

          <iframe
            src="https://maps.google.com/maps?q=8.277766,77.214765&z=17&output=embed"
            width="100%"
            height="500"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
          />

        </div>

        <div className="text-center mt-8">

          <a
            href="https://www.google.com/maps?q=8.277766,77.214765"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-900 text-white px-8 py-4 rounded-lg hover:bg-red-700 transition"
          >
            📍 Get Directions
          </a>

        </div>

      </div>
    </section>
  );
}