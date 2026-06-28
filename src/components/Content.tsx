import { useState } from "react";
import { HiOutlineBriefcase } from "react-icons/hi2";
import { experienceData } from "../constants/experience";
import { HiOutlineBeaker } from "react-icons/hi";
import { HiOutlineFolderOpen } from "react-icons/hi";
import { IoIosLink } from "react-icons/io";
import { Award } from "lucide-react";
import { certificatesData } from "../constants/certificates";
import {
  backEndStacks,
  frontEndStacks,
  otherStacks,
} from "../constants/stacks";
import { projects } from "../constants/projects";
import GalleryViewer from "@/components/GalleryViewer";
import { certificateGalleryData } from "@/constants/certificateGallery";
import { HiOutlinePhotograph } from "react-icons/hi";
import { socialLinks } from "../constants/socials";

const Content = () => {
  const [showAllCertificates, setShowAllCertificates] = useState(false);
  const [showAllTechStack, setShowAllTechStack] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);

  return (
    <div className="w-full h-auto mt-6 lg:mt-8 flex flex-col gap-5 lg:gap-6 pb-8 xl:px-16">
      {/* Row 1: About + Experience Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
        {/* About Section - Left Column */}
        <div className="lg:col-span-7">
          <div className="border border-gray-200 dark:border-gray-700 py-5 px-5 rounded-xl h-full bg-white dark:bg-gray-900">
            <h3 className="text-md font-semibold flex items-center gap-2 text-gray-900 dark:text-white">
              <HiOutlineBriefcase className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              About
            </h3>

            <div className="flex flex-col gap-3 mt-4">
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                I am a Bachelor of Science in Information Technology graduate at Central Luzon State University, 
                with a strong interest in Front-End development and modern web technologies. 
                I am passionate about continuous learning and driven to create innovative digital solutions
                 that combine functionality with great user experience.
              </p>

              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
               During college, I balanced my studies with freelancing as a web developer.
                Taking on independent client projects allowed me to apply classroom theory 
                to real-world challenges, mastering the art of writing maintainable code
                 while delivering creative, user-focused solutions.
              </p>

              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                I am driven by a strong passion for learning, building
                meaningful projects, and turning ideas into functional digital
                experiences. My goal is to grow as developer while contributing
                to impactful projects that solve real world problems.
              </p>
            </div>
          </div>
        </div>

        {/* Experience Section - Right Column */}
        <div className="lg:col-span-5">
          <div className="border border-gray-200 dark:border-gray-700 py-5 px-5 rounded-xl h-full bg-white dark:bg-gray-900">
            <h3 className="text-md font-semibold flex items-center gap-2 mb-4 text-gray-900 dark:text-white">
              <HiOutlineBriefcase className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              Experience
            </h3>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1.25 top-2 bottom-2 w-0.5 bg-gray-200 dark:bg-gray-700"></div>

              {/* Timeline items */}
              <div className="space-y-4">
                {experienceData.map((exp, index) => (
                  <div key={index} className="relative flex items-start gap-4">
                    {/* Timeline dot */}
                    <div
                      className={`w-3 h-3 rounded-full z-10 shrink-0 ${
                        exp.current
                          ? "bg-black dark:bg-white"
                          : "bg-gray-300 dark:bg-gray-600"
                      }`}
                    ></div>

                    {/* Content */}
                    <div className="flex-1 flex justify-between items-start min-w-0">
                      <div className="min-w-0 flex-1 pr-2">
                        <h4 className="text-sm font-semibold text-black dark:text-white">
                          {exp.jobTitle}
                        </h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                          {exp.companyName}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400 shrink-0">
                        {exp.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Tech Stack - Full Width */}
      <div className="border border-gray-200 dark:border-gray-700 py-5 px-5 rounded-xl bg-white dark:bg-gray-900">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-md font-semibold flex items-center gap-2 text-gray-900 dark:text-white">
            <HiOutlineBeaker className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            Tech Stack
          </h3>
          {(frontEndStacks.length > 3 || backEndStacks.length > 3 || otherStacks.length > 3) && (
            <button
              onClick={() => setShowAllTechStack(!showAllTechStack)}
              className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 cursor-pointer flex items-center gap-1 transition-colors border-none bg-transparent"
            >
              {showAllTechStack ? (
                <>
                  Show Less <span className="text-[10px] font-bold">&lt;</span>
                </>
              ) : (
                <>
                  See All <span className="text-[10px] font-bold">&gt;</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Frontend */}
          <div>
            <h4 className="text-sm text-gray-800 dark:text-gray-200 font-medium mb-3">
              Frontend
            </h4>
            <div className="flex flex-wrap gap-2">
              {(showAllTechStack ? frontEndStacks : frontEndStacks.slice(0, 3)).map((stack, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-xs py-1.5 px-3 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-800 dark:text-gray-200"
                >
                  {stack.icon && <stack.icon className="w-4 h-4" />}
                  {stack.name}
                </div>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div>
            <h4 className="text-sm text-gray-800 dark:text-gray-200 font-medium mb-3">
              Backend
            </h4>
            <div className="flex flex-wrap gap-2">
              {(showAllTechStack ? backEndStacks : backEndStacks.slice(0, 3)).map((stack, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-xs py-1.5 px-3 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-800 dark:text-gray-200"
                >
                  {stack.icon && <stack.icon className="w-4 h-4" />}
                  {stack.name}
                </div>
              ))}
            </div>
          </div>

          {/* DevOps & Cloud */}
          <div>
            <h4 className="text-sm text-gray-800 dark:text-gray-200 font-medium mb-3">
              DevOps & Cloud
            </h4>
            <div className="flex flex-wrap gap-2">
              {(showAllTechStack ? otherStacks : otherStacks.slice(0, 3)).map((stack, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-xs py-1.5 px-3 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-800 dark:text-gray-200"
                >
                  {stack.icon && <stack.icon className="w-4 h-4" />}
                  {stack.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Beyond Coding + Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
        {/* Beyond Coding Section */}
        <div className="border border-gray-200 dark:border-gray-700 py-5 px-5 rounded-xl bg-white dark:bg-gray-900">
          <h3 className="text-md font-semibold flex items-center gap-2 mb-4 text-gray-900 dark:text-white">
            <IoIosLink className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            Social Links
          </h3>
          <div className="flex flex-col gap-3">
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-200 group"
                >
                  <IconComponent className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors shrink-0" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {social.name}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-5 lg:gap-6">
          <div className="border border-gray-200 dark:border-gray-700 py-5 px-5 rounded-xl bg-white dark:bg-gray-900">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-md font-semibold flex items-center gap-2 text-gray-900 dark:text-white">
                <Award className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                Certificates
              </h3>
              {certificatesData.length > 5 && (
                <button
                  onClick={() => setShowAllCertificates(!showAllCertificates)}
                  className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 cursor-pointer flex items-center gap-1 transition-colors border-none bg-transparent"
                >
                  {showAllCertificates ? (
                    <>
                      Show Less <span className="text-[10px] font-bold">&lt;</span>
                    </>
                  ) : (
                    <>
                      See All <span className="text-[10px] font-bold">&gt;</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="flex flex-col gap-4">
              {(showAllCertificates ? certificatesData : certificatesData.slice(0, 5)).map((cert, index) => (
                <div
                  key={index}
                  className="flex flex-col pb-3 last:pb-0 border-b border-gray-100 dark:border-gray-800 last:border-b-0"
                >
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {cert.issuer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Projects Section */}
          <div className="border border-gray-200 dark:border-gray-700 py-5 px-5 rounded-xl bg-white dark:bg-gray-900">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-md font-semibold flex items-center gap-2 text-gray-900 dark:text-white">
                <HiOutlineFolderOpen className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                Recent Projects
              </h3>
              {projects.length > 2 && (
                <button
                  onClick={() => setShowAllProjects(!showAllProjects)}
                  className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 cursor-pointer flex items-center gap-1 transition-colors border-none bg-transparent"
                >
                  {showAllProjects ? (
                    <>
                      Show Less <span className="text-[10px] font-bold">&lt;</span>
                    </>
                  ) : (
                    <>
                      See All <span className="text-[10px] font-bold">&gt;</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(showAllProjects ? projects : projects.slice(0, 2)).map((project, index) => (
                <a
                  key={index}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} in a new tab`}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-sm transition-all cursor-pointer bg-white dark:bg-gray-800"
                >
                  <h4 className="font-semibold text-sm text-gray-900 dark:text-white">
                    {project.title}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                    {project.description}
                  </p>
                  <span className="inline-block mt-2 bg-gray-100 dark:bg-gray-700 px-2 py-1 text-xs rounded text-gray-700 dark:text-gray-300">
                    {project.domainName}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: Certificate Gallery Section */}
      <div className="border border-gray-200 dark:border-gray-700 py-5 px-5 rounded-xl bg-white dark:bg-gray-900">
        <h3 className="text-md font-semibold flex items-center gap-2 mb-4 text-gray-900 dark:text-white">
          <HiOutlinePhotograph className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          Certificate Gallery
        </h3>

        <GalleryViewer items={certificateGalleryData} />
      </div>
    </div>
  );
};

export default Content;
