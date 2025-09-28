import Image from "next/image";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

export default function ProfilPage() {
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
          
          {/* Top Section - Image and Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            
            {/* Left - Company Image */}
            <div>
              <div className="bg-gray-200 aspect-[4/3] w-full border-2 border-black">
                <Image
                  src="/wedding1.jpeg"
                  alt="JeWePe Wedding Organizer Office"
                  width={600}
                  height={450}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right - Main Content */}
            <div className="space-y-6">
              {/* Title Section - Rata Kiri */}
              <div>
                <h2 className="text-4xl font-bold text-black mb-2">JeWePe Wedding Organizer</h2>
                <p className="text-lg text-black">Professional Wedding Planning Services</p>
              </div>

              {/* Content Section - Rata Kiri */}
              <div className="space-y-4">
                {/* Tentang Kami */}
                <div>
                  <h3 className="text-2xl font-bold text-black mb-3">Tentang Kami</h3>
                  <p className="text-base text-gray-600 leading-relaxed">
                    Wedding organizer profesional dengan pengalaman 5+ tahun melayani 500+ pasangan. 
                    Tim bersertifikat siap mewujudkan pernikahan impian Anda.
                  </p>
                </div>

                {/* Highlighted Section - Hitam Putih */}
                <div className="bg-black text-white p-4">
                  <p className="font-semibold">500+ Pasangan Telah Mempercayai Kami</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section - 4 Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Column 1 - Layanan */}
            <div>
              <h3 className="text-base font-bold text-black mb-3">Layanan Kami</h3>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Wedding Planning</li>
                <li>• Dekorasi & Styling</li>
                <li>• Catering Service</li>
                <li>• Photography</li>
                <li>• Entertainment</li>
                <li>• Bridal Package</li>
                <li>• Koordinasi Hari H</li>
              </ul>
            </div>

            {/* Column 2 - Pengalaman */}
            <div>
              <h3 className="text-base font-bold text-black mb-3">Pengalaman</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>5+ tahun melayani berbagai jenis pernikahan.</p>
                <p>Tim profesional berpengalaman dengan jaringan vendor terpercaya.</p>
                <div className="bg-white border border-gray-300 p-2 rounded mt-3">
                  <p className="text-xs text-gray-500 font-semibold">Sertifikat:</p>
                  <p className="text-xs text-gray-600">Wedding Planner Professional</p>
                </div>
              </div>
            </div>

            {/* Column 3 - Paket */}
            <div>
              <h3 className="text-base font-bold text-black mb-3">Paket Layanan</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span className="font-semibold text-black">Silver</span>
                  <span>15jt</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-black">Gold</span>
                  <span>35jt</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-black">Platinum</span>
                  <span>75jt</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-black">Custom</span>
                  <span>Nego</span>
                </div>
                <p className="text-xs text-blue-600 font-semibold mt-2">
                  * Konsultasi gratis
                </p>
              </div>
            </div>

            {/* Column 4 - Kontak */}
            <div>
              <h3 className="text-base font-bold text-black mb-3">Kontak</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div>
                  <p className="font-semibold text-black">Alamat:</p>
                  <p>Jl. Wedding Street No. 123<br />Jakarta Selatan</p>
                </div>
                <div>
                  <p className="font-semibold text-black">Telepon:</p>
                  <p>📞 +62 21 1234 5678</p>
                </div>
                <div>
                  <p className="font-semibold text-black">WhatsApp:</p>
                  <p>📱 +62 812 3456 7890</p>
                </div>
                <div>
                  <p className="font-semibold text-black">Email:</p>
                  <p>✉️ info@jewepe.com</p>
                </div>
                <div>
                  <p className="font-semibold text-black">Jam Kerja:</p>
                  <p>Sen-Jum: 09:00-18:00<br />Sabtu: 09:00-15:00</p>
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