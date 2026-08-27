import { HiArrowUp } from "react-icons/hi";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-12 border-t border-gray-200">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="text-sm text-gray-600 font-medium">
          © {currentYear}{" "}
          <span className="text-gray-900 font-semibold">Christian Chamo</span>.
          Todos los derechos reservados.
        </p>
        <div className="flex items-center gap-6">
          <p className="text-xs text-gray-400 hidden md:block">
            Construido con React, TypeScript y Tailwind CSS
          </p>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-black bg-white border border-gray-200 hover:border-gray-400 px-3.5 py-2 rounded-xl shadow-sm transition-all duration-200 cursor-pointer"
            title="Volver arriba"
            aria-label="Volver arriba"
          >
            <span>Arriba</span>
            <HiArrowUp
              size={14}
              className="group-hover:-translate-y-0.5 transition-transform"
            />
          </button>
        </div>
      </div>
    </footer>
  );
};
