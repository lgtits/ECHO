<script setup lang="ts">
// M0 入口頁（ux.md M0、spec D23）：src/config.json 的 underConstruction 為 true 時，所有頁面都只顯示這個畫面。
// 連結由 public/config.json 的 portalLinks 執行時載入。
import { onMounted, ref } from 'vue';
import { loadPortalLinks, type PortalLink } from '@/utils/config';

const logo = `${import.meta.env.BASE_URL}logo.png`;
const links = ref<PortalLink[]>([]);
const loaded = ref(false);
const loadError = ref(false);

async function load() {
  loadError.value = false;
  loaded.value = false;
  try {
    links.value = await loadPortalLinks();
  } catch {
    loadError.value = true;
  } finally {
    loaded.value = true;
  }
}

onMounted(load);
</script>

<template>
  <div class="portal">
    <header class="portal__hero">
      <img :src="logo" alt="世界之光聖教會" class="portal__logo" />
      <h1 class="portal__title">講道回饋</h1>
    </header>

    <main class="portal__body">
      <div v-if="!loaded" class="portal__list">
        <q-skeleton v-for="i in 2" :key="i" class="portal__skeleton" />
      </div>

      <div v-else-if="loadError" class="portal__error" role="alert">
        <p>無法載入連結，請確認網路後再試。</p>
        <button type="button" class="btn btn--primary btn--lg" @click="load">重試</button>
      </div>

      <nav v-else class="portal__list" aria-label="講道回饋">
        <a v-for="l in links" :key="l.label" :href="l.url" class="pbtn">
          <span class="pbtn__icon" aria-hidden="true">
            <svg v-if="l.icon === 'calendar'" viewBox="0 0 24 24" width="26" height="26">
              <path
                fill="currentColor"
                d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V9h14v11zM7 11h5v5H7z"
              />
            </svg>
            <svg v-else viewBox="0 0 24 24" width="26" height="26">
              <path
                fill="currentColor"
                d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zm17.71-10.21a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
              />
            </svg>
          </span>
          <span class="pbtn__text">
            <span class="pbtn__label">{{ l.label }}</span>
            <span class="pbtn__sub">{{ l.sub || '填寫回饋表單' }}</span>
          </span>
          <span class="pbtn__go" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path
                fill="none"
                stroke="currentColor"
                stroke-width="2.4"
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M5 12h13M13 6l6 6-6 6"
              />
            </svg>
          </span>
        </a>
      </nav>
    </main>
  </div>
</template>

<style scoped lang="scss">
.portal {
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--echo-subtle);

  // 深抹茶色橫幅＋白色教會標誌；下方按鈕往上疊一點
  &__hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 40px 20px 64px;
    background: var(--echo-primary);
    color: #fff;
    text-align: center;
  }

  &__logo {
    height: 84px;
    width: auto;
  }

  &__title {
    margin: 20px 0 0;
    font-family: var(--echo-font-brand);
    font-size: 28px;
    font-weight: 700;
    letter-spacing: 0.12em;
    line-height: 1.3;
  }

  &__body {
    max-width: 560px;
    margin: -36px auto 0;
    padding: 0 16px 48px;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  &__skeleton {
    height: 92px;
    border-radius: var(--echo-radius-lg);
  }

  &__error {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 24px 20px;
    border-radius: var(--echo-radius-lg);
    background: var(--echo-bg);
    box-shadow: var(--echo-float-shadow);
    text-align: center;

    p {
      margin: 0;
      font-size: 16px;
    }
  }
}

// 大按鈕：整張卡都可以點，右側實心箭頭圓鈕提示「點這裡」
.pbtn {
  display: flex;
  align-items: center;
  gap: 16px;
  min-height: 92px;
  padding: 18px 18px 18px 20px;
  border: 1px solid var(--echo-line);
  border-radius: var(--echo-radius-lg);
  background: var(--echo-bg);
  box-shadow: var(--echo-float-shadow);
  color: var(--echo-text);
  text-decoration: none;
  transition:
    transform 0.12s ease,
    box-shadow 0.12s ease,
    border-color 0.12s ease;
  -webkit-tap-highlight-color: transparent;

  &__icon {
    flex: none;
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: var(--echo-subtle);
    color: var(--echo-primary);
  }

  &__text {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  &__label {
    font-size: 20px;
    font-weight: 700;
    line-height: 1.3;
  }

  &__sub {
    font-size: 15px;
    color: var(--echo-muted);
  }

  &__go {
    flex: none;
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: var(--echo-primary);
    color: #fff;
    transition: transform 0.12s ease;
  }

  &:hover {
    border-color: var(--echo-primary);
    box-shadow: var(--echo-card-shadow);
  }

  &:hover &__go {
    transform: translateX(3px);
  }

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 3px solid var(--echo-primary);
    outline-offset: 3px;
  }
}
</style>
