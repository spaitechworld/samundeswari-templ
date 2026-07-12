interface Props {
  title: string;
  children: React.ReactNode;
}

export default function InfoCard({
  title,
  children,
}: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition">
      <h2 className="text-3xl font-bold text-red-900 mb-5">
        {title}
      </h2>

      <div className="text-gray-700 leading-8">
        {children}
      </div>
    </div>
  );
}