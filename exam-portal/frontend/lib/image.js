// Crops and shrinks a photo to passport size (240x300) before upload
export function resizeImage(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onerror = () => reject(new Error("Could not read the file"));
    fr.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("That file is not a valid image"));
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = 240;
        c.height = 300;
        const x = c.getContext("2d");
        const r = Math.max(240 / img.width, 300 / img.height);
        const w = img.width * r, h = img.height * r;
        x.drawImage(img, (240 - w) / 2, (300 - h) / 2, w, h);
        resolve(c.toDataURL("image/jpeg", 0.8));
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}
