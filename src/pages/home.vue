<script setup>
import Header from "@/components/Header.vue";
import Classify from "@/components/Classify.vue";
import Swiper from "@/components/Swiper.vue";
import UserOrUnlogin from "@/components/UserOrUnlogin.vue";
import CourseList from "@/components/CourseList.vue";
</script>

<template>
  <div class="w-full">
    <!-- {/* Banner Image */} -->
    <img
      src="https://file.xdclass.net/video/2023/banner/618/QD.gif"
      class="w-[100%] h-full"
    />
    <!-- {/* Header Navigation */} -->
    <div class="shadow mb-[10px]">
      <div class="w-[1200px] mx-auto">
        <Header />
      </div>
    </div>
    <!-- {/* Main Content Section */} -->
    <div class="w-[1200px] mx-auto mt-4 mb-4">
      <div class="flex items-center justify-between">
        <!-- Category Navigation -->
        <Classify />
        <!-- Carousel -->
        <Swiper />
        <!-- New User Benefits -->
        <UserOrUnlogin />
      </div>
      <!-- {/* Course Category List */} -->
      <CourseList />
    </div>
  </div>
</template>