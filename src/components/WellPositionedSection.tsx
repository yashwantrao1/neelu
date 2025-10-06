'use client'
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type WellPositionedSectionProps = {
  title?: string;
  description?: string;
  imageSrc1?: string;
  imageSrc2?: string;
  imageSrc3?: string;
  imageSrc4?: string;
};

export default function WellPositionedSection({
  title = "Why Is Addoc Well Positioned To Deliver This Promise ?",
  description = "At ADDOC, a Senior Marketing & Sales professional with over 30 years of Experience in handling some of the best Brands in this Country will be scrutinizing your Business Communication & Collaterals – for its capability to deliver memorability behind relevant consumer & category insights. And for its chances to create Business Impact.",
  imageSrc1 = "/well1.png",
  imageSrc2 = "/well2.gif",
  imageSrc3 = "/well3.png",
  imageSrc4 = "/well4.png",
}: WellPositionedSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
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

    // Animate description
    if (descriptionRef.current) {
      tl.fromTo(
        descriptionRef.current,
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.3"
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
    <section ref={sectionRef} className="w-full py-16 bg-black">
      <div className="pl-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-6">
            <h2
              ref={titleRef}
              className="special-elite-regular text-2xl sm:text-3xl font-medium "
            >
              {title.split(' ').length > 7 ? (
                <>
                  <span className="text-black bg-white w-fit block px-3 py-1"> {title.split(' ').slice(0, Math.ceil(title.split(' ').length / 2)).join(' ')} </span>
                  <span className="text-black bg-white w-fit block px-3 pb-1"> {title.split(' ').slice(Math.ceil(title.split(' ').length / 2)).join(' ')} </span>
                </>
              ) : (
                title
              )}
            </h2>
            
            <p ref={descriptionRef} className="text-white leading-relaxed text-lg">
              {description}
            </p>
          </div>

          {/* Right side - Illustration */}
          <div ref={imageRef} className="flex justify-center lg:justify-center">
            {imageSrc1 ? (
              <div className="w-[400px] aspect-square rounded-lg relative flex items-center justify-center">
                <img ref={image1Ref} src={imageSrc1} alt="" className="absolute w-[100%]" />
                <img ref={image2Ref} src={imageSrc2} alt="" className="absolute w-[60%] right-[20%] top-[5%]" />
                <img ref={image3Ref} src={imageSrc3} alt="" className="absolute w-[35%] right-[60%] top-[25%]" />
                <img ref={image4Ref} src={imageSrc4} alt="" className="absolute w-[25%] right-[5%] top-[50%]" />
              </div>
            ) : (
              <div className="w-full max-w-md h-80 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <div className="text-4xl mb-2">🎭</div>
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
