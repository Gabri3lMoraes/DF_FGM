import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const sourceRoot = "C:/Users/MORAES/Documents/Downloads/(2) Instagram";
const outputRoot = path.resolve("public/images");

const images = [
  ["ChatGPT Image 25 de ago. de 2026, 09_55_23.png", "daniele-portrait.webp", 1400, 86],
  ["imgi_36_626577402_18359451922201125_8962187904784586205_n.png", "evento-fgm-equipe.webp", 1400, 82],
  ["imgi_51_627164296_18359452789201125_6440995626910627234_n.png", "evento-fgm-parceria.webp", 1400, 82],
  ["imgi_29_773271188_18454045444189207_3307691552546669449_n.png", "encontro-professores.webp", 1600, 82],
  ["imgi_23_695788316_18458596624109918_115443511743413000_n.png", "acao-parceiro.webp", 1100, 82],
  ["imgi_12_759349504_18610589482000291_40825371401747333_n.png", "whiteness-produto.webp", 1000, 82],
  ["imgi_20_719828411_18592508200012282_28097651238347067_n.png", "caso-estetica.webp", 1000, 82],
  ["imgi_17_724097821_18605950660025903_7652938676423009258_n.png", "resultado-clinico.webp", 1400, 82],
];

await mkdir(outputRoot, { recursive: true });

await Promise.all(
  images.map(async ([source, destination, width, quality]) => {
    await sharp(path.join(sourceRoot, source))
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toFile(path.join(outputRoot, destination));
  }),
);

console.log(`Prepared ${images.length} optimized images in ${outputRoot}`);
