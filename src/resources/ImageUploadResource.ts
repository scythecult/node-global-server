import constants from 'node:constants';
import { existsSync } from 'node:fs';
import { access, copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import {
  AppApiVersion,
  AppRoute,
  PHOTORAMA_BASE_URL,
  PHOTORAMA_FULL_TEMP_AVATARS_URL_PATH,
} from '../constants/photorama/common';

type ImageUploadOptionsExtention = 'jpg' | 'png' | 'jpeg' | 'webp';

type ImageUploadOptions = {
  username: string;
  filename?: string;
  path?: string;
  extension?: ImageUploadOptionsExtention;
};

export class ImageUploadResource {
  #fileSystemDataBasePath: string;

  constructor(fileSystemDataBasePath: string) {
    this.#fileSystemDataBasePath = fileSystemDataBasePath;
  }

  /**
   * Save image to temp folder and return URL of the image
   * @param {number[]} fileBuffer - Buffer of the image
   * @param {string} id - ID of the image
   * @returns {Promise<string>} URL of the saved image
   */
  async saveTempAvatar(fileBuffer: number[], id: string) {
    const buffer = Buffer.from(fileBuffer);

    await writeFile(`${this.#fileSystemDataBasePath}/temp/avatars/${id}.webp`, buffer);

    return `${PHOTORAMA_FULL_TEMP_AVATARS_URL_PATH}/${id}.webp`;
  }

  /**
   * Return URL of the temp avatar by ID
   * @param {string} id - ID of the image
   * @returns {Promise<string>} URL of the image
   */
  async getTempAvatarUrl(id: string) {
    const filePath = `${this.#fileSystemDataBasePath}/temp/avatars/${id}.webp`;

    try {
      await access(filePath, constants.F_OK);

      return `${PHOTORAMA_FULL_TEMP_AVATARS_URL_PATH}/${id}.webp`;
    } catch (error) {
      console.error(error);

      return '';
    }
  }

  /**
   * Returns URL of the avatar by username and filename
   * @param {string} username - username of the user
   * @param {string} [filename='avatar'] - filename of the avatar
   * @returns {string} URL of the avatar
   */
  getImageUrl(username: string, filename: string = 'avatar') {
    return `${PHOTORAMA_BASE_URL}${AppRoute.PHOTORAMA}${AppApiVersion.V1}/users/${username}/feed/${filename}.webp`;
  }

  /**
   * Returns the file system path of the temporary avatar by ID
   * @param {string} id - ID of the image
   * @returns {string} File system path of the image
   */

  getTempAvatarFileSystemPath(id: string) {
    return `${this.#fileSystemDataBasePath}/temp/avatars/${id}.webp`;
  }

  /**
   * Replaces the temporary avatar image by the new one in the feed storage
   * @param {string} id - ID of the image
   * @param {Object} options - options for replacement
   * @param {string} options.username - username of the user
   * @param {string} [options.filename='avatar'] - filename of the avatar
   * @returns {Promise<string>} URL of the new image
   */
  async replaceImageLocation(id: string, options: ImageUploadOptions) {
    const { username, filename = 'avatar' } = options;
    const tempAvatarFileSystemPath = this.getTempAvatarFileSystemPath(id);
    const pictureStorageFileSystemPath = `${this.#fileSystemDataBasePath}/users/${username}/feed`;
    const targetPathWithName = `${pictureStorageFileSystemPath}/${filename}.webp`;

    if (!existsSync(pictureStorageFileSystemPath)) {
      await mkdir(pictureStorageFileSystemPath, { recursive: true });
    }

    await copyFile(tempAvatarFileSystemPath, targetPathWithName);
    await rm(tempAvatarFileSystemPath);

    return this.getImageUrl(username, filename);
  }
}
