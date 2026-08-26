import { li, section } from "framer-motion/client"
import { experience } from "../constants"
import { IoLocateOutline } from "react-icons/io5"
import { CiCalendar } from "react-icons/ci"

export const GridExperince = () => {
  return (
    <section className="grid grid-cols-1 gap-5 mt-5">
      {experience.map(exp => (
        <div 
          key={exp.id} 
          className="bg-white p-5 rounded-lg border border-gray-300 gap-3"
        >
            <div className="flex flex-col md_flex-row justify-between md:items-center gap-2">
                <div className="flex flex-col gap-1">
                    <h3 className="text-xl-font-bold justify-text">
                        {exp.position}
                    </h3>
                    <p className="flex items-center gap-2 text-gray-400 font-medium md:text-sm">
                        <CiCalendar/>
                        {exp.timeRange}
                    </p>
                    <p className="flex items-center gap-2 text-gray-400 font-medium md:text-sm">
                        <IoLocateOutline/>
                        {exp.companyLocation}
                    </p>
                </div>
            </div>
            <p className="text-gray-700">
                {exp.description}
            </p>
            <ul className="flex flex-wrap gap-2">
                {exp.technologiesUsed.map((t,index) => (
                   <li
                    key={index}
                    className="text-black border border-gray-300 rounded-full px-3 py-1 text-xs font-bold"
                   >
                    {t}
                   </li> 
                ))}

            </ul>
        </div>
      ))}
    </section>
  )
}
