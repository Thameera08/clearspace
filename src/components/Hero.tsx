import { ArrowDown, MapPin, Recycle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/1268101/pexels-photo-1268101.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/85 via-gray-900/70 to-emerald-900/60" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-emerald-300 text-sm font-medium mb-8 backdrop-blur-sm">
            <MapPin className="w-4 h-4" />
            Community-Powered Waste Reporting
          </div>

          <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-6">
            Cleaner Communities{' '}
            <span className="text-emerald-400">Start With</span>{' '}
            Awareness.
          </h1>

          <p className="text-lg lg:text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl">
            Our platform is dedicated to improving environmental sustainability by helping communities identify waste
            accumulation areas, reduce waste generation, and promote responsible waste management practices.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#report"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold rounded-xl transition-all shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-1 text-base"
            >
              <MapPin className="w-5 h-5" />
              Report Waste Now
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition-all backdrop-blur-sm text-base"
            >
              <Recycle className="w-5 h-5" />
              Learn More
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 sm:gap-10 max-w-lg">
            {[
              { value: '500+', label: 'Reports Filed' },
              { value: '120+', label: 'Areas Cleaned' },
              { value: '3,000+', label: 'Community Members' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-extrabold text-emerald-400">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/60 hover:text-white/90 transition-colors group"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <ArrowDown className="w-5 h-5 animate-bounce group-hover:text-emerald-400 transition-colors" />
      </a>
    </section>
  );
}
