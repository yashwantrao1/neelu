'use client'
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";

type ChecklistItem = {
  id: string;
  label: string;
  bullets: string[];
};

type ChecklistSectionProps = {
  heading?: string;
  items?: ChecklistItem[];
};

const DEFAULT_ITEMS: ChecklistItem[] = [
  {
    id: "advertising",
    label: "On Advertising",
    bullets: [
      "Is there a clearly articulated Brand & Business footprint document?",
      "Is this campaign driven by a strong consumer insight?",
      "Will this communication drive Branded memorability?",
      "Does the messaging stand out? Is the tonality of communication a reflection of Brand & Business personality?",
      "Are the visual mnemonics clear? Is there a key visual to aid recall?",
      "Can the messaging break clutter? What about message comprehension?",
      "Will it lead to Business growth?",
    ],
  },
  { id: "packaging", label: "On Packaging & Graphics", bullets: ["Placeholder bullet 1", "Placeholder bullet 2"] },
  { id: "branding", label: "On Brand Propositions & Branding", bullets: ["Placeholder bullet 1", "Placeholder bullet 2"] },
  { id: "lead-gen", label: "On Enterprise Lead Generation", bullets: ["Placeholder bullet 1", "Placeholder bullet 2"] },
  { id: "social", label: "On Social Media / Print / Radio Content", bullets: ["Placeholder bullet 1", "Placeholder bullet 2"] },
  { id: "internal", label: "On Internal Employee Communication", bullets: ["Placeholder bullet 1", "Placeholder bullet 2"] },
  { id: "partner", label: "On Business & Trade Partner Communication", bullets: ["Placeholder bullet 1", "Placeholder bullet 2"] },
  { id: "corporate", label: "On Corporate Communication", bullets: ["Placeholder bullet 1", "Placeholder bullet 2"] },
];

export default function ChecklistSection({
  heading = "On Advertising",
  items = DEFAULT_ITEMS,
}: ChecklistSectionProps) {
  const defaultId = useMemo(() => items.find(i => i.id === 'advertising')?.id || items[0]?.id || '', [items]);
  const [activeId, setActiveId] = useState<string>(defaultId);
  const active = items.find((i) => i.id === activeId) ?? items[0];
  const contentRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  // Animate content on active change
  useEffect(() => {
    if (!contentRef.current) return;
    const container = contentRef.current;
    gsap.fromTo(
      container,
      { autoAlpha: 0, y: 10 },
      { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" }
    );

    if (listRef.current) {
      const items = Array.from(listRef.current.querySelectorAll("li"));
      gsap.fromTo(
        items,
        { autoAlpha: 0, x: -8 },
        { autoAlpha: 1, x: 0, duration: 0.22, ease: "power2.out", stagger: 0.1 }
      );
    }
  }, [activeId]);

  return (
    <section className="w-full ">
      <div className=" mx-auto grid grid-cols-1 md:grid-cols-[400px_minmax(0,1fr)] gap-6">
        <aside className="bg-black text-white  overflow-hidden">
          {/* <h4 className="text-center font-semibold py-4 border-b border-white/20">
            {heading}
          </h4> */}
          <ul className="divide-y ">
            {items.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full px-3 py-5 text-sm sm:text-base text-center transition-all duration-300 ${
                    activeId === item.id
                      ? "bg-white text-black"
                      : "hover:bg-white/10 text-white"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div ref={contentRef} className="bg-white  p-6  min-h-[320px]">
          <ul ref={listRef} className="list-disc pl-6 space-y-3 text-sm sm:text-base">
            {active.bullets.map((b, idx) => (
              <li key={`${active.id}-${idx}`}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}


