import Link from "next/link";
import Navbar from "../../components/layout/Navbar";


export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Page Hero */}
      <section className="bg-[#111111] px-6 py-20 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#C9A24B]">
            About Rel Beauty
          </p>

          <h1 className="max-w-4xl text-4xl font-bold md:text-6xl">
            Empowering Beauty Through Skills, Creativity & Confidence
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            Rel Beauty Training Institute is dedicated to equipping aspiring
            beauty professionals with practical skills, industry knowledge and
            the confidence to build successful careers in the beauty industry.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-block border border-[#C9A24B] px-3 py-1 text-xs font-semibold text-[#C9A24B]">
              Our Story
            </span>

            <h2 className="mt-5 text-3xl font-bold md:text-4xl">
              Building Skills for a Beautiful Future
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Rel Beauty Training Institute was created with a passion for
              beauty education and a commitment to helping individuals turn
              their creativity and passion into practical professional skills.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              We believe that quality beauty education should combine technical
              knowledge with hands-on experience. Our training programmes are
              designed to give students the opportunity to learn, practice and
              develop the confidence needed to succeed.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Whether you aspire to work in a salon, become a freelance beauty
              professional or establish your own business, Rel Beauty provides a
              foundation for your journey.
            </p>
          </div>

          <div className="flex h-150 items-center justify-center bg-[#111111]">
            <div className="px-8 text-center text-white">
              <p className="text-5xl font-bold text-[#C9A24B]">Rel</p>
              <p className="mt-2 text-2xl font-semibold">Beauty</p>
              <p className="mt-4 text-sm uppercase tracking-[0.25em] text-gray-400">
                Training Institute
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#111111] px-6 py-20 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="inline-block border border-[#C9A24B] px-3 py-1 text-xs font-semibold text-[#C9A24B]">
              Our Purpose
            </span>

            <h2 className="mt-5 text-3xl font-bold md:text-4xl">
              Our Mission & Vision
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border border-gray-700 p-8">
              <h3 className="text-2xl font-bold text-[#C9A24B]">Our Mission</h3>

              <p className="mt-5 leading-8 text-gray-300">
                To provide accessible, practical and quality beauty education
                that equips students with the technical skills, creativity and
                confidence needed to succeed in the beauty industry.
              </p>
            </div>

            <div className="border border-gray-700 p-8">
              <h3 className="text-2xl font-bold text-[#C9A24B]">Our Vision</h3>

              <p className="mt-5 leading-8 text-gray-300">
                To become a trusted centre for beauty education and a platform
                where aspiring beauty professionals can develop their talents,
                build sustainable careers and create opportunities for
                themselves and others.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="inline-block border border-[#C9A24B] px-3 py-1 text-xs font-semibold text-[#C9A24B]">
              Why Rel Beauty
            </span>

            <h2 className="mt-5 text-3xl font-bold md:text-4xl">
              Why Choose Us?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              We focus on creating an environment where students can learn,
              practice their skills and prepare for real opportunities.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="border border-gray-200 p-6">
              <h3 className="text-xl font-bold">Practical Training</h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Develop your skills through hands-on learning and practical
                beauty techniques.
              </p>
            </div>

            <div className="border border-gray-200 p-6">
              <h3 className="text-xl font-bold">Professional Skills</h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Build the technical and professional skills required to serve
                clients with confidence.
              </p>
            </div>

            <div className="border border-gray-200 p-6">
              <h3 className="text-xl font-bold">Creative Learning</h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Explore your creativity while learning modern beauty techniques
                and professional practices.
              </p>
            </div>

            <div className="border border-gray-200 p-6">
              <h3 className="text-xl font-bold">Career Focused</h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Gain skills that can help you pursue employment, freelance
                opportunities or your own beauty business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-gray-100 px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="inline-block border border-[#C9A24B] px-3 py-1 text-xs font-semibold text-[#C9A24B]">
              What We Believe In
            </span>

            <h2 className="mt-5 text-3xl font-bold md:text-4xl">
              Our Core Values
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white p-7 text-center">
              <h3 className="text-xl font-bold">Excellence</h3>
              <p className="mt-3 text-sm text-gray-600">
                We strive for quality in learning, service and professional
                development.
              </p>
            </div>

            <div className="bg-white p-7 text-center">
              <h3 className="text-xl font-bold">Creativity</h3>
              <p className="mt-3 text-sm text-gray-600">
                We encourage students to explore their creativity and develop
                their unique talents.
              </p>
            </div>

            <div className="bg-white p-7 text-center">
              <h3 className="text-xl font-bold">Professionalism</h3>
              <p className="mt-3 text-sm text-gray-600">
                We promote professionalism, responsibility and respect in
                everything we do.
              </p>
            </div>

            <div className="bg-white p-7 text-center">
              <h3 className="text-xl font-bold">Empowerment</h3>
              <p className="mt-3 text-sm text-gray-600">
                We believe skills and education can create opportunities and
                transform lives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#111111] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-[#C9A24B]">
            Your Journey Starts Here
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Turn Your Passion Into a Profession
          </h2>

          <p className="mt-5 leading-8 text-gray-300">
            Explore our courses and take the first step towards developing your
            skills and building your future in the beauty industry.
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
