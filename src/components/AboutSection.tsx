import Image from "next/image";

type AboutSectionProps = {
  leftImageSrc?: string;
  leftImageSrc2?: string;
  rightImageSrc?: string;
  title?: string;
  lines?: string[];
};

export default function AboutSection({
  leftImageSrc = "/about1.png",
  leftImageSrc2 = "/about3.png",
  rightImageSrc = "/about2.png",
  title = "What Is This Venture About?",
  lines = [
    "Quality of Communication determines Business Success.",
    "ADDOC offers a sounding board & second opinion on all Business Communication.",
  ],
}: AboutSectionProps) {
  return (
    <section className="w-full py-10 sm:py-14 bg-[#DBDBDB]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-center">
          {leftImageSrc ? (
            <>
            <div className="hidden sm:block absolute left-0 -translate-x-4 top-1/2 -translate-y-1/2">
              <Image src={leftImageSrc} alt="left" width={140} height={120} />
            </div>
            <div className="hidden sm:block absolute left-0 -translate-x-4 top-1/2 -translate-y-1/2 w-[200px] h-auto">
              <Image src={leftImageSrc2} alt="left" width={140} height={120} />
            </div>
            </>
          ) : null}

          {rightImageSrc ? (
            <div className="hidden sm:block absolute right-0 translate-x-4 top-1/2 -translate-y-1/2">
              <Image src={rightImageSrc} alt="right" width={140} height={120} />
            </div>
          ) : null}

          <div className="text-center">
            <h3 className="inline-block special-elite-regular bg-white px-8 py-4 rounded shadow text-lg sm:text-2xl font-medium">
              {title}
            </h3>
            <p className="mt-6 text-sm sm:text-base text-gray-700">
              {lines[0]}
            </p>
            {lines[1] ? (
              <p className="text-sm sm:text-base text-gray-700">{lines[1]}</p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}


