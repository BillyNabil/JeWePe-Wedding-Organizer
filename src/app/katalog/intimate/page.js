import Image from "next/image";
import Link from "next/link";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

export default function IntimateDetailPage() {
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
              <h2 className="text-3xl font-bold">Paket Intimate</h2>
            </div>
            <div className="bg-gray-300 p-3">
              <p className="text-black font-semibold">Rp 10.000.000 - Pernikahan Hangat untuk Keluarga Dekat</p>
            </div>
          </div>

          {/* Images Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            
            {/* Left Image */}
            <div className="lg:col-span-1">
              <div className="bg-gray-200 aspect-square w-full border-2 border-black">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Intimate - Suasana Hangat"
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
                  alt="Paket Intimate - Acara Keluarga"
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
                  alt="Paket Intimate - Dekorasi Simple"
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
                Paket Intimate dirancang untuk pasangan yang menginginkan pernikahan dengan suasana hangat 
                dan personal bersama keluarga dekat. Fokus pada kualitas momen dan kedekatan dengan 
                orang-orang terkasih dalam setting yang cozy dan elegant.
              </p>
              
              <h4 className="text-lg font-semibold text-black">Fasilitas Intimate:</h4>
              <ul className="text-gray-600 space-y-2">
                <li>• Dekorasi simple elegant dengan sentuhan personal</li>
                <li>• Fotografer profesional selama 3 jam</li>
                <li>• Acoustic music / live singer</li>
                <li>• Catering home-style untuk 25 pax</li>
                <li>• MC yang warm & friendly</li>
                <li>• Setup intimate seating arrangement</li>
                <li>• Personal wedding coordinator</li>
                <li>• Bridal touch-up</li>
              </ul>

              <h4 className="text-lg font-semibold text-black">Kapasitas:</h4>
              <p className="text-gray-600">Ideal untuk 20-30 tamu undangan</p>

              <h4 className="text-lg font-semibold text-black">Cocok untuk:</h4>
              <ul className="text-gray-600 space-y-1">
                <li>• Pernikahan di rumah / garden</li>
                <li>• Intimate venue / private dining</li>
                <li>• Elopement wedding</li>
                <li>• Micro wedding</li>
              </ul>
            </div>

            {/* Right Content */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-black">Informasi Pemesanan</h3>
              
              <div className="bg-gray-50 p-4 rounded">
                <h4 className="font-semibold text-black mb-2">Harga Paket:</h4>
                <div className="text-2xl font-bold text-black">Rp 10.000.000</div>
                <p className="text-sm text-gray-600">*Harga sudah termasuk PPN</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-black">Bonus Intimate:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Mini wedding cake custom design</li>
                  <li>• Polaroid guest book</li>
                  <li>• Personalized wedding favor</li>
                  <li>• Digital invitation design</li>
                </ul>
              </div>

              <div className="bg-gray-100 p-4 rounded">
                <h4 className="font-semibold text-black mb-2">Add-on Available:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Videography: +Rp 2.500.000</li>
                  <li>• Extra guest (per pax): +Rp 150.000</li>
                  <li>• Bridal makeup: +Rp 1.500.000</li>
                  <li>• Live streaming: +Rp 1.000.000</li>
                </ul>
              </div>

              <div className="bg-black text-white p-4 rounded">
                <h4 className="font-semibold mb-2">Hubungi Kami</h4>
                <p className="text-sm">📱 WhatsApp: +62 812 3456 7890</p>
                <p className="text-sm">📞 Telepon: +62 21 1234 5678</p>
                <p className="text-sm">✉️ Email: intimate@jewepe.com</p>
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