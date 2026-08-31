import Link from "next/link";
import { courses } from "../../data/courses";

export default function Courses() {
  return (
    <section className="bg-[#111111] px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-10 text-center">
          <span className="inline-block border border-[#C9A24B] px-3 py-1 text-xs text-white">
            Courses
          </span>

          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Learn Skills. Build Your Future.
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-300">
            Explore our practical beauty courses designed to equip you with the
            skills and confidence needed to build a successful career.
          </p>
        </div>

        {/* Course cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {courses.map((course) => (
            <div
              key={course.slug}
              className="flex items-center justify-between bg-white px-6 py-5"
            >
              <div>
                <h3 className="text-sm font-semibold text-black md:text-base">
                  {course.title}
                </h3>

                <p className="mt-1 text-xs text-gray-600">
                  {course.shortDescription}
                </p>
              </div>

              <Link
                href={`/courses/${course.slug}`}
                className="ml-4 whitespace-nowrap border border-[#C9A24B] px-5 py-3 text-sm font-semibold hover:bg-[#C9A24B]"
              >
                View Course
              </Link>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/courses"
            className="bg-[#C9A24B] px-10 py-3 text-sm font-semibold text-black transition hover:bg-[#E0BD68]"
          >
            View More
          </Link>

          <Link
            href="/courses"
            className="border border-[#C9A24B] px-10 py-3 text-sm font-semibold text-white transition hover:bg-[#C9A24B] hover:text-Z  black"
          >
            Search Courses
          </Link>
        </div>

        <p className="mt-8 text-center text-xs italic text-[#C9A24B]">
          Turn your passion into profession
        </p>
      </div>
    </section>
  );
}
