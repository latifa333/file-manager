import { defineStore } from 'pinia';
import type { UploadFile, FileStats } from '../types/file';

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export const useFileStore = defineStore('file', {
  state: () => ({
    files: [] as UploadFile[],
    isDragging: false,
  }),

  getters: {
    stats: (state): FileStats => {
      const completed = state.files.filter(f => f.status === 'success');
      const failed = state.files.filter(f => f.status === 'error');
      const totalSize = state.files.reduce((sum, f) => sum + f.size, 0);
      
      return {
        totalFiles: state.files.length,
        totalSize,
        completedFiles: completed.length,
        failedFiles: failed.length,
      };
    },

    formattedTotalSize: (state): string => {
      const totalSize = state.files.reduce((sum, f) => sum + f.size, 0);
      return formatBytes(totalSize);
    },

    completedFiles: (state): UploadFile[] => {
      return state.files.filter(f => f.status === 'success');
    },

    hasFiles: (state): boolean => {
      return state.files.length > 0;
    },
  },

  actions: {
    generateId(): string {
      return Date.now().toString() + Math.random().toString(36).substring(2, 8);
    },

    async addFiles(newFiles: FileList | File[]) {
      const fileArray = Array.from(newFiles);
      
      for (const file of fileArray) {
        const existing = this.files.find(f => f.name === file.name && f.size === file.size);
        if (existing) continue;

        const uploadFile: UploadFile = {
          id: this.generateId(),
          name: file.name,
          size: file.size,
          type: file.type,
          progress: 0,
          status: 'pending',
          file: file,
        };
        
        this.files.push(uploadFile);
        this.simulateUpload(uploadFile.id);
      }
    },

    async simulateUpload(fileId: string) {
      const file = this.files.find(f => f.id === fileId);
      if (!file) return;

      file.status = 'uploading';
      
      for (let progress = 0; progress <= 100; progress += Math.random() * 20 + 5) {
        if (progress > 100) progress = 100;
        file.progress = Math.min(progress, 100);
        
        await new Promise(resolve => setTimeout(resolve, 100 + Math.random() * 200));
        
        const currentFile = this.files.find(f => f.id === fileId);
        if (!currentFile || currentFile.status !== 'uploading') return;
      }
      
      file.status = 'success';
      file.progress = 100;
      
      const reader = new FileReader();
      reader.onload = (e) => {
        if (file.type.startsWith('image/') || file.type === 'application/pdf') {
          file.url = e.target?.result as string;
        }
      };
      reader.readAsDataURL(file.file);
    },

    removeFile(fileId: string) {
      this.files = this.files.filter(f => f.id !== fileId);
    },

    clearCompleted() {
      this.files = this.files.filter(f => f.status !== 'success');
    },

    clearAll() {
      this.files = [];
    },

    retryFile(fileId: string) {
      const file = this.files.find(f => f.id === fileId);
      if (file && file.status === 'error') {
        file.progress = 0;
        file.status = 'pending';
        this.simulateUpload(fileId);
      }
    },

    setDragging(dragging: boolean) {
      this.isDragging = dragging;
    },
  },
});