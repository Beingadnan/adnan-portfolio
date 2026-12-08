import Intro from "./components/Intro";
import Ribbon from "./components/Ribbon";
import Experience from "./components/Experience";
import Closing from "./components/Closing";
import ScrollProgress from "./components/ScrollProgress";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Intro />
      <Ribbon />
      <Experience />
      <Closing />
    </main>
  );
}
