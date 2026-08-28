import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import React from "react";

function SideMenu({ setIsOpen }: any) {
  const { data: session } = useSession();
  const isLoggedIn = !!session?.user;
  const router = useRouter();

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
  return (
    <div className="md:hidden bg-white w-30 px-3 py-2 space-y-2 sm:space-y-3 rounded-lg absolute top-3 right-12 sm:right-20 border border-gray-300 flex flex-col">
      <button
        className="border rounded-lg bg-gray-300 text-white font-bold py-1 sm:py-2 w-8 relative left-15 cursor-pointer hover:bg-gray-400 border-none"
        onClick={() => setIsOpen(false)}
      >
        X
      </button>
      {navItems?.map((item) =>
        item.active ? (
          <button
            className="border rounded-lg border-none duration-200 bg-gray-300 text-white font-bold py-1 sm:py-2 hover:bg-gray-500 cursor-pointer"
            key={item.name}
            onClick={() => router.replace(item.slug)}
          >
            {item.name}
          </button>
        ) : null,
      )}
      {isLoggedIn && (
        <button
          className="text-white cursor-pointer font-bold bg-red-600 hover:bg-red-400 px-3 py-1 rounded-lg mx-auto w-full"
          onClick={() => signOut()}
        >
          Logout
        </button>
      )}
    </div>
  );
}

export default SideMenu;
