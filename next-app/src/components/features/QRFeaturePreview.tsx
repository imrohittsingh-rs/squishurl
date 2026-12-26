import { QRCodeSVG } from "qrcode.react";
import { FaCheck, FaDownload, FaEyeDropper } from "react-icons/fa6";
import { QR_PRESET_COLORS } from "@/components/urls/QRCodeModal";

export default function QRFeaturePreview() {
  return (
    <div
      aria-hidden="true"
      className="bg-white border border-gray-200/80 rounded-2xl p-4 w-full shadow-2xs select-none pointer-events-none"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-950 tracking-tight">
          QR Code Design
        </span>
      </div>

      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-medium uppercase tracking-[0.08em] text-gray-400">
          Preview
        </span>
        <span className="inline-flex items-center justify-center p-1 text-gray-400 rounded-md">
          <FaDownload size={11} />
        </span>
      </div>

      <div
        className="rounded-xl border border-gray-200/80 py-3.5 px-4 flex items-center justify-center mb-3.5"
        style={{
          backgroundColor: "#fafafa",
          backgroundImage: "radial-gradient(#d4d4d8 1px, transparent 1px)",
          backgroundSize: "12px 12px",
        }}
      >
        <div className="bg-white p-2.5 rounded-lg border border-gray-100 shadow-2xs">
          <QRCodeSVG
            value="https://squishurl.in/demo"
            size={112}
            level="H"
            bgColor="#ffffff"
            fgColor="#000000"
            marginSize={0}
            imageSettings={{
              src: "/logo.svg",
              height: 24,
              width: 24,
              excavate: true,
            }}
          />
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-medium text-gray-800">Color</span>
            <span className="text-[11px] font-mono text-gray-400">#000000</span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {QR_PRESET_COLORS.map((color, index) => (
              <span
                key={color}
                style={{ backgroundColor: color }}
                className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  index === 0 ? "ring-2 ring-offset-2 ring-gray-950" : ""
                }`}
              >
                {index === 0 && <FaCheck size={9} className="text-white" />}
              </span>
            ))}

            <span className="w-6 h-6 rounded-full bg-gray-950 text-white flex items-center justify-center">
              <FaEyeDropper size={9} />
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-0.5">
          <span className="text-[11px] font-medium text-gray-800">
            SquishURL logo
          </span>
          <span className="relative inline-flex h-4.5 w-8 shrink-0 items-center rounded-full bg-gray-950">
            <span className="inline-block h-3 w-3 translate-x-4 rounded-full bg-white" />
          </span>
        </div>
      </div>
    </div>
  );
}
