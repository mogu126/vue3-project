<script setup>
import { ref } from "vue";
import { useUserStore } from "@/store/user.js";
import { useModalStore } from "@/store/modal.js";
import { ElMessage } from "element-plus";

// Account
const account = ref("");
const password = ref("");
const rePassword = ref("");

const user = useUserStore();
const modal = useModalStore();

// Register submit button
function handleFinish() {
  // Password validation;
  if (password.value !== rePassword.value) {
    ElMessage({
      message: "Passwords do not match!",
      type: "warning",
    });
    return;
  } else {
    // Account validation
    if (user.users.account === account.value) {
      ElMessage({
        message: "This account already exists!",
        type: "warning",
      });
    } else {
      // Register
      user.register(account.value, password.value);
      // Close register modal
      modal.switchRegVisible();
      ElMessage({
        message: "Registration successful!",
        type: "success",
      });
    }
  }
}
</script>
<template>
  <el-dialog width="400px" v-model="modal.regVisible" class="relative">
    <h1 class="text-center c-#404040 text-22px font-normal mb-1.5">Account Register</h1>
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
        <!-- Confirm Password -->
        <el-form-item name="re-password">
          <el-input
            type="password"
            placeholder="Confirm Password"
            v-model="rePassword"
          />
        </el-form-item>
        <!-- Register -->
        <el-form-item>
          <el-button
            type="primary"
            @click="handleFinish"
            class="flex w-full items-center justify-center bg-#444b52 text-white rounded-full"
          >
            <span>Register Now</span>
          </el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- Switch to Login -->
    <div
      class="absolute w-full h-44px bottom-0 left-0 bg-[rgba(77,85,93,0.1)] flex items-center justify-center"
    >
      <span>Already have an account?</span>
      <span
        class="text-blue-400 cursor-pointer"
        @click="
          () => {
            modal.switchRegVisible();
            modal.switchLoginVisible();
          }
        "
      >
        Login Now
      </span>
    </div>
  </el-dialog>
</template>