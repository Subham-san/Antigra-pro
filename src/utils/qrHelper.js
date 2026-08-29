/**
 * QR Code Helper for Phishing Detective (Quishing Analyzer)
 * Supports client-side canvas-based image decoding using jsQR.
 */
import jsQR from 'jsQR';

/**
 * Decodes a QR code from an HTML Image or File object using canvas.
 */
export const decodeQRFromImage = (imageFileOrUrl) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";

    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0, img.width, img.height);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: "dontInvert",
        });

        if (code && code.data) {
          resolve(code.data);
        } else {
          // If automatic jsQR didn't find pattern, resolve null
          resolve(null);
        }
      } catch (err) {
        console.warn("QR decode error:", err);
        resolve(null);
      }
    };

    img.onerror = () => {
      resolve(null);
    };

    if (typeof imageFileOrUrl === 'string') {
      img.src = imageFileOrUrl;
    } else if (imageFileOrUrl instanceof File || imageFileOrUrl instanceof Blob) {
      const reader = new FileReader();
      reader.onload = (e) => {
        img.src = e.target.result;
      };
      reader.readAsDataURL(imageFileOrUrl);
    } else {
      resolve(null);
    }
  });
};
