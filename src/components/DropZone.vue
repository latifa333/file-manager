<template>
  <div
    class="relative overflow-hidden transition-all duration-300 cursor-pointer p-1  rounded-3xl text-left"
    :class="[
      isDragging 
        ? 'bg-[#FFC9A3]' 
        : 'bg-[#FFBD94] hover:bg-[#FFC4A0]'
    ]"
    @dragover.prevent="onDragOver"
    @dragleave.prevent="onDragLeave"
    @drop.prevent="onDrop"
    @click="triggerFileInput"
  >
    <input
      ref="fileInput"
      type="file"
      multiple
      class="hidden"
      @change="onFileSelect"
      accept="image/*,application/pdf,.txt,.doc,.docx"
    />
    
    <div class="flex flex-col gap-6">
      <div class="inline-block">
        <span class="bg-white/40 backdrop-blur-sm px-4 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold text-black/70">
          Uploader
        </span>
      </div>

      <div class="space-y-2">
        <h2 class="text-5xl font-black uppercase leading-none tracking-tight text-[#111111]">
          Select Your <br /> Documents
        </h2>
        <p class="text-[#111111]/70 font-medium max-w-[250px] text-sm leading-relaxed">
          Drag & drop your files here to start your next adventure.
        </p>
      </div>

      <div class="mt-4 flex items-left gap-2 group">
        <div class="bg-[#111111] text-white px-8 py-4 rounded-tl-2xl rounded-tr-sm rounded-br-2xl rounded-bl-sm flex items-left gap-3 transition-transform group-hover:scale-105">
          <span class="text-sm font-bold">Upload Files</span>
          <svg 
            width="18" 
            height="14" 
            viewBox="0 0 18 14" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            class="transition-transform group-hover:translate-x-1"
          >
            <path d="M1 7H17M17 7L11 1M17 7L11 13" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>

      <p class="text-[#111111]/40 text-[10px] uppercase tracking-widest font-bold mt-4">
        Supports: Images, PDFs, Documents
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useFileStore } from '../stores/fileStore';

const store = useFileStore();
const fileInput = ref<HTMLInputElement | null>(null);
const isDragging = ref(false);

const onDragOver = (event: DragEvent) => {
  event.preventDefault();
  isDragging.value = true;
  store.setDragging(true);
};

const onDragLeave = () => {
  isDragging.value = false;
  store.setDragging(false);
};

const onDrop = (event: DragEvent) => {
  event.preventDefault();
  isDragging.value = false;
  store.setDragging(false);
  
  const files = event.dataTransfer?.files;
  if (files && files.length > 0) {
    store.addFiles(files);
  }
};

const onFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const files = target.files;
  if (files && files.length > 0) {
    store.addFiles(files);
  }
  target.value = '';
};

const triggerFileInput = () => {
  fileInput.value?.click();
};
</script>