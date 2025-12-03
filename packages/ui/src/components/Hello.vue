<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  name?: string;
}>();

const displayName = computed(() => props.name ?? "百应同学");
</script>

<template>
  <div class="by-hello">
    你好，{{ displayName }}，欢迎使用 @htper/ui！
  </div>
</template>