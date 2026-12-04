import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

async function main() {
  const story = await readFile(new URL('./cerita.txt', import.meta.url), 'utf8');
  const output = `${story.replace(/\n+$/u, '')}\n`;

  if ([...output].length > 1000) {
    throw new Error('Cerita melebihi batas 1000 karakter.');
  }

  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;

  if (outputDirectory !== undefined) {
    await mkdir(outputDirectory, { recursive: true, mode: 0o755 });
    const outputPath = join(outputDirectory, 'entry.txt');
    await writeFile(outputPath, output, { encoding: 'utf8', mode: 0o644 });
    await chmod(outputPath, 0o644);
  }

  process.stdout.write(output);
}

main().catch((error) => {
  console.error(`Gagal menjalankan cerita: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
