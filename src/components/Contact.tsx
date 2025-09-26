import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { openingHours, socials } from "../lib/data";

const Contact = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create("#contact h2", { type: "words" });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#contact",
        start: "top center",
      },
      ease: "power1.inOut",
    });

    timeline
      .from(titleSplit.words, {
        opacity: 0,
        yPercent: 100,
        stagger: 0.02,
      })
      .from("#contact h3, #contact p", {
        opacity: 0,
        yPercent: 100,
        stagger: 0.02,
      })
      .to("#f-right-leaf", {
        y: "-50",
        duration: 1,
        ease: "power1.inOut",
      })
      .to(
        "#f-left-leaf",
        {
          y: "-50",
          duration: 1,
          ease: "power1.inOut",
        },
        "<"
      );
  });
  return (
    <footer
      id="contact"
      className="relative md:mt-20 mt-0 px-4 text-center w-full overflow-hidden radial-gradient"
    >
      <img
        src="/images/footer-right-leaf.png"
        alt="leaf-right"
        id="f-right-leaf"
        className="absolute top-0 right-0 pointer-events-none hidden lg:block"
      />
      <img
        src="/images/footer-left-leaf.png"
        alt="leaf-left"
        id="f-left-leaf"
        className="absolute bottom-0 left-0 pointer-events-none lg:w-fit w-1/3"
      />

      <div className="content container mx-auto lg:py-14 2xl:py-32 py-16 flex flex-col justify-between gap-10 min-h-dvh">
        <h2 className="lg:text-6xl 2xl:text-8xl text-5xl font-modern-negra md:translate-y-0 translate-y-5">
          Where to Find Us
        </h2>

        <div>
          <h3 className="uppercase xl:text-base 2xl:text-lg text-base mb-2">
            Visit Our Bar
          </h3>
          <p className="lg:text-2xl 2xl:text-3xl text-sm">
            456, Raq Blvd. #404, Los Angeles, CA 90210
          </p>
        </div>

        <div>
          <h3 className="uppercase xl:text-base 2xl:text-lg text-base mb-2">
            Contact Us
          </h3>
          <p className="lg:text-2xl 2xl:text-3xl text-sm">(555) 987-6543</p>
          <p className="lg:text-2xl 2xl:text-3xl text-sm">
            hello@jsmcocktail.com
          </p>
        </div>

        <div>
          <h3 className="uppercase xl:text-base 2xl:text-lg text-base mb-2">
            Open Every Day
          </h3>
          {openingHours.map((time) => (
            <p key={time.day}>
              {time.day} : {time.time}
            </p>
          ))}
        </div>

        <div>
          <h3>Socials</h3>

          <div className="flex-center gap-5">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                <img src={social.icon} className="" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
