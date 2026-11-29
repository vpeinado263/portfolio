import Link from "next/link";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";

const MyMenu = ({ mobile = false, open = false, onClose }) => {
  const router = useRouter();

  const menuGroups = [
    {
      title: "Principal",
      items: [
        { path: "/", label: "Home" },
        { path: "/about", label: "Sobre mí" },
      ],
    },
    {
      title: "Trabajo",
      items: [
        { path: "/projects", label: "Proyectos" },
        { path: "/insights", label: "Insights" },
        { path: "/certifications", label: "Certificaciones" },
      ],
    },
    {
      title: "Personal",
      items: [{ path: "/hobbies", label: "Hobbies" }],
    },
  ];

  const isActive = (path) => router.pathname === path;

  const handleLinkClick = () => {
    if (mobile && onClose) onClose();
  };

  // Versión móvil
  if (mobile) {
    return (
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu-backdrop"
            className="fixed inset-0 z-1001 bg-gray-950/50 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
        )}

        {open && (
          <motion.div
            key="mobile-menu-panel"
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            className="
              fixed top-0 right-0 z-1002 h-dvh w-72 max-w-[85vw]
              overflow-y-auto border-l border-gray-200 bg-white p-6 pr-5
              shadow-2xl dark:border-gray-800 dark:bg-gray-900 lg:hidden
            "
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 26, stiffness: 260 }}
          >
            <button
              type="button"
              autoFocus
              className="
                absolute top-4 right-4 flex h-10 w-10 items-center justify-center
                rounded-full border border-gray-200 bg-gray-100 text-lg text-gray-700
                transition-all duration-200 hover:rotate-90 hover:bg-gray-200
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500
                dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700
              "
              onClick={onClose}
              aria-label="Cerrar menú"
            >
              ✕
            </button>

            <div className="mt-10">
              {menuGroups.map((group, groupIndex) => (
                <div
                  key={group.title}
                  className={
                    groupIndex > 0
                      ? "mt-6 border-t border-gray-200 pt-4 dark:border-gray-800"
                      : ""
                  }
                >
                  <p className="mb-2 px-4 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {group.title}
                  </p>
                  <ul className="flex list-none flex-col gap-1 p-0">
                    {group.items.map((item) => {
                      const active = isActive(item.path);

                      return (
                        <li key={item.path}>
                          <Link
                            href={item.path}
                            onClick={handleLinkClick}
                            aria-current={active ? "page" : undefined}
                            className={`
                              flex items-center rounded-lg px-4 py-2.5
                              text-base font-medium no-underline transition-all duration-200
                              focus-visible:outline-2 focus-visible:outline-offset-2
                              focus-visible:outline-blue-500
                              ${
                                active
                                  ? "bg-blue-500 text-white shadow-sm"
                                  : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                              }
                            `}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  // Versión desktop
  return (
    <nav aria-label="Navegación principal" className="hidden h-full lg:block">
      <div className="block h-full py-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {menuGroups.map((group, groupIndex) => (
            <div
              key={group.title}
              className={
                groupIndex > 0
                  ? "mt-6 border-t border-gray-200 pt-4 dark:border-gray-800"
                  : ""
              }
            >
              <p className="mb-2 px-3 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                {group.title}
              </p>
              <ul className="flex list-none flex-col gap-1 p-0">
                {group.items.map((item) => {
                  const active = isActive(item.path);

                  return (
                    <li key={item.path}>
                      <Link
                        href={item.path}
                        aria-current={active ? "page" : undefined}
                        className={`
                          mx-2 flex items-center rounded-lg px-4 py-2.5
                          text-sm font-medium no-underline transition-all duration-200
                          focus-visible:outline-2 focus-visible:outline-offset-2
                          focus-visible:outline-blue-500
                          ${
                            active
                              ? "bg-blue-500 text-white shadow-md"
                              : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                          }
                        `}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <motion.span
                            className="ml-auto h-1.5 w-1.5 rounded-full bg-white"
                            layoutId="activeIndicator"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </motion.div>
      </div>
    </nav>
  );
};

export default MyMenu;
