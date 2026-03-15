export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              About DJ Interiors
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              DJ Interiors is a professional interior design studio creating
              elegant, functional, and personalized spaces for homes and
              businesses.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              With years of expertise and a passion for design excellence, we
              transform ordinary spaces into extraordinary experiences that
              reflect your unique style and enhance your lifestyle.
            </p>
          </div>
          <div className="relative h-96 overflow-hidden">
            <img
              src="https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Interior Design Studio"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
