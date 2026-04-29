import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-lora text-2xl font-bold text-slate-900 mb-4">
              ZZJT
            </h3>
            <p className="font-inter text-slate-600 leading-relaxed mb-2 max-w-md">
              Premium manufacturing &amp; custom solutions — hats, embroidery,
              rhinestone decoration, and luxury packaging for global brands since
              2010.
            </p>
            <p className="font-inter text-slate-500 text-sm mb-6">
              深圳市泽众芯诚电子有限公司
              <br />
              Shenzhen Zezhong Xincheng Electronics Co., Ltd.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://zzjt168.en.alibaba.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white transition-colors"
                title="Alibaba Store"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white transition-colors"
                title="LinkedIn"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-inter text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Products &amp; Services
            </h4>
            <ul className="space-y-3">
              {[
                "Hat Manufacturing",
                "Embroidery",
                "Hot-Fix Rhinestone",
                "Custom Design",
                "Perfume & Packaging",
                "Gift Boxes",
              ].map((link) => (
                <li key={link}>
                  <Link
                    href="/products"
                    className="font-inter text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-inter text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3 font-inter text-slate-600">
              <li>Shenzhen, Guangdong, China</li>
              <li>
                <a
                  href="mailto:info@zzjt.net"
                  className="hover:text-slate-900 transition-colors"
                >
                  info@zzjt.net
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-slate-900 transition-colors"
                >
                  Request a Quote →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-slate-200">
          <p className="font-inter text-sm text-slate-500 text-center">
            © {new Date().getFullYear()} Shenzhen Zezhong Xincheng Electronics
            Co., Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
