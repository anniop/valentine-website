import Hero from "./components/Hero/Hero";
import OpenWhen from "./components/OpenWhen/OpenWhen";
import Gallery from "./components/Gallery/Gallery";
import LoveCounter from "./components/Counter/LoveCounter";
import Ending from "./components/Ending/Ending";
import FloatingHearts from "./components/Background/FloatingHearts";
import MusicToggle from "./components/MusicToggle";
import HiddenSurprise from "./components/HiddenSurprise";
function App() {
  return (
    <>
      <FloatingHearts />
      <Hero />
      <OpenWhen />
      <Gallery />
      <LoveCounter />
      <Ending />
      <MusicToggle />
      <HiddenSurprise />
    </>
  );
}

export default App;
