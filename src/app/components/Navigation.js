import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="flex justify-between items-center p-4 md:p-6 bg-white border-b border-gray-200">
      <div className="flex items-center">
        <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
        <Link href="/" className="text-xl font-bold text-black">JeWePe</Link>
      </div>
      <div className="flex gap-6">
        <Link href="/katalog" className="text-black">Katalog</Link>
        <Link href="/galeri" className="text-black">Galeri</Link>
        <Link href="/profil" className="text-black">Profil</Link>
      </div>
    </nav>
  );
}