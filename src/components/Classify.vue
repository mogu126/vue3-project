<script setup>
import ClassifyItem from "./ClassifyItem.vue";

const list = [
  "Backend | Architecture",
  "Frontend | Full Stack",
  "Frontend | Full Stack",
  "Frontend | Full Stack",
  "Frontend | Full Stack",
  "Frontend | Full Stack",
  "Frontend | Full Stack",
];
</script>
<template>
  <div
    class="rounded shadow-[0_0_10px_0_#d7d7d7]"
    :style="{ height: '380px', width: '225px' }"
  >
    <ul class="py-5">
      <ClassifyItem v-for="(item, index) in list" :key="index" :item="item" />
    </ul>
  </div>
</template>