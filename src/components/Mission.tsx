import { Target, Eye } from 'lucide-react';

export default function Mission() {
  return (
    <section id="mission" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="relative bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-10 lg:p-12 text-white overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/4" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <span className="text-emerald-200 font-semibold text-sm tracking-widest uppercase">Our Mission</span>
              <h2 className="mt-3 text-3xl lg:text-4xl font-extrabold leading-tight">
                Bridging Citizens and Cleaner Communities
              </h2>
              <p className="mt-5 text-white/85 leading-relaxed text-base">
                Our mission is to create cleaner and healthier communities by encouraging responsible waste disposal
                and environmental awareness.
              </p>
              <p className="mt-4 text-white/85 leading-relaxed text-base">
                We aim to bridge the gap between citizens, communities, and waste management services by providing a
                simple platform where people can inform, report, and take action.
              </p>
              <div className="mt-8 pt-8 border-t border-white/20">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-3xl font-extrabold">50+</p>
                    <p className="text-sm text-white/70 mt-1">Partner Organizations</p>
                  </div>
                  <div>
                    <p className="text-3xl font-extrabold">12</p>
                    <p className="text-sm text-white/70 mt-1">Cities Covered</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative bg-gray-900 rounded-3xl p-10 lg:p-12 text-white overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full -translate-y-1/3 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-teal-500/10 rounded-full translate-y-1/3 -translate-x-1/4" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-emerald-400" />
              </div>
              <span className="text-emerald-400 font-semibold text-sm tracking-widest uppercase">Our Vision</span>
              <h2 className="mt-3 text-3xl lg:text-4xl font-extrabold leading-tight">
                A Cleaner Future, Built Together
              </h2>
              <p className="mt-5 text-gray-400 leading-relaxed text-base">
                To build a future where communities work together to reduce waste, protect the environment, and maintain
                cleaner public spaces for everyone.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  'Zero-waste communities by 2035',
                  'Real-time waste tracking infrastructure',
                  'Nationwide community engagement network',
                ].map((goal) => (
                  <div key={goal} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                    <span className="text-sm text-gray-300">{goal}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <img
                  src="https://images.pexels.com/photos/3850512/pexels-photo-3850512.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Vision for cleaner environment"
                  className="w-full h-36 object-cover rounded-xl opacity-60"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
