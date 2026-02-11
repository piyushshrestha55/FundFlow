import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="container py-10 mx-auto flex flex-col items-center justify-center gap-5">
        <div className="item flex gap-4 justify-center items-center">
          <h1 className="text-2xl font-bold">
            Support yourself by getting funded for your content
          </h1>
          <img className="pb-2.25" src="/Wallet_Cash.gif" alt="" width={35} />
        </div>
        <p className="text-2xl font-bold">Your Every Fund matters</p>
        <div className="buttons flex gap-3">
          <button
            type="button"
            className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-2xl"
          >
            Start Now
          </button>
          <button
            type="button"
            className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-2xl"
          >
            Read more
          </button>
        </div>
      </div>
      <div className=" w-full h-1 bg-white opacity-5"></div>
      <div className="container mx-auto py-14 flex justify-around items-center  ">
        <div className="flex flex-col justify-center items-center ">
          <img
            src="/Work_man.webp"
            alt=""
            className="bg-gray-600 w-32 h-32 rounded-full p-6"
          />

          <h1 className="text-center font-bold">Earn yourself a living</h1>
          <p>Join today to get funded</p>
        </div>
        <div className="flex flex-col justify-center items-center ">
          <img
            src="/coin.gif"
            alt=""
            className="bg-gray-600 w-32 h-32 rounded-full p-6"
          />

          <h1 className="text-center font-bold">Earn yourself a living</h1>
          <p>Your Fans wants to support you</p>
        </div>
        <div className="flex flex-col justify-center items-center ">
          <img
            src="/group.gif"
            alt=""
            className="bg-gray-600 w-32 h-32 rounded-full p-6"
          />

          <h1 className="text-center font-bold">
            Get more special contents for fans
          </h1>
          <p>Join Fundflow to support today</p>
        </div>
      </div>
      <div className=" w-full h-1 bg-white opacity-5"></div>
      <div className=" w-full h-1 bg-white opacity-5"></div>
      <div className="container mx-auto py-14 flex flex-col justify-around items-center gap-2">
        <h1 className="font-bold text-2xl">Learn more about us</h1>
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/embed/zOjov-2OZ0E?si=Uy6wXwUimBYWd0hr"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>
    </>
  );
}
