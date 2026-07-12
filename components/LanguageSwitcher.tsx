"use client";

import {Languages} from "lucide-react";
import {useLocale} from "next-intl";
import {usePathname, useRouter} from "@/i18n/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const newLocale = locale === "en" ? "ta" : "en";

  return (
    <button
      onClick={() => router.replace(pathname, {locale: newLocale})}
      className="flex items-center gap-2 rounded-lg bg-yellow-400 px-4 py-2 font-semibold text-red-900 hover:bg-yellow-300 transition shadow-md"
    >
      <Languages size={18} />
      {locale === "en" ? "தமிழ்" : "English"}
    </button>
  );
}