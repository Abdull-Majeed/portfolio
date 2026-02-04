import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useRecoilValue } from "recoil";
import { twMerge } from "tailwind-merge";
import CONTACTS from "../../data/contact";
import { darkModeAtom } from "../../recoil/atoms/darkModeAtom";
import Wrapper from "../Wrapper/wrapper";
import { ABOUT_ME } from "../../data/about";

const Contact = () => {
  const isDarkMode = useRecoilValue(darkModeAtom);
  useEffect(() => {
    AOS.init({ duration: 1000 });
    AOS.refresh();
  }, []);
  return (
    <>
      <section
        data-section
        id="contact"
        className="flex flex-col items-center justify-center pt-24"
      >
        <div
          className="flex flex-col items-center justify-center px-8 header"
          data-aos="fade-in"
        >
          <h1 className="text-[color:var(--color-primary)] text-2xl sm:text-3xl font-bold mb-2 text-center tracking-wide">
            GET IN TOUCH
          </h1>
          <div className="h-[0.30rem] w-10 bg-[color:var(--color-primary)] rounded-full"></div>
        </div>
        <div className="w-full py-8 lg:py-16 bg-[color:var(--color-primary)] mt-24 relative ">
          <Wrapper className="flex flex-col items-center justify-center gap-4 lg:gap-8 ">
            <div className="flex flex-col items-center justify-center w-full gap-2 sm:w-2/3">
              <p
                className="text-lg tracking-wide text-center text-white w-full md:text-xl"
                data-aos="fade-up"
              >
                I am currently looking for new opportunities. My inbox is always
                open, so feel free to reach out if you have any questions or
                just want to say hi. I will do my best to get back to you as
                soon as possible.
              </p>
              <div className="flex mt-6 gap-7" data-aos="zoom-in">
                {CONTACTS.map((contact) => {
                  return (
                    <Link
                      aria-label={contact.name}
                      key={contact.id}
                      to={contact.link}
                      className="p-0.5 bg-[color:var(--secondary-background-color)] rounded-sm  hover:scale-110 duration-1000 hover:duration-300 active:scale-95 shadow-[color:var(--primary-shadow-color)] shadow-sm"
                    >
                      <img
                        src={
                          isDarkMode && contact.icon_dark
                            ? contact.icon_dark
                            : contact.icon
                        }
                        className={twMerge("w-8", contact.className)}
                        alt=""
                      />
                    </Link>
                  );
                })}
              </div>
              <div className="mt-4" data-aos="fade-up">
                <Link
                  className="px-8 py-3 mt-2 bg-[color:var(--secondary-background-color)] text-[color:var(--primary-text-color)] font-semibold shadow-md shadow-[color:var(--primary-shadow-color)] hover:scale-110 duration-1000 hover:duration-300 active:scale-95 tracking-wide"
                  aria-label="Resume"
                  to={ABOUT_ME.resumeLink}
                  target="_blank"
                >
                  SEE MY RESUME
                </Link>
              </div>
            </div>

          </Wrapper>
          <div className="absolute -top-20 w-[110%] -z-10 -translate-x-5 h-56 bg-[--color-primary] rotate-3 mt-6"></div>
          {/* <div className="absolute -bottom-16 w-[110%] -z-10 -translate-x-5 h-56 bg-[--color-primary] rotate-3"></div> */}
        </div>
      </section>
      {/* <div className="h-[2rem] w-full  bg-[color:var(--secondary-background-color)] rounded-full"></div> */}
    </>
  );
};

export default Contact;
