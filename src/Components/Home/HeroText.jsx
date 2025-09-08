import { Link } from "react-router-dom";
import HeroVideo from "./HeroVideo";
import { useGSAP } from "@gsap/react";

export default function HeroText() {
    useGSAP(
        
    )
  return (
    <div className="w-full h-full flex gap-6 md:gap-4 flex-col items-center justify-center absolute z-10 top-0 p-6 font-[font1]">
      <div className="text-center">
        <h1 className="text-[3rem] md:text-6xl lg:text-[9rem] lg:leading-[9rem] uppercase ">The spark for</h1>
        <div className="text-[3rem] md:text-6xl lg:text-[9rem] lg:leading-[9rem] uppercase flex items-center">all <div className="w-[8rem] md:w-[10rem] lg:w-[12rem] h-16 md:h-24 rounded-full overflow-hidden"><HeroVideo/></div> things</div>
        <h1 className="text-[3rem] md:text-6xl lg:text-[9rem] lg:leading-[9rem] uppercase ">creative</h1>
      </div>
      <p className="self-end md:w-1/2 lg:w-1/4 text-start">
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;K72 is an agency that builds brands from every angle. Today, tomorrow
        and years from now. We think the best sparks fly when comfort zones get
        left behind and friction infuses our strategies, brands and
        communications with real feeling. We're transparent, honest and say what
        we mean, and when we believe in something, we're all in.
      </p>
      <div className="flex gap-4">
        <Link to={"/project"} className="text-4xl md:text-6xl lg:text-8xl px-6 py-2 font-[font2] leading-none border-2 font-bold rounded-full">WORK</Link>
        <Link to={"/agency"} className="text-4xl md:text-6xl lg:text-8xl px-6 py-2 font-[font2] leading-none border-2 font-bold rounded-full">AGENCY</Link>
      </div>
    </div>
  );
}
