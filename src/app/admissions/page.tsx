import Link from "next/link";
import Navbar from "../../components/layout/Navbar";

export default function AdmissionsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="bg-[#111111] px-6 py-20 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#C9A24B]">
            Admissions
          </p>

          <h1 className="max-w-4xl text-4xl font-bold md:text-6xl">
            Start Your Journey With Rel Beauty
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            Take the first step towards building your skills and pursuing a
            rewarding career in the beauty industry.
          </p>
        </div>
      </section>

      {/* How to Apply */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="inline-block border border-[#C9A24B] px-3 py-1 text-xs font-semibold text-[#C9A24B]">
              Admissions Process
            </span>

            <h2 className="mt-5 text-3xl font-bold md:text-4xl">
              How to Apply
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Joining Rel Beauty is simple. Follow these steps to begin your
              training journey.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="border border-gray-200 p-7">
              <span className="text-4xl font-bold text-[#C9A24B]">01</span>

              <h3 className="mt-5 text-xl font-bold">Choose Your Course</h3>

              <p className="mt-3 leading-7 text-gray-600">
                Explore our available beauty programmes and select the course
                that best matches your interests and career goals.
              </p>
            </div>

            <div className="border border-gray-200 p-7">
              <span className="text-4xl font-bold text-[#C9A24B]">02</span>

              <h3 className="mt-5 text-xl font-bold">
                Complete Your Application
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Fill in your details and provide the required information to
                begin the admission process.
              </p>
            </div>

            <div className="border border-gray-200 p-7">
              <span className="text-4xl font-bold text-[#C9A24B]">03</span>

              <h3 className="mt-5 text-xl font-bold">Begin Your Training</h3>

              <p className="mt-3 leading-7 text-gray-600">
                Once your application is processed, prepare to begin your
                practical beauty training at Rel Beauty.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="bg-[#111111] px-6 py-20 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <span className="inline-block border border-[#C9A24B] px-3 py-1 text-xs font-semibold text-[#C9A24B]">
                Requirements
              </span>

              <h2 className="mt-5 text-3xl font-bold md:text-4xl">
                What You Need to Apply
              </h2>

              <p className="mt-5 leading-8 text-gray-300">
                Applicants should prepare the following information and
                documents when applying for a programme at Rel Beauty.
              </p>
            </div>

            <div className="space-y-4">
              <div className="border border-gray-700 p-5">
                <p className="font-semibold">01. Identification</p>
                <p className="mt-2 text-sm text-gray-400">
                  A valid national identification document or equivalent.
                </p>
              </div>

              <div className="border border-gray-700 p-5">
                <p className="font-semibold">02. Academic Documents</p>
                <p className="mt-2 text-sm text-gray-400">
                  Relevant academic certificates or examination results.
                </p>
              </div>

              <div className="border border-gray-700 p-5">
                <p className="font-semibold">03. Passport Photograph</p>
                <p className="mt-2 text-sm text-gray-400">
                  A recent passport-size photograph.
                </p>
              </div>

              <div className="border border-gray-700 p-5">
                <p className="font-semibold">04. Commitment to Learning</p>
                <p className="mt-2 text-sm text-gray-400">
                  A willingness to participate in practical training and
                  complete the selected programme.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <span className="inline-block border border-[#C9A24B] px-3 py-1 text-xs font-semibold text-[#C9A24B]">
              Apply Today
            </span>

            <h2 className="mt-5 text-3xl font-bold md:text-4xl">
              Application Form
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Complete the form below and provide your details to begin your
              application.
            </p>
          </div>

          <form className="space-y-8">
            {/* Personal Information */}
            <div className="border border-gray-200 p-6 md:p-8">
              <h3 className="text-xl font-bold">Personal Information</h3>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="firstName"
                    className="mb-2 block text-sm font-semibold"
                  >
                    First Name
                  </label>

                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    placeholder="Enter your first name"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#C9A24B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Last Name
                  </label>

                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Enter your last name"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#C9A24B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#C9A24B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#C9A24B]"
                  />
                </div>
              </div>
            </div>

            {/* Course Information */}
            <div className="border border-gray-200 p-6 md:p-8">
              <h3 className="text-xl font-bold">Course Information</h3>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="course"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Select Course
                  </label>

                  <select
                    id="course"
                    name="course"
                    className="w-full border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#C9A24B]"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a course
                    </option>

                    <option value="hairdressing">
                      Certificate in Hairdressing
                    </option>

                    <option value="nail-technology">
                      Certificate in Nail Technology
                    </option>

                    <option value="wig-installation">
                      Certificate in Wig Installation
                    </option>

                    <option value="makeup-artistry">
                      Certificate in Makeup Artistry
                    </option>

                    <option value="beauty-therapy">
                      Certificate in Beauty Therapy
                    </option>

                    <option value="cosmetology">
                      Certificate in Cosmetology
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="intake"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Preferred Intake
                  </label>

                  <select
                    id="intake"
                    name="intake"
                    className="w-full border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#C9A24B]"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select an intake
                    </option>

                    <option value="january">January</option>
                    <option value="may">May</option>
                    <option value="september">September</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="border border-gray-200 p-6 md:p-8">
              <h3 className="text-xl font-bold">Additional Information</h3>

              <div className="mt-6">
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Tell us about yourself
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tell us about your interests, goals or any questions you may have..."
                  className="w-full resize-none border border-gray-300 px-4 py-3 outline-none focus:border-[#C9A24B]"
                />
              </div>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="bg-[#C9A24B] px-10 py-4 font-semibold text-black transition hover:bg-[#E0BD68]"
              >
                Submit Application
              </button>

              <p className="mt-4 text-xs text-gray-500">
                By submitting this form, you confirm that the information
                provided is accurate.
              </p>
            </div>
          </form>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-gray-100 px-6 py-20 text-center md:px-12 lg:px-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-[#C9A24B]">
            Have Questions?
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Need More Information?
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            If you have questions about our courses, admissions or training
            programmes, get in touch with the Rel Beauty team.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-block border border-[#C9A24B] px-8 py-4 font-semibold text-black transition hover:bg-[#C9A24B]"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}
