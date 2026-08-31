import Link from "next/link";
import Navbar from "../../components/layout/Navbar";
import { courses } from "../../data/courses";

export default function CoursesPage() {
  return (
    <main className="bg-white">
      <Navbar />

      {/* Page Hero */}
      <section className="bg-[#111111] px-6 py-24 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#C9A24B]">
            Rel Beauty Training Institute
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">Our Courses</h1>

          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-gray-300">
            Explore our practical beauty training programmes designed to equip
            you with professional skills, confidence and knowledge for a
            successful career in the beauty industry.
          </p>
        </div>
      </section>

      {/* Courses */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="inline-block border border-[#C9A24B] px-3 py-1 text-sm font-semibold text-[#C9A24B]">
              Training Programmes
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Find the Right Course for You
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Choose a programme that matches your interests and career goals
              and gain practical skills through hands-on training.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {courses.map((course) => (
              <div
                key={course.title}
                className="border border-gray-200 p-7 transition hover:border-[#C9A24B]"
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold">{course.title}</h3>

                  <span className="whitespace-nowrap bg-[#111111] px-3 py-1 text-xs text-white">
                    {course.duration}
                  </span>
                </div>

                <p className="mb-5 leading-relaxed text-gray-600">
                  {course.description}
                </p>

                <div className="border-t border-gray-200 pt-5">
                  <h4 className="mb-2 text-sm font-semibold">
                    What you will learn
                  </h4>

                  <p className="text-sm leading-relaxed text-gray-600">
                    {course.skills}
                  </p>
                </div>

                <Link
                  href="/admissions"
                  className="mt-6 inline-block bg-[#C9A24B] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#E0BD68]"
                >
                  Apply for this Course
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#111111] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#C9A24B]">
            Start Your Journey
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Turn Your Passion Into a Career?
          </h2>

          <p className="mt-5 leading-relaxed text-gray-300">
            Join Rel Beauty Training Institute and gain the practical skills and
            confidence you need to pursue your future in the beauty industry.
          </p>

          <Link
            href="/admissions"
            className="mt-8 inline-block bg-[#C9A24B] px-8 py-3 font-semibold text-black transition hover:bg-[#E0BD68]"
          >
            Apply Now
          </Link>
        </div>
      </section>
    </main>
  );
}
