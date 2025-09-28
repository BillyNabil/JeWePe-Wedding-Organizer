import Image from "next/image";
import Link from "next/link";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

export default function CustomDetailPage() {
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
              <h2 className="text-3xl font-bold">Paket Custom</h2>
            </div>
            <div className="bg-gray-300 p-3">
              <p className="text-black font-semibold">Sesuai Kebutuhan - Paket Fleksibel Sesuai Keinginan Anda</p>
            </div>
          </div>

          {/* Images Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            
            {/* Left Image */}
            <div className="lg:col-span-1">
              <div className="bg-gray-200 aspect-square w-full border-2 border-black">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Custom - Konsultasi"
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
                  alt="Paket Custom - Fleksibel Design"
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
                  alt="Paket Custom - Personal Touch"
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
                Paket Custom dirancang khusus untuk pasangan yang memiliki visi unik untuk pernikahan mereka. 
                Kami akan bekerja sama dengan Anda untuk menciptakan pengalaman pernikahan yang benar-benar 
                personal dan sesuai dengan keinginan serta budget Anda.
              </p>
              
              <h4 className="text-lg font-semibold text-black">Layanan Fleksibel:</h4>
              <ul className="text-gray-600 space-y-2">
                <li>• Konsultasi gratis untuk menentukan kebutuhan</li>
                <li>• Design dekorasi sesuai tema pilihan</li>
                <li>• Pilihan vendor sesuai budget</li>
                <li>• Paket fotografi custom (durasi & style)</li>
                <li>• Catering dengan menu pilihan sendiri</li>
                <li>• Entertainment sesuai selera</li>
                <li>• Koordinator dedicated untuk proyek Anda</li>
                <li>• Timeline acara yang fleksibel</li>
              </ul>

              <h4 className="text-lg font-semibold text-black">Proses Custom:</h4>
              <ol className="text-gray-600 space-y-1">
                <li>1. Konsultasi awal (gratis)</li>
                <li>2. Survey lokasi & diskusi konsep</li>
                <li>3. Proposal detail & quotation</li>
                <li>4. Revisi sesuai feedback</li>
                <li>5. Eksekusi sesuai rencana</li>
              </ol>
            </div>

            {/* Right Content */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-black">Informasi Pemesanan</h3>
              
              <div className="bg-gray-50 p-4 rounded">
                <h4 className="font-semibold text-black mb-2">Harga Paket:</h4>
                <div className="text-2xl font-bold text-black">Sesuai Kebutuhan</div>
                <p className="text-sm text-gray-600">*Mulai dari Rp 8.000.000</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-black">Keunggulan Custom:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 100% sesuai keinginan Anda</li>
                  <li>• Budget yang dapat disesuaikan</li>
                  <li>• Tidak ada paket yang sama</li>
                  <li>• Personal wedding planner</li>
                  <li>• Fleksibilitas tinggi</li>
                </ul>
              </div>

              <div className="bg-gray-100 p-4 rounded">
                <h4 className="font-semibold text-black mb-2">Contoh Budget Range:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Simple Custom: Rp 8-15 juta</li>
                  <li>• Medium Custom: Rp 15-30 juta</li>
                  <li>• Premium Custom: Rp 30-50 juta</li>
                  <li>• Luxury Custom: Rp 50+ juta</li>
                </ul>
              </div>

              <div className="bg-black text-white p-4 rounded">
                <h4 className="font-semibold mb-2">Konsultasi Gratis</h4>
                <p className="text-sm">📱 WhatsApp: +62 812 3456 7890</p>
                <p className="text-sm">📞 Telepon: +62 21 1234 5678</p>
                <p className="text-sm">✉️ Email: custom@jewepe.com</p>
              </div>

              <div className="flex gap-4">
                <Link href="/katalog" className="flex-1">
                  <button className="w-full bg-gray-300 text-black py-3 px-6 rounded font-semibold">
                    Kembali ke Katalog
                  </button>
                </Link>
                <button className="flex-1 bg-black text-white py-3 px-6 rounded font-semibold">
                  Konsultasi Gratis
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