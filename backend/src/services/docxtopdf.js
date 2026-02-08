import { exec } from "child_process";
import { promisify } from "util";
import path from "path";
import fs from "fs";

const execAsync = promisify(exec);

export const docxtopdf = async (inputPath, originalName) => {
  const outputDir = path.resolve("src/output");

  const command =
    `"C:\\Program Files\\LibreOffice\\program\\soffice.com" ` +
    `--headless --nologo --nolockcheck ` +
    `-env:UserInstallation=file:///D:/lo_profile ` +
    `--convert-to pdf:writer_pdf_Export "${inputPath}" ` +
    `--outdir "${outputDir}"`;

  // 1️⃣ Convert
  await execAsync(command);

  // 2️⃣ LibreOffice output (random-name.pdf)
  const generatedPdf = path.join(
    outputDir,
    `${path.basename(inputPath)}.pdf`
  );

  // 3️⃣ Final user-friendly name
  const finalPdf = path.join(
    outputDir,
    originalName.replace(/\.docx$/i, ".pdf")
  );

  // 4️⃣ Rename
  fs.renameSync(generatedPdf, finalPdf);

  return finalPdf;
};
