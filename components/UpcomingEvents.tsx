const events = [
  {
    date: "15 Aug",
    title: "Aadi Festival",
  },
  {
    date: "01 Oct",
    title: "Navaratri",
  },
  {
    date: "20 Nov",
    title: "Karthigai Deepam",
  },
];

export default function UpcomingEvents() {
  return (
    <section className="py-20 bg-orange-50">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-red-900">
          Upcoming Events
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          {events.map((event) => (

            <div
              key={event.title}
              className="bg-white rounded-xl shadow-lg p-8"
            >

              <h3 className="text-red-900 text-3xl font-bold">
                {event.date}
              </h3>

              <p className="mt-4 text-xl">
                {event.title}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}