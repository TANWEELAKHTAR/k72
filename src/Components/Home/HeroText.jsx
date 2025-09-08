import { Link } from "react-router-dom";
import HeroVideo from "./HeroVideo";

export default function HeroText() {
  return (
    <div className="w-full flex gap-3 flex-col items-center absolute z-10 top-0 p-6 font-[font1]">
      <div className="text-center">
        <h1 className="text-[9rem] leading-[9rem] uppercase ">The spark for</h1>
        <div className="text-[9rem] leading-[9rem] uppercase flex items-center">all <div className="w-[12rem] h-24 rounded-full overflow-hidden"><HeroVideo/></div> things</div>
        <h1 className="text-[9rem] leading-[9rem] uppercase ">creative</h1>
      </div>
      <p className="self-end w-1/4">
        K72 is an agency that builds brands from every angle. Today, tomorrow
        and years from now. We think the best sparks fly when comfort zones get
        left behind and friction infuses our strategies, brands and
        communications with real feeling. We're transparent, honest and say what
        we mean, and when we believe in something, we're all in.
      </p>
      <div className="flex gap-4">
        <Link to={"/"} className="text-8xl px-6 py-2 font-[font2] leading-none border-2 font-bold rounded-full">WORK</Link>
        <Link to={"/"} className="text-8xl px-6 py-2 font-[font2] leading-none border-2 font-bold rounded-full">AGENCY</Link>
      </div>
    </div>
  );
}
