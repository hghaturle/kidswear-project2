<script setup>
const images = [
  '/images/hero/hero_1.png',
  '/images/hero/hero_2.png',
  '/images/hero/hero_5.jpg'
]
const currentImage = ref(0)

onMounted(() => {
  setInterval(() => {
    currentImage.value = (currentImage.value + 1) % images.length
  }, 4000)
})
</script>

<template>
  <section class="relative bg-background overflow-hidden">
    <div class="container-custom py-16 md:py-24 flex flex-col md:flex-row items-center gap-12">
      <!-- Content -->
      <div class="flex-1 text-center md:text-left z-10">
        <span class="inline-block bg-accent text-dark px-4 py-1 rounded-full text-sm font-bold mb-6 animate-bounce">New Collection 2024</span>
        <h1 class="text-4xl md:text-6xl font-bold mb-6 leading-tight text-dark">
          Playful Style for <br>
          <span class="text-primary">Happy Kids</span>
        </h1>
        <p class="text-gray-600 text-lg mb-8 max-w-lg mx-auto md:mx-0">
          Discover our latest collection of comfortable, durable, and super stylish clothes for your little adventurers.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <NuxtLink to="/products" class="btn-primary">Shop Now</NuxtLink>
          <NuxtLink to="/products?category=sale" class="btn-secondary bg-white text-dark border-2 border-gray-100 hover:bg-gray-50">View Sale</NuxtLink>
        </div>
      </div>

      <!-- Image/Visual -->
      <div class="flex-1 relative h-[500px] w-full">
        <div class="absolute inset-0 bg-secondary opacity-10 rounded-full blur-3xl transform translate-x-12 translate-y-12"></div>
        <div class="relative z-10 w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
          <transition-group name="fade" tag="div" class="w-full h-full relative">
            <div v-for="(img, index) in images" :key="img" v-show="currentImage === index" class="absolute inset-0 w-full h-full">
              <img :src="img" alt="Kidswear Collection" class="w-full h-full object-cover">
            </div>
          </transition-group>
          
          <!-- Indicators -->
          <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
            <button 
              v-for="(_, index) in images" 
              :key="index" 
              @click="currentImage = index"
              class="w-3 h-3 rounded-full transition-all duration-300"
              :class="currentImage === index ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/80'"
            ></button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 1s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
