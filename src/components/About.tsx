import { Users, AlertTriangle, Recycle, TrendingUp } from 'lucide-react';

const pillars = [
  { icon: AlertTriangle, label: 'Identify waste hotspots', color: 'text-amber-500', bg: 'bg-amber-50' },
  { icon: Users, label: 'Inform authorities or communities', color: 'text-blue-500', bg: 'bg-blue-50' },
  { icon: TrendingUp, label: 'Encourage responsible disposal', color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { icon: Recycle, label: 'Promote recycling and waste reduction', color: 'text-teal-500', bg: 'bg-teal-50' },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <span className="text-emerald-600 font-semibold text-sm tracking-widest uppercase">About the Platform</span>
            <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              Empowering Communities to{' '}
              <span className="text-emerald-500">Take Action</span>
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Waste pollution has become a major environmental issue in many communities. Improper waste disposal leads
              to environmental damage, health risks, and unpleasant living conditions.
            </p>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              This platform was created to empower individuals and communities to actively participate in solving this
              problem. By combining community reporting, awareness, and waste management education, we aim to create a
              system where people can:
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map(({ icon: Icon, label, color, bg }) => (
                <div key={label} className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all bg-white">
                  <div className={`flex-shrink-0 w-9 h-9 rounded-lg ${bg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${color}`} />
                  </div>
                  <span className="text-sm font-medium text-gray-700 leading-snug">{label}</span>
                </div>
              ))}
            </div>

            <p className="mt-8 text-base text-gray-500 leading-relaxed italic border-l-4 border-emerald-400 pl-4">
              Through collaboration and awareness, small actions can lead to big environmental impact.
            </p>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/6591161/pexels-photo-6591161.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Community cleanup"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4 border border-gray-100">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Recycle className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-extrabold text-gray-900">94%</p>
                <p className="text-sm text-gray-500">Reported areas resolved</p>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-emerald-400 rounded-3xl opacity-20 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
