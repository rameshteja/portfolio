import { assets, serviceData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const Services = ({isDarkMode}) => {
  return (
    <motion.div
    initial={{opacity:0}}
    whileInView={{opacity:1}}
    transition={{duratrion:1}}
    id="services" className='w-full px-[12%] py-10 scroll-mt-20'>
      <motion.h4
      initial={{y: -20, opacity:0}}
      whileInView={{y:0, opacity:1}}
      transition={{duratrion:0.5, delay:0.3}}
      className='text-center mb-2 text-lg font-Ovo'>What i offer</motion.h4>
      <motion.h2
      initial={{y: -20, opacity:0}}
      whileInView={{y:0, opacity:1}}
      transition={{duratrion:0.5, delay:0.5}}
      className='text-center text-5xl font-Ovo'>My Services</motion.h2>
      <motion.p
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      transition={{duratrion:0.5, delay:0.7}}
      className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>I am a frontend developer from Hyderabad, India with 7 years of experiance in multiple companies like Bluplatio, Hiddenbrains info tech</motion.p>
      <motion.div
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      transition={{duratrion:0.6, delay:0.9}}
      className="grid gap-6 my-10 grid-cols-[repeat(auto-fit,_minmax(200px,_1fr))]">
        {
          serviceData.map(({title, link, icon, description}, index) => (
            <motion.div
            whileHover={{scale:1.05}}
            key={index}
            className='border border-gray-400 rounded-lg px-8 py-12 hover:shadow-[4px_4px_0_#000] hover:-translate-y-1 duration-500 cursor-pointer hover:bg-[#fcf4ff] dark:hover:bg-[#2a004a] dark:hover:shadow-white'
            >
              <Image src={icon} alt="" className="w-10"/>
              <h3 className='text-gray-700 my-4 text-lg dark:text-white'>{title}</h3>
              <p className='text-ms text-gray-600 leading-5 dark:text-white/80'>{description}</p>
              <a className="flex items-center gap-2 text-sm mt-5" href={link}>Read more <Image src={assets.right_arrow} alt='' className='w-4'/></a>
            </motion.div>
          ))
        }
      </motion.div>
    </motion.div>
  )
}

export default Services
