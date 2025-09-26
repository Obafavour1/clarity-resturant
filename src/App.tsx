import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Cocktails from "./components/Cocktails";
import About from "./components/About";
import Contact from "./components/Contact";

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
  return (
    <main className=" w-full overflow-x-hidden">
      <Navbar />
      <Hero />
      <Cocktails />
      <About />
      {/* <Art /> */}
      {/* <Menu /> */}
      <Contact />
    </main>
  );
};

export default App;
