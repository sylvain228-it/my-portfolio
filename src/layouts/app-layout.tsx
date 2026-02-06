import { Menu, Settings, User, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { appMainNavItems } from "../lib/nav-items";
export default function AppLayouts({ children }: { children: ReactNode }) {
  const [isOpenMobileNav, setIsOpenMobileNav] = useState(false);
  // const dropdownItems = [
  //     { title: 'Progression', href: '/progress' },
  //     { title: 'Certificats', href: '/certificates' },
  //     { title: 'Récompenses', href: '/badges' },
  // ];

  const profileItemsTriggers = [
    { title: "Mon Profil", href: "/", icon: User },
    { title: "Paramètres", href: "/", icon: Settings },
  ];

  function handleMenuOpenNav() {
    setIsOpenMobileNav(!isOpenMobileNav);
  }

  const isActiveClass = "!bg-app-blue !text-white";
  return (
    <>
      {/* header */}
      <div className="sticky top-0 right-0 left-0 z-40 sm:z-50">
        <nav className={`h-[56px] border-b border-gray-200 bg-white shadow-sm`}>
          <div className="mx-auto px-4 sm:w-full sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              {/* Logo */}
              <div className="flex gap-6">
                <div className="order-last lg:order-first">
                  <a href={"/"} className="flex items-center gap-2">
                    {"Portfolio"}
                  </a>
                </div>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex lg:items-center lg:gap-8">
                {appMainNavItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600"
                  >
                    {item.title}
                  </a>
                ))}

                {/* Dropdown */}
              </div>

              {/* Mobile Menu Button */}

              <button
                onClick={handleMenuOpenNav}
                className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
              >
                {isOpenMobileNav ? (
                  <X size={24} />
                ) : (
                  <div>
                    <Menu />
                  </div>
                )}
              </button>
            </div>
          </div>
        </nav>
        {/* Mobile Navigation */}
        {isOpenMobileNav && (
          <div>
            <div
              onClick={handleMenuOpenNav}
              className="fixed top-0 z-40 h-full w-full bg-black/50 transition-all duration-300 ease-in-out"
            ></div>
            <div
              className={`fixed right-0 bottom-0 z-50 w-full animate-in gap-4 overflow-y-auto rounded-t-lg bg-white p-4 shadow-lg transition-all duration-300 ease-in-out ${isOpenMobileNav ? "slide-in-from-bottom" : "slide-out-to-bottom"}`}
            >
              <div className="flex justify-end">
                <button
                  onClick={handleMenuOpenNav}
                  className="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
                >
                  {<X size={24} />}
                </button>
              </div>

              <ul>
                {appMainNavItems.map((item) => (
                  <li>
                    <a
                      key={item.href}
                      href={item.href}
                      className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* main */}
      <div className="p-1 transition-all duration-300 sm:p-6">{children}</div>
    </>
  );
}
