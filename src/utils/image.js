// Reads an uploaded image and shrinks it to a JPEG data URL so it fits in local storage.
export function imageToDataUrl(file, maxWidth = 720) {
  return new Promise((resolve, reject) => {
    if (file.size > 8e6) return reject(new Error('Image is over 8 MB'));
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const c = document.createElement('canvas'), s = Math.min(1, maxWidth / img.width);
      c.width = img.width * s; c.height = img.height * s;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', 0.78));
    };
    img.onerror = reject;
    img.src = url;
  });
}
