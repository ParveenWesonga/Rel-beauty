import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#111111] px-6 py-20 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#C9A24B]">
            Legal
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">Privacy Policy</h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            Your privacy matters to us. This policy explains how Rel Beauty
            Training Institute collects, uses and protects your information.
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-10 text-sm text-gray-500">
            Last updated: August 2026
          </p>

          <div className="space-y-10 text-gray-700">
            <section>
              <h2 className="text-2xl font-bold text-black">1. Introduction</h2>

              <p className="mt-4 leading-8">
                Rel Beauty Training Institute respects your privacy and is
                committed to protecting the personal information you provide
                when using our website, contacting us or applying for our
                courses.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">
                2. Information We Collect
              </h2>

              <p className="mt-4 leading-8">
                Depending on how you interact with us, we may collect
                information such as your name, email address, phone number,
                course of interest and any information you provide through our
                contact or application forms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">
                3. How We Use Your Information
              </h2>

              <p className="mt-4 leading-8">
                Information provided to us may be used to respond to enquiries,
                process applications, communicate with prospective and current
                students, provide information about our courses and improve our
                services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">
                4. Information Protection
              </h2>

              <p className="mt-4 leading-8">
                We take reasonable measures to protect personal information
                against unauthorized access, loss, misuse or disclosure.
                However, no method of transmitting or storing information
                electronically can be guaranteed to be completely secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">
                5. Sharing of Information
              </h2>

              <p className="mt-4 leading-8">
                We do not sell personal information to third parties. Personal
                information may only be shared where necessary to provide a
                requested service, comply with applicable legal requirements or
                protect the rights and security of the institute and its users.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">6. Cookies</h2>

              <p className="mt-4 leading-8">
                Our website may use cookies or similar technologies to improve
                functionality, understand how visitors use the website and
                enhance the overall user experience. You may adjust cookie
                settings through your browser.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">
                7. Your Privacy Rights
              </h2>

              <p className="mt-4 leading-8">
                Depending on applicable law, you may have rights concerning the
                personal information we hold about you, including the right to
                request access, correction or deletion of your information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">
                8. Changes to This Policy
              </h2>

              <p className="mt-4 leading-8">
                We may update this Privacy Policy from time to time to reflect
                changes to our services, practices or applicable requirements.
                Updates will be published on this page.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black">9. Contact Us</h2>

              <p className="mt-4 leading-8">
                If you have questions about this Privacy Policy or how your
                information is handled, please contact Rel Beauty Training
                Institute.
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
