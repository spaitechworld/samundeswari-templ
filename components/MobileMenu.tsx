"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "History", href: "/history" },
  { name: "Deity", href: "/deity" },
  { name: "Pooja", href: "/pooja" },
  { name: "Festivals", href: "/festivals" },
  { name: "Gallery", href: "/gallery" },
  { name: "Donation", href: "/donation" },
  { name: "Contact", href: "/contact" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="md:hidden"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>

      {open && (
        <div className="absolute top-16 left-0 w-full bg-red-900 text-white shadow-xl md:hidden">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-4 border-b border-red-800 hover:bg-red-800"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}