import React from "react";

const CertificateCard = ({ title, issuer, date, link }) => {
  return (
    <div className="w-80 bg-[#0c0e19] border border-gray-700 rounded-xl p-5 shadow-lg flex flex-col gap-2">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <p className="text-sm text-gray-300">{issuer}</p>
      <p className="text-xs text-gray-400">{date}</p>
      
      {link && (
        <a
          href={link}
          target="_blank"
          className="text-blue-400 text-sm underline hover:opacity-80 mt-2"
        >
          View Certificate
        </a>
      )}
    </div>
  );
};

export default CertificateCard;
