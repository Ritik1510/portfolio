import { BiCode } from "react-icons/bi";
import { FaGraduationCap } from "react-icons/fa";
import { GoLinkExternal } from "react-icons/go";
import { ImBooks } from "react-icons/im";
import { bottomToTop } from "../Animations/bottomToTop";
import { useGSAP } from "@gsap/react";

export default function AboutSection() {
  useGSAP(() => {
    bottomToTop({
      targets: "#id-about-ul-wrapper > *"
    })
  }, []);

  return (
    <>
      <div id="id-about-section-wrapper" className="sm:w-[85%] lg:w-[75%] mx-auto">
        <ul 
          id="id-about-ul-wrapper" 
          className="about-ul-wrapper flex flex-col 
          gap-3 md:gap-5 lg:gap-8">
          <li>
            <About
              title="Full-Stack Engineer"
              subtitle="Practicing"
              description="Working on some projects"
              timeline="May `24 - now"
              link="https://github.com/ritik1510"
              icon={<BiCode />}
            />
          </li>
          <li>
            <About
              title="BCA - Bachelor of Computer Applications"
              subtitle="Indira Gandhi National Open University"
              description="Graduated"
              timeline="July `22 - june `25"
              icon={<FaGraduationCap />}
            />
          </li>
          <li>
            <About
              title="Higher Secondary Education"
              subtitle="SKD Public School, Bulandshahr"
              timeline="2020 - 2022"
              icon={<ImBooks />}
            />
          </li>
          <li>
            <About
              title="Primary & Secondary Education"
              subtitle="SKD Public School, Bulandshahr"
              timeline="2007 - 2020"
              icon={<ImBooks />}
            />
          </li>
        </ul>
      </div>
    </>
  )
}

const About = (about) => {
  // console.log(about); its an object and its working fine
  if (!about.link) {
    return <AboutCardContent content={about} />;
  }

  return (
    <a href={about.link} target="_blank" rel="noopener noreferrer">
      <AboutCardContent content={about} />
    </a>
  );
}

const AboutCardContent = ({ content }) => {
  return (
    <div className="about-info-group group flex items-start rounded-xl border border-white/15 bg-[#170904]/75 p-2 text-base text-zinc-200 shadow-[0_12px_36px_rgba(0,0,0,0.14)] backdrop-blur-xl transition-all ease-out hover:border-white/30 hover:bg-[#170904]/85 sm:p-2 lg:p-4">
      <div className="min-w-fit text-2xl mt-5">{content.icon}</div>
      <div className="flex flex-col pl-3 gap-1">
        <span>
          <span className="">
            {content.timeline}
          </span>
        </span>
        <div className="flex items-center">
          <span className="font-bold tracking-wide md:text-md lg:text-xl pr-3 text-white group-hover:text-primary-dark">
            {content.title}
          </span>
          {content.link && (
            <GoLinkExternal className="text-primary-500 lg:text-xl" />
          )}
        </div>
        {content.subtitle && (
          <span className="uppercase text-xs lg:text-sm tracking-wider">
            {content.subtitle}
          </span>
        )}
        {content.description && (
          <span className="text-zinc-200 text-sm font-sans">
            {content.description}
          </span>
        )}
      </div>
    </div>
  );
};

/**
 * For better understanding of this component flow, see the Readme file.
 */
