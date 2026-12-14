import config from '@/config.json';

/** 網站建置中：開啟時所有頁面都導回 /，只顯示「網站建置中」畫面 */
export const underConstruction: boolean = config.underConstruction;

export interface PortalLink {
  label: string;
  url: string;
  /** 卡片下方說明文字，預設「填寫回饋表單」 */
  sub?: string;
  /** 卡片圖示：form（筆，預設）／calendar（行事曆） */
  icon?: 'form' | 'calendar';
}

/**
 * 入口頁連結（ux.md M0）：執行時讀取 public/config.json，改網址不必重新建置。
 * no-cache：每次都向伺服器確認，改了檔案會友重新整理就看得到。
 */
export async function loadPortalLinks(): Promise<PortalLink[]> {
  const res = await fetch(`${import.meta.env.BASE_URL}config.json`, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`config.json ${res.status}`);
  const data = (await res.json()) as { portalLinks?: PortalLink[] };
  return (data.portalLinks ?? []).filter((l) => l.label && l.url);
}

/** 正式網址（plan §7.1）：未設定 QCLI_SITE_URL 時，退回目前網址＋網站路徑，方便本機與原型走查 */
export function siteUrl(): string {
  const env = import.meta.env.QCLI_SITE_URL;
  if (env) return env.replace(/\/+$/, '');
  const base = (import.meta.env.QUASAR_VUE_ROUTER_BASE ?? '/').replace(/\/+$/, '');
  return `${window.location.origin}${base}`;
}

/** 顯示用：去掉 https:// */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, '');
}
