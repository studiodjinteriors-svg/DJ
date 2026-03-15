import { Home, UtensilsCrossed, Armchair, Building2, Briefcase, Package } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Home,
      title: 'Residential Interiors',
      description: 'Complete home interior solutions tailored to your lifestyle',
    },
    {
      icon: UtensilsCrossed,
      title: 'Modular Kitchens',
      description: 'Functional and stylish kitchen designs with premium finishes',
    },
    {
      icon: Armchair,
      title: 'Wardrobes & Storage',
      description: 'Custom storage solutions that maximize space efficiency',
    },
    {
      icon: Armchair,
      title: 'Living Room Design',
      description: 'Elegant living spaces that reflect your personality',
    },
    {
      icon: Building2,
      title: 'Office Interiors',
      description: 'Professional workspace designs that boost productivity',
    },
    {
      icon: Package,
      title: 'Turnkey Solutions',
      description: 'End-to-end interior design and execution services',
    },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600">
            Comprehensive interior design solutions for every space
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 hover:shadow-xl transition-all duration-300 group"
            >
              <service.icon className="w-12 h-12 text-gray-900 mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
