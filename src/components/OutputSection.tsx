'use client'
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

type CardData = {
    id: string;
    icon: string;
    icon1: string;
    text: string;
};

type OutputSectionProps = {
    title?: string;
    subtitle?: string;
};

// Using static hardcoded cards in the JSX below

export default function OutputSection({
    title = "What Kind Of Output Can You Expect From Addoc?",
    subtitle = "ADDOC will submit an assessment of all Business Collaterals",
}: OutputSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        gsap.registerPlugin(ScrollTrigger);

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse",
            },
        });

        // Animate title
        if (titleRef.current) {
            tl.fromTo(
                titleRef.current,
                { autoAlpha: 0, y: 30 },
                { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" }
            );
        }

        // Animate subtitle
        if (subtitleRef.current) {
            tl.fromTo(
                subtitleRef.current,
                { autoAlpha: 0, y: 20 },
                { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" },
                "-=0.3"
            );
        }

        // Animate cards with stagger
        if (cardsRef.current) {
            const cardElements = Array.from(cardsRef.current.querySelectorAll('.card'));
            tl.fromTo(
                cardElements,
                {
                    autoAlpha: 0,
                    y: 50,
                    scale: 0.8,
                    rotation: 5
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    rotation: 0,
                    duration: 0.6,
                    ease: "back.out(1.7)",
                    stagger: 0.15
                },
                "-=0.2"
            );
        }

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    return (
        <section ref={sectionRef} className="w-full py-16 bg-gray-50 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-10 left-10 text-6xl">🎵</div>
                <div className="absolute top-20 right-20 text-4xl">🎵</div>
                <div className="absolute bottom-20 left-20 text-5xl">🎵</div>
                <div className="absolute bottom-10 right-10 text-3xl">🎵</div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Header */}
                <div className="text-center mb-24">
                    <h2
                        ref={titleRef}
                        className="special-elite-regular text-2xl sm:text-3xl font-medium text-gray-800 mb-4"
                    >
                        {title}
                    </h2>
                    <p ref={subtitleRef} className="text-lg text-gray-600">
                        {subtitle}
                    </p>
                </div>

                {/* Cards Grid */}
                <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2  max-w-5xl mx-auto justify-items-center gap-20">
                    {/* Card 1 */}
                    <div className="card bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 max-w-96 group relative">
                        <div className="text-center flex items-center flex-col gap-5 pt-20">
                            <div className="absolute h-32 w-32 border rounded-full -top-10 border-gray-200 ">
                                <div className="absolute h-full w-full bg-amber-300 rounded-full overflow-hidden grayscale-100">
                                    <img src='/card1.jpg' alt="" className="h-full w-full object-cover" />
                                </div>
                                <div className="absolute h-full w-full rounded-full flex justify-center items-center">
                                    <img src='/card11.png' alt="" className="h-full w-auto rotate-[10deg] group-hover:-translate-y-5 group-hover:rotate-0 group-hover:scale-125 opacity-0 group-hover:opacity-100 group-hover:-translate-x-2" />
                                </div>
                            </div>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                Overall Evaluation under a traffic light system (Red / Amber / Green)
                            </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="card bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 max-w-96 group relative">
                        <div className="text-center flex items-center flex-col gap-5 pt-20">
                            <div className="absolute h-32 w-32 border rounded-full -top-10 border-gray-200 ">
                                <div className="absolute h-full w-full bg-amber-300 rounded-full overflow-hidden grayscale-100">
                                    <img src='/card2.png' alt="" className="h-full w-full object-cover" />
                                </div>
                                <div className="absolute h-full w-full rounded-full flex justify-center items-center">
                                    <img src='/card22.png' alt="" className="h-full w-auto rotate-[10deg] group-hover:-translate-y-10 group-hover:rotate-0 group-hover:scale-125 opacity-0 group-hover:opacity-100 group-hover:translate-x-2" />
                                </div>
                            </div>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                Ability of the Communication to Create Branded Memorability.
                            </p>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="card bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 max-w-96 group relative">
                        <div className="text-center flex items-center flex-col gap-5 pt-20">
                            <div className="absolute h-32 w-32 border rounded-full -top-10 border-gray-200 ">
                                <div className="absolute h-full w-full bg-amber-300 rounded-full overflow-hidden grayscale-100">
                                    <img src='/card3.png' alt="" className="h-full w-full object-cover" />
                                </div>
                                <div className="absolute h-full w-full rounded-full flex justify-center items-center">
                                    <img src='/card33.png' alt="" className="h-1/3 w-auto -rotate-[10deg] group-hover:-translate-y-12 group-hover:scale-125 opacity-0 group-hover:opacity-100 group-hover:-translate-x-4" />
                                </div>
                            </div>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                Assessment of the relevance & resonance of Consumer Insights brought to life in the Communication & Collaterals.
                            </p>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className="card bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 max-w-96 group relative">
                        <div className="text-center flex items-center flex-col gap-5 pt-20">
                            <div className="absolute h-32 w-32 border rounded-full -top-10 border-gray-200 ">
                                <div className="absolute h-full w-full bg-amber-300 rounded-full overflow-hidden grayscale-100">
                                    <img src='/card4.png' alt="" className="h-full w-full object-cover" />
                                </div>
                                <div className="absolute h-full w-full rounded-full flex justify-center items-center">
                                    <img src='/card44.png' alt="" className="h-1/2 w-auto rotate-[10deg] group-hover:-translate-y-10 group-hover:rotate-0 group-hover:scale-150 opacity-0 group-hover:opacity-100 group-hover:-translate-x-2" />
                                </div>
                            </div>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                Commentary on tonality, aesthetics, Intonations, and their role in improving Business narrative.
                            </p>
                        </div>
                    </div>

                    {/* Card 5 */}
                    <div className="card bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 max-w-96 group relative">
                        <div className="text-center flex items-center flex-col gap-5 pt-20">
                            <div className="absolute h-32 w-32 border rounded-full -top-10 border-gray-200 ">
                                <div className="absolute h-full w-full bg-amber-300 rounded-full overflow-hidden grayscale-100">
                                    <img src='/card5.png' alt="" className="h-full w-full object-cover" />
                                </div>
                                <div className="absolute h-full w-full rounded-full flex justify-center items-center">
                                    <img src='/card55.png' alt="" className="h-1/2 w-auto rotate-[10deg] group-hover:-translate-y-16 group-hover:rotate-0 group-hover:scale-150 opacity-0 group-hover:opacity-100 group-hover:-translate-x-2" />
                                </div>
                            </div>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                Assessment on Clarity of comprehension & simplicity of message takeout.
                            </p>
                        </div>
                    </div>

                    {/* Card 6 */}
                    <div className="card bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 max-w-96 group relative">
                        <div className="text-center flex items-center flex-col gap-5 pt-20">
                            <div className="absolute h-32 w-32 border rounded-full -top-10 border-gray-200 ">
                                <div className="absolute h-full w-full bg-amber-300 rounded-full overflow-hidden grayscale-100">
                                    <img src='/card6.jpg' alt="" className="h-full w-full object-cover" />
                                </div>
                                <div className="absolute h-full w-full rounded-full flex justify-center items-center">
                                    <img src='/card66.png' alt="" className="h-full w-auto rotate-[10deg] group-hover:-translate-y-5 group-hover:rotate-0 group-hover:scale-125 opacity-0 group-hover:opacity-100 group-hover:-translate-x-2" />
                                </div>
                            </div>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                Ability of the Communication to break clutter & generate intrigue.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Pill icon in top right */}
                <div className="absolute top-4 right-4 w-8 h-4 bg-gradient-to-r from-red-500 to-blue-500 rounded-full"></div>
            </div>
        </section>
    );
}
