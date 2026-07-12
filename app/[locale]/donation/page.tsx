export default function DonationPage() {
  return (
    <main className="max-w-5xl mx-auto py-20 px-6">

      <h1 className="text-5xl text-center font-bold text-red-900">
        Temple Donation
      </h1>

      <div className="bg-white rounded-2xl shadow-xl mt-14 p-10 text-center">

        <div className="w-72 h-72 bg-gray-200 rounded-xl mx-auto flex items-center justify-center">
          QR Code
        </div>

        <p className="mt-8 text-lg">
          Scan the QR code to donate.
        </p>

        <p className="mt-4 text-gray-500">
          (You can replace this placeholder with your temple's QR code later.)
        </p>

      </div>

    </main>
  );
}