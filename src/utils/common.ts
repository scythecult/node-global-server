import path from 'node:path';

export const getRootToSrcPath = (targetPath: string) =>
  path.join(import.meta.dirname.replace(/\/src\/.*/gm, ''), targetPath);
