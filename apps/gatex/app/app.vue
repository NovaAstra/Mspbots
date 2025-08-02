<script setup lang="ts">
import { ConfigProvider } from "radix-vue";

const useIdFunction = () => useId();

const textDirection = useTextDirection({ initialValue: "ltr" });
const dir = computed(() => (textDirection.value === "rtl" ? "rtl" : "ltr"));
</script>

<template>
  <ConfigProvider :use-id="useIdFunction" :dir="dir">
    <NuxtRouteAnnouncer />
    <div vaul-drawer-wrapper class="relative">
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>

      <AppSettings />
    </div>
  </ConfigProvider>
</template>
