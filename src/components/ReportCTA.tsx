import { useState } from 'react';
import { MapPin, Send, CheckCircle, Camera, MessageSquare } from 'lucide-react';

export default function ReportCTA() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ location: '', description: '', category: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ location: '', description: '', category: '' });
    }, 4000);
  };

  return (
    <section id="report" className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="text-emerald-600 font-semibold text-sm tracking-widest uppercase">Take Action</span>
            <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              See Waste?{' '}
              <span className="text-emerald-500">Report It.</span>
            </h2>
            <p className="mt-5 text-lg text-gray-600 leading-relaxed">
              Help us identify problem areas and make a difference in your community. Together, we can turn awareness
              into action for a cleaner planet.
            </p>

            <div className="mt-10 space-y-6">
              {[
                { icon: MapPin, title: 'Pin the Location', desc: 'Enter the address or area where waste is accumulating.' },
                { icon: Camera, title: 'Describe the Issue', desc: 'Tell us what kind of waste and how severe it is.' },
                { icon: MessageSquare, title: 'Submit Your Report', desc: 'Your report is sent to relevant authorities and community leaders.' },
              ].map(({ icon: Icon, title, desc }, i) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center relative">
                    <Icon className="w-5 h-5 text-emerald-600" />
                    {i < 2 && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-6 bg-emerald-200 mt-0.5" />
                    )}
                  </div>
                  <div className="pt-1">
                    <p className="font-semibold text-gray-900">{title}</p>
                    <p className="text-sm text-gray-500 mt-1">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 lg:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-emerald-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Report Submitted!</h3>
                <p className="mt-2 text-gray-500 text-sm">
                  Thank you for helping keep your community clean. We'll look into this right away.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Submit a Waste Report</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={form.location}
                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                        placeholder="e.g. Corner of Main St and Oak Ave"
                        className="w-full pl-10 pr-4 py-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent placeholder:text-gray-400 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Waste Category</label>
                    <select
                      required
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent text-gray-700 bg-white transition"
                    >
                      <option value="">Select a category</option>
                      <option>Household Waste</option>
                      <option>Industrial Waste</option>
                      <option>Plastic & Packaging</option>
                      <option>Organic Waste</option>
                      <option>Hazardous Materials</option>
                      <option>Electronic Waste</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
                    <textarea
                      required
                      rows={4}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Describe the waste situation, severity, and any other relevant details..."
                      className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent placeholder:text-gray-400 resize-none transition"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 text-base"
                  >
                    <Send className="w-4 h-4" />
                    Submit Report
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
