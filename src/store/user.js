import { defineStore } from "pinia";
import { ref } from "vue";
import { ElMessage } from "element-plus";
import { useModalStore } from "@/store/modal.js";

const modal = useModalStore();

export const useUserStore = defineStore(
  "user",
  () => {
    // Current logged in user name
    const currentUser = ref("");
    // Login status
    const isLogin = ref(false);
    // Registered user information
    const users = ref({
      account: "",
      password: "",
    });

    // Login
    const login = (account, password) => {
      const foundUser =
        users.value.account === account && users.value.password === password;
      if (foundUser) {
        ElMessage({
          message: "Login Success!",
          type: "success",
        });
        isLogin.value = true;
        currentUser.value = foundUser.account;
        modal.switchLoginVisible();
      } else {
        ElMessage({
          message: "Account or Password Error!",
          type: "warning",
        });
      }
    };

    // Logout
    const logout = () => {
      isLogin.value = false;
      currentUser.value = "";
    };

    // Register update user information
    const register = (account, password) => {
      users.value = { account, password };
      isLogin.value = true;
    };
    return { currentUser, isLogin, users, login, register, logout };
  },
  {
    persist: {
      enabled: true, //Store data persistence enabled
    },
  }
);