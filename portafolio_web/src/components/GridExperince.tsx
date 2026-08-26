import { experience } from "../constants"
import { IoLocateOutline } from "react-icons/io5"
import { CiCalendar } from "react-icons/ci"

export const GridExperince = () => {
  return (
    <section className="max-w-3xl mx-auto px-4 mt-8">
      <div className="relative border-l-2 border-gray-200 ml-4 md:ml-6 space-y-8">
        {experience.map(exp => (
          <div key={exp.id} className="relative pl-6 md:pl-8">
            <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-sky-500 rounded-full border-4 border-white shadow-sm" />

            {/* tarjeta */}
            <div className="flex flex-col bg-white p-6 rounded-2xl border border-gray-200 gap-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-2">
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-xl font-bold text-gray-800">
                    {exp.position}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-gray-500 font-medium text-xs sm:text-sm">
                    <span className="flex items-center gap-1.5">
                      <CiCalendar className="text-base" />
                      {exp.timeRange}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <IoLocateOutline className="text-base" />
                      {exp.companyLocation}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify">
                {exp.description}
              </p>

              <ul className="flex flex-wrap gap-2 pt-2">
                {exp.technologiesUsed.map((t, index) => (
                  <li
                    key={index}
                    className="bg-gray-100 text-gray-700 border border-gray-200 rounded-full px-3 py-1 text-xs font-semibold"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}