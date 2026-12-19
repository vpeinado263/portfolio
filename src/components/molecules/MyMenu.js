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
      title: "Proyectos",
      items: [
        { path: "/projects", label: "Stack" },
        { path: "/insights", label: "Insights" },
        { path: "/collaborative-projects", label: "Colaborativos" },
      ],
    },
    {
      title: "Trayectoria",
      items: [
        { path: "/certifications", label: "Formación y certificaciones" },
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
            className="fixed inset-0 z-1001 bg-cosmic-void/60 backdrop-blur-md lg:hidden"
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
              overflow-y-auto border-l border-white/50 bg-white/85 p-6 pr-5
              shadow-[0_0_80px_-20px_rgba(29,78,216,0.55)] backdrop-blur-xl
              dark:border-white/10 dark:bg-cosmic-void/90 lg:hidden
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
                rounded-full border border-cosmic-cobalt/20 bg-white/70 text-lg
                text-cosmic-navy transition-all duration-200 hover:rotate-90
                hover:border-cosmic-emerald/40 hover:bg-white
                focus-visible:outline-2 focus-visible:outline-offset-2
                focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold dark:border-white/10
                dark:bg-white/5 dark:text-cosmic-gold-light dark:hover:bg-white/10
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
                      ? "mt-6 border-t border-cosmic-cobalt/15 pt-4 dark:border-white/10"
                      : ""
                  }
                >
                  <p className="mb-2 px-4 text-xs uppercase tracking-wider text-cosmic-cobalt dark:text-cosmic-emerald-light">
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
                              focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold
                              ${
                                active
                                  ? "bg-linear-to-r from-cosmic-cobalt via-cosmic-cobalt to-cosmic-emerald-deep text-white shadow-[0_10px_30px_-12px_rgba(29,78,216,0.9)]"
                                  : "text-gray-700 hover:bg-cosmic-cobalt/10 dark:text-gray-200 dark:hover:bg-white/10"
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
                  ? "mt-6 border-t border-cosmic-cobalt/15 pt-4 dark:border-white/10"
                  : ""
              }
            >
              <p className="mb-2 px-3 text-xs uppercase tracking-wider text-cosmic-cobalt dark:text-cosmic-emerald-light">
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
                          focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold
                          ${
                            active
                              ? "bg-linear-to-r from-cosmic-cobalt via-cosmic-cobalt to-cosmic-emerald-deep text-white shadow-[0_10px_30px_-12px_rgba(29,78,216,0.9)]"
                              : "text-gray-700 hover:bg-cosmic-cobalt/10 dark:text-gray-200 dark:hover:bg-white/10"
                          }
                        `}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <motion.span
                            className="ml-auto h-1.5 w-1.5 rounded-full bg-cosmic-gold"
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
