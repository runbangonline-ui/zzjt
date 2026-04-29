import Link from "next/link";

const products = [
  {
    title: "Hat Manufacturing",
    description:
      "Premium quality hats crafted with precision. From baseball caps to bucket hats, we deliver exceptional headwear for global brands.",
    features: [
      "Baseball caps & snapbacks",
      "Beanies & knit hats",
      "Bucket hats & sun hats",
      "Visors & trucker hats",
    ],
  },
  {
    title: "Embroidery Services",
    description:
      "Intricate embroidery work with state-of-the-art machinery. Custom logos, patterns, and designs brought to life with precision stitching.",
    features: [
      "Custom logo embroidery",
      "3D puff embroidery",
      "Multi-color stitching",
      "Appliqué & tackle twill",
    ],
  },
  {
    title: "Hot-Fix Rhinestone",
    description:
      "Dazzling rhinestone applications using advanced hot-fix technology. Add sparkle and luxury to any hat or garment.",
    features: [
      "Hot-fix application",
      "Various stone sizes",
      "Custom patterns & logos",
      "Durable wash-resistant",
    ],
  },
  {
    title: "Custom Design",
    description:
      "Bring your vision to reality. Our design team works closely with you to create unique, personalized products from concept to production.",
    features: [
      "Design consultation",
      "Sample production",
      "Low minimum orders",
      "Full customization",
    ],
  },
  {
    title: "Perfume & Packaging",
    description:
      "Elegant perfume boxes and packaging solutions. Premium materials and finishes for luxury brand presentation.",
    features: [
      "Rigid & folding boxes",
      "Custom die-cut shapes",
      "Foil stamping & embossing",
      "Premium finishing",
    ],
  },
  {
    title: "Premium Gift Boxes",
    description:
      "Exquisite gift boxes for export markets. Crafted to impress, designed to protect, finished to perfection.",
    features: [
      "Magnetic closure boxes",
      "Window & display boxes",
      "Custom inserts & trays",
      "Eco-friendly options",
    ],
  },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-lora text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Our Products &amp; Services
          </h1>
          <p className="font-inter text-slate-600 text-lg max-w-2xl mx-auto">
            Comprehensive manufacturing solutions — from premium headwear to
            luxury packaging, tailored to your needs.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-slate-50 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow border border-slate-100"
              >
                <div className="h-48 bg-gradient-to-br from-slate-200 to-slate-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-lora font-bold text-slate-400 mb-1">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div className="font-inter text-xs text-slate-400 uppercase tracking-wider">
                      {product.title}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-lora text-xl font-semibold text-slate-900 mb-2">
                    {product.title}
                  </h3>
                  <p className="font-inter text-slate-600 text-sm mb-4 leading-relaxed">
                    {product.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, fIndex) => (
                      <li
                        key={fIndex}
                        className="flex items-center space-x-2 font-inter text-xs text-slate-500"
                      >
                        <svg
                          className="w-4 h-4 text-slate-400 flex-shrink-0"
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
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="block w-full text-center py-3 bg-slate-900 text-white font-inter text-sm font-medium rounded-full hover:bg-slate-800 transition-colors"
                  >
                    Get Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-lora text-3xl font-bold text-white mb-4">
            Need Something Custom?
          </h2>
          <p className="font-inter text-slate-300 mb-8 max-w-2xl mx-auto">
            We specialize in custom designs and OEM/ODM services. Share your
            ideas and we&apos;ll make them reality.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-slate-900 font-inter font-medium rounded-full hover:bg-slate-100 transition-colors"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  );
}
