import Image from "next/image";
import Link from "next/link";

export default function Admissions() {
  return (
    <section className="bg-white px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="inline-block border border-[#C9A24B] px-3 py-1 text-sm font-semibold text-[#C9A24B]">
            Admissions
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-black sm:text-4xl md:text-5xl">
            Start Your Journey in the Beauty Industry
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-base text-gray-600 md:text-lg">
            Take the first step towards building your skills, confidence and
            career with practical beauty training at Rel Beauty Training
            Institute.
          </p>

          <div className="mt-6">
            <Link
              href="/admissions"
              className="inline-block bg-[#C9A24B] px-7 py-3 text-sm font-semibold text-black transition hover:bg-[#E0BD68]"
            >
              Apply Now
            </Link>
          </div>
        </div>

        {/* Why Study + Image */}
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* Text */}
          <div>
            <h3 className="text-3xl font-bold text-black">
              Why Study at Rel Beauty?
            </h3>

            <p className="mt-4 text-gray-600">
              At Rel Beauty Training Institute, we provide practical, hands-on
              training designed to prepare you for real opportunities in the
              beauty industry.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <h4 className="font-bold text-black">Practical Training</h4>
                <p className="text-gray-600">
                  Gain hands-on experience and develop practical beauty skills.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-black">Experienced Trainers</h4>
                <p className="text-gray-600">
                  Learn from trainers who understand the beauty industry.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-black">
                  Career-Focused Learning
                </h4>
                <p className="text-gray-600">
                  Build the skills and confidence needed to pursue your beauty
                  career.
                </p>
              </div>
            </div>
          </div>

          {/* Building Image */}
          <div className="relative h-96 w-full overflow-hidden md:h-150">
            <Image
              src="/images/rel-beauty-bui.jpg"
              alt="Rel Beauty Training Institute"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Admission Information */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="bg-[#111111] p-8 text-white">
            <h3 className="text-2xl font-bold">Admission Requirements</h3>

            <ul className="mt-5 space-y-3 text-gray-300">
              <li>• Completed application form</li>
              <li>• Copy of identification document</li>
              <li>• Passport-size photographs</li>
              <li>• Relevant academic documents</li>
              <li>• Passion and interest in beauty</li>
            </ul>
          </div>

          <div className="border border-[#C9A24B] p-8">
            <h3 className="text-2xl font-bold text-black">Available Intakes</h3>

            <p className="mt-4 text-gray-600">
              New students can join our beauty training programmes during our
              scheduled intakes.
            </p>

            <div className="mt-6">
              <Link
                href="/admissions"
                className="inline-block border border-[#C9A24B] px-6 py-3 font-semibold text-black transition hover:bg-[#C9A24B]"
              >
                View Admission Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
