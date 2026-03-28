export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <section className="mb-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">About SVELTE LUXE</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We believe that premium performance wear should be accessible to everyone. SVELTE LUXE is
            dedicated to creating beautiful, functional clothing for the modern athlete.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-gray-600 mb-4">
            At SVELTE LUXE, we&apos;re committed to empowering athletes with premium performance wear that
            doesn&apos;t compromise on style. Every piece is designed with meticulous attention to detail.
          </p>
          <p className="text-gray-600 mb-4">
            We believe that luxury fitness wear should be more than just a status symbol. It should
            inspire confidence, support your performance, and make you feel incredible.
          </p>
          <p className="text-gray-600">
            Our collections are born from a deep understanding of women&apos;s athletic needs and a
            passion for sustainable, ethical production.
          </p>
        </div>
        <div className="bg-gray-100 rounded-lg h-96"></div>
      </section>

      {/* Values Section */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-12 text-center">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-gray-50 rounded-lg space-y-4">
            <h3 className="text-xl font-semibold">Quality First</h3>
            <p className="text-gray-600">
              Every product is crafted with premium materials and superior construction techniques
              to ensure longevity and performance.
            </p>
          </div>
          <div className="p-8 bg-gray-50 rounded-lg space-y-4">
            <h3 className="text-xl font-semibold">Sustainability</h3>
            <p className="text-gray-600">
              We&apos;re committed to ethical sourcing and environmentally responsible manufacturing
              practices.
            </p>
          </div>
          <div className="p-8 bg-gray-50 rounded-lg space-y-4">
            <h3 className="text-xl font-semibold">Innovation</h3>
            <p className="text-gray-600">
              Continuously pushing boundaries to create next-generation performance wear that
              adapts to your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-12 text-center">Our Team</h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto">
          SVELTE LUXE was founded by a diverse team of athletes, designers, and entrepreneurs
          dedicated to revolutionizing women&apos;s athletic wear. We&apos;re passionate about creating
          products that empower and inspire.
        </p>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white rounded-lg p-12 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to Experience Luxury Fitness?</h2>
        <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
          Explore our collection and discover the difference premium workout wear can make.
        </p>
        <button className="px-8 py-3 bg-white text-black font-semibold rounded hover:bg-gray-100 transition">
          Shop Now
        </button>
      </section>
    </div>
  );
}
