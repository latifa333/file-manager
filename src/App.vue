<template>
  <div class="min-h-screen bg-[#FFBD94] text-[#111111] overflow-x-hidden">
    
    <header class="flex justify-between items-center px-10 py-8">
      <div class="flex items-center gap-2">
        <h1 class="text-xl font-black uppercase tracking-tighter font-oswald">
          File Manager<span class="text-[10px] align-top ml-0.5">©</span>
        </h1>
      </div>
      <div class="hidden md:flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] opacity-60">
        <span>Cloud</span>
        <span>Storage</span>
        <span>Settings</span>
        <div class="flex items-center gap-1 opacity-100">
          <span>Eng</span>
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="currentColor" stroke-width="2"/></svg>
        </div>
      </div>
    </header>

    <main class="max-w-[1400px] mx-auto px-10 pt-10 pb-20">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        <div class="lg:col-span-5 space-y-10">
          <div class="space-y-4">
            <h2 class="text-7xl font-black uppercase leading-[0.85] tracking-tighter font-oswald">
              Upload <br /> Files
            </h2>
            <p class="text-[#111111]/70 font-medium max-w-sm leading-relaxed">
              Drag & drop • Progress bars • Preview images/PDFs. 
              Find your perfect workflow today.
            </p>
          </div>

          <div class="relative group">
            <DropZone />
          </div>

          <UploadStats
            :stats="store.stats"
            :formatted-total-size="store.formattedTotalSize"
            @clear-completed="store.clearCompleted()"
            @clear-all="store.clearAll()"
          />
        </div>

        <div class="lg:col-span-7">
          <div class="flex flex-col gap-6">
            <div class="flex justify-between items-end border-b border-black/10 pb-4">
              <span class="text-[11px] font-black uppercase tracking-[0.2em]">Active Queue</span>
              <span class="text-[11px] font-bold opacity-40 uppercase tracking-widest">{{ store.files.length }} Items</span>
            </div>

            <div class="space-y-4 max-h-[70vh] overflow-y-auto pr-4 custom-scrollbar">
              <FileList 
                :files="store.files"
                @remove="store.removeFile"
                @retry="store.retryFile"
              />
            </div>
          </div>
        </div>

      </div>
    </main>
  </div>
</template>


<script setup lang="ts">
import { useFileStore } from './stores/fileStore';
import DropZone from './components/DropZone.vue';
import FileList from './components/FileList.vue';
import UploadStats from './components/UploadStats.vue';

const store = useFileStore();
</script>