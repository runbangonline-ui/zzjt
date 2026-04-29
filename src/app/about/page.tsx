import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-lora text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            About ZZJT
          </h1>
          <p className="font-inter text-slate-600 text-lg max-w-2xl mx-auto">
            Premium manufacturing &amp; custom solutions — delivering excellence
            since 2010.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-lora text-3xl font-bold text-slate-900 mb-6">
                Our Story
              </h2>
              <p className="font-inter text-slate-600 leading-relaxed mb-4">
                Founded in 2010 in Shenzhen, China, ZZJT has grown into a
                trusted manufacturing partner for brands worldwide. We specialize
                in premium hat production, intricate embroidery, hot-fix
                rhinestone decoration, and luxury packaging solutions.
              </p>
              <p className="font-inter text-slate-600 leading-relaxed mb-4">
                Our state-of-the-art facility combines traditional craftsmanship
                with modern technology, ensuring every product meets the highest
                international standards. We serve clients across Europe, North
                America, and the Middle East.
              </p>
              <p className="font-inter text-slate-600 leading-relaxed">
                Quality is not just a standard at ZZJT — it is our promise. From
                raw material selection to final inspection, we maintain rigorous
                quality control at every step of production.
              </p>
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/about-team.jpg"
                alt="ZZJT Design Team"
                width={800}
                height={600}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Info Card */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg">
            <h2 className="font-lora text-2xl font-bold text-slate-900 mb-8">
              Company Information
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="font-inter text-sm text-slate-500 mb-1">
                  Company Name
                </div>
                <div className="font-inter font-semibold text-slate-900">
                  深圳市泽众芯诚电子有限公司
                </div>
                <div className="font-inter text-slate-600 text-sm">
                  Shenzhen Zezhong Xincheng Electronics Co., Ltd.
                </div>
              </div>
              <div>
                <div className="font-inter text-sm text-slate-500 mb-1">
                  Established
                </div>
                <div className="font-inter font-semibold text-slate-900">
                  2010
                </div>
              </div>
              <div>
                <div className="font-inter text-sm text-slate-500 mb-1">
                  Location
                </div>
                <div className="font-inter font-semibold text-slate-900">
                  Shenzhen, Guangdong, China
                </div>
              </div>
              <div>
                <div className="font-inter text-sm text-slate-500 mb-1">
                  Registered Capital
                </div>
                <div className="font-inter font-semibold text-slate-900">
                  ¥5,000,000 RMB
                </div>
              </div>
              <div className="md:col-span-2">
                <div className="font-inter text-sm text-slate-500 mb-1">
                  Business Scope
                </div>
                <div className="font-inter font-semibold text-slate-900">
                  Hat Manufacturing · Embroidery · Hot-Fix Rhinestone · Custom
                  Design · Perfume &amp; Packaging · Premium Gift Boxes
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-lora text-3xl font-bold text-slate-900 mb-12 text-center">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-lora text-xl font-semibold text-slate-900 mb-3">
                Quality
              </h3>
              <p className="font-inter text-slate-600 text-sm">
                Every product undergoes strict quality control to ensure it meets
                your standards. ISO-certified processes guarantee consistent
                excellence.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-lora text-xl font-semibold text-slate-900 mb-3">
                Reliability
              </h3>
              <p className="font-inter text-slate-600 text-sm">
                On-time delivery and consistent quality you can count on, order
                after order. Efficient production ensures fast turnaround.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H2v-2a3 3 0 013-3h5a3 3 0 013 3v2zm0-10a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h3 className="font-lora text-xl font-semibold text-slate-900 mb-3">
                Partnership
              </h3>
              <p className="font-inter text-slate-600 text-sm">
                We work closely with you to understand and fulfill your unique
                requirements. Your success is our commitment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-slate-900">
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
              <div className="font-inter text-slate-400">
                Products Delivered
              </div>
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
    </div>
  );
}
