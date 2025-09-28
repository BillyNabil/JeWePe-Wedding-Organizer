import Image from "next/image";
import Link from "next/link";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

export default function GrandDetailPage() {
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
              <h2 className="text-3xl font-bold">Paket Grand</h2>
            </div>
            <div className="bg-gray-300 p-3">
              <p className="text-black font-semibold">Rp 150.000.000 - Pernikahan Grand dengan Kemewahan Maksimal</p>
            </div>
          </div>

          {/* Images Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            
            {/* Left Image */}
            <div className="lg:col-span-1">
              <div className="bg-gray-200 aspect-square w-full border-2 border-black">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Grand - Dekorasi Megah"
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
                  alt="Paket Grand - Ballroom Mewah"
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
                  alt="Paket Grand - Entertainment Spektakuler"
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
                Paket Grand adalah puncak kemewahan pernikahan yang kami tawarkan. Dirancang untuk 
                pasangan yang menginginkan pernikahan spektakuler dengan kemegahan maksimal. 
                Setiap detail dieksekusi dengan standar luxury hotel bintang 5.
              </p>
              
              <h4 className="text-lg font-semibold text-black">Fasilitas Grand Luxury:</h4>
              <ul className="text-gray-600 space-y-2">
                <li>• Dekorasi ultra mewah dengan crystal chandelier</li>
                <li>• Full entertainment: orchestra, dancer, LED wall</li>
                <li>• Tim dokumentasi premium (5 fotografer + 3 videographer)</li>
                <li>• Catering premium 7-course untuk 200 pax</li>
                <li>• Luxury bridal suite & preparation room</li>
                <li>• Wedding car convoy dengan escort</li>
                <li>• Professional lighting designer</li>
                <li>• Drone cinematography</li>
                <li>• Live streaming multi-camera</li>
                <li>• Celebrity MC & guest star performer</li>
              </ul>

              <h4 className="text-lg font-semibold text-black">Venue Requirements:</h4>
              <p className="text-gray-600">Ballroom hotel bintang 5 atau venue premium setara</p>

              <h4 className="text-lg font-semibold text-black">Kapasitas:</h4>
              <p className="text-gray-600">Ideal untuk 500-1000 tamu undangan</p>
            </div>

            {/* Right Content */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-black">Informasi Pemesanan</h3>
              
              <div className="bg-gray-50 p-4 rounded">
                <h4 className="font-semibold text-black mb-2">Harga Paket:</h4>
                <div className="text-2xl font-bold text-black">Rp 150.000.000</div>
                <p className="text-sm text-gray-600">*Belum termasuk venue & catering upgrade</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-black">Bonus Eksklusif Grand:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Honeymoon package ke Eropa (7D6N)</li>
                  <li>• Pre-wedding photoshoot di 3 lokasi</li>
                  <li>• Wedding documentary film (30 menit)</li>
                  <li>• Luxury wedding album & USB crystal</li>
                  <li>• VIP guest welcome drink & canapé</li>
                  <li>• Souvenir premium branded (200 pcs)</li>
                </ul>
              </div>

              <div className="bg-gray-100 p-4 rounded">
                <h4 className="font-semibold text-black mb-2">Payment Terms:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• DP 1: 30% saat booking</li>
                  <li>• DP 2: 40% H-60 hari</li>
                  <li>• Pelunasan: 30% H-14 hari</li>
                  <li>• Booking minimal 6 bulan sebelumnya</li>
                </ul>
              </div>

              <div className="bg-black text-white p-4 rounded">
                <h4 className="font-semibold mb-2">VIP Consultation</h4>
                <p className="text-sm">📱 WhatsApp: +62 812 3456 7890</p>
                <p className="text-sm">📞 Telepon: +62 21 1234 5678</p>
                <p className="text-sm">✉️ Email: grand@jewepe.com</p>
                <p className="text-sm">🏢 Private meeting by appointment</p>
              </div>

              <div className="flex gap-4">
                <Link href="/katalog" className="flex-1">
                  <button className="w-full bg-gray-300 text-black py-3 px-6 rounded font-semibold">
                    Kembali ke Katalog
                  </button>
                </Link>
                <button className="flex-1 bg-black text-white py-3 px-6 rounded font-semibold">
                  VIP Consultation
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