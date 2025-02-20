import path from 'node:path';

export const getRootToSrcPath = (targetPath: string) => path.join(__dirname.replace(/\/src\/.*/gm, ''), targetPath);
