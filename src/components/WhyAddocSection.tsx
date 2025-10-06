'use client'
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type WhyAddocSectionProps = {
  title?: string;
  subtitle?: string;
  bullets?: string[];
  description?: string;
  imageSrc1?: string;
  imageSrc2?: string;
  imageSrc3?: string;
  imageSrc4?: string;
};

export default function WhyAddocSection({
  title = "Why Reach Out To ADDOC?",
  subtitle = "Business Communication has far reaching impact.",
  bullets = [
    "Focused & well developed communication & collaterals can lead to high impact.",
    "Sub-optimal communication adversely impacts Brands & Businesses. And leads to precious resources being wasted.",
  ],
  description = "ADDOC seeks to provide an \"invaluable\" second opinion on all Creatives & Business Communication. So that your chances of success are significantly enhanced.",
  imageSrc1 = "/why1.png",
  imageSrc2 = "/why2.png",
  imageSrc3 = "/why3.jpg",
  imageSrc4 = "/why4.png",
}: WhyAddocSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const bulletsRef = useRef<HTMLUListElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const image1Ref = useRef<HTMLImageElement>(null);
  const image2Ref = useRef<HTMLImageElement>(null);
  const image3Ref = useRef<HTMLImageElement>(null);
  const image4Ref = useRef<HTMLImageElement>(null);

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

    // Animate bullets
    if (bulletsRef.current) {
      const bulletItems = Array.from(bulletsRef.current.querySelectorAll("li"));
      tl.fromTo(
        bulletItems,
        { autoAlpha: 0, x: -20 },
        { autoAlpha: 1, x: 0, duration: 0.4, ease: "power2.out", stagger: 0.15 },
        "-=0.2"
      );
    }

    // Animate description
    if (descriptionRef.current) {
      tl.fromTo(
        descriptionRef.current,
        { autoAlpha: 0, y: 15 },
        { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.1"
      );
    }

    // Animate image
    if (imageRef.current) {
      tl.fromTo(
        imageRef.current,
        { autoAlpha: 0, scale: 0.8, rotation: 5 },
        { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.7, ease: "back.out(1.7)" },
        "-=0.4"
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Mouse move parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Calculate normalized position (0 to 1)
      const normalizedX = x / rect.width;
      const normalizedY = y / rect.height;
      
      // Calculate movement (max 20px)
      const moveX = (normalizedX - 0.5) * 40; // -20 to +20
      const moveY = (normalizedY - 0.5) * 40; // -20 to +20
      
      // Apply different movement intensities to each image
      if (image1Ref.current) {
        gsap.to(image1Ref.current, {
          x: moveX * 0.3,
          y: moveY * 0.3,
          duration: 0.3,
          ease: "power2.out"
        });
      }
      
      if (image2Ref.current) {
        gsap.to(image2Ref.current, {
          x: moveX * 0.5,
          y: moveY * 0.5,
          duration: 0.4,
          ease: "power2.out"
        });
      }
      
      if (image3Ref.current) {
        gsap.to(image3Ref.current, {
          x: moveX * 0.7,
          y: moveY * 0.7,
          duration: 0.5,
          ease: "power2.out"
        });
      }
      
      if (image4Ref.current) {
        gsap.to(image4Ref.current, {
          x: moveX * 1.0,
          y: moveY * 1.0,
          duration: 0.6,
          ease: "power2.out"
        });
      }
    };

    const handleMouseLeave = () => {
      // Reset all images to original position
      const images = [image1Ref.current, image2Ref.current, image3Ref.current, image4Ref.current];
      images.forEach(img => {
        if (img) {
          gsap.to(img, {
            x: 0,
            y: 0,
            duration: 0.8,
            ease: "power2.out"
          });
        }
      });
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener('mousemove', handleMouseMove);
      section.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (section) {
        section.removeEventListener('mousemove', handleMouseMove);
        section.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="w-full pl-24 bg-[#D8D7D6] ">
      <div className="">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-6 py-16">
            <h2 
              ref={titleRef}
              className="special-elite-regular text-2xl sm:text-3xl font-medium bg-white px-6 py-3 rounded shadow-sm inline-block"
            >
              {title}
            </h2>
            
            <h3 ref={subtitleRef} className="text-xl font-bold text-gray-800">
              {subtitle}
            </h3>
            
            <ul ref={bulletsRef} className="space-y-3 text-gray-700">
              {bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            
            <p ref={descriptionRef} className="text-gray-700 leading-relaxed">
              {description}
            </p>
          </div>

           {/* Right side - Illustration */}
           <div ref={imageRef} className="flex justify-end h-full">
             {imageSrc1 ? (
               <div className=" w-[300px] aspect-square rounded-lg relative ">
                 <img ref={image4Ref} src={imageSrc4} alt="" className="absolute w-[100%] right-0 top-[-20%] -rotate-45" />
                 <img ref={image1Ref} src={imageSrc1} alt="" className="absolute w-[47%] right-[39%] top-[30%]" />
                 <img ref={image3Ref} src={imageSrc3} alt="" className="absolute w-[30%] right-[55%] top-[25%] rotate-12" />
                 <img ref={image2Ref} src={imageSrc2} alt=""  className="absolute w-[40%] right-[57%] top-[30%] " />
               </div>
             ) : (
              <div className="w-full max-w-md h-80 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <div className="text-4xl mb-2">🦷</div>
                  <p className="text-sm">Illustration placeholder</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
