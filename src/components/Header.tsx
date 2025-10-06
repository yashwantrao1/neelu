import Image from "next/image";

type HeaderProps = {
  imageSrc?: string;
  imageAlt?: string;
  links?: string[];
};

export default function Header({
  imageSrc = "/header.jpg",
  imageAlt = "Header image",
  links = [
    "Home",
    "About",
    "The How & What",
    "Why ADDOC",
    "Brands Roster",
  ],
}: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      <div className="relative h-16">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            className="object-cover opacity-40"
          />
        ) : null}

        <div className="absolute inset-0">
          <div className="h-full w-full bg-white/40 dark:bg-black/30 backdrop-blur-md border-b border-white/60 dark:border-white/10">
            <div className="relative max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-end">

              <nav aria-label="Primary" className="absolute left-1/2 -translate-x-1/2">
                <ul className="flex items-center gap-6 text-sm text-gray-800 dark:text-gray-200">
                  {links.map((label) => (
                    <li key={label}>
                      <a href="#" className="hover:underline">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <button className="px-4 py-2 text-sm bg-black text-white rounded">
                  Let's Chat
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}


