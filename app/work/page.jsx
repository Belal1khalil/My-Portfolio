"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Link from "next/link";
import Image from "next/image";
import WorkSliderBtns from "@/components/WorkSliderBtns";

const projects = [
  {
    num: "01",
    category: "Front-End",
    title: "Skill-Match",
    description: "A huge website built with React",
    stack: [
      { name: "Html 5" },
      { name: "Css 3" },
      { name: "JavaScript" },
      { name: "React" },
      { name: "tailwind" },
      { name: "Context" },
      { name: "react-toastify library" },
      { name: "soket.io for notificition" },
    ],
    image: "/assets/Screenshot 2025-12-29 125655.png",
    live: "https://skill-match-taupe.vercel.app/",
    github: "https://github.com/Belal1khalil/SkillMatch",
  },
  {
    num: "02",
    category: "Front-End",
    title: "E-commerce",
    description: "A huge website built with React",
    stack: [
      { name: "Html 5" },
      { name: "Css 3" },
      { name: "JavaScript" },
      { name: "React" },
      { name: "tailwind" },
      { name: "Context" },
      { name: "react-toastify library" },
      { name: "Swiper library" },
    ],
    image: "/assets/Screenshot (35).png",
    live: "https://fresh-cart-e-commerce-ten.vercel.app/",
    github: "https://github.com/Belal1khalil/freshCart-e-commerce",
  },
  {
    num: "03",
    category: "Front-End",
    title: "E-learning",
    description: "A  website built with React",
    stack: [
      { name: "Html 5" },
      { name: "Css 3" },
      { name: "JavaScript" },
      { name: "React" },
      { name: "formik library" },
      { name: "yup library" },
      { name: "tailwind" },
      { name: "Context" },
      { name: "react-hot-toast library" },
      { name: "Swiper library" },
    ],
    image: "/assets/Screenshot (53).png",
    live: "https://briight-routes-graduction.netlify.app/",
    github: "https://github.com/Belal1khalil/Bright-routes-graduction.git",
  },
  {
    num: "04",
    category: "Front-End",
    title: "social media Website",
    description: "A simple personal website built with  Next.js",
    stack: [
      { name: "next.js" },
      { name: "React" },
      { name: "JavaScript " },
      { name: "TypeScript " },
      { name: "Redux " },
      { name: "MUI " },
      { name: "react-toastify library " },
    ],
    image: "/assets/Socialapp(11).png",
    live: "social-1app.netlify.app",
    github: "https://github.com/Belal1khalil/social-app",
  },
  {
    num: "05",
    category: "Front-End",
    title: "plan-plus dashboard",
    description: "A simple personal website built with React ",
    stack: [
      { name: "Html 5" },
      { name: "scc" },
      { name: "JavaScript" },
      { name: "React" },
      { name: "react-hot-toast library" },
      { name: "tailwind" },
      { name: "yup library" },
      { name: "Formik library" },
    ],
    image: "/assets/Screenshot (58).png",
    live: "https://planpluss.netlify.app/#/",
    github: "https://github.com/Belal1khalil/plan-plus-Dashboard.git",
  },
];
const work = () => {
  const [project, setProject] = useState(projects[0]);
  const handleSlideChange = (swiper) => {
    const currentIndex = swiper.activeIndex;
    setProject(projects[currentIndex]);
  };
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-0"
    >
      <div className="container mx-auto px-5">
        <div className="flex flex-col xl:flex-row xl:gap-[30px]">
          <div className="w-full xl:w-[50%] xl:h-[460px] flex flex-col xl:justify-between order-2 xl:order-none">
            <div className="flex flex-col gap-[30px] h-[50%]">
              <div className="text-8xl font-extrabold">{project.title}</div>
              <h2 className="text-[42px] font-bold text-white hover:text-emerald-500 tarnsition-all duration-500">
                {project.category}
              </h2>
              <p className="text-white/60">{project.description}</p>
              <ul className="flex gap-4">
                {project.stack.map((item, index) => {
                  return (
                    <li key={index} className="text-emerald-500">
                      {item.name}
                      {index !== project.stack.length - 1 && ","}
                    </li>
                  );
                })}
              </ul>
              <div className="border border-white/20"></div>
              <div className="flex items-center gap-4">
                <Link href={project.live}>
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center">
                        <BsArrowUpRight className="text-white text-3xl hover:text-emerald-500" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Live Project</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>
                <Link href={project.github}>
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center">
                        <BsGithub className="text-white text-3xl hover:text-emerald-500" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Github repository</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>
              </div>
            </div>
          </div>
          <div className="w-full xl:w-[50%]">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              className="xl:h-[520px md-12]"
              onSlideChange={handleSlideChange}
            >
              {projects.map((project, index) => {
                return (
                  <SwiperSlide key={index} className="w-full">
                    <div className="h-[460px] relative group flex justify-center items-center bg-pink-50/20">
                      <div className="absolute top-0 bottom-0 w-full h-full bg-black/20 z-10"></div>
                      <div className="relative w-full h-full">
                        <Image
                          src={project.image}
                          fill
                          priority={index === 0}
                          className="object-cover"
                          alt=""
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
              <WorkSliderBtns />
            </Swiper>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default work;

// // 'use client'

// // import { motion } from "framer-motion"
// // import { useState } from "react"
// // import { Swiper, SwiperSlide } from 'swiper/react'
// // import 'swiper/css'
// // import { BsArrowUpRight, BsGithub } from 'react-icons/bs'
// // import {
// //   Tooltip,
// //   TooltipContent,
// //   TooltipProvider,
// //   TooltipTrigger,
// // } from "@/components/ui/tooltip"
// // import Link from "next/link"
// // import Image from "next/image"
// // import WorkSliderBtns from "@/components/WorkSliderBtns"

// // const projects = [
// //   {
// //     num: "01",
// //     category: "Front-End",
// //     title: "E-commerce",
// //     description: "A huge website built with React",
// //     stack: [{ name: 'Html 5' }, { name: 'Css 3' }, { name: 'JavaScript' }, { name: 'React' }],
// //     image: "/assets/Screenshot (35).png",
// //     live: "http://belal-e-commerce-24.netlify.app/",
// //     github: 'https://github.com/Belal1khalil/E-commerce.git'
// //   },
// //   {
// //     num: "02",
// //     category: "Front-End",
// //     title: "E-learning",
// //     description: "A website built with React and more",
// //     stack: [{ name: 'Html 5' }, { name: 'Css 3' }, { name: 'JavaScript' }, { name: 'React' }, { name: "formik" }, { name: "yup" }],
// //     image: "/assets/Screenshot (53).png",
// //     live: "https://briight-routes-graduction.netlify.app/",
// //     github: 'https://github.com/Belal1khalil/Bright-routes-graduction.git'
// //   },
// //   {
// //     num: "03",
// //     category: "Front-End",
// //     title: "Social Media",
// //     description: "A personal website built with React and Next.js",
// //     stack: [{ name: 'Html 5' }, { name: 'Css 3' }, { name: 'JavaScript' }, { name: 'React' }, { name: 'Next.js' }],
// //     image: "/assets/Starbucks.jpg",
// //     live: "https://planpluss.netlify.app/#/",
// //     github: ''
// //   },
// //   {
// //     num: "04",
// //     category: "Front-End",
// //     title: "Plan-Plus Dashboard",
// //     description: "A dashboard built with React and Tailwind",
// //     stack: [{ name: 'Html 5' }, { name: 'tailwind' }, { name: 'JavaScript' }, { name: 'React' }],
// //     image: "/assets/Screenshot (58).png",
// //     live: "https://planpluss.netlify.app/#/",
// //     github: 'https://github.com/Belal1khalil/plan-plus-Dashboard.git'
// //   },
// //   {
// //     num: "05",
// //     category: "Front-End",
// //     title: "Yummi",
// //     description: "A recipe site built with JS and API",
// //     stack: [{ name: 'Html 5' }, { name: 'Bootstrap' }, { name: 'JavaScript' }, { name: 'API' }],
// //     image: "/assets/finding.jpg",
// //     live: "https://yummi-2.netlify.app/",
// //     github: 'https://github.com/Belal1khalil/yummi.git'
// //   }
// // ]

// // const Work = () => {
// //   const [project, setProject] = useState(projects[0]);

// //   const handleSlideChange = (swiper) => {
// //     const currentIndex = swiper.activeIndex;
// //     setProject(projects[currentIndex]);
// //   }

// //   return (
// //     <motion.section
// //       initial={{ opacity: 0 }}
// //       animate={{ opacity: 1, transition: { delay: 2.4, duration: 0.4, ease: 'easeIn' } }}
// //       className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-0"
// //     >
// //       <div className="container mx-auto px-5">
// //         <div className="flex flex-col xl:flex-row xl:gap-[30px]">
// //           {/* LEFT CONTENT */}
// //           <div className="w-full xl:w-[50%] xl:h-[460px] flex flex-col xl:justify-between order-2 xl:order-none">
// //             <div className="flex flex-col gap-[30px] h-[50%]">
// //               <div className="text-8xl font-extrabold">
// //                 {project.num}
// //               </div>
// //               <h2 className="text-[42px] font-bold text-white hover:text-emerald-500 transition-all duration-500">
// //                 {project.category}
// //               </h2>
// //               <p className="text-white/60">{project.description}</p>
// //               <ul className="flex flex-wrap gap-2">
// //                 {project.stack.map((item, index) => (
// //                   <li key={index} className="text-emerald-500 text-sm">
// //                     {item.name}{index !== project.stack.length - 1 && ','}
// //                   </li>
// //                 ))}
// //               </ul>
// //               <div className="border border-white/20"></div>
// //               <div className="flex items-center gap-4">
// //                 {project.live && (
// //                   <Link href={project.live} target="_blank">
// //                     <TooltipProvider delayDuration={100}>
// //                       <Tooltip>
// //                         <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center">
// //                           <BsArrowUpRight className="text-white text-3xl hover:text-emerald-500" />
// //                         </TooltipTrigger>
// //                         <TooltipContent>
// //                           <p>Live Project</p>
// //                         </TooltipContent>
// //                       </Tooltip>
// //                     </TooltipProvider>
// //                   </Link>
// //                 )}
// //                 {project.github && (
// //                   <Link href={project.github} target="_blank">
// //                     <TooltipProvider delayDuration={100}>
// //                       <Tooltip>
// //                         <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center">
// //                           <BsGithub className="text-white text-3xl hover:text-emerald-500" />
// //                         </TooltipTrigger>
// //                         <TooltipContent>
// //                           <p>GitHub Repository</p>
// //                         </TooltipContent>
// //                       </Tooltip>
// //                     </TooltipProvider>
// //                   </Link>
// //                 )}
// //               </div>
// //             </div>
// //           </div>

// //           {/* RIGHT CONTENT - SWIPER */}
// //           <div className="w-full xl:w-[50%]">
// //             <Swiper
// //               spaceBetween={30}
// //               slidesPerView={1}
// //               className="xl:h-[520px]"
// //               onSlideChange={handleSlideChange}
// //             >
// //               {projects.map((project, index) => (
// //                 <SwiperSlide key={index} className="w-full">
// //                   <div className="relative h-[300px] sm:h-[400px] md:h-[460px] xl:h-[520px] group flex justify-center items-center bg-pink-50/20 rounded-lg overflow-hidden">
// //                     <Image
// //                       src={project.image}
// //                       alt={project.title}
// //                       fill
// //                       className="object-cover"
// //                       sizes="(max-width: 768px) 100vw,
// //                              (max-width: 1200px) 50vw,
// //                              33vw"
// //                       priority={index === 0}
// //                     />
// //                     <div className="absolute inset-0 bg-black/20 z-10"></div>
// //                   </div>
// //                 </SwiperSlide>
// //               ))}
// //               <WorkSliderBtns />
// //             </Swiper>
// //           </div>
// //         </div>
// //       </div>
// //     </motion.section>
// //   )
// // }

// // export default Work
