<script setup lang="ts">
// 網站建置中（src/config.json 的 underConstruction 為 true 時，所有頁面都只顯示這個畫面）
</script>

<template>
  <main class="uc">
    <h1 class="uc__title">網站建置中</h1>
  </main>
</template>

<style scoped lang="scss">
.uc {
  max-width: var(--echo-content-max);
  margin: 0 auto;
  padding: 48px 20px;

  &__title {
    margin: 0;
    font-size: 22px;
    font-weight: 600;
    line-height: 1.35;
  }
}
</style>
