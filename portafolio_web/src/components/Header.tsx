import { useState } from "react";
import { IoLocationOutline } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { HiOutlineDownload } from "react-icons/hi";

const getIconColor = (name: string): string => {
    switch (name) {
        case 'GitHub':
            return '#333';
        case 'LinkedIn':
            return '#0077B5';
        case 'Instagram':
            return '#E1306C';
        default:
            return '#666';
    }
};

const getWhatsAppLink = (phone: string): string => {

    if(!phone) return "htpps//wa.me/"

    const cleanNumber = phone 
        .replace(/\s+/g, '')
        .replace(/[^\d+]/g, '');

    const message = encodeURIComponent('Hola me interesa contactarte para un proyecto');
    return `https://wa.me/${cleanNumber}?text=${message}`;
};

export const Header = ({ personalInfo }: { personalInfo: any }) => {
const { 
        photoSrc,
        name, 
        contactEmail,
        phone, 
        location,
        occupation,
        overview,
        socialLinks
    } = personalInfo;

    const [isActiveNotification, setIsActiveNotification] = useState(false);

    const handleContactClick = () => {
        navigator.clipboard.writeText(contactEmail);
        setIsActiveNotification(true);

        setTimeout(() => {
            setIsActiveNotification(false);
        }, 1500);
    };

    return (
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-10 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
                
                <div className="shrink-0">
                    <img 
                        src={photoSrc} 
                        alt="Mi foto" 
                        className="w-36 h-36 sm:w-44 sm:h-44 object-cover rounded-full shadow-md border-4 border-white"
                    />
                </div>

                <div className="flex flex-col gap-3 flex-1 text-center sm:text-left">
                    <h1 className="text-balance font-bold text-2xl sm:text-3xl text-gray-900">
                        {name}
                    </h1>
                    
                    <p className="text-balance text-base sm:text-lg text-gray-600 font-medium">
                        {occupation}
                    </p>

                    <div className="flex justify-center sm:justify-start gap-6 sm:gap-10 items-center my-2">
                        <div className="flex flex-col items-center sm:items-start">
                            <span className="font-bold text-xl sm:text-2xl text-gray-900">10</span>
                            <span className="text-gray-500 text-xs sm:text-sm">Proyectos</span>
                        </div>
                        <div className="flex flex-col items-center sm:items-start">
                            <span className="font-bold text-xl sm:text-2xl text-gray-900">2+</span>
                            <span className="text-gray-500 text-xs sm:text-sm">Años Exp.</span>
                        </div>
                        <div className="flex flex-col items-center sm:items-start">
                            <span className="font-bold text-xl sm:text-2xl text-gray-900">15+</span>
                            <span className="text-gray-500 text-xs sm:text-sm">Tecnologías</span>
                        </div>
                    </div>

                    <p className="text-justify text-gray-600 text-sm sm:text-base leading-relaxed">
                        {overview}
                    </p>

                    <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-500">
                        <IoLocationOutline size={20}/>
                        <span className="text-sm sm:text-base font-medium">
                            {location}
                        </span>
                    </div>

                    <div className="flex items-center justify-center sm:justify-start gap-5 mt-2">
                        {socialLinks.map((link: { id: string; name: string; icon: React.ReactNode }) => (
                            <a 
                                href={link.id}
                                key={link.id} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                aria-label={link.name}
                                title={link.name}
                                className="text-gray-600 hover:text-black transition-colors"
                                style={{
                                    color: getIconColor(link.name)
                                }}
                            >
                                {link.icon}
                            </a>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-4">
                        <a 
                            href={getWhatsAppLink(phone)} 
                            className="bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl flex gap-2 items-center justify-center px-5 py-2.5 font-semibold text-sm hover:bg-gray-800 transition-colors shadow-sm"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Contactar por Whatsapp"
                            title="Contactar por Whatsapp"
                        >
                            Contactar 
                            <FaWhatsapp size={20} />
                        </a>
                        
                        <button 
                            className="bg-sky-500 hover:bg-sky-600 p-2.5 rounded-xl cursor-pointer text-white flex items-center justify-center transition-colors shadow-sm"
                            title="Copiar Email"
                            aria-label="Copiar Email"
                            onClick={handleContactClick}
                        >
                            <MdEmail size={20}/>
                        </button>    
                        <a
                            href="/Mi_CV.pdf"
                            download="CV_Cristian_Chamo.pdf"
                            className="bg-white-100 hover:bg-gray-200 text-gray-800 border border-gray-300 rounded-xl flex gap-2 items-center justify-center px-4 py-2.5 font-semibold text-sm transition-colors shadow-sm"
                            aria-label="Descargar Currículum"
                            title="Descargar Currículum"
                            >
                                <span>CV</span>
                                <HiOutlineDownload size={18}/>
                        </a>
                    </div>
                </div>
            </div>

            {
                isActiveNotification && (
                    <div className="bg-green-600 text-white rounded-xl fixed bottom-6 right-6 px-4 py-3 shadow-xl transition-all transform z-50 flex items-center gap-2 animate-bounce">
                        <p className="text-sm font-medium">
                            ¡Email copiado al portapapeles!
                        </p>
                    </div>
                )
            }
        </div>
    );
};