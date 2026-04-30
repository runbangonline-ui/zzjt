import Link from "next/link";
import { productCategories } from "@/data/products";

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
            Comprehensive manufacturing solutions — from premium headwear to luxury packaging, tailored to your needs.
          </p>
        </div>
      </section>

      {productCategories.map((cat, ci) => (
        <section key={cat.id} className={`py-16 ${ci % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-lora text-3xl md:text-4xl font-bold text-slate-900 mb-3">{cat.name}</h2>
              <p className="font-inter text-slate-600 max-w-xl mx-auto">{cat.description}</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {cat.items.map((product) => (
                <div key={product.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-lg transition-shadow group">
                  {/* Product image */}
                  <div className="relative aspect-square bg-gradient-to-br from-slate-100 to-slate-200">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="font-ibm-plex-mono text-2xl font-bold text-slate-300 mb-1">
                          {product.id.split('-')[0].toUpperCase()}
                        </div>
                        <div className="font-inter text-xs text-slate-400">{product.category}</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-lora text-sm font-semibold text-slate-900 mb-1 leading-tight group-hover:text-amber-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="font-inter text-xs text-slate-500 mb-3 leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-600 font-inter text-xs rounded-full">
                        MOQ: {product.minOrder}
                      </span>
                      <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-600 font-inter text-xs rounded-full">
                        {product.leadTime}
                      </span>
                    </div>
                    <Link
                      href="/contact"
                      className="block w-full text-center py-2 bg-slate-900 text-white font-inter text-xs font-medium rounded-full hover:bg-amber-600 transition-colors"
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx--auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-lora text-3xl font-bold text-white mb-4">Need Something Custom?</h2>
          <p className="font-inter text-slate-300 mb-8 max-w-2xl mx-auto">
            We specialize in custom designs and OEM/ODM services. Share your ideas and we&apos;ll make them reality.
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