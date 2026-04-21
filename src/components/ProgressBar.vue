<template>
  <div class="relative w-full py-2">
    <div class="h-[2px] bg-black/10 rounded-full overflow-hidden">
      <div
        class="h-full transition-all duration-500 ease-in-out"
        :class="[
          status === 'error' ? 'bg-red-600' : 'bg-[#111111]'
        ]"
        :style="{ width: `${progress}%` }"
      ></div>
    </div>
    
    <div 
      v-if="showPercentage" 
      class="mt-1 flex justify-end"
    >
      <span class="text-[9px] font-black uppercase tracking-[0.1em] text-[#111111]">
        <span v-if="status === 'error'" class="text-red-600">Error</span>
        <span v-else-if="progress === 100" class="opacity-40">Complete</span>
        <span v-else>{{ Math.round(progress) }}%</span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.transition-all {
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
</style>

<script setup lang="ts">
defineProps<{
  progress: number;
  status: string;
  showPercentage?: boolean;
}>();
</script>