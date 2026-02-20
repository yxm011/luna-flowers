import React from 'react'
import { Phone, MapPin, Clock, Instagram } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-4">
              Bizim Ünvan
            </h2>
            <p className="text-gray-600 text-lg">
              Bizimlə görüşmək üçün mağazamıza gəlin
            </p>
          </div>
          
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.2542847447777!2d49.82687407608577!3d40.38464967144089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d9c8c8c8c8d%3A0x8c8c8c8c8c8c8c8c!2s99b%20Mir%C9%99li%20Qa%C5%9Fqay%2C%20Baku%2C%20Azerbaijan!5e0!3m2!1sen!2saz!4v1708444444444"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Luna Flowers Location"
            ></iframe>
          </div>

          <div className="mt-8 text-center">
            <a
              href="https://maps.app.goo.gl/UXvieScKyiwNbaUEA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-pink-500 text-white px-8 py-4 rounded-full hover:bg-pink-600 transition-all duration-200 shadow-lg hover:shadow-xl font-medium text-lg"
            >
              <MapPin size={24} />
              Google Maps-də Aç
            </a>
          </div>
        </div>
      </div>

      <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">Luna Flowers.</h3>
            <p className="text-gray-400">
              Buketlər xüsusi anlarınız üçün ♥️
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Əlaqə</h4>
            <div className="space-y-3">
              <a 
                href="tel:+994702829097"
                className="flex items-center gap-2 text-gray-400 hover:text-pink-400 transition-colors"
              >
                <Phone size={18} />
                <span>+994 (70) 282 90 97</span>
              </a>
              <a 
                href="https://www.instagram.com/lunaflowers.baku"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-pink-400 transition-colors"
              >
                <Instagram size={18} />
                <span>@lunaflowers.baku</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">İş Saatları</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-gray-400">
                <Clock size={18} />
                <span>9:00 - 00:00</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span>🕊️</span>
                <span>Çatdırılma mövcud</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Ünvan</h4>
            <a 
              href="https://maps.app.goo.gl/UXvieScKyiwNbaUEA"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 text-gray-400 hover:text-pink-400 transition-colors"
            >
              <MapPin size={18} className="flex-shrink-0 mt-1" />
              <span>99b Mirəli Qaşqay, Bakı</span>
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Luna Flowers. Bütün hüquqlar qorunur.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors text-sm">
                Məxfilik Siyasəti
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors text-sm">
                İstifadə Şərtləri
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-4 text-2xl">
            <span>🌸</span>
            <span>+994 (70) 282 90 97</span>
          </div>
        </div>
      </div>
      </div>
    </footer>
  )
}

export default Footer
