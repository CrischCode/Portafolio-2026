import { FaCalendarAlt, FaUniversity } from "react-icons/fa";

interface EducationItem {
    period: string;
    degree: string;
    institution: string;
    description?: string;
}

export const Education = ({ educationList }: { educationList: EducationItem[] }) => {
    return (
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="space-y-8 relative before:absolute before:inset-0 before:left-3 sm:before:left-4 before:w-0.5 before:bg-white/20">
                {educationList.map((item, index) => (
                    <div key={index} className="relative pl-10 sm:pl-12 group">
                        <div className="absolute left-[7px] sm:left-[11px] top-1.5 w-3.5 h-3.5 rounded-full bg-white border-2 border-indigo-500 shadow-sm" />

                        <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-100 shadow-sm">
                            <h3 className="text-center text-lg sm:text-xl font-bold text-gray-900 tracking-tight">
                                {item.degree}
                            </h3>
                            
                            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-500">
                                <span className="flex items-center gap-1.5">
                                    <FaCalendarAlt size={14} className="text-gray-400" />
                                    {item.period}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <FaUniversity size={14} className="text-gray-400" />
                                    {item.institution}
                                </span>
                            </div>

                            {item.description && (
                                <p className="text-justify text-sm text-gray-600 mt-3 leading-relaxed">
                                    {item.description}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};