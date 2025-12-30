<script setup>
import { ref } from "vue";
import { Search } from "@element-plus/icons-vue";
import Register from "./Register.vue";
import Login from "./Login.vue";
import { useModalStore } from "@/store/modal.js";
import { useUserStore } from "@/store/user.js";

const input = ref("");
const modal = useModalStore();
const user = useUserStore();
</script>

<template>
  <div class="flex items-center gap-2">
    <img
      class="h-16 w-36"
      src="https://front.cdn.xdclass.net/images/logo.webp"
    />
    <div class="flex items-center justify-between flex-[1]">
      <a href="#">Home</a>
      <a href="#">
        <span>Self-learning Path</span>
        <el-icon>
          <ArrowDownBold />
        </el-icon>
      </a>
      <a href="#">
        <span>One-on-one Tutoring</span>
        <el-icon>
          <ArrowDownBold />
        </el-icon>
      </a>
      <a href="#">
        <el-input v-model="input" class="w-60" placeholder="Search...">
          <template #append>
            <!-- <el-button :icon="Search" /> -->
            <el-icon>
              <Search />
            </el-icon>
          </template>
        </el-input>
      </a>
      <a href="#">Redeem Code</a>
      <a href="#">Cloud Server</a>
    </div>
    <div v-if="!user.isLogin">
      <el-button link size="large" @click="modal.switchLoginVisible">
        Login
      </el-button>
      <el-button link size="large" @click="modal.switchRegVisible">
        Register
      </el-button>
    </div>
    <div v-else>
      <el-popconfirm title="Are you sure to logout?" @confirm="user.logout">
        <template #reference>
          <el-button>{{ user.users.account }}</el-button>
        </template>
      </el-popconfirm>
    </div>
    <Register />
    <Login />
  </div>
</template>