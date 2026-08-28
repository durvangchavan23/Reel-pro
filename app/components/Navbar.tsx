"use client";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import SideMenu from "./SideMenu";

function Navbar() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  const isLoggedIn = !!session?.user;

  const navItems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    {
      name: "Login",
      slug: "/sign-in",
      active: !isLoggedIn,
    },
    {
      name: "Sign Up",
      slug: "/sign-up",
      active: !isLoggedIn,
    },
    {
      name: "My Posts",
      slug: "/my-videos",
      active: isLoggedIn,
    },
    {
      name: "Upload",
      slug: "/video-form",
      active: isLoggedIn,
    },
  ];

  const router = useRouter();

  return (
    <nav className="bg-neutral-primary  w-full bg-slate-600 z-20 sticky top-0 inset-s-0 border-b border-default">
      <div className="max-w-7xl bg-slate-600 flex flex-wrap items-center justify-around mx-auto p-4 relative">
        <Link href={"/"}>
          <h1 className="font-bold text-3xl text-white">Reel Pro</h1>
        </Link>
        <button
          className="md:hidden px-3 py-1 rounded-lg cursor-pointer bg-white text-slate-400 "
          onClick={() => setIsOpen(true)}
        >
          ☰
        </button>
        {isOpen && <SideMenu setIsOpen={setIsOpen} />}
        <div className="hidden w-full md:block md:w-auto" id="navbar-default">
          <ul className="font-medium flex flex-col items-center p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
            {navItems?.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <button
                    className="cursor-pointer font-bold bg-white hover:bg-gray-200 duration-200 px-3 py-2 rounded-lg text-slate-600"
                    onClick={() => router.replace(item.slug)}
                  >
                    {item.name}
                  </button>
                </li>
              ) : null,
            )}
            {isLoggedIn && (
              <li>
                <button
                  className="text-white cursor-pointer font-bold bg-red-600 hover:bg-red-400 px-3 py-2 rounded-lg"
                  onClick={() => signOut()}
                >
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
