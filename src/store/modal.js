import { defineStore } from "pinia";
import { ref } from "vue";

export const useModalStore = defineStore("modal", () => {
  // Register modal status
  const regVisible = ref(false);
  // Login modal status
  const loginVisible = ref(false);

  // Toggle register modal visibility
  const switchRegVisible = () => {
    regVisible.value = !regVisible.value;
  };
  // Toggle login modal visibility
  const switchLoginVisible = () => (loginVisible.value = !loginVisible.value);
  return {
    regVisible,
    loginVisible,
    switchRegVisible,
    switchLoginVisible,
  };
});