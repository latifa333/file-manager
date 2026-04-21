<template>
  <div class="relative w-20 h-20 overflow-hidden bg-[#111111] rounded-xl flex items-center justify-center shrink-0 border border-black/5">
    <template v-if="file.type.startsWith('image/') && file.url">
      <img :src="file.url" :alt="file.name" class="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-300" />
    </template>

    <template v-else-if="file.type === 'application/pdf'">
      <div class="flex flex-col items-center gap-1">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFBD94" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
        <span class="text-[9px] font-black text-[#FFBD94] uppercase tracking-tighter">PDF</span>
      </div>
    </template>

    <template v-else>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFBD94" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
      </svg>
    </template>
    
    <div v-if="file.status === 'success'" class="absolute inset-0 bg-[#FFBD94]/40 backdrop-blur-[1px] flex items-center justify-center">
      <div class="bg-[#111111] rounded-full p-1 shadow-lg">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
div {
  transition: transform 0.2s ease-in-out;
}
</style>

<script setup lang="ts">
import type { UploadFile } from '../types/file';

defineProps<{
  file: UploadFile;
}>();
</script>