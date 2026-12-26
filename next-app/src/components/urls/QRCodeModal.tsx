"use client";

import { useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { FaCheck, FaCopy, FaDownload, FaEyeDropper } from "react-icons/fa6";
import { IoIosClose } from "react-icons/io";
import toast from "react-hot-toast";
import Button from "@/components/ui/button";
import TooltipBadge from "@/components/ui/TooltipBadge";

type QRCodeModalProps = {
  url: string;
  shortId: string;
  onClose: () => void;
};

export const QR_PRESET_COLORS = [
  "#000000",
  "#1d4ed8",
  "#059669",
  "#dc2626",
  "#ea580c",
  "#4b5563",
] as const;

export default function QRCodeModal({
  url,
  shortId,
  onClose,
}: QRCodeModalProps) {
  const [qrColor, setQrColor] = useState("#000000");
  const [showLogo, setShowLogo] = useState(true);
  const [copied, setCopied] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Short URL copied!");
    } catch {
      toast.error("Failed to copy URL");
    } finally {
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const svgElement = qrRef.current?.querySelector("svg");
    if (!svgElement) return;

    const svgClone = svgElement.cloneNode(true) as SVGSVGElement;
    svgClone.querySelectorAll("image").forEach((imgNode) => imgNode.remove());

    const svgString = new XMLSerializer().serializeToString(svgClone);
    const svgBlob = new Blob([svgString], {
      type: "image/svg+xml;charset=utf-8",
    });
    const blobURL = URL.createObjectURL(svgBlob);

    const finalizeDownload = (canvas: HTMLCanvasElement) => {
      const pngURL = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.href = pngURL;
      downloadLink.download = `${shortId}-qrcode.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      toast.success("QR Code downloaded!");
    };

    const qrImage = new Image();
    qrImage.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 512;
      const context = canvas.getContext("2d");
      if (!context) {
        URL.revokeObjectURL(blobURL);
        return;
      }

      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(qrImage, 24, 24, canvas.width - 48, canvas.height - 48);
      URL.revokeObjectURL(blobURL);

      if (!showLogo) {
        finalizeDownload(canvas);
        return;
      }

      const logoImage = new Image();
      logoImage.onload = () => {
        const logoSize = 96;
        const padding = 10;
        const x = (canvas.width - logoSize) / 2;
        const y = (canvas.height - logoSize) / 2;
        context.fillStyle = "#ffffff";
        context.fillRect(
          x - padding,
          y - padding,
          logoSize + padding * 2,
          logoSize + padding * 2,
        );
        context.drawImage(logoImage, x, y, logoSize, logoSize);
        finalizeDownload(canvas);
      };
      logoImage.onerror = () => finalizeDownload(canvas);
      logoImage.src = "/logo.svg";
    };
    qrImage.src = blobURL;
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="qr-modal-title"
        className="bg-white rounded-3xl w-full max-w-md overflow-hidden flex flex-col shadow-2xl border border-gray-200/80 p-6 select-none relative"
      >
        <div className="flex items-center justify-between mb-5">
          <h3
            id="qr-modal-title"
            className="text-lg font-medium text-gray-950 tracking-tight"
          >
            QR Code Design
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="relative group flex items-center justify-center text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          >
            <IoIosClose size={22} />
            <TooltipBadge label="Close" position="bottom" align="right" />
          </button>
        </div>

        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-gray-400">
            Preview
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy Short URL"
              className="relative group flex items-center justify-center p-1.5 text-gray-500 hover:text-gray-950 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              {copied ? (
                <FaCheck size={13} className="text-green-600" />
              ) : (
                <FaCopy size={13} />
              )}
              <TooltipBadge
                label={copied ? "Copied!" : "Copy URL"}
                position="top"
                align="right"
              />
            </button>
            <button
              type="button"
              onClick={handleDownload}
              aria-label="Download PNG"
              className="relative group flex items-center justify-center p-1.5 text-gray-500 hover:text-gray-950 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              <FaDownload size={13} />
              <TooltipBadge label="Download PNG" position="top" align="right" />
            </button>
          </div>
        </div>

        <div
          className="rounded-2xl border border-gray-200/80 p-6 flex items-center justify-center mb-5"
          style={{
            backgroundColor: "#fafafa",
            backgroundImage: "radial-gradient(#d4d4d8 1px, transparent 1px)",
            backgroundSize: "12px 12px",
          }}
        >
          <div
            ref={qrRef}
            className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-2xs"
          >
            <QRCodeSVG
              value={url}
              size={176}
              level="H"
              bgColor="#ffffff"
              fgColor={qrColor}
              marginSize={0}
              imageSettings={
                showLogo
                  ? {
                      src: "/logo.svg",
                      height: 36,
                      width: 36,
                      excavate: true,
                    }
                  : undefined
              }
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-medium text-gray-800">Color</span>
              <span className="text-xs font-mono text-gray-400">
                {qrColor.toLowerCase()}
              </span>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              {QR_PRESET_COLORS.map((color) => {
                const selected = qrColor.toLowerCase() === color;
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setQrColor(color)}
                    aria-label={`Select color ${color}`}
                    style={{ backgroundColor: color }}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      selected
                        ? "ring-2 ring-offset-2 ring-gray-950"
                        : "hover:scale-105"
                    }`}
                  >
                    {selected && <FaCheck size={10} className="text-white" />}
                  </button>
                );
              })}

              <label className="group relative w-7 h-7 rounded-full bg-gray-950 text-white flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
                <FaEyeDropper size={11} />
                <TooltipBadge label="Custom color" position="top" />
                <input
                  type="color"
                  value={qrColor}
                  onChange={(e) => setQrColor(e.target.value)}
                  aria-label="Custom QR color"
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-medium text-gray-800">
              SquishURL logo
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={showLogo}
              aria-label="Toggle SquishURL logo"
              onClick={() => setShowLogo((prev) => !prev)}
              className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                showLogo ? "bg-gray-950" : "bg-gray-200"
              }`}
            >
              <span
                className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                  showLogo ? "translate-x-4.5" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onClose}
            className="rounded-lg"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={handleDownload}
            className="rounded-lg"
          >
            <FaDownload size={11} />
            Download PNG
          </Button>
        </div>
      </div>
    </div>
  );
}
