<template>
  <footer class="bg-dark text-white pt-16 pb-8">
    <div class="container-custom">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <!-- Brand -->
        <div>
          <div class="flex items-center gap-2 mb-4">
            <div class="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">K</div>
            <span class="font-display font-bold text-xl">Kidswear</span>
          </div>
          <p class="text-gray-400 text-sm leading-relaxed">
            Making kids look cool and feel comfortable since 2024. Quality fabrics, trendy designs, and happy smiles.
          </p>
        </div>

        <!-- Shop -->
        <div>
          <h4 class="font-bold mb-4 text-lg">Shop</h4>
          <ul class="space-y-2 text-gray-400">
            <li><NuxtLink to="/products?category=boys" class="hover:text-primary transition-colors">Boys</NuxtLink></li>
            <li><NuxtLink to="/products?category=girls" class="hover:text-primary transition-colors">Girls</NuxtLink></li>
            <li><NuxtLink to="/products?category=baby" class="hover:text-primary transition-colors">Baby</NuxtLink></li>
            <li><NuxtLink to="/products?category=sale" class="hover:text-primary transition-colors">New Arrivals</NuxtLink></li>
          </ul>
        </div>

        <!-- Help -->
        <div>
          <h4 class="font-bold mb-4 text-lg">Help</h4>
          <ul class="space-y-2 text-gray-400">
            <li><a href="#" class="hover:text-primary transition-colors">Shipping & Returns</a></li>
            <li><a href="#" class="hover:text-primary transition-colors">Size Guide</a></li>
            <li><a href="#" class="hover:text-primary transition-colors">Track Order</a></li>
            <li><a href="#" class="hover:text-primary transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div>
          <h4 class="font-bold mb-4 text-lg">Stay in the Loop</h4>
          <p class="text-gray-400 text-sm mb-4">Subscribe for latest trends and exclusive offers.</p>
          <form class="flex gap-2">
            <input type="email" placeholder="Your email" class="bg-gray-800 text-white px-4 py-2 rounded-lg flex-grow focus:outline-none focus:ring-2 focus:ring-primary">
            <button type="submit" class="bg-primary px-4 py-2 rounded-lg font-bold hover:bg-opacity-90 transition-colors">Go</button>
          </form>
        </div>
      </div>

      <div class="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-gray-500 text-sm">© 2024 Kidswear. All rights reserved.</p>
        <div class="flex gap-4">
          <!-- Social Icons Placeholder -->
          <div class="w-8 h-8 bg-gray-800 rounded-full hover:bg-primary transition-colors cursor-pointer"></div>
          <div class="w-8 h-8 bg-gray-800 rounded-full hover:bg-primary transition-colors cursor-pointer"></div>
          <div class="w-8 h-8 bg-gray-800 rounded-full hover:bg-primary transition-colors cursor-pointer"></div>
        </div>
      </div>
    </div>
  </footer>
</template>
