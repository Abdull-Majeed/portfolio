import { FaCode } from "react-icons/fa";
import { MdSchool } from "react-icons/md";
import { Link } from "react-router-dom";
import CODING_PROFILES from "../../data/codingProfiles";
import DESIGN_PROFILES from "../../data/designProfiles";
import Tooltip from "../UI/Tooltip";
import { COLLEGE, SCHOOL } from "../../data/about";

const Education = () => {
  return (
    <>
      <div className="flex flex-col items-center w-full gap-12 mt-12">
        {/* Coding Profiles */}
        <div className="text-[color:var(--primary-text-color)] flex gap-2 flex-col w-full sm:w-4/5 md:w-3/5 lg:w-2/5">
          <div
            className="flex flex-col items-center justify-center px-8 mb-4 header"
            data-aos="fade-in"
          >
            <h1 className="flex gap-2 mb-2 text-2xl font-bold tracking-wide text-center text-white sm:text-3xl whitespace-nowrap">
              CODING PROFILES <FaCode className="text-3xl sm:text-4xl" />
            </h1>
            <div className="h-[0.30rem] w-10 bg-white rounded-full"></div>
          </div>
          <div
            className="flex items-center w-full gap-8 px-4 py-4 sm:gap-12 bg-[color:var(--secondary-background-color)] rounded-sm shadow-lg justify-evenly shadow-[color:var(--secondary-shadow-color)] md:shadow-[color:var(--primary-shadow-color)] z-[5]"
            data-aos="zoom-in-up"
          >
            {CODING_PROFILES.map((profile) => {
              return (
                <div
                  key={profile.id}
                  className="group flex items-center text-sm text-[color:var(--secondary-text-color)] relative"
                >
                  <Link
                    to={profile.link}
                    aria-label={profile.name}
                    target="_blank"
                  >
                    <img
                      src={profile.icon}
                      className="min-w-[30px] max-w-[30px] md:min-w-[36px] md:max-w-[36px] duration-1000 aspect-square hover:scale-125 hover:duration-300"
                      alt=""
                    />
                  </Link>
                  <Tooltip
                    className="-translate-x-1/2 -bottom-20 left-1/2"
                    title={profile.description}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Education */}
        <div
          className="flex flex-col items-center justify-center px-8 header"
          data-aos="fade-in"
        >
          <h1 className="flex gap-2 mt-4 mb-2 text-2xl font-bold tracking-wide text-center text-white sm:text-3xl">
            EDUCATION <MdSchool className="text-3xl sm:text-4xl" />
          </h1>
          <div className="h-[0.30rem] w-10 bg-white rounded-full"></div>
        </div>
        <div className="flex flex-col items-center justify-around w-full gap-8 mb-4 md:items-start md:flex-row">
          <div data-aos="fade-right">
            <div className="p-6 px-7 text-[color:var(--primary-text-color)] bg-[color:var(--secondary-background-color)] rounded-lg shadow-lg shadow-[color:var(--primary-shadow-color)] md:shadow-[color:var(--secondary-shadow-color)] hover:-translate-y-3 duration-1000 hover:duration-500">
              <div className="flex gap-4">
                <img
                  src={COLLEGE.icon}
                  className="w-20 h-20 rounded-full"
                  alt=""
                />
                <div className="flex flex-col">
                  <h2 className="text-[color:var(--secondary-text-color)] font-[550] text-xl">
                    {COLLEGE.name}
                  </h2>
                  <p className="text-[color:var(--secondary-text-color)]">
                    {COLLEGE.course}
                  </p>
                  <p className="text-right text-[color:var(--secondary-text-color)] text-sm mt-2">
                    {COLLEGE.duration}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div data-aos="fade-left">
            <div className="p-6 text-[color:var(--secondary-text-color)] bg-[color:var(--secondary-background-color)] rounded-lg shadow-lg shadow-[color:var(--primary-shadow-color)] md:shadow-[color:var(--secondary-shadow-color)] flex gap-4 md:mt-6 hover:-translate-y-3 duration-1000 hover:duration-500">
              <img
                src={SCHOOL.icon}
                className="w-20 h-20 bg-white rounded-full"
                alt=""
              />
              <div className="flex flex-col">
                <h2 className="text-[color:var(--secondary-text-color)] font-[550] text-xl">
                  {SCHOOL.name}
                </h2>
                <p className="text-[color:var(--secondary-text-color)]">
                  {SCHOOL.course}
                </p>
                <p className="text-right text-[color:var(--secondary-text-color)] text-sm mt-2">
                  {SCHOOL.duration}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Education;
