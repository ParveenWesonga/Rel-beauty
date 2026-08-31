import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      {/* Main Footer */}
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4 md:px-12 lg:px-20">
        {/* About */}
        <div>
          <h2 className="text-2xl font-bold">
            <span className="text-[#C9A24B]">Rel</span> Beauty
          </h2>

          <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
            Empowering aspiring beauty professionals with practical skills,
            creativity and confidence to build successful careers.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold">Quick Links</h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-gray-400">
            <Link href="/" className="transition hover:text-[#C9A24B]">
              Home
            </Link>

            <Link href="/about" className="transition hover:text-[#C9A24B]">
              About Us
            </Link>

            <Link href="/courses" className="transition hover:text-[#C9A24B]">
              Courses
            </Link>

            <Link
              href="/admissions"
              className="transition hover:text-[#C9A24B]"
            >
              Admissions
            </Link>

            <Link href="/contact" className="transition hover:text-[#C9A24B]">
              Contact Us
            </Link>
          </div>
        </div>

        {/* Courses */}
        <div>
          <h3 className="text-lg font-semibold">Our Courses</h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-gray-400">
            <Link
              href="/courses/hairdressing"
              className="transition hover:text-[#C9A24B]"
            >
              Hairdressing
            </Link>

            <Link
              href="/courses/nail-technology"
              className="transition hover:text-[#C9A24B]"
            >
              Nail Technology
            </Link>

            <Link
              href="/courses/wig-installation"
              className="transition hover:text-[#C9A24B]"
            >
              Wig Installation
            </Link>

            <Link
              href="/courses/makeup-artistry"
              className="transition hover:text-[#C9A24B]"
            >
              Makeup Artistry
            </Link>

            <Link
              href="/courses/beauty-therapy"
              className="transition hover:text-[#C9A24B]"
            >
              Beauty Therapy
            </Link>

            <Link
              href="/courses/cosmetology"
              className="transition hover:text-[#C9A24B]"
            >
              Cosmetology
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold">Contact Us</h3>

          <div className="mt-5 space-y-4 text-sm text-gray-400">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#C9A24B]">
                Phone
              </p>

              <p className="mt-1">+254 700 000 000</p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-[#C9A24B]">
                Email
              </p>

              <p className="mt-1">info@relbeauty.co.ke</p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-[#C9A24B]">
                Location
              </p>

              <p className="mt-1">Utange, Mombasa</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-6 py-6 text-center text-xs md:px-12 lg:px-20">
          <p className="text-[#C9A24B]">
            © 2026 Rel Beauty Training Institute. All rights reserved.
          </p>

          <span className="text-[#C9A24B]">·</span>

          <Link
            href="/terms"
            className="text-[#C9A24B] transition hover:text-[#E0BD68]"
          >
            Terms & Conditions
          </Link>

          <span className="text-[#C9A24B]">·</span>

          <Link
            href="/privacy"
            className="text-[#C9A24B] transition hover:text-[#E0BD68]"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
