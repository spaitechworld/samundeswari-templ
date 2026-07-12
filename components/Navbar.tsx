"use client";
import MobileMenu from "./MobileMenu";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { FaPlaceOfWorship } from "react-icons/fa";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("navbar");

  const links = [
    { name: t("home"), href: "/" },
    { name: t("about"), href: "/about" },
    { name: t("history"), href: "/history" },
    { name: t("deity"), href: "/deity" },
    { name: t("pooja"), href: "/pooja" },
    { name: t("festivals"), href: "/festivals" },
    { name: t("gallery"), href: "/gallery" },
    { name: t("donation"), href: "/donation" },
    { name: t("contact"), href: "/contact" }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-red-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <FaPlaceOfWorship className="text-yellow-300 text-3xl" />

          <h1 className="font-bold text-xl">
            {t("title")}
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6">
          {links.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="hover:text-yellow-300 transition"
            >
              {item.name}
            </Link>
          ))}

          <LanguageSwitcher />
        </div>
        {/* Mobile Menu */}
<div className="lg:hidden">
  <MobileMenu />
</div>
      </div>
    </nav>
  );
}