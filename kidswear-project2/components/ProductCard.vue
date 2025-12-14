<template>
  <div class="group">
    <div class="relative overflow-hidden rounded-xl bg-gray-100 aspect-square mb-4">
      <img :src="image" :alt="title" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300">
      
      <!-- Quick Action -->
      <button class="absolute bottom-4 right-4 bg-white text-dark p-3 rounded-full shadow-lg translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary hover:text-white" aria-label="Add to cart">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      </button>
      
      <!-- Badge -->
      <span v-if="badge" class="absolute top-3 left-3 bg-accent text-dark text-xs font-bold px-2 py-1 rounded">
        {{ badge }}
      </span>
    </div>
    
    <div>
      <h3 class="font-bold text-dark group-hover:text-primary transition-colors truncate">{{ title }}</h3>
      <p class="text-gray-500 text-sm mb-2">{{ category }}</p>
      <div class="flex items-center justify-between">
        <span class="font-bold text-lg">${{ price }}</span>
        <div class="flex gap-1">
           <div class="w-4 h-4 rounded-full bg-red-400 border border-gray-200"></div>
           <div class="w-4 h-4 rounded-full bg-blue-400 border border-gray-200"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  price: Number,
  image: String,
  category: String,
  badge: String
})
</script>
