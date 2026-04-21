<template>
  <div class="relative group overflow-hidden bg-white rounded-3xl transition-all duration-500 hover:shadow-2xl">
    <div class="relative h-64 overflow-hidden">
      <FilePreview :file="file" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      <div class="absolute top-4 left-4">
        <span class="bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold text-black border border-white/20">
           {{ statusText }}
        </span>
      </div>

      <div class="absolute top-4 right-4">
        <div class="bg-black/30 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 border border-white/10 text-white text-[10px] font-bold">
          <span>{{ formatSize(file.size) }}</span>
        </div>
      </div>

      <div class="absolute bottom-6 left-6 right-6">
        <h3 class="text-white text-3xl font-black uppercase leading-tight tracking-tighter mb-2 font-oswald truncate">
          {{ file.name.split('.')[0] }}
        </h3>
        
        <p class="text-white/70 text-xs leading-relaxed line-clamp-2 mb-4 font-medium">
          Ready for processing. This file is being handled by the Travel Lab system for your next adventure.
        </p>

        <div v-if="file.status === 'uploading'" class="mb-4">
          <div class="h-[2px] w-full bg-white/20 rounded-full overflow-hidden">
            <div 
              class="h-full bg-white transition-all duration-300" 
              :style="{ width: `${file.progress}%` }"
            />
          </div>
        </div>

        <div class="flex items-center gap-6">
          <button 
            @click="$emit('remove', file.id)"
            class="flex items-center gap-2 text-white text-[11px] font-bold uppercase tracking-wider group/link"
          >
            <span>Remove</span>
            <svg width="14" height="10" viewBox="0 0 18 14" fill="none" class="transition-transform group-hover/link:translate-x-1">
              <path d="M1 7H17M17 7L11 1M17 7L11 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>

          <button 
            v-if="file.status === 'error'"
            @click="$emit('retry', file.id)"
            class="flex items-center gap-2 text-white/60 hover:text-white text-[11px] font-bold uppercase tracking-wider group/link"
          >
            <span>Retry</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
            </svg>
          </button>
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


import { computed } from 'vue';
</script>