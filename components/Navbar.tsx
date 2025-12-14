import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-6 fixed top-0 w-full bg-black/60 backdrop-blur z-50">
      <Link href="/" className="text-2xl font-bold">
        NextVision
      </Link>

      <ul className="flex gap-6 text-gray-300 list-none">
        <li>
          <Link href="/pricing" className="hover:text-white transition">
            Pricing
          </Link>
        </li>
        <li>
          <Link href="/contact" className="hover:text-white transition">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
