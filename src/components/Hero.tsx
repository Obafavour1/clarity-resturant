import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    const heroSplit = new SplitText(".title", {
      type: "lines",
    });

    const paragraphSplit = new SplitText(".subtitle", {
      type: "lines",
    });

    // apply text-gradient class once before animating
    heroSplit.chars.forEach((char) => char.classList.add("text-gradient"));

    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.06,
    });

    gsap.from(paragraphSplit.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.06,
      delay: 1,
    });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
      .to(".right-leaf", { y: 200 }, 0)
      .to(".left-leaf", { y: -200 }, 0)
      .to(".arrow", { y: 100 }, 0);

    const startValue = isMobile ? "top 50%" : "center 60%";
    const endValue = isMobile ? "120% top" : "bottom top";

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "video",
        start: startValue,
        end: endValue,
        scrub: true,
        pin: true,
      },
    });

    if (videoRef.current) {
      videoRef.current.onloadedmetadata = (): void => {
        tl.to(videoRef.current, {
          currentTime: videoRef.current!.duration,
        });
      };
    }
  }, []);
  return (
    <>
      <section
        id="hero"
        className="relative z-10 max-md:overflow-y-hidden min-h-dvh w-full border border-transparent"
      >
        <div className="noisy absolute inset-0 size-full bg-['/images/noise.png']">
          <h1 className="title md:mt-32 mt-40 text-8xl md:text-[20vw] leading-none font-modern-negra">
            CLARITY
          </h1>
          <img
            src="/images/hero-left-leaf.png"
            alt="left-leaf"
            className="left-leaf absolute left-0 md:top-20 xl:top-36 2xl:top-52 md:bottom-auto -bottom-20 md:w-fit w-1/3"
          />
          <img
            src="/images/hero-right-leaf.png"
            alt="right-leaf"
            className="right-leaf absolute right-0 md:bottom-0 xl:top-0 2xl:top-12 top-1/2 md:w-fit w-24"
          />

          <div className="body container mx-auto absolute left-1/2 -translate-x-1/2 lg:bottom-20 top-auto md:top-[30vh] flex justify-between items-end px-5">
            <div className="content flex lg:flex-row flex-col w-full gap-10 justify-between items-center lg:items-end mx-auto">
              <div className="space-y-5 hidden md:block">
                <p className="font-modern-negra text-6xl text-yellow max-w-xl">
                  Cool. Crisp. Classic.d
                </p>
                <p className="subtitle 2xl:text-start text-center">
                  Sip the Spirit <br /> of Summer
                </p>
              </div>

              <div className="view-coctails space-y-5 text-lg lg:max-w-2xs md:max-w-xs w-full">
                <p className="subtitle text-left">
                  Every cocktail on our menu is a blend of premium ingredients,
                  creative flair, and timeless recipes - designed to delight
                  your senses.
                </p>
                <a href="#cocktails font-semibold opacity-80 2xl-text-start text-center hover:text-yellow">
                  View cocktails
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="video absolute inset-0  ">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          src="/videos/output.mp4"
          className="w-full md:h-[80%] h-1/2  bottom-0 left-0 md:object-contain object-bottom object-cover absolute"
        />
      </div>
    </>
  );
};

export default Hero;
