import Image from "next/image";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

export default function ProfilPageWithContent() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />
      
      {/* Profile Header */}
      <div className="bg-gray-100 py-6">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-black">Profil</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 py-8">
        <div className="max-w-6xl mx-auto px-4">
          
          {/* Top Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            
            {/* Company Image */}
            <div>
              <div className="bg-gray-200 aspect-[4/3] w-full border-2 border-black">
                <Image
                  src="/wedding1.jpeg"
                  alt="JeWePe Wedding Organizer"
                  width={600}
                  height={450}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Main Content */}
            <div className="space-y-6">
              {/* Company Header */}
              <div className="bg-gray-800 text-white p-4">
                <h1 className="text-4xl font-bold ">JeWePe Wedding Organizer</h1>
                <p className="text-gray-300">Professional Wedding Planning Services</p>
              </div>

              {/* About Section */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h3 className="font-bold text-black">Tentang Kami</h3>
                  <p className="text-sm text-gray-600">
                    JeWePe Wedding Organizer adalah perusahaan wedding planning profesional 
                    yang telah berpengalaman lebih dari 5 tahun dalam industri pernikahan.
                  </p>
                  <p className="text-sm text-gray-600">
                    Kami berkomitmen untuk mewujudkan pernikahan impian setiap pasangan 
                    dengan pelayanan terbaik dan detail yang sempurna.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-black">Visi & Misi</h3>
                  <p className="text-sm text-gray-600">
                    Menjadi wedding organizer terdepan yang memberikan pengalaman 
                    pernikahan tak terlupakan bagi setiap klien.
                  </p>
                  <p className="text-sm text-gray-600">
                    Memberikan layanan wedding planning yang profesional, kreatif, 
                    dan sesuai dengan budget klien.
                  </p>
                </div>
              </div>

              {/* Highlight */}
              <div className="bg-blue-500 text-white p-3 rounded">
                <p className="font-semibold">500+ Pasangan Telah Mempercayai Kami</p>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Services */}
            <div>
              <h3 className="font-bold text-black mb-3">Layanan Kami</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Wedding Planning</li>
                <li>• Dekorasi & Styling</li>
                <li>• Catering Service</li>
                <li>• Photography</li>
                <li>• Entertainment</li>
              </ul>
            </div>

            {/* Experience */}
            <div>
              <h3 className="font-bold text-black mb-3">Pengalaman</h3>
              <div className="text-sm text-gray-600 space-y-2">
                <p>Lebih dari 5 tahun melayani berbagai jenis pernikahan dari intimate wedding hingga grand wedding.</p>
                <p>Tim profesional yang berpengalaman dalam menangani detail acara pernikahan.</p>
                <div className="bg-white border border-gray-300 p-3 rounded mt-3">
                  <p className="text-xs text-gray-500">Sertifikat Wedding Planner Professional</p>
                </div>
              </div>
            </div>

            {/* Packages */}
            <div>
              <h3 className="font-bold text-black mb-3">Paket Tersedia</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Paket Silver</li>
                <li>• Paket Gold</li>
                <li>• Paket Platinum</li>
                <li>• Paket Custom</li>
                <li>• Konsultasi Gratis</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-black mb-3">Kontak</h3>
              <div className="text-sm text-gray-600 space-y-1">
                <p>📞 +62 21 1234 5678</p>
                <p>📱 +62 812 3456 7890</p>
                <p>✉️ info@jewepe.com</p>
                <p>📍 Jakarta Selatan</p>
                <p>🕒 Sen-Jum: 09:00-18:00</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}