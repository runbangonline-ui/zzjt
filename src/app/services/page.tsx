import Link from "next/link";
import Image from "next/image";

const services = [
  {
    title: "Custom Manufacturing",
    description:
      "Full-service production from design to delivery. We handle everything so you can focus on your brand.",
    steps: [
      "Design consultation & prototyping",
      "Material selection & sourcing",
      "Sample production & approval",
      "Bulk manufacturing",
      "Quality inspection",
      "Packaging & shipping",
    ],
    image: "/images/factory-production.jpg",
  },
  {
    title: "Embroidery Services",
    description:
      "Professional embroidery with state-of-the-art machinery. Custom logos, patterns, and designs brought to life with precision.",
    features: [
      "3D puff embroidery",
      "Flat & satin stitch",
      "Appliqué & tackle twill",
      "Multi-color (up to 15 colors)",
      "High stitch density for detail",
    ],
    image: "/images/product-showcase.jpg",
  },
  {
    title: "Hot-Fix Rhinestone",
    description:
      "Dazzling rhinestone applications using advanced hot-fix technology. Add sparkle and luxury to any product.",
    features: [
      "Hot-fix iron-on application",
      "Crystal & rhinestone varieties",
      "Custom patterns & logo layouts",
      "Wash-resistant durability",
      "Multiple stone sizes (ss6-ss30)",
    ],
    image: null,
  },
  {
    title: "Packaging Solutions",
    description:
      "Custom packaging to protect and present your products. From simple to luxury — perfume boxes, gift boxes, and more.",
    features: [
      "Perfume & cosmetic boxes",
      "Premium gift boxes",
      "Custom die-cut shapes",
      "Foil stamping & embossing",
      "Eco-friendly options",
    ],
    image: null,
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-lora text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Our Services
          </h1>
          <p className="font-inter text-slate-600 text-lg max-w-2xl mx-auto">
            Comprehensive manufacturing services to bring your brand vision to
            life — from headwear to luxury packaging.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="inline-block px-3 py-1 bg-slate-100 rounded-full font-inter text-xs text-slate-600 mb-4">
                    Service {String(index + 1).padStart(2, "0")}
                  </div>
                  <h2 className="font-lora text-3xl font-bold text-slate-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="font-inter text-slate-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {(service.steps || service.features || []).map(
                      (item, iIndex) => (
                        <li
                          key={iIndex}
                          className="flex items-center space-x-3"
                        >
                          <div className="w-6 h-6 bg-slate-900 rounded-full flex items-center justify-center flex-shrink-0">
                            <svg
                              className="w-3 h-3 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                          <span className="font-inter text-slate-700">
                            {item}
                          </span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  {service.image ? (
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                      <Image
                        src={service.image}
                        alt={service.title}
                        width={800}
                        height={600}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl flex items-center justify-center">
                      <div className="text-center">
                        <div className="font-lora text-6xl font-bold text-slate-300 mb-2">
                          {String(index + 1).padStart(2, "0")}
                        </div>
                        <div className="font-inter text-sm text-slate-400 uppercase tracking-widest">
                          {service.title}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-lora text-3xl font-bold text-slate-900 mb-4">
            Ready to Start?
          </h2>
          <p className="font-inter text-slate-600 mb-8 max-w-2xl mx-auto">
            Contact us to discuss your project requirements. OEM &amp; ODM
            services available.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-slate-900 text-white font-inter font-medium rounded-full hover:bg-slate-800 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
