import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#111111] px-6 py-20 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#C9A24B]">
            Legal
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">Terms & Conditions</h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            Please read these terms carefully before using the Rel Beauty
            Training Institute website and services.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-10 text-sm text-gray-500">
            Last updated: August 2026
          </p>

          <div className="space-y-10 text-gray-700">
            <section>
              <h2 className="text-2xl font-bold text-black">1. Introduction</h2>

              <p className="mt-4 leading-8">
                These Terms & Conditions govern your use of the Rel Beauty
                Training Institute website and the services provided through it.
                By accessing or using this website, you agree to comply with
                these terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">2. Our Courses</h2>

              <p className="mt-4 leading-8">
                Rel Beauty Training Institute provides practical training
                programmes in various areas of beauty and personal care. Course
                information, including duration, fees, requirements and intakes,
                may be updated from time to time.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">3. Admissions</h2>

              <p className="mt-4 leading-8">
                Submission of an application does not automatically guarantee
                admission. Applications are subject to the institute&apos;s
                admission requirements and available spaces.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">
                4. Fees and Payments
              </h2>

              <p className="mt-4 leading-8">
                Students are responsible for paying applicable course fees
                within the timelines communicated by the institute. Specific
                payment arrangements, deadlines and refund policies may apply
                depending on the programme.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">5. Website Use</h2>

              <p className="mt-4 leading-8">
                You agree to use this website for lawful purposes and not to
                misuse, disrupt or attempt to gain unauthorized access to any
                part of the website or its systems.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">
                6. Intellectual Property
              </h2>

              <p className="mt-4 leading-8">
                Unless otherwise stated, content on this website, including
                text, graphics, logos, images and design elements, belongs to or
                is used by Rel Beauty Training Institute and may not be
                reproduced without appropriate permission.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">
                7. Changes to These Terms
              </h2>

              <p className="mt-4 leading-8">
                Rel Beauty Training Institute may update these Terms &
                Conditions when necessary. Any changes will be reflected on this
                page.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">8. Contact Us</h2>

              <p className="mt-4 leading-8">
                If you have questions about these Terms & Conditions, please
                contact the institute through the information provided on our
                Contact Us page.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-block bg-[#C9A24B] px-7 py-3 font-semibold text-black transition hover:bg-[#E0BD68]"
              >
                Contact Us
              </Link>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
