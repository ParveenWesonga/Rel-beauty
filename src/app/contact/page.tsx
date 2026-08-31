import Link from "next/link";
import Navbar from "../../components/layout/Navbar";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="bg-[#111111] px-6 py-20 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#C9A24B]">
            Contact Us
          </p>

          <h1 className="max-w-4xl text-4xl font-bold md:text-6xl">
            We&apos;d Love to Hear From You
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            Have questions about our courses, admissions or training programmes?
            Get in touch with the Rel Beauty team.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="inline-block border border-[#C9A24B] px-3 py-1 text-xs font-semibold text-[#C9A24B]">
              Get In Touch
            </span>

            <h2 className="mt-5 text-3xl font-bold md:text-4xl">
              How Can We Help?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Whether you are interested in joining a course or simply want to
              learn more about Rel Beauty, our team is ready to assist you.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Phone */}
            <div className="border border-gray-200 p-7">
              <div className="flex h-12 w-12 items-center justify-center bg-[#111111] text-xl text-[#C9A24B]">
                ☎
              </div>

              <h3 className="mt-5 text-xl font-bold">Phone</h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Speak directly with our admissions team.
              </p>

              <p className="mt-4 font-semibold text-black">+254 700 000 000</p>
            </div>

            {/* Email */}
            <div className="border border-gray-200 p-7">
              <div className="flex h-12 w-12 items-center justify-center bg-[#111111] text-xl text-[#C9A24B]">
                ✉
              </div>

              <h3 className="mt-5 text-xl font-bold">Email</h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Send us your questions and enquiries.
              </p>

              <p className="mt-4 break-all font-semibold text-black">
                info@relbeauty.co.ke
              </p>
            </div>

            {/* Location */}
            <div className="border border-gray-200 p-7">
              <div className="flex h-12 w-12 items-center justify-center bg-[#111111] text-xl text-[#C9A24B]">
                📍
              </div>

              <h3 className="mt-5 text-xl font-bold">Visit Us</h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Come and visit our training institute.
              </p>

              <p className="mt-4 font-semibold text-black">Utange, Mombasa</p>
            </div>

            {/* Hours */}
            <div className="border border-gray-200 p-7">
              <div className="flex h-12 w-12 items-center justify-center bg-[#111111] text-xl text-[#C9A24B]">
                ◷
              </div>

              <h3 className="mt-5 text-xl font-bold">Opening Hours</h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Monday – Friday
              </p>

              <p className="mt-4 font-semibold text-black">8:00 AM – 5:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="bg-gray-100 px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <span className="inline-block border border-[#C9A24B] px-3 py-1 text-xs font-semibold text-[#C9A24B]">
              Send a Message
            </span>

            <h2 className="mt-5 text-3xl font-bold md:text-4xl">
              Have a Question?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Fill in the form below and we&apos;ll get back to you.
            </p>
          </div>

          <form className="border border-gray-200 bg-white p-6 md:p-10">
            <div className="grid gap-6 md:grid-cols-2">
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

            <div className="mt-6">
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-semibold"
              >
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What would you like to ask us about?"
                className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#C9A24B]"
              />
            </div>

            <div className="mt-6">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-semibold"
              >
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Write your message here..."
                className="w-full resize-none border border-gray-300 px-4 py-3 outline-none focus:border-[#C9A24B]"
              />
            </div>

            <div className="mt-8">
              <button
                type="submit"
                className="bg-[#C9A24B] px-10 py-4 font-semibold text-black transition hover:bg-[#E0BD68]"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Location */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <span className="inline-block border border-[#C9A24B] px-3 py-1 text-xs font-semibold text-[#C9A24B]">
                Find Us
              </span>

              <h2 className="mt-5 text-3xl font-bold md:text-4xl">
                Visit Rel Beauty
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                We welcome prospective students and visitors who would like to
                learn more about our programmes and training environment.
              </p>

              <div className="mt-8 space-y-5">
                <div>
                  <p className="text-sm font-semibold text-gray-500">
                    Location
                  </p>
                  <p className="mt-1 font-semibold">Utange, Mombasa</p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-500">Phone</p>
                  <p className="mt-1 font-semibold">+254 700 000 000</p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-500">Email</p>
                  <p className="mt-1 font-semibold">info@relbeauty.co.ke</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="flex h-150 items-center justify-center bg-[#111111]">
              <div className="text-center text-white">
                <div className="text-5xl text-[#C9A24B]">📍</div>

                <h3 className="mt-4 text-2xl font-bold">Rel Beauty</h3>

                <p className="mt-2 text-gray-400">Utange, Mombasa</p>

                <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#C9A24B]">
                  Map Coming Soon
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#111111] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-[#C9A24B]">
            Ready to Begin?
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Start Your Beauty Career Today
          </h2>

          <p className="mt-5 leading-8 text-gray-300">
            Explore our programmes and take the next step towards turning your
            passion for beauty into a profession.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/courses"
              className="bg-[#C9A24B] px-8 py-4 font-semibold text-black transition hover:bg-[#E0BD68]"
            >
              Explore Courses
            </Link>

            <Link
              href="/admissions"
              className="border border-[#C9A24B] px-8 py-4 font-semibold text-white transition hover:bg-[#C9A24B] hover:text-black"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
