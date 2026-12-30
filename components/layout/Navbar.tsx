"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Amenities", href: "/#amenities" },
  { name: "Gallery", href: "/gallery" },
  { name: "Locations", type: "locations" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" },
] as const;

const locationCities = ["Meerut", "Dehradun", "Jaipur", "Sonipat"];
const locationsDescription =
  "Discover flexible and professional coworking spaces designed to help you work, connect and grow. Explore Mannat Coworking locations across India and find a workspace that fits your needs.";

const desktopNavItemClassName =
  "group relative inline-flex min-h-11 items-center text-[16px] font-medium text-[#1A1A1A] transition-all duration-300 ease-out hover:-translate-y-1 hover:text-[#0F4C45] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#C8A96A] after:transition-all after:duration-300 after:ease-out hover:after:w-full";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLocationsOpen, setIsLocationsOpen] = useState(false);
  const desktopLocationsButtonRef = useRef<HTMLButtonElement>(null);
  const mobileLocationsButtonRef = useRef<HTMLButtonElement>(null);
  const activeLocationsButtonRef = useRef<HTMLButtonElement | null>(null);
  const desktopLocationsMenuRef = useRef<HTMLDivElement>(null);
  const mobileLocationsMenuRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => {
    setIsOpen(false);
    setIsLocationsOpen(false);
  };

  const handleNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    itemName: string,
  ) => {
    // If already on Home page and Home is clicked,
    // smoothly scroll all the way back to the top.
    if (itemName === "Home" && window.location.pathname === "/") {
      e.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }

    closeMenu();
  };

  const toggleLocations = (button: HTMLButtonElement) => {
    activeLocationsButtonRef.current = button;
    setIsLocationsOpen((open) => !open);
  };

  useEffect(() => {
    if (!isLocationsOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;

      const isInsideLocationsMenu =
        desktopLocationsButtonRef.current?.contains(event.target) ||
        mobileLocationsButtonRef.current?.contains(event.target) ||
        desktopLocationsMenuRef.current?.contains(event.target) ||
        mobileLocationsMenuRef.current?.contains(event.target);

      if (!isInsideLocationsMenu) setIsLocationsOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      setIsLocationsOpen(false);
      activeLocationsButtonRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLocationsOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E7E4DB] bg-[#F8F7F2]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10 xl:grid xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        
        {/* LOGO */}
        <Link
          href="/"
          className="flex shrink-0 items-center"
          onClick={(e) => {
            if (window.location.pathname === "/") {
              e.preventDefault();

              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }

            closeMenu();
          }}
        >
          <Image
            src="/logo/mannat-logo.svg"
            alt="Mannat Coworking"
            width={150}
            height={55}
            priority
            className="h-auto w-28 sm:w-[150px]"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <ul className="hidden items-center justify-center gap-7 xl:flex">
          {navItems.map((item) => (
            <li key={item.name}>
              {"href" in item ? (
                <Link
                  href={item.href}
                  onClick={(e) => handleNavigation(e, item.name)}
                  className={desktopNavItemClassName}
                >
                  {item.name}
                </Link>
              ) : (
                <button
                  ref={desktopLocationsButtonRef}
                  id="desktop-locations-trigger"
                  type="button"
                  aria-expanded={isLocationsOpen}
                  aria-controls="desktop-locations-panel"
                  onClick={(event) => toggleLocations(event.currentTarget)}
                  className={desktopNavItemClassName}
                >
                  {item.name}
                  <ChevronDown
                    aria-hidden="true"
                    size={15}
                    className={`ml-1 transition-transform duration-200 ${
                      isLocationsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              )}
            </li>
          ))}
        </ul>

        {/* RIGHT SIDE */}
        <div className="flex justify-self-end items-center gap-2">
          
          {/* BOOK A VISIT */}
          <Link
            href="/contact"
            className="hidden min-h-11 items-center rounded-md bg-[#0F4C45] px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-[#F8F7F2] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B3B36] hover:shadow-lg sm:inline-flex sm:px-4 sm:text-sm"
            onClick={closeMenu}
          >
            Book a Visit
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => {
              setIsLocationsOpen(false);
              setIsOpen((open) => !open);
            }}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#0F4C45] transition hover:bg-[#0F4C45]/10 xl:hidden"
          >
            {isOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#E7E4DB] bg-[#F8F7F2] xl:hidden"
          >
            <div className="mx-auto flex max-w-[1280px] flex-col px-4 py-3 sm:px-6">
              
              {navItems.map((item) => (
                <div key={item.name}>
                  {"href" in item ? (
                    <Link
                      href={item.href}
                      onClick={(e) => handleNavigation(e, item.name)}
                      className="flex min-h-11 items-center border-b border-[#0F4C45]/10 py-2 text-sm font-medium text-[#1A1A1A] transition-colors hover:text-[#0F4C45]"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <>
                      <button
                        ref={mobileLocationsButtonRef}
                        id="mobile-locations-trigger"
                        type="button"
                        aria-expanded={isLocationsOpen}
                        aria-controls="mobile-locations-panel"
                        onClick={(event) =>
                          toggleLocations(event.currentTarget)
                        }
                        className="flex min-h-11 w-full items-center justify-between border-b border-[#0F4C45]/10 py-2 text-left text-sm font-medium text-[#1A1A1A] transition-colors hover:text-[#0F4C45]"
                      >
                        {item.name}
                        <ChevronDown
                          aria-hidden="true"
                          size={16}
                          className={`transition-transform duration-200 ${
                            isLocationsOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isLocationsOpen && (
                          <motion.div
                            ref={mobileLocationsMenuRef}
                            id="mobile-locations-panel"
                            role="region"
                            aria-labelledby="mobile-locations-heading"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="overflow-hidden border-b border-[#0F4C45]/10"
                          >
                            <div className="py-4">
                              <h2
                                id="mobile-locations-heading"
                                className="font-serif text-xl tracking-[-0.03em] text-[#0F4C45]"
                              >
                                Find Your Perfect Workspace
                              </h2>
                              <p className="mt-2 text-xs leading-6 text-[#5F6368]">
                                {locationsDescription}
                              </p>
                              <h3 className="mt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0F4C45]/65">
                                Available Locations
                              </h3>
                              <ul className="mt-2 grid grid-cols-2 gap-x-4">
                                {locationCities.map((city) => (
                                  <li
                                    key={city}
                                    className="border-b border-[#0F4C45]/10 py-3 text-sm font-medium text-[#1A1A1A]"
                                  >
                                    {city}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  )}
                </div>
              ))}

              {/* MOBILE BOOK A VISIT */}
              <Link
                href="/contact"
                onClick={closeMenu}
                className="mt-3 inline-flex min-h-11 items-center justify-center rounded-md bg-[#0F4C45] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F7F2]"
              >
                Book a Visit
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isLocationsOpen && (
          <motion.div
            ref={desktopLocationsMenuRef}
            id="desktop-locations-panel"
            role="region"
            aria-labelledby="desktop-locations-heading"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute left-0 top-full z-50 hidden w-full border-y border-[#E7E4DB] bg-white shadow-[0_20px_40px_rgba(3,37,33,0.12)] xl:block"
          >
            <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-12 px-10 py-10">
              <div className="border-r border-[#E7E4DB] pr-10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C8A96A]">
                  Mannat Coworking
                </p>
                <h2
                  id="desktop-locations-heading"
                  className="mt-4 font-serif text-4xl leading-tight tracking-[-0.04em] text-[#0F4C45]"
                >
                  Find Your Perfect Workspace
                </h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-[#5F6368]">
                  {locationsDescription}
                </p>
              </div>

              <div className="py-1">
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#0F4C45]/65">
                  Available Locations
                </h3>
                <ul className="mt-4 grid grid-cols-2 gap-x-10">
                  {locationCities.map((city) => (
                    <li
                      key={city}
                      className="border-b border-[#0F4C45]/10 py-5 font-serif text-2xl text-[#1A1A1A]"
                    >
                      {city}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
