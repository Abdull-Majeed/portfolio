import { useEffect, useState } from "react";
import { Parallax, ParallaxProvider } from "react-scroll-parallax";
import { twMerge } from "tailwind-merge";
import Wrapper from "../Wrapper/wrapper";

import { motion } from "framer-motion";

import TECH_STACK from "../../data/techStackDetails";
import "../../styles.css";
import Tooltip from "../UI/Tooltip";

import AOS from "aos";
import "aos/dist/aos.css";

function Skill() {
  const [currentStackType, setCurrentStackType] = useState(TECH_STACK[0].name);
  const techStack = TECH_STACK.find((item) => item.name === currentStackType);

  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);

  return (
    <section data-section className="mt-32 mb-12" id="tech-stack">
      <Wrapper className="flex flex-col items-center justify-center">
        <div
          className="flex flex-col items-center justify-center px-8 header"
          data-aos="fade-in"
        >
          <h1 className="text-[color:var(--color-primary)] text-2xl sm:text-3xl font-bold mb-2 text-center">
            TECH STACK
          </h1>
          <div className="h-[0.30rem] w-10 bg-[color:var(--color-primary)] rounded-full"></div>
        </div>
        <div
          className="relative p-4 sm:p-6 mt-8 font-medium text-black rounded-full"
          data-aos="zoom-in"
        >
          <div className="z-30 flex flex-wrap items-center justify-center gap-2 sm:gap-4 font-semibold text-[color:var(--tertiary-text-color)]">
            {TECH_STACK.map((item) => {
              return (
                <button
                  aria-label={item.name}
                  key={item.id}
                  onClick={() => setCurrentStackType(item.name)}
                  className={twMerge(
                    item.name === currentStackType
                      ? " text-[color:var(--primary-text-color)] py-.5 px-3  rounded-full"
                      : " py-.5 px-3  rounded-full",
                    "group hover:text-[color:var(--primary-text-color)] tracking-wider font-[550] text-sm sm:text-base"
                  )}
                >
                  <span
                    className={twMerge(
                      "invisible group-hover:visible  text-[color:var(--primary-text-color)]",
                      item.name === currentStackType ? "visible" : null
                    )}
                  >
                    &lt;
                  </span>
                  {item.name.toUpperCase()}
                  <span
                    className={twMerge(
                      "invisible group-hover:visible  text-[color:var(--primary-text-color)] ",
                      item.name === currentStackType ? "visible" : null
                    )}
                  >
                    &gt;
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="w-full mt-16">
          <div
            className="flex flex-wrap items-center justify-center w-full gap-8 sm:gap-12"
            data-aos="zoom-in"
          >
            {techStack?.list.map((item, index) => {
              return (
                <motion.div
                  key={item.id}
                  className={twMerge(
                    "flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 relative group",
                    item.className
                  )}
                  title={item.name}
                  initial={{
                    translateY: 20,
                  }}
                  animate={{
                    translateY: 0,
                    transition: {
                      repeat: Infinity,
                      repeatType: "mirror",
                      duration: 2,
                      delay: index,
                    },
                  }}
                >
                  <img
                    src={item.icon}
                    className="object-cover duration-1000 hover:scale-125 hover:duration-500 "
                    alt=""
                  />
                  <Tooltip
                    className="-top-[52px] "
                    tooltipClassName="border-b-0 border-t-[16px] top-[100%]"
                    title={item.name}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </Wrapper>
    </section>
  );
}

export default Skill;
