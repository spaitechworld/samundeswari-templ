import Marquee from "react-fast-marquee";

export default function Footer() {
  return (
    <footer className="bg-red-950 text-white py-8 mt-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-yellow-300">
          🛕 Sree Samundeswari Amman Temple
        </h2>

        <p className="mt-3 text-gray-200">
          Elavuvilai, Kanyakumari District - 629171
        </p>

        <p className="mt-5 text-yellow-300 font-medium">
          📞 Phone: Coming Soon
        </p>

        <p className="text-yellow-300">
          📧 Email: Coming Soon
        </p>

        <p className="mt-8 text-sm text-gray-400">
          © 2026 All Rights Reserved
        </p>

        {/* Attractive Marquee */}
        <div className="mt-8 overflow-hidden rounded-xl border border-yellow-400/40 bg-linear-to-r from-yellow-500/20 via-red-900/40 to-yellow-500/20 shadow-2xl">
          <Marquee
            direction="left"
            speed={50}
            pauseOnHover
            gradient={false}
          >
            <div className="flex items-center gap-16 py-3 text-base font-semibold whitespace-nowrap">
              <span className="text-yellow-300">
                🛕 Welcome to Sree Samundeswari Amman Temple
              </span>

              <span className="text-white">
                ✨ Designed & Developed by{"  ....pradeep.s.. "}
                <span className="font-bold text-yellow-400">
                  SPAI Tech World
                </span>
              </span>

              <a
  href="mailto:spaitechworld@gmail.com"
  className="rounded-full bg-green-600/20 px-4 py-1 text-green-300 hover:bg-green-600/30 hover:text-white transition-all duration-300"
>
  📩 spaitechworld@gmail.com
</a>

    <p>to know more about us visit</p>

              <span className="text-cyan-300">
                🌐 Temple Websites • Business Websites • Portfolio Websites •
                School Websites • E-Commerce
              </span>

              <span className="font-bold text-orange-300">
                🚀 Fast • Responsive • SEO Friendly • Modern Design
              </span>
            </div>
          </Marquee>
        </div>
      </div>
    </footer>
  );
}