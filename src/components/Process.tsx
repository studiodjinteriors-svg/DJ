import { MessageSquare, Lightbulb, Hammer, CheckCircle } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      icon: MessageSquare,
      title: 'Consultation',
      description: 'We discuss your vision, requirements, and budget to understand your needs',
    },
    {
      icon: Lightbulb,
      title: 'Concept & Design',
      description: 'Our designers create detailed plans and 3D visualizations of your space',
    },
    {
      icon: Hammer,
      title: 'Execution',
      description: 'Expert craftsmen bring the design to life with precision and quality',
    },
    {
      icon: CheckCircle,
      title: 'Project Delivery',
      description: 'Final inspection and handover of your beautifully transformed space',
    },
  ];

  return (
    <section id="process" className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How We Work
          </h2>
          <p className="text-xl text-gray-300">
            Our streamlined process ensures exceptional results
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm mb-6 mx-auto">
                <step.icon className="w-10 h-10" />
              </div>
              <div className="text-6xl font-bold text-white/20 mb-4">
                {(index + 1).toString().padStart(2, '0')}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-300 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
