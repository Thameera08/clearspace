import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 group mb-4">
              <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg text-white">ClearSpace</span>
            </a>
            <p className="text-sm leading-relaxed">
              Empowering communities to identify, report, and reduce waste for a cleaner, healthier environment.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 bg-gray-800 hover:bg-emerald-500 rounded-lg flex items-center justify-center transition-colors group"
                >
                  <Icon className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wide">Platform</h4>
            <ul className="space-y-3 text-sm">
              {['About Us', 'Key Features', 'Community Reports', 'Waste Monitoring', 'Recycling Tips'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-emerald-400 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wide">Resources</h4>
            <ul className="space-y-3 text-sm">
              {['Waste Reduction Guide', 'Community Blog', 'Report a Problem', 'Partner With Us', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-emerald-400 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wide">Contact</h4>
            <ul className="space-y-4 text-sm">
              {[
                { icon: Mail, text: 'contact@clearspace.org' },
                { icon: Phone, text: '+1 (555) 012-3456' },
                { icon: MapPin, text: '123 Green Ave, Eco City' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p>2024 ClearSpace. All rights reserved.</p>
          <p className="text-emerald-500 font-medium">Together for a cleaner planet.</p>
        </div>
      </div>
    </footer>
  );
}
