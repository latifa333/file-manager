<template>
  <div class="bg-[#FFBD94] rounded-[2rem] p-8 border border-black/5 shadow-sm">
    <div class="grid grid-cols-3 gap-8 text-left border-b border-black/10 pb-8">
      <div>
        <p class="text-4xl font-black text-[#111111] leading-none font-oswald uppercase tracking-tighter">
          {{ stats.totalFiles }}
        </p>
        <p class="text-[#111111]/50 text-[10px] uppercase tracking-[0.2em] font-bold mt-2">
          Total Files
        </p>
      </div>
      
      <div>
        <p class="text-4xl font-black text-[#111111] leading-none font-oswald uppercase tracking-tighter">
          {{ stats.completedFiles }}
        </p>
        <p class="text-[#111111]/50 text-[10px] uppercase tracking-[0.2em] font-bold mt-2">
          Completed
        </p>
      </div>
      
      <div>
        <p class="text-4xl font-black text-[#111111] leading-none font-oswald uppercase tracking-tighter">
          {{ formattedTotalSize.split(' ')[0] }}<span class="text-sm ml-1">{{ formattedTotalSize.split(' ')[1] }}</span>
        </p>
        <p class="text-[#111111]/50 text-[10px] uppercase tracking-[0.2em] font-bold mt-2">
          Total Size
        </p>
      </div>
    </div>
    
    <div v-if="stats.totalFiles > 0" class="flex flex-wrap gap-4 mt-8">
      <button
        @click="$emit('clear-completed')"
        class="group flex items-center gap-3 px-8 py-4 bg-[#111111] text-white rounded-tl-2xl rounded-tr-sm rounded-br-2xl rounded-bl-sm transition-all hover:scale-[1.02] active:scale-95"
      >
        <span class="text-[11px] font-black uppercase tracking-widest">Clear Completed</span>
        <svg width="16" height="12" viewBox="0 0 18 14" fill="none" class="transition-transform group-hover:translate-x-1">
          <path d="M1 7H17M17 7L11 1M17 7L11 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>

      <button
        @click="$emit('clear-all')"
        class="flex items-center gap-2 px-4 py-4 text-[#111111] text-[11px] font-black uppercase tracking-widest hover:opacity-60 transition-opacity"
      >
        <span>Clear All</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
      </button>
    </div>
  </div>
</template>



<script setup lang="ts">
import type { FileStats } from '../types/file';

defineProps<{
  stats: FileStats;
  formattedTotalSize: string;
}>();

defineEmits(['clear-completed', 'clear-all']);
</script>