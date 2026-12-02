import Hero from "../components/Hero";
import Courses from "../components/Courses";
import StatsBand from "../components/StatsBand";
import FeedBack from "../components/FeedBack";
import About from "../components/About";
import Blog from "../components/Blog";
import Contact from "../components/Contact";
import Plans from "../components/Plans";

export default function Home() {
  return (
    <main>
      <Hero />
      <Courses />
      <About />
      <StatsBand />
      <Plans />
      <FeedBack />
      <Blog />
      <Contact />
    </main>
  );
}
