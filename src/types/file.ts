export interface UploadFile {
  id: string;
  name: string;
  size: number;
  type: string;
  progress: number;
  status: 'pending' | 'uploading' | 'success' | 'error';
  url?: string;
  error?: string;
  file: File;
}

export interface FileStats {
  totalFiles: number;
  totalSize: number;
  completedFiles: number;
  failedFiles: number;
}