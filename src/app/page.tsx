import Link from "next/link";
import Image from "next/image";

const products = [
  {
    title: "Hat Manufacturing",
    description:
      "Premium quality hats crafted with precision — baseball caps, beanies, bucket hats, visors, and more for global brands.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M24 4C14 4 6 12 6 22C6 28 10 33 16 36V44H32V36C38 33 42 28 42 22C42 12 34 4 24 4Z" />
        <path d="M16 22C16 22 20 26 24 26C28 26 32 22 32 22" />
      </svg>
    ),
  },
  {
    title: "Embroidery Services",
    description:
      "Intricate embroidery with state-of-the-art machinery. Custom logos, patterns, and designs brought to life with precision.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="24" cy="24" r="18" />
        <path d="M24 6V42M6 24H42" />
        <circle cx="24" cy="24" r="8" />
      </svg>
    ),
  },
  {
    title: "Hot-Fix Rhinestone",
    description:
      "Dazzling rhinestone applications using advanced hot-fix technology. Add sparkle and luxury to any product.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="24,4 44,14 44,34 24,44 4,34 4,14" />
        <circle cx="24" cy="24" r="6" />
      </svg>
    ),
  },
  {
    title: "Custom Design",
    description:
      "Bring your vision to reality. Our design team works closely with you to create unique, personalized products.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="8" y="8" width="32" height="32" rx="4" />
        <path d="M16 24L22 30L32 18" />
      </svg>
    ),
  },
  {
    title: "Perfume & Packaging",
    description:
      "Elegant perfume boxes and packaging solutions. Premium materials and finishes for luxury brand presentation.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 16H40V40C40 42.2 38.2 44 36 44H12C9.8 44 8 42.2 8 40V16Z" />
        <path d="M16 16V12C16 9.8 17.8 8 20 8H28C30.2 8 32 9.8 32 12V16" />
      </svg>
    ),
  },
  {
    title: "Premium Gift Boxes",
    description:
      "Exquisite gift boxes for export markets. Crafted to impress, designed to protect, finished to perfection.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 8H36L40 16V40C40 42.2 38.2 44 36 44H12C9.8 44 8 42.2 8 40V16L12 8Z" />
        <path d="M8 16H40" />
        <path d="M20 24L24 28L32 20" />
      </svg>
    ),
  },
];

const features = [
  {
    title: "Quality Assurance",
    description: "Rigorous quality control at every stage. ISO-certified processes ensure consistent excellence.",
  },
  {
    title: "Fast Turnaround",
    description: "Efficient production lines and streamlined processes deliver your orders on time, every time.",
  },
  {
    title: "Global Shipping",
    description: "Reliable logistics network covering Europe, Americas, Middle East, and beyond.",
  },
  {
    title: "Custom Solutions",
    description: "Flexible manufacturing tailored to your unique specifications and brand requirements.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-banner.jpg"
            alt="ZZJT Manufacturing"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-slate-900/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-lora text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Premium Manufacturing
            <br />
            <span className="text-amber-300">&amp; Custom Solutions</span>
          </h1>
          <p className="font-inter text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed">
            Delivering excellence in hat production, embroidery, rhinestone
            decoration, and luxury packaging for global markets since 2010.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-slate-900 font-inter font-medium rounded-full hover:bg-amber-300 transition-colors"
            >
              Get a Quote
            </Link>
            <Link
              href="/products"
              className="px-8 py-4 border-2 border-white text-white font-inter font-medium rounded-full hover:bg-white/10 transition-colors"
            >
              Explore Products
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-white/60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Products & Services Section */}
      <section id="products" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-lora text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Our Products &amp; Services
            </h2>
            <p className="font-inter text-slate-600 max-w-2xl mx-auto">
              Comprehensive manufacturing solutions tailored to your needs — from
              headwear to luxury packaging.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="group bg-slate-50 rounded-2xl p-8 hover:shadow-xl hover:bg-white transition-all duration-300 border border-slate-100"
              >
                <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center mb-6 text-white group-hover:bg-amber-500 transition-colors">
                  <div className="w-7 h-7">{product.icon}</div>
                </div>
                <h3 className="font-lora text-xl font-semibold text-slate-900 mb-3">
                  {product.title}
                </h3>
                <p className="font-inter text-sm text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 border-2 border-slate-900 text-slate-900 font-inter font-medium rounded-full hover:bg-slate-900 hover:text-white transition-colors"
            >
              View All Products
              <svg
                className="w-4 h-4 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-lora text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Why Choose Us
              </h2>
              <p className="font-inter text-slate-600 text-lg leading-relaxed mb-8">
                Your trusted partner for premium manufacturing. We combine
                traditional craftsmanship with modern technology, ensuring every
                product meets the highest international standards.
              </p>
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-inter text-lg font-semibold text-slate-900 mb-1">
                        {feature.title}
                      </h3>
                      <p className="font-inter text-slate-600 text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-white rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/factory-production.jpg"
                  alt="ZZJT Factory"
                  width={800}
                  height={600}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-lora text-5xl font-bold text-white mb-2">
                15+
              </div>
              <div className="font-inter text-slate-400">Years Experience</div>
            </div>
            <div>
              <div className="font-lora text-5xl font-bold text-white mb-2">
                500+
              </div>
              <div className="font-inter text-slate-400">Global Clients</div>
            </div>
            <div>
              <div className="font-lora text-5xl font-bold text-white mb-2">
                1M+
              </div>
              <div className="font-inter text-slate-400">Products Delivered</div>
            </div>
            <div>
              <div className="font-lora text-5xl font-bold text-white mb-2">
                50+
              </div>
              <div className="font-inter text-slate-400">Countries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-lora text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-inter text-slate-600 text-lg mb-10 max-w-2xl mx-auto">
            Let&apos;s discuss your project. Our team is ready to bring your
            vision to life with premium quality and fast turnaround.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-slate-900 text-white font-inter font-medium rounded-full hover:bg-slate-800 transition-colors"
          >
            Contact Us
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
