<script setup lang="ts">
import { underConstruction } from '@/utils/config';
import UnderConstruction from '@/pages/UnderConstruction.vue';
</script>

<template>
  <UnderConstruction v-if="underConstruction" />
  <router-view v-else />
</template>
