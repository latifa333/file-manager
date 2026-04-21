<template>
  <div class="group relative bg-[#FFBD94] border-b border-black/10 p-6 transition-all hover:bg-[#FFC4A0]">
    <div class="flex items-center gap-6">
      <div class="relative w-16 h-16 bg-[#111111] rounded-xl flex items-center justify-center overflow-hidden shrink-0">
        <FilePreview :file="file" />
      </div>
      
      <div class="flex-1 min-w-0">
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <p class="text-[#111111] font-black uppercase tracking-tight text-xl leading-none truncate font-oswald">
              {{ file.name }}
            </p>
            <p class="text-[#111111]/60 text-[10px] uppercase tracking-widest font-bold mt-1">
              {{ formatSize(file.size) }} — {{ statusText }}
            </p>
          </div>
          
          <div class="flex gap-4 ml-4">
            <button
              v-if="file.status === 'error'"
              @click="$emit('retry', file.id)"
              class="p-2 text-[#111111] hover:scale-110 transition-transform"
              title="Retry"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
              </svg>
            </button>
            
            <button
              @click="$emit('remove', file.id)"
              class="p-2 text-[#111111] hover:text-red-600 transition-colors"
              title="Remove"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        
        <div class="mt-4">
          <div class="flex justify-between items-end mb-1">
            <span v-if="file.status === 'uploading'" class="text-[#111111] text-[10px] font-black">
              {{ Math.round(file.progress) }}%
            </span>
          </div>
          <div class="h-1 w-full bg-black/10 rounded-full overflow-hidden">
            <div 
              class="h-full bg-[#111111] transition-all duration-300"
              :style="{ width: `${file.progress}%` }"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { UploadFile } from '../types/file';
import FilePreview from './FilePreview.vue';
import ProgressBar from './ProgressBar.vue';

const props = defineProps<{
  file: UploadFile;
}>();

defineEmits(['remove', 'retry']);

const formatSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const statusText = computed(() => {
  switch (props.file.status) {
    case 'pending': return 'Pending';
    case 'uploading': return 'Uploading...';
    case 'success': return 'Completed';
    case 'error': return 'Failed';
    default: return '';
  }
});

const statusColor = computed(() => {
  switch (props.file.status) {
    case 'pending': return 'text-slate-500';
    case 'uploading': return 'text-indigo-400';
    case 'success': return 'text-emerald-400';
    case 'error': return 'text-red-400';
    default: return '';
  }
});

import { computed } from 'vue';
</script>