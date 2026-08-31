import Link from "next/link";
import Navbar from "../../../components/layout/Navbar";
import { courses } from "../../../data/courses";
import { notFound } from "next/navigation";

export default async function CoursePage({
  params,
}: {
  params: Promise<{ course: string }>;
}) {
  const { course: slug } = await params;

  const course = courses.find((item) => item.slug === slug);

  if (!course) {
    notFound();
  }

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      {/* Course Hero */}
      <section className="bg-[#111111] px-6 py-14 text-white md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <Link
              href="/courses"
              className="text-sm text-gray-300 hover:text-[#C9A24B]"
            >
              ← Back to Courses
            </Link>
          </div>

          <p className="mb-4 inline-block border border-[#C9A24B] px-3 py-1 text-sm text-white">
            {course.level}
          </p>

          <h1 className="max-w-4xl text-4xl font-bold md:text-5xl lg:text-6xl">
            {course.title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            {course.shortDescription}
          </p>
        </div>
      </section>

      {/* Course Information */}
      <section className="px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          {/* Quick Information */}
          <div className="grid gap-6 border-b pb-12 md:grid-cols-3">
            <div>
              <p className="text-sm text-gray-500">Duration</p>
              <p className="mt-2 text-xl font-semibold">{course.duration}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Course Fee</p>
              <p className="mt-2 text-xl font-semibold">{course.fee}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Intake</p>
              <p className="mt-2 text-xl font-semibold">{course.intake}</p>
            </div>
          </div>

          {/* Description */}
          <div className="mt-12 max-w-4xl">
            <h2 className="text-3xl font-bold">About the Course</h2>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              {course.description}
            </p>
          </div>

          {/* Requirements and Skills */}
          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold">Entry Requirements</h2>

              <ul className="mt-6 space-y-4">
                {course.requirements.map((requirement) => (
                  <li key={requirement} className="flex gap-3 text-gray-700">
                    <span className="text-[#C9A24B]">✓</span>
                    <span>{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold">Skills You Will Learn</h2>

              <ul className="mt-6 space-y-4">
                {course.skills.map((skill) => (
                  <li key={skill} className="flex gap-3 text-gray-700">
                    <span className="text-[#C9A24B]">✓</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Career Opportunities */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold">Career Opportunities</h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {course.careerOpportunities.map((career) => (
                <div key={career} className="border border-gray-200 p-5">
                  <p className="font-medium text-gray-800">{career}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Apply Section */}
          <div className="mt-16 bg-[#111111] px-6 py-10 text-center text-white md:px-12">
            <h2 className="text-3xl font-bold">
              Ready to Start Your Beauty Career?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-300">
              Take the next step and apply for the {course.title}.
            </p>

            <Link
              href="/admissions"
              className="mt-8 inline-block bg-[#C9A24B] px-8 py-4 font-semibold text-black transition hover:bg-[#E0BD68]"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
