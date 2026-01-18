"use client";
import { Link as ScrollLink } from "react-scroll";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Inside the Header component:

import {
  Dialog,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from "@headlessui/react";
import {
  ArrowPathIcon,
  Bars3Icon,
  ChartPieIcon,
  CursorArrowRaysIcon,
  FingerPrintIcon,
  SquaresPlusIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import {
  ChevronDownIcon,
  PhoneIcon,
  PlayCircleIcon,
} from "@heroicons/react/20/solid";
import Image from "next/image";
import logo from "@/public/image/logo.png"; // Ensure you have a logo image in the public directory
import { Button } from "@/components/ui/button";
import Login from "./h/Login";

const callsToAction = [
  { name: "Watch demo", href: "#", icon: PlayCircleIcon },
  { name: "Contact sales", href: "#", icon: PhoneIcon },
];

export default function Header() {
  const pathname = usePathname();
  const hideNavLinks = ["/login", "/logindoc", "/SignupDoc", "/SignupPatient"];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white">
      <nav
        aria-label="Global"
        className="mx-auto flex items-center justify-between py-1 px-6 lg:px-8 container"
      >
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Your Company</span>
            <Image src={logo} alt="logo" width={90} height={40} />
          </Link>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon aria-hidden="true" className="size-6" />
          </button>
        </div>
        {!hideNavLinks.includes(pathname) && (
          <PopoverGroup className="hidden lg:flex lg:gap-x-12">
            <ScrollLink
              to="doctor"
              spy={true}
              smooth={true}
              duration={500}
              className="text-md/6 font-semibold text-gray-900 hover:text-blue-400 cursor-pointer"
            >
              Doctor
            </ScrollLink>
            <ScrollLink
              to="services"
              smooth={true}
              duration={500}
              className="text-md/6 font-semibold text-gray-900 hover:text-blue-400 cursor-pointer"
            >
              Services
            </ScrollLink>
            <ScrollLink
              to="about"
              smooth={true}
              duration={500}
              className="text-md/6 font-semibold text-gray-900 hover:text-blue-400 cursor-pointer"
            >
              About
            </ScrollLink>
          </PopoverGroup>
        )}
        {/* <div className="hidden lg:flex lg:flex-1 lg:justify-end gap-8">
         <Link href="/login" passHref><Button variant="default" className="shadow-lg shadow-indigo-500/50 hover:" >Log In</Button> </Link> 
          <Button variant="outline" className="bg-indigo-500 shadow-lg shadow-indigo-500/50 text-white hover:shadow-cyan-950" >Sign Up</Button>
        </div> */}

        <div className="hidden lg:flex lg:flex-1 lg:justify-end gap-8">
          {/* Login Dropdown */}
          <div className="dropdown dropdown-hover">
            <div tabIndex={0} role="button">
              <Button
                variant="default"
                className="shadow-lg shadow-indigo-500/50 hover:shadow-indigo-500/70 transition-shadow duration-200"
              >
                Log In
              </Button>
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-white rounded-box z-[1] w-32 p-2 shadow-lg border border-gray-200 mt-1"
            >
              <li>
                <a
                  href="/logindoc"
                  className="text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg p-3 transition-colors duration-200"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  Doctor
                </a>
              </li>
              <li>
                <a
                  href="/login"
                  className="text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg p-3 transition-colors duration-200"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                    />
                  </svg>
                  Patient
                </a>
              </li>
            </ul>
          </div>

          {/* Sign Up Dropdown */}
          <div className="dropdown dropdown-hover">
            <div tabIndex={0} role="button">
              <Button
                variant="outline"
                className="bg-indigo-500 shadow-lg shadow-indigo-500/50 text-white hover:shadow-cyan-950 transition-shadow duration-200"
              >
                Sign Up
              </Button>
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-white rounded-box z-[1] w-32 p-2 shadow-lg border border-gray-200 mt-1"
            >
              <li>
                <a
                  href="/signupDoc"
                  className="text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg p-3 transition-colors duration-200"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  Doctor
                </a>
              </li>
              <li>
                <a
                  href="/signupPatient"
                  className="text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg p-3 transition-colors duration-200"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                    />
                  </svg>
                  Patient
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <Dialog
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
        className="lg:hidden"
      >
        <div className="fixed inset-0 z-10" />
        <DialogPanel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <a href="#" className="-m-1.5 p-1.5">
              <span className="sr-only">Your Company</span>
              <img
                alt=""
                src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                className="h-8 w-auto"
              />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                <a
                  href="#"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                >
                  Doctor
                </a>
                <a
                  href="#"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                >
                  Services
                </a>
                <a
                  href="#"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                >
                  About
                </a>
              </div>
              <div className="py-6">
                <div className="flow-root">
                  <Link
                    href="/Login"
                    className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                  >
                    Log In
                  </Link>
                  <a
                    href="#"
                    className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-indigo-600 hover:bg-indigo-50"
                  >
                    Sign Up
                  </a>
                </div>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}
