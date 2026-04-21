<template>
  <div class="w-full max-w-4xl mx-auto">
    <div v-if="files.length === 0" class="flex flex-col items-center justify-center py-20 bg-[#FFBD94] rounded-[2rem] border border-black/5">
      <div class="mb-4 opacity-20">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#111111" stroke-width="1.5">
          <path d="M13 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V9L13 2Z" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M13 2V9H20" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <p class="text-[#111111] font-black uppercase tracking-widest text-sm font-oswald">Queue is empty</p>
      <p class="text-[#111111]/50 text-xs mt-1">No files uploaded yet</p>
    </div>
    
    <div v-else class="space-y-4">
      <div class="flex justify-between items-center px-2">
        <h3 class="text-[#111111] text-[11px] font-black uppercase tracking-[0.2em]">Active Uploads</h3>
        <span class="text-[#111111]/40 text-[11px] font-bold uppercase tracking-widest">{{ files.length }} Items</span>
      </div>

      <div class="grid gap-3">
        <FileCard
          v-for="file in files"
          :key="file.id"
          :file="file"
          class="transform transition-all duration-300 hover:translate-x-1"
          @remove="(id) => $emit('remove', id)"
          @retry="(id) => $emit('retry', id)"
        />
      </div>

    </div>
  </div>
</template>


<script setup lang="ts">
import type { UploadFile } from '../types/file';
import FileCard from './FileCard.vue';

defineProps<{
  files: UploadFile[];
}>();

defineEmits(['remove', 'retry']);
</script>