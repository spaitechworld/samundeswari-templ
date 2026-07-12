"use client";

import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative h-screen overflow-hidden">
      <Image
        src="/images/hero/ammanpic.jpeg"
        alt="Temple"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="text-center text-white px-6"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-6xl md:text-7xl font-bold">
            {t("title")}
          </h1>

          <h2 className="text-4xl mt-4">
            {t("subtitle")}
          </h2>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <Link
              href="/about"
              className="bg-yellow-500 hover:bg-yellow-400 px-8 py-4 rounded-lg text-black font-bold"
            >
              About Temple
            </Link>

            <Link
              href="/donation"
              className="border-2 border-white px-8 py-4 rounded-lg hover:bg-white hover:text-black"
            >
              Donate
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}