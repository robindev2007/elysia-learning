import httpStatus from "@/constant/httpStatus";
import AppError from "@/helpers/AppError";
import { logger } from "@/utils/logger";
import fs from "fs";
import path from "path";

// ============================================================
// FILE UPLOAD SERVICE
// ============================================================

const UPLOAD_DIR = path.join(process.cwd(), "uploads");
const BASE_URL = process.env.SERVER_URL || "http://localhost:5000";

/**
 * Ensure upload directory exists
 */
const ensureUploadDir = () => {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    logger.info("[ UPLOAD ] Created uploads directory");
  }
};

// Initialize upload directory
ensureUploadDir();

// ============================================================
// TYPE-SAFE UPLOAD FUNCTIONS
// ============================================================

/**
 * Upload file(s) with type safety
 * Returns single URL for single file, array of URLs for multiple files
 */
function uploadFiles(file: Express.Multer.File): string;
function uploadFiles(files: Express.Multer.File[]): string[];
function uploadFiles(
  input: Express.Multer.File | Express.Multer.File[]
): string | string[] {
  // Handle single file
  if (!Array.isArray(input)) {
    if (!input) {
      throw new AppError(httpStatus.BAD_REQUEST, "No file provided");
    }

    const fileUrl = `${BASE_URL}/uploads/${input.filename}`;
    logger.info(`[ UPLOAD ] File uploaded: ${input.filename}`);
    return fileUrl;
  }

  // Handle multiple files
  if (!input || input.length === 0) {
    throw new AppError(httpStatus.BAD_REQUEST, "No files provided");
  }

  const fileUrls = input.map((file) => `${BASE_URL}/uploads/${file.filename}`);
  logger.info(`[ UPLOAD ] ${input.length} files uploaded`);
  return fileUrls;
}

// ============================================================
// TYPE-SAFE DELETE FUNCTIONS
// ============================================================

/**
 * Delete file(s) with type safety
 * Accepts single URL or array of URLs
 */
function deleteFiles(fileUrl: string): void;
function deleteFiles(fileUrls: string[]): void;
function deleteFiles(input: string | string[]): void {
  // Handle single file URL
  if (typeof input === "string") {
    try {
      const filename = input.split("/uploads/").pop();

      if (!filename) {
        logger.warning(`[ UPLOAD ] Invalid file URL: ${input}`);
        return;
      }

      const filePath = path.join(UPLOAD_DIR, filename);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        logger.info(`[ UPLOAD ] File deleted: ${filename}`);
      } else {
        logger.warning(`[ UPLOAD ] File not found: ${filename}`);
      }
    } catch (error: any) {
      logger.error(`[ UPLOAD ] Error deleting file: ${error.message}`);
    }
    return;
  }

  // Handle multiple file URLs
  if (!input || input.length === 0) {
    return;
  }

  input.forEach((fileUrl) => {
    deleteFiles(fileUrl);
  });

  logger.info(`[ UPLOAD ] ${input.length} files deleted`);
}

/**
 * Upload new file and delete old file
 * @param newFile - New file to upload
 * @param oldFileUrl - Old file URL to delete (optional)
 * @returns New file URL
 */
const uploadAndReplace = (
  newFile: Express.Multer.File,
  oldFileUrl?: string | null
): string => {
  // Delete old file if exists
  if (oldFileUrl) {
    deleteFiles(oldFileUrl);
  }

  // Upload new file
  return uploadFiles(newFile);
};

/**
 * Delete file by path (helper for cleanup)
 */
const deleteFileByPath = (filePath: string): void => {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      logger.info(`[ UPLOAD ] File deleted: ${filePath}`);
    }
  } catch (error: any) {
    logger.error(`[ UPLOAD ] Error deleting file: ${error.message}`);
  }
};

/**
 * Get file info
 */
const getFileInfo = (file: Express.Multer.File) => {
  return {
    filename: file.filename,
    originalName: file.originalname,
    mimetype: file.mimetype,
    size: file.size,
    url: `${BASE_URL}/uploads/${file.filename}`,
  };
};

export const FileUploadService = {
  uploadFiles,
  deleteFiles,
  uploadAndReplace,
  deleteFileByPath,
  getFileInfo,
};
