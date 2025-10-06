import Image from "next/image";

type HeroFrameProps = {
  imageSrc?: string;
  imageSrc2?: string;
  imageAlt?: string;
  title?: string;
  subtitleLines?: string[];
};

export default function HeroFrame({
  imageSrc='/hero.jpg',
  imageSrc2='/hero2.gif',
  imageAlt = "Hero image",
  title = "Your Business Communication Doctor",
  subtitleLines = [
    "Get a Health Check of your Business Communication",
    "Before you spend your hard earned money on it.",
  ],
}: HeroFrameProps) {
  return (
    <section className="w-full h-[100vh]">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 w-full h-full flex flex-col items-center justify-center gap-4 ">
        <div className="flex items-center justify-center w-[50%] aspect-[16/9] relative">
          {imageSrc ? (
            <>
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority
              className="h-full w-auto aspect-[16/9] absolute top-0 left-0"
            />
            <Image
              src={imageSrc2}
              alt={imageAlt}
              width={100}
              height={100}
              priority
              className="w-[20%] left-[46%] -translate-x-1/2 rotate-6 top-[30%] -translate-y-1/2 aspect-[20/15] absolute "
            />
            </>
          ) : (
            <div className="w-full max-w-4xl aspect-[16/9] bg-gray-100 border border-gray-200 rounded-md flex items-center justify-center text-gray-400">
              Add hero image path later
            </div>
          )}
        </div>

        <div className=" text-center">
          <h2 className="special-elite-regular text-2xl sm:text-3xl font-semibold tracking-tight mb-5">
            {title}
          </h2>
          <p className="block mt-4 text-sm sm:text-base text-gray-600">
            {subtitleLines[0]}
          </p>
          {subtitleLines[1] ? (
            <p className="text-sm sm:text-base text-gray-600">
              {subtitleLines[1]}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}


