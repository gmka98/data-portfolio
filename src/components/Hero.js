"use client"
import Image from "next/image";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";

import Me from "@/assets/Gael.png";
import Powerbi from "@/assets/powerbi.png";
import Sql from "@/assets/sql.png";
import Python from "@/assets/python.png";

export default function Hero() {
    return(
        <main className="bg-gray-800  lg:py-20">
        <section className="dark:bg-gray-100 dark:text-gray-800 max-w-screen-xl mx-auto items-center justify-between ">
                        <h2 className="text-center text-4xl text-semibold lg:mt-2 text-white">Gael Mukendi Kabongo</h2>
	<div className="container flex flex-col justify-center p-6 mx-auto sm:py-12 lg:py-2 lg:flex-row lg:justify-between">
		<div className="flex flex-col justify-center p-6 text-center rounded-sm lg:max-w-md xl:max-w-lg lg:text-left">
			<h1 className="text-5xl font-bold  sm:text-6xl text-white">
                 <TypeAnimation 
              sequence={[
                'Data Analyst',
                2000,
                'Business Intelligence',
                2000,
                'Future Data Scientist',
                2000,
                
              ]}
              style={{fontSize: ''}}
                className="text-primary dark:text-yellow-300 font-semibold sm:text-5xl text-3xl"
                speed={50}
                wrapper='span'
                repeat={Infinity}
              />
			</h1>
      <ul className="flex justify-center lg:justify-start space-x-20 my-4 lg:space-x-10 items-end">
        <li className="items-center">
          <Image src={Python} alt="Python" width={40} height={40} />
          <p className="text-yellow-700 font-semibold">Python</p>
        </li>
         <li className="items-center">
          <Image src={Powerbi} alt="Power BI" width={40} height={40} />
          <p className="text-yellow-700 font-semibold">Power BI</p>
        </li>
         <li className="items-center">
          <Image src={Sql} alt="Sql" width={40} height={40} />
          <p className="text-yellow-700 font-semibold">SQL</p>
        </li>

      </ul>
			<p className="mt-6 mb-8 text-lg sm:text-xl sm:mb-12 uppercase font-semibold text-white">
                Transforming <span className="text-yellow-500">raw data</span>  into <span className="text-yellow-500">actionable insights</span>  to drive <span className="text-yellow-500">smarter decisions</span> .


			</p>
			<div className="flex flex-col space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 lg:justify-start">
				<a rel="noopener noreferrer" href="#" className="px-8 py-3 text-lg font-semibold border rounded bg-black border-2 text-white hover:bg-white hover:text-black">Resume</a>
                <a rel="noopener noreferrer" href="#" className="px-8 py-3 text-lg font-semibold border-black rounded border-2 hover:bg-black hover:text-white bg-white">View My Work</a>
			</div>
		</div>
		<div className="flex items-center justify-center p-6 mt-8 lg:mt-0 h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128 order-first lg:order-last">
  <div className="relative w-80 h-80 sm:w-96 sm:h-96 lg:w-[50vh] lg:h-[50vh]">
    {/* Spinning border */}
    <div className="absolute inset-0 rounded-full border-4 border-dashed border-yellow-600 animate-spin"></div>

    {/* Static image inside */}
    <div className="absolute inset-4 rounded-full overflow-hidden bg-yellow-600">
      <Image
        src={Me}
        alt="Hero Image"
        className="object-contain w-full h-full"
        width={500}
        height={500}
      />
    </div>
  </div>
</div>

	</div>
</section>
</main>
    )
}