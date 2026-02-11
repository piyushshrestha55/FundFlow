"use client";
import React, { useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
const NavBar = () => {
  const { data: session } = useSession();
  const [showndropdown, setshowndropdown] = useState(false);
  return (
    <nav className="flex justify-between bg-black text-white py-5 px-4">
      <Link
        href={"/"}
        className="item flex justify-center items-center gap-x-1"
      >
        <img className="pb-2.25" src="/Wallet_Cash.gif" alt="" width={20} />
        <h1 className="font-bold">
          Fund<span className="text-red-600">flow</span>
        </h1>
      </Link>
      {/* <ul className="flex gap-2">
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
        <li>Sign in</li>
      </ul> */}
      <div className="relative flex gap-x-2">
        {session && (
          <div>
            <button
              onClick={() => {
                setshowndropdown(!showndropdown);
              }}
              onBlur={() =>
                setTimeout(() => {
                  setshowndropdown(false);
                }, 2000)
              }
              id="dropdownDefaultButton"
              data-dropdown-toggle="dropdown"
              className="inline-flex items-center justify-center bg-blue-600 text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none rounded-2xl"
              type="button"
            >
              Welcome {session.user.email}
              <svg
                className="w-4 h-4 ms-1.5 -me-0.5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m19 9-7 7-7-7"
                />
              </svg>
            </button>

            <div
              id="dropdown"
              className={`z-10 absolute ${
                showndropdown ? "" : "hidden"
              } bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44 bg-gray-800 rounded-2xl left-19`}
            >
              <ul
                className="p-2 text-sm text-body font-medium"
                aria-labelledby="dropdownDefaultButton"
              >
                <li>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading hover:bg-gray-900 rounded"
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading hover:bg-gray-900 rounded"
                  >
                    Settings
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading hover:bg-gray-900 rounded"
                  >
                    Earnings
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        )}

        {session && (
          <Link href={"/"}>
            <button
              type="button"
              className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-2xl"
              onClick={() => signOut()}
            >
              Log Out
            </button>
          </Link>
        )}
        {!session && (
          <Link href={"/login"}>
            <button
              type="button"
              className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-2xl"
            >
              Log in
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
