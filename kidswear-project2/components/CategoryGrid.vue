<template>
  <section class="py-16 bg-white">
    <div class="container-custom">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold mb-4">Shop by Category</h2>
        <p class="text-gray-500">Find exactly what you're looking for</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Boys -->
        <NuxtLink to="/products?category=boys" class="group relative overflow-hidden rounded-2xl aspect-[4/5] md:aspect-[3/4]">
          <img src="/images/boys.png" alt="Boys" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
            <h3 class="text-white text-2xl font-bold mb-2">Boys</h3>
            <span class="text-white/80 group-hover:text-white transition-colors flex items-center gap-2">
              Explore Collection <span class="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </div>
        </NuxtLink>

        <!-- Girls -->
        <NuxtLink to="/products?category=girls" class="group relative overflow-hidden rounded-2xl aspect-[4/5] md:aspect-[3/4]">
          <img src="/images/girls.png" alt="Girls" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
            <h3 class="text-white text-2xl font-bold mb-2">Girls</h3>
            <span class="text-white/80 group-hover:text-white transition-colors flex items-center gap-2">
              Explore Collection <span class="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </div>
        </NuxtLink>

        <!-- Baby -->
        <NuxtLink to="/products?category=baby" class="group relative overflow-hidden rounded-2xl aspect-[4/5] md:aspect-[3/4]">
          <img src="/images/baby.png" alt="Baby" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
            <h3 class="text-white text-2xl font-bold mb-2">Baby</h3>
            <span class="text-white/80 group-hover:text-white transition-colors flex items-center gap-2">
              Explore Collection <span class="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
