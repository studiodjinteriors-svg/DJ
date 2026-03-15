import { Award, Package, Clock, Palette } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: Award,
      title: 'Experienced Designers',
      description: 'Years of expertise in creating stunning interiors',
    },
    {
      icon: Package,
      title: 'Premium Materials',
      description: 'Only the finest quality materials and finishes',
    },
    {
      icon: Clock,
      title: 'On-Time Delivery',
      description: 'Projects completed within agreed timelines',
    },
    {
      icon: Palette,
      title: 'Customized Designs',
      description: 'Unique solutions tailored to your preferences',
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Us
          </h2>
          <p className="text-xl text-gray-600">
            Excellence in every detail
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-900 text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
