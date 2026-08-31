import Link from "next/link";
import Navbar from "../components/layout/Navbar";
import Courses from "../components/home/Courses";
import AboutSection from "../components/home/AboutSection";
import Admissions from "../components/home/Admissions";


export default function Home() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section>
        <section className="relative min-h-150 overflow-hidden">
          {/* Hero background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/hero.jpg')",
            }}
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Hero content */}
          <div className="relative z-10 mx-auto flex min-h-150 max-w-6xl items-center px-6">
            <div className="max-w-xl text-white">
              <p className="mb-4 text-sm font-medium">
                At Rel Beauty Training Institute, we are committed to equipping
                you with skills, confidence and knowledge to build a successful
                career in the beauty industry.
              </p>

              <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
                Empowering Beauty.
                <br />
                Transforming Futures.
              </h1>

              <p className="mb-8 max-w-lg text-base leading-relaxed text-gray-200">
                Learn practical beauty skills from experienced trainers and take
                the first step towards building your future in the beauty
                industry.
              </p>

              {/* Buttons */}
              <div className="flex gap-4">
                <Link
                  href="/admissions"
                  className="bg-[#C9A24B] px-7 py-3 text-sm font-semibold text-black transition hover:bg-[#E0BD68]"
                >
                  Apply Now
                </Link>

                <Link
                  href="/courses"
                  className="border border-[#C9A24B] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#C9A24B] hover:text-black"
                >
                  Explore Courses
                </Link>
              </div>
            </div>
          </div>
        </section>
      </section>
      <AboutSection />
      <Courses />
      <Admissions/>
    </main>
  );
}
