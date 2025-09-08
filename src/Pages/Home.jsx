import HeroText from "../Components/Home/HeroText";
import HeroVideo from "../Components/Home/HeroVideo";

export default function Home() {
  return (
    <div className="w-full h-screen overflow-hidden text-white bg-red-500 relative">
      <HeroVideo className={"w-full h-screen"}/>
      <HeroText/>
    </div>
  )
}