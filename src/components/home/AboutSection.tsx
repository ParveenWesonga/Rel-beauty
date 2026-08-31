import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="relative h-150 w-full">
            <Image
              src="/images/about-hair.jpg"
              alt="Beauty training at Rel Beauty Training Institute"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* RIGHT SIDE */}
          <div>

            <span className="mb-5 inline-block border border-[#C9A24B] px-3 py-1 text-sm">
              About Us
            </span>

            <h2 className="mb-6 text-4xl font-bold leading-tight">
              Learn. Enhance. Empower.
              <br />
              Shine with Confidence.
            </h2>

            <p className="mb-8 leading-relaxed text-gray-600">
              At Rel Beauty Training Institute, we believe that beauty
              education is more than learning techniques. It is about
              developing practical skills, building confidence and
              preparing you for a successful career in the beauty industry.
            </p>

            <div className="relative mb-8 h-75 w-full">
              <Image
                src="/images/about-beauty.jpg"
                alt="Beauty student receiving beauty training"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* VISION AND MISSION */}
            <div className="grid gap-8 sm:grid-cols-2">

              <div>
                <h3 className="mb-3 text-xl font-bold">
                  Vision
                </h3>

                <p className="text-sm leading-relaxed text-gray-600">
                  To be a leading beauty training institution that
                  empowers learners with practical skills, confidence
                  and knowledge to build successful careers.
                </p>
              </div>

              <div>
                <h3 className="mb-3 text-xl font-bold">
                  Mission
                </h3>

                <p className="text-sm leading-relaxed text-gray-600">
                  To provide quality, practical and accessible beauty
                  education that prepares learners for employment,
                  entrepreneurship and continued professional growth.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}