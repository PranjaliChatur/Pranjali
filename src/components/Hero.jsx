
import { motion } from "framer-motion"

export default function Hero(){
  return (
    <div className="grid md:grid-cols-2 px-16 py-20 items-center gap-10">
      <motion.div initial={{opacity:0,x:-40}} animate={{opacity:1,x:0}}>
        <h1 className="text-6xl font-semibold mb-6 leading-tight">
          Navigating the digital landscape for success
        </h1>
        <p className="text-grayText mb-8 text-lg">
          Our digital marketing agency helps businesses grow.
        </p>
        <button className="bg-dark text-white px-7 py-4 rounded-xl">
          Book a consultation
        </button>
      </motion.div>

      <div className="flex justify-center">
        <div className="w-[420px] h-[300px] bg-gray-100 rounded-2xl"></div>
      </div>
    </div>
  )
}
