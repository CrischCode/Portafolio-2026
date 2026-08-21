import type React from "react";
import { motion, AnimatePresence } from "framer-motion";

type Tab = {
  id: number;
  name: string;
  icon: React.ElementType;
};

type Props = {
  tabs: Tab[];
  tabActiveIndex: number;
  setTabActiveIndex: (id: number) => void;
};

export const Navigation: React.FC<Props> = ({ tabs, tabActiveIndex, setTabActiveIndex }) => {
  return (
    <div className="flex mt-12 border-b border-gray-200 relative">
      {tabs.map((tab) => {
        const IconComponent = tab.icon;
        const isActive = tabActiveIndex === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            className="flex-1 flex justify-center cursor-pointer py-3 px-4 relative group"
            onClick={() => setTabActiveIndex(tab.id)}
          >
            <div
              className={`flex items-center justify-center gap-2 font-medium text-sm sm:text-base transition-colors duration-200 ${
                isActive
                  ? "text-sky-500"
                  : "text-gray-500 group-hover:text-gray-700"
              }`}
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <IconComponent size={22} />
              </motion.div>

              <AnimatePresence>
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, width: 0, scale: 0.9 }}
                    animate={{ opacity: 1, width: "auto", scale: 1 }}
                    exit={{ opacity: 0, width: 0, scale: 0.9 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className="overflow-hidden whitespace-nowrap inline-block"
                  >
                    {tab.name}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {isActive && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-500"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};