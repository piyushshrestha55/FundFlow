import React from "react";

// app/[username]/page.js
export default async function Username({ params }) {
  const { username } = await params; // unwrap the promise
  return (
    <>
      <div className="cover relative w-full bg-red-50 object-cover">
        <img
          className="object-cover w-full h-[350px]"
          src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/73401/e648561d635d45e7abf9a3cb68098e83/eyJxIjoxMDAsIndlYnAiOjB9/1.png?token-hash=Xfw7MAJMRQkl_QOQDFrrOiu66KRe8OfLwZHUh7z3KBA%3D&token-time=1771891200"
          alt=""
        />
        <div className="absolute -bottom-14  right-[47%]">
          <img
            className="border border-white rounded-full"
            src="/astronaut.webp"
            width={90}
            height={90}
            alt=""
          />
        </div>
      </div>
      <div className="info flex flex-col justify-center items-center my-18 mb-14 gap-2">
        <div className="font-bold text-lg">@{username}</div>
        <div className="text-slate-500">Creating animated art for VTT's</div>
        <div className="text-slate-500">
          22,805 members. 107 posts. $18,060/release
        </div>
        <div className="payment flex gap-3 w-[80%] mt-10">
          <div className="supporters w-1/2 text-white bg-slate-900 p-10 rounded-2xl">
            <h1 className="text-2xl font-bold my-5">Supporters</h1>
            <ul className="mx-4">
              <li className="my-2 flex items-center gap-2">
                <img src="/avatar.png" className="invert" alt="" width="40" />
                <span>
                  Piyush donated <span className="font-bold">$100000</span> with
                  message "Appreciate your content keep it up 😄"
                </span>
              </li>
              <li className="my-2 flex items-center gap-2">
                <img src="/avatar.png" className="invert" alt="" width="40" />
                <span>
                  Piyush donated <span className="font-bold">$100000</span> with
                  message "Appreciate your content keep it up 😄"
                </span>
              </li>
              <li className="my-2 flex items-center gap-2">
                <img src="/avatar.png" className="invert" alt="" width="40" />
                <span>
                  Piyush donated <span className="font-bold">$100000</span> with
                  message "Appreciate your content keep it up 😄"
                </span>
              </li>
              <li className="my-2 flex items-center gap-2">
                <img src="/avatar.png" className="invert" alt="" width="40" />
                <span>
                  Piyush donated <span className="font-bold">$100000</span> with
                  message "Appreciate your content keep it up 😄"
                </span>
              </li>
            </ul>
          </div>
          <div className="makePayment w-1/2 bg-gray-900 rounded-2xl p-10 ">
            <h2 className="text-2xl font-bold my-5 ">Make a Payment</h2>
            <div className="flex flex-col justify-center items-center gap-2 my-2">
              <input
                type="text"
                className="w-full bg-gray-800 px-5 py-1 rounded-xl"
                placeholder="Enter name"
                required
              />
              <input
                type="text"
                className="w-full bg-gray-800 px-5 py-1 rounded-xl"
                placeholder="Enter amount"
                required
              />
              <input
                type="text"
                className="w-full bg-gray-800 px-5 py-1 rounded-xl"
                placeholder="Enter message"
                required
              />
              <button
                type="button"
                className="w-full  text-white text-3xl bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-2 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-base text-sm px-6 py-2.5 text-center leading-5 rounded-2xl "
              >
                Pay
              </button>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="text-white bg-success box-border bg-green-600 cursor-pointer rounded-2xl border border-transparent hover:bg-green-700 transition-all ease-in-out duration-200 shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none hover:border-white"
              >
                Pay $5
              </button>
              <button
                type="button"
                className="text-white  bg-success box-border bg-green-600 cursor-pointer rounded-2xl border border-transparent hover:bg-green-700 transition-all ease-in-out duration-200 shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none hover:border-white"
              >
                Pay $10
              </button>
              <button
                type="button"
                className="text-white bg-success box-border bg-green-600 cursor-pointer rounded-2xl border border-transparent hover:bg-green-700 transition-all ease-in-out duration-200 shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none hover:border-white"
              >
                Pay $20
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
