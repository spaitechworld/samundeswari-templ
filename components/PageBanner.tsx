"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaHome, FaChevronRight } from "react-icons/fa";
import { GiLotus } from "react-icons/gi";
import { Link } from "@/i18n/navigation";

interface Props {
  title: string;
  subtitle: string;
}

export default function PageBanner({
  title,
  subtitle,
}: Props) {
  return (
    <section className="relative h-87.5 md:h-105 overflow-hidden">

      {/* Background Image */}
      <Image
        src="/images/hero/ammanpic.jpeg"
        alt="Temple Banner"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-center items-center text-center px-6 text-white"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <GiLotus className="text-yellow-300 text-6xl mb-4 animate-pulse" />

        <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg">
          {title}
        </h1>

        <p className="mt-4 text-lg md:text-2xl text-yellow-100">
          {subtitle}
        </p>

        {/* Breadcrumb */}
        <div className="mt-8 flex items-center gap-2 text-yellow-200 text-sm md:text-base">
          <Link href="/" className="flex items-center hover:text-white">
            <FaHome className="mr-1" />
            Home
          </Link>

          <FaChevronRight />

          <span className="font-semibold text-white">
            {title}
          </span>
        </div>
      </motion.div>
    </section>
  );
}