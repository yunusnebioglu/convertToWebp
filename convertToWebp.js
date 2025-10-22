const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const inputFolder = "./img"; // Resimlerin bulunduğu ana klasör
const outputFolder = "./export"; // WebP resimlerin kaydedileceği klasör

// Çıktı klasörü yoksa oluştur
if (!fs.existsSync(outputFolder)) {
  fs.mkdirSync(outputFolder, { recursive: true });
}

// Klasördeki tüm dosyaları ve alt klasörleri işle
const processImages = (dir) => {
  fs.readdir(dir, { withFileTypes: true }, (err, files) => {
    if (err) {
      console.error("Klasör okunamadı:", err);
      return;
    }

    files.forEach((file) => {
      const inputPath = path.join(dir, file.name);
      const relativePath = path.relative(inputFolder, dir);
      const outputDir = path.join(outputFolder, relativePath);

      if (file.isDirectory()) {
        // Alt klasörü işle
        processImages(inputPath);
      } else {
        // SVG dosyalarını atla
        /* if (path.extname(file.name).toLowerCase() === ".svg") {
          console.log(`Atlanıyor (SVG dosyası): ${inputPath}`);
          return;
        } */

        // Çıktı dizini yoksa oluştur
        if (!fs.existsSync(outputDir)) {
          fs.mkdirSync(outputDir, { recursive: true });
        }

        const outputPath = path.join(outputDir, path.parse(file.name).name + ".webp");

        sharp(inputPath)
          .webp({ quality: 100 }) // Kaliteyi artır (0-100)
          .toFile(outputPath)
          .then(() => console.log(`${inputPath} -> WebP dönüştürüldü!`))
          .catch((err) => console.error(`Dönüştürme hatası: ${inputPath}`, err));
      }
    });
  });
};

processImages(inputFolder);
