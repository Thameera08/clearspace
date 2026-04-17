import { MapPin, Recycle, Users, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: MapPin,
    title: 'Waste Hotspot Reporting',
    description:
      'Users can report locations where garbage or waste is accumulating. This helps identify areas that need urgent cleanup or attention.',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
    border: 'border-rose-100',
    accent: 'group-hover:bg-rose-500',
  },
  {
    icon: Recycle,
    title: 'Waste Reduction Awareness',
    description:
      'Educational content helps users understand how to reduce waste in everyday life, including recycling tips and sustainable habits.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    accent: 'group-hover:bg-emerald-500',
  },
  {
    icon: Users,
    title: 'Community Participation',
    description:
      'Citizens can contribute by reporting issues, sharing information, and participating in cleanup initiatives.',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    accent: 'group-hover:bg-blue-500',
  },
  {
    icon: BarChart3,
    title: 'Waste Monitoring',
    description:
      'The platform allows communities to track areas where waste frequently collects, helping authorities improve waste management systems.',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    accent: 'group-hover:bg-amber-500',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-emerald-600 font-semibold text-sm tracking-widest uppercase">Key Features</span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
            Everything You Need to{' '}
            <span className="text-emerald-500">Make a Difference</span>
          </h2>
          <p className="mt-5 text-lg text-gray-600">
            Our platform gives individuals and communities the tools to tackle waste pollution effectively and collectively.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map(({ icon: Icon, title, description, color, bg, border, accent }) => (
            <div
              key={title}
              className={`group relative bg-white rounded-2xl p-6 border ${border} hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-default`}
            >
              <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mb-5 transition-colors duration-300 ${accent} [&>svg]:transition-colors [&>svg]:duration-300 group-hover:[&>svg]:text-white`}>
                <Icon className={`w-6 h-6 ${color}`} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">{title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
