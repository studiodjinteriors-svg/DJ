import { useState } from 'react';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Living Rooms', 'Bedrooms', 'Kitchens', 'Wardrobes & Storage', 'Office Spaces'];

  const projects = [
    {
      category: 'Living Rooms',
      image: '/portfolio/WhatsApp_Image_2026-03-15_at_3.08.34_PM.jpeg',
      title: 'Modern Living Space with Blue TV Unit',
    },
    {
      category: 'Bedrooms',
      image: '/portfolio/WhatsApp_Image_2026-03-15_at_3.08.40_PM_(1).jpeg',
      title: 'Contemporary Bedroom Design',
    },
    {
      category: 'Wardrobes & Storage',
      image: '/portfolio/WhatsApp_Image_2026-03-15_at_3.08.41_PM_(1).jpeg',
      title: 'Luxury Wardrobe with Gold Accents',
    },
    {
      category: 'Kitchens',
      image: '/portfolio/WhatsApp_Image_2026-03-15_at_3.08.41_PM.jpeg',
      title: 'Contemporary Pink Kitchen',
    },
    {
      category: 'Office Spaces',
      image: '/portfolio/WhatsApp_Image_2026-03-15_at_3.11.16_PM.jpeg',
      title: 'Modern Office Interior',
    },
  ];

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Portfolio
          </h2>
          <p className="text-xl text-gray-600">
            Explore our stunning interior design projects
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden aspect-square cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm">{project.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
