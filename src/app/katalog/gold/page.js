import Image from "next/image";
import Link from "next/link";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

export default function GoldDetailPage() {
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
              <h2 className="text-3xl font-bold">Paket Gold</h2>
            </div>
            <div className="bg-gray-300 p-3">
              <p className="text-black font-semibold">Rp 35.000.000 - Paket Terpopuler dengan Fasilitas Lengkap</p>
            </div>
          </div>

          {/* Images Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            
            {/* Left Image */}
            <div className="lg:col-span-1">
              <div className="bg-gray-200 aspect-square w-full border-2 border-black">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Gold - Dekorasi Mewah"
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
                  alt="Paket Gold - Acara Utama"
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
                  alt="Paket Gold - Entertainment"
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
                Paket Gold adalah pilihan terpopuler yang menawarkan fasilitas lengkap untuk 
                pernikahan yang berkesan. Dengan dekorasi mewah dan layanan profesional, 
                paket ini memberikan pengalaman pernikahan yang tak terlupakan.
              </p>
              
              <h4 className="text-lg font-semibold text-black">Fasilitas Lengkap:</h4>
              <ul className="text-gray-600 space-y-2">
                <li>• Dekorasi mewah dengan backdrop premium</li>
                <li>• Fotografer & videographer profesional</li>
                <li>• MC profesional & live band</li>
                <li>• Wedding organizer berpengalaman</li>
                <li>• Catering premium untuk 50 pax</li>
                <li>• Lighting & sound system berkualitas tinggi</li>
                <li>• Bridal room & groom room</li>
              </ul>

              <h4 className="text-lg font-semibold text-black">Kapasitas:</h4>
              <p className="text-gray-600">Ideal untuk 100-150 tamu undangan</p>
            </div>

            {/* Right Content */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-black">Informasi Pemesanan</h3>
              
              <div className="bg-gray-50 p-4 rounded">
                <h4 className="font-semibold text-black mb-2">Harga Paket:</h4>
                <div className="text-2xl font-bold text-black">Rp 35.000.000</div>
                <p className="text-sm text-gray-600">*Harga sudah termasuk PPN</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-black">Bonus Khusus:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Free pre-wedding photoshoot</li>
                  <li>• Honeymoon package discount 20%</li>
                  <li>• Wedding cake 3 tier</li>
                  <li>• Souvenir untuk tamu (50 pcs)</li>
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
                  <div className="w-full bg-gray-300 text-black py-3 px-6 rounded font-semibold text-center cursor-pointer">
                    Kembali ke Katalog
                  </div>
                </Link>
                <div className="flex-1 bg-black text-white py-3 px-6 rounded font-semibold text-center cursor-pointer">
                  Pesan Sekarang
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}