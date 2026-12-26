type DownloadQrPngOptions = {
  svgElement: SVGSVGElement;
  shortId: string;
  showLogo: boolean;
  onSuccess?: () => void;
};

function triggerCanvasDownload(canvas: HTMLCanvasElement, shortId: string) {
  const pngURL = canvas.toDataURL("image/png");
  const downloadLink = document.createElement("a");
  downloadLink.href = pngURL;
  downloadLink.download = `${shortId}-qrcode.png`;
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);
}

export function downloadQrPng({
  svgElement,
  shortId,
  showLogo,
  onSuccess,
}: DownloadQrPngOptions): void {
  const svgClone = svgElement.cloneNode(true) as SVGSVGElement;
  svgClone.querySelectorAll("image").forEach((imgNode) => imgNode.remove());

  const svgString = new XMLSerializer().serializeToString(svgClone);
  const svgBlob = new Blob([svgString], {
    type: "image/svg+xml;charset=utf-8",
  });
  const blobURL = URL.createObjectURL(svgBlob);

  const finalize = (canvas: HTMLCanvasElement) => {
    triggerCanvasDownload(canvas, shortId);
    onSuccess?.();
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
      finalize(canvas);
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
        logoSize + padding * 2
      );
      context.drawImage(logoImage, x, y, logoSize, logoSize);
      finalize(canvas);
    };
    logoImage.onerror = () => finalize(canvas);
    logoImage.src = "/logo.svg";
  };
  qrImage.src = blobURL;
}
