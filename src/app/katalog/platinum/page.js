import Image from "next/image";
import Link from "next/link";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

export default function PlatinumDetailPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />
      
      {/* Header */}
      <div className="bg-gray-100 py-6">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-black">Detail Paket</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 py-8">
        <div className="max-w-6xl mx-auto px-4">
          
          {/* Title Section */}
          <div className="mb-8">
            <div className="bg-black text-white p-4 mb-4">
              <h2 className="text-3xl font-bold">Paket Platinum</h2>
            </div>
            <div className="bg-gray-300 p-3">
              <p className="text-black font-semibold">Rp 75.000.000 - Paket Premium All-Inclusive</p>
            </div>
          </div>

          {/* Images Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            
            {/* Left Image */}
            <div className="lg:col-span-1">
              <div className="bg-gray-200 aspect-square w-full border-2 border-black">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Platinum - Dekorasi Ultra Mewah"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Center Large Image */}
            <div className="lg:col-span-1">
              <div className="bg-gray-200 aspect-[4/3] w-full border-2 border-black">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Platinum - Acara Utama"
                  width={600}
                  height={450}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-1">
              <div className="bg-gray-200 aspect-square w-full border-2 border-black">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Platinum - Entertainment Premium"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Left Content */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-black">Deskripsi Paket</h3>
              <p className="text-gray-600 leading-relaxed">
                Paket Platinum adalah pilihan premium all-inclusive untuk pernikahan mewah impian Anda. 
                Dengan dekorasi super mewah dan tim dokumentasi lengkap, paket ini memberikan pengalaman 
                pernikahan yang tak terlupakan dengan kemewahan maksimal.
              </p>
              
              <h4 className="text-lg font-semibold text-black">Fasilitas Premium:</h4>
              <ul className="text-gray-600 space-y-2">
                <li>• Dekorasi super mewah dengan bunga fresh import</li>
                <li>• Tim dokumentasi lengkap (3 fotografer + 2 videographer)</li>
                <li>• Entertainment live music & dancer profesional</li>
                <li>• Full wedding planner dari A-Z</li>
                <li>• Catering premium 5-star untuk 100 pax</li>
                <li>• Bridal package lengkap (makeup, hairdo, gaun)</li>
                <li>• Lighting designer & sound system premium</li>
                <li>• Wedding car decoration</li>
              </ul>

              <h4 className="text-lg font-semibold text-black">Kapasitas:</h4>
              <p className="text-gray-600">Ideal untuk 200-300 tamu undangan</p>
            </div>

            {/* Right Content */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-black">Informasi Pemesanan</h3>
              
              <div className="bg-gray-50 p-4 rounded">
                <h4 className="font-semibold text-black mb-2">Harga Paket:</h4>
                <div className="text-2xl font-bold text-black">Rp 75.000.000</div>
                <p className="text-sm text-gray-600">*Harga sudah termasuk PPN</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-black">Bonus Eksklusif:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Honeymoon package ke Bali (3D2N)</li>
                  <li>• Pre-wedding photoshoot + album premium</li>
                  <li>• Wedding cake 5 tier custom design</li>
                  <li>• Souvenir premium untuk tamu (100 pcs)</li>
                  <li>• Live streaming untuk keluarga jauh</li>
                </ul>
              </div>

              <div className="bg-black text-white p-4 rounded">
                <h4 className="font-semibold mb-2">Hubungi Kami</h4>
                <p className="text-sm">📱 WhatsApp: +62 812 3456 7890</p>
                <p className="text-sm">📞 Telepon: +62 21 1234 5678</p>
                <p className="text-sm">✉️ Email: info@jewepe.com</p>
              </div>

              <div className="flex gap-4">
                <Link href="/katalog" className="flex-1">
                  <button className="w-full bg-gray-300 text-black py-3 px-6 rounded font-semibold">
                    Kembali ke Katalog
                  </button>
                </Link>
                <button className="flex-1 bg-black text-white py-3 px-6 rounded font-semibold">
                  Pesan Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}