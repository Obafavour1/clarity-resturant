import { useGSAP } from "@gsap/react";
import { navLinks } from "../lib/data";
import gsap from "gsap";

const Navbar = () => {
  useGSAP(() => {
    const navTween = gsap.timeline({
      scrollTrigger: {
        trigger: "nav",
        start: "bottom top",
      },
    });

    navTween.fromTo(
      "nav",
      { backgroundColor: "transparent" },
      {
        backgroundColor: "#00000050",
        backgroundFilter: "blur(10px)",
        duration: 1,
        ease: "power1.inOut",
      }
    );
  });
  return (
    <nav className="fixed z-50 w-full ">
      <div className="flex md:flex-row flex-col md:justify-between items-center gap-5 py-5 lg:px-0 px-5 container mx-auto">
        <a href="#home" className="flex items-center gap-2">
          <img src="/images/logo.png" alt="logo" />
          <p className="font-modern-negra text-3xl -mb-2">Velvet Pour</p>
        </a>

        <ul className="flex-center lg:gap-12 gap-7">
          {navLinks.map((nav) => {
            return (
              <li key={nav.id}>
                <a
                  href={`#${nav.id}`}
                  className="cursor-pointer text-nowrap md:text-base text-sm"
                >
                  {nav.title}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
