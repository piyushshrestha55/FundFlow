import React from "react";

const Footer = () => {
  return (
    <footer className="flex flex-col items-center justify-center bg-gray-900 py-4">
      <div className="item flex justify-center items-center gap-x-1">
        <h1>Copyright &copy;</h1>
        <img className="pb-2.25" src="/Wallet_Cash.gif" alt="" width={20} />
        <h1 className="font-bold">
          Fund<span className="text-red-600">flow</span>
        </h1>
      </div>
      <p className="text-sm">All right reserved</p>
    </footer>
  );
};

export default Footer;
