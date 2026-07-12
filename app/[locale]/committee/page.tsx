const members = [
  {
    name: "President",
    person: "Coming Soon",
  },
  {
    name: "Secretary",
    person: "Coming Soon",
  },
  {
    name: "Treasurer",
    person: "Coming Soon",
  },
];

export default function CommitteePage() {
  return (
    <main className="max-w-7xl mx-auto py-20 px-6">

      <h1 className="text-5xl font-bold text-center text-red-900">
        Temple Committee
      </h1>

      <div className="grid md:grid-cols-3 gap-8 mt-14">

        {members.map((member) => (

          <div
            key={member.name}
            className="bg-white rounded-xl shadow-lg p-8 text-center"
          >
            <div className="w-28 h-28 rounded-full bg-orange-100 mx-auto mb-6"></div>

            <h2 className="text-2xl font-bold">
              {member.person}
            </h2>

            <p className="text-red-900 mt-2">
              {member.name}
            </p>

          </div>

        ))}

      </div>

    </main>
  );
}