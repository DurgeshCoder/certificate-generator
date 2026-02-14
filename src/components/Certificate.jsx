import { formatDate, formatUTCDate } from "@/lib/dateutil";
import { useRef } from "react";

export default function Certificate({
  name = "Durgesh Kumar Tiwari",
  date = "10 Feb 2026",
  certificateId = "CERT-2026-001",
  logo = "/logo.png",
  signature = "/sign.png",
  technology = "AI + MERN Stack Workshop",
}) {
  const certRef = useRef();

  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6 print:bg-white">
      {/* PRINT BUTTON */}
      <button
        onClick={handlePrint}
        className="mb-6 px-6 py-3 rounded-xl font-semibold bg-indigo-600 text-white print:hidden"
      >
        Download / Print Certificate
      </button>

      {/* CERTIFICATE */}
      <div
        ref={certRef}
        className="relative w-[980px] bg-white shadow-xl rounded-2xl overflow-hidden print:shadow-none"
      >
        {/* Neon Border (background layer) */}
        <div className="absolute inset-0 z-0 rounded-2xl p-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 ">
          <div className="w-full h-full bg-white rounded-2xl" />
        </div>

        {/* CONTENT */}
        <div className="relative z-10 px-14 py-4 text-center flex flex-col justify-between h-full">
          {/* HEADER */}
          <div>
            <img
              src={logo.src}
              alt="Brand Logo"
              className="h-20 mx-auto mb-4"
            />

            <h1 className="text-5xl font-extrabold text-indigo-700 print:text-black">
              CERTIFICATE
            </h1>

            <p className="mt-2 text-lg text-gray-600">OF PARTICIPATION</p>

            <p className="mt-6 text-gray-500">Proudly presented by</p>

            <h2 className="text-2xl font-bold mt-2 text-gray-800">
              Substring Technologies Private Limited
            </h2>
          </div>

          {/* BODY */}
          <div>
            <p className="text-gray-500">This is to certify that</p>

            <h3 className="text-3xl font-extrabold mt-4 text-indigo-700 print:text-black">
              {name}
            </h3>

            <p className="mt-6 text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
              has successfully participated in the{" "}
              <span className="font-semibold">{technology}</span> and
              demonstrated dedication to mastering modern technologies.
            </p>
          </div>

          {/* FOOTER */}
          <div className="flex justify-between items-end mt-3 mb-3">
            <div>
              <p className="text-gray-500">Date</p>
              <p className="font-semibold">{formatDate(date)}</p>
            </div>
            {/* SIGNATURE */}
            <div className="flex flex-col items-center mt-6">
              <img src={signature.src} alt="Signature" className="h-20 mb-2" />
              <div className="w-44 h-[2px] bg-indigo-600" />
              <p className="mt-2 text-gray-500">Authorized Signature</p>
            </div>

            <div>
              <p className="text-gray-500">Certificate ID</p>
              <p className="font-semibold">{certificateId}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
