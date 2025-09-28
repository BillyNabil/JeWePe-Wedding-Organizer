import Image from "next/image";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center py-16 px-4">
        <h1 className="text-9xl font-bold mb-16 pb-15 text-gray-800 italic">JEWEPE</h1>

        <div className="flex flex-col md:flex-row gap-8 max-w-6xl w-full">
          {/* Hero Image */}
          <div className="w-full md:w-1/2">
            <Image
              src="/wedding1.jpeg"
              alt="JeWePe Wedding Organizer"
              width={600}
              height={450}
              className="w-full h-auto rounded-lg shadow-lg object-cover aspect-[4/3]"
              priority
            />
          </div>
          
          {/* Hero Content */}
          <div className="w-full md:w-1/2">
            <h2 className="text-5xl font-black mb-4 text-gray-800">JEWEPE Wedding Organizer</h2>
            
            <div className="space-y-4 mb-8">
              <p className="text-lg text-gray-600 leading-relaxed">
                Wujudkan pernikahan impian Anda bersama JeWePe Wedding Organizer. 
                Kami hadir untuk membuat hari bahagia Anda menjadi momen yang tak terlupakan 
                dengan pelayanan profesional dan penuh dedikasi.
              </p>
            </div>

            <div className="flex gap-4">
              <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold">
                Konsultasi Sekarang
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold">
                Lihat Portfolio
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Katalog Paket Wedding</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Pilih paket pernikahan yang sesuai dengan impian dan budget Anda. 
              Setiap paket dirancang dengan detail untuk memberikan pengalaman terbaik.
            </p>
          </div>
      
          {/* Catalog Grid - 2x2 Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Catalog Item 1 - Paket Silver */}
            <div className="flex gap-4 bg-white p-4 rounded-lg shadow-lg">
              <div className="w-1/2">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Silver Wedding"
                  width={300}
                  height={225}
                  className="w-full h-auto aspect-[4/3] object-cover border-2 border-black rounded"
                />
              </div>
              <div className="w-1/2">
                <h3 className="text-xl font-bold mb-2 text-black">Paket Silver</h3>
                <div className="mb-3">
                  <span className="text-2xl font-bold text-black">Rp 15.000.000</span>
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Paket ekonomis untuk pernikahan intimate. Termasuk dekorasi pelaminan, 
                  fotografer 4 jam, MC & sound system, serta koordinator acara.
                </p>
                <button className="w-full bg-black text-white py-2 px-4 rounded-lg font-semibold">
                  Cek Detail
                </button>
              </div>
            </div>
      
            {/* Catalog Item 2 - Paket Gold */}
            <div className="flex gap-4 bg-white p-4 rounded-lg shadow-lg border-2 border-black">
              <div className="w-1/2">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Gold Wedding"
                  width={300}
                  height={225}
                  className="w-full h-auto aspect-[4/3] object-cover border-2 border-black rounded"
                />
              </div>
              <div className="w-1/2">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-black">Paket Gold</h3>
                  <span className="bg-black text-white px-2 py-1 rounded-full text-xs font-semibold">POPULER</span>
                </div>
                <div className="mb-3">
                  <span className="text-2xl font-bold text-black">Rp 35.000.000</span>
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Paket terpopuler dengan fasilitas lengkap. Dekorasi mewah, fotografer & videographer, 
                  MC profesional, wedding organizer, dan catering 50 pax.
                </p>
                <button className="w-full bg-gray-800 text-white py-2 px-4 rounded-lg font-semibold">
                  Cek Detail
                </button>
              </div>
            </div>
      
            {/* Catalog Item 3 - Paket Platinum */}
            <div className="flex gap-4 bg-white p-4 rounded-lg shadow-lg">
              <div className="w-1/2">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Platinum Wedding"
                  width={300}
                  height={225}
                  className="w-full h-auto aspect-[4/3] object-cover border-2 border-black rounded"
                />
              </div>
              <div className="w-1/2">
                <h3 className="text-xl font-bold mb-2 text-black">Paket Platinum</h3>
                <div className="mb-3">
                  <span className="text-2xl font-bold text-black">Rp 75.000.000</span>
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Paket premium all-inclusive untuk pernikahan mewah. Dekorasi super mewah, 
                  tim dokumentasi lengkap, entertainment, full wedding planner, dan bridal package.
                </p>
                <button className="w-full bg-gray-700 text-white py-2 px-4 rounded-lg font-semibold">
                  Cek Detail
                </button>
              </div>
            </div>
      
            {/* Catalog Item 4 - Paket Custom */}
            <div className="flex gap-4 bg-white p-4 rounded-lg shadow-lg">
              <div className="w-1/2">
                <Image
                  src="/wedding1.jpeg"
                  alt="Paket Custom Wedding"
                  width={300}
                  height={225}
                  className="w-full h-auto aspect-[4/3] object-cover border-2 border-black rounded"
                />
              </div>
              <div className="w-1/2">
                <h3 className="text-xl font-bold mb-2 text-black">Paket Custom</h3>
                <div className="mb-3">
                  <span className="text-2xl font-bold text-black">Sesuai Kebutuhan</span>
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Paket disesuaikan dengan keinginan dan budget Anda. Konsultasi gratis untuk 
                  menentukan detail acara yang sempurna sesuai impian.
                </p>
                <button className="w-full bg-black text-white py-2 px-4 rounded-lg font-semibold">
                  Cek Detail
                </button>
              </div>
            </div>
          </div>         
        </div>
      </section>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}