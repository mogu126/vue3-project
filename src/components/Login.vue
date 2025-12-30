<script setup>
import { ref } from "vue";
import { useUserStore } from "@/store/user.js";
import { useModalStore } from "@/store/modal.js";

// Account
const account = ref("");
const password = ref("");

const user = useUserStore();
const modal = useModalStore();
</script>
<template>
  <el-dialog width="400px" v-model="modal.loginVisible" class="relative">
    <h1 class="text-center c-#404040 text-22px font-normal mb-1.5">Account Login</h1>
    <div class="pb-44px flex items-center justify-center w-full">
      <el-form name="register">
        <!-- Account -->
        <el-form-item name="account">
          <el-input placeholder="Enter Account" v-model="account" />
        </el-form-item>
        <!-- Password -->
        <el-form-item name="password">
          <el-input
            type="password"
            placeholder="Enter Password"
            v-model="password"
          />
        </el-form-item>
        <!-- Login -->
        <el-form-item>
          <el-button
            type="primary"
            @click="user.login(account, password)"
            class="flex w-full items-center justify-center bg-#444b52 text-white rounded-full"
          >
            <span>Login Now</span>
          </el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- Switch to Register -->
    <div
      class="absolute w-full h-44px bottom-0 left-0 bg-[rgba(77,85,93,0.1)] flex items-center justify-center"
    >
      <span>Don't have an account?</span>
      <span
        class="text-blue-400 cursor-pointer"
        @click="
          () => {
            modal.switchRegVisible();
            modal.switchLoginVisible();
          }
        "
      >
        Register Now
      </span>
    </div>
  </el-dialog>
</template>