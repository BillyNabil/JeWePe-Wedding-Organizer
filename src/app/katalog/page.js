'use client'

import Image from "next/image";
import Link from "next/link";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

export default function KatalogPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />
      
      {/* Katalog Header */}
      <div className="bg-gray-100 py-6">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-black">Katalog</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 py-8">
        <div className="max-w-6xl mx-auto px-4">
          
          {/* Katalog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Paket Silver */}
            <div className="flex gap-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
              <div className="w-1/2">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Silver Wedding"
                  width={300}
                  height={225}
                  className="w-full h-auto aspect-[4/3] object-cover border-2 border-black rounded"
                />
              </div>
              <div className="w-1/2 space-y-2">
                <h3 className="text-lg font-bold text-black">Paket Silver</h3>
                <p className="text-sm text-gray-600">Paket ekonomis untuk pernikahan intimate dengan keluarga terdekat.</p>
                <div className="text-lg font-bold text-black">Rp 15.000.000</div>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Dekorasi pelaminan</li>
                  <li>• Fotografer 4 jam</li>
                  <li>• MC & sound system</li>
                </ul>
                <Link href="/katalog/silver" className="block w-full">
                  <div className="w-full bg-black text-white py-2 px-4 rounded text-sm font-semibold text-center cursor-pointer">
                    Lihat Detail
                  </div>
                </Link>
              </div>
            </div>

            {/* Paket Gold */}
            <div className="flex gap-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
              <div className="w-1/2">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Gold Wedding"
                  width={300}
                  height={225}
                  className="w-full h-auto aspect-[4/3] object-cover border-2 border-black rounded"
                />
              </div>
              <div className="w-1/2 space-y-2">
                <h3 className="text-lg font-bold text-black">Paket Gold</h3>
                <p className="text-sm text-gray-600">Paket terpopuler dengan fasilitas lengkap untuk pernikahan berkesan.</p>
                <div className="text-lg font-bold text-black">Rp 35.000.000</div>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Dekorasi mewah</li>
                  <li>• Fotografer & videographer</li>
                  <li>• Catering 50 pax</li>
                </ul>
                <Link href="/katalog/gold" className="block w-full">
                  <div className="w-full bg-black text-white py-2 px-4 rounded text-sm font-semibold text-center cursor-pointer">
                    Lihat Detail
                  </div>
                </Link>
              </div>
            </div>

            {/* Paket Platinum */}
            <div className="flex gap-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
              <div className="w-1/2">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Platinum Wedding"
                  width={300}
                  height={225}
                  className="w-full h-auto aspect-[4/3] object-cover border-2 border-black rounded"
                />
              </div>
              <div className="w-1/2 space-y-2">
                <h3 className="text-lg font-bold text-black">Paket Platinum</h3>
                <p className="text-sm text-gray-600">Paket premium all-inclusive untuk pernikahan mewah impian Anda.</p>
                <div className="text-lg font-bold text-black">Rp 75.000.000</div>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Dekorasi super mewah</li>
                  <li>• Tim dokumentasi lengkap</li>
                  <li>• Catering premium 100 pax</li>
                </ul>
                <Link href="/katalog/platinum" className="block w-full">
                  <div className="w-full bg-black text-white py-2 px-4 rounded text-sm font-semibold text-center cursor-pointer">
                    Lihat Detail
                  </div>
                </Link>
              </div>
            </div>

            {/* Paket Custom */}
            <div className="flex gap-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
              <div className="w-1/2">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Custom Wedding"
                  width={300}
                  height={225}
                  className="w-full h-auto aspect-[4/3] object-cover border-2 border-black rounded"
                />
              </div>
              <div className="w-1/2 space-y-2">
                <h3 className="text-lg font-bold text-black">Paket Custom</h3>
                <p className="text-sm text-gray-600">Paket disesuaikan dengan keinginan dan budget Anda.</p>
                <div className="text-lg font-bold text-black">Sesuai Kebutuhan</div>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Konsultasi gratis</li>
                  <li>• Fleksibel sesuai budget</li>
                  <li>• Layanan custom</li>
                </ul>
                <Link href="/katalog/custom" className="block w-full">
                  <div className="w-full bg-black text-white py-2 px-4 rounded text-sm font-semibold text-center cursor-pointer">
                    Lihat Detail
                  </div>
                </Link>
              </div>
            </div>

            {/* Paket Intimate */}
            <div className="flex gap-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
              <div className="w-1/2">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Intimate Wedding"
                  width={300}
                  height={225}
                  className="w-full h-auto aspect-[4/3] object-cover border-2 border-black rounded"
                />
              </div>
              <div className="w-1/2 space-y-2">
                <h3 className="text-lg font-bold text-black">Paket Intimate</h3>
                <p className="text-sm text-gray-600">Pernikahan intimate untuk keluarga dekat dengan suasana hangat.</p>
                <div className="text-lg font-bold text-black">Rp 10.000.000</div>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Dekorasi simple elegant</li>
                  <li>• Fotografer 3 jam</li>
                  <li>• Catering 25 pax</li>
                </ul>
                <Link href="/katalog/intimate" className="block w-full">
                  <div className="w-full bg-black text-white py-2 px-4 rounded text-sm font-semibold text-center cursor-pointer">
                    Lihat Detail
                  </div>
                </Link>
              </div>
            </div>

            {/* Paket Grand */}
            <div className="flex gap-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
              <div className="w-1/2">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Grand Wedding"
                  width={300}
                  height={225}
                  className="w-full h-auto aspect-[4/3] object-cover border-2 border-black rounded"
                />
              </div>
              <div className="w-1/2 space-y-2">
                <h3 className="text-lg font-bold text-black">Paket Grand</h3>
                <p className="text-sm text-gray-600">Pernikahan grand dengan kemewahan dan kemegahan maksimal.</p>
                <div className="text-lg font-bold text-black">Rp 150.000.000</div>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Dekorasi ultra mewah</li>
                  <li>• Full entertainment</li>
                  <li>• Catering premium 200 pax</li>
                </ul>
                <Link href="/katalog/grand" className="block w-full">
                  <div className="w-full bg-black text-white py-2 px-4 rounded text-sm font-semibold text-center cursor-pointer">
                    Lihat Detail
                  </div>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}