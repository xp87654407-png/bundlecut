
const T = {
 en: { navRec: "Recommend", navAudit: "Overlap audit", navCaps: "Capability & value", navCompare: "Comparisons", light: "Light", dark: "Dark",
  crumbsHome: "Home", crumbsCmp: "Comparisons", checked: "Prices checked 2026-12-22 on official pricing pages", verdict: "Quick verdict",
  tableTitle: "Price, credits and real output", whoTitle: "Which one fits you", faqTitle: "Questions people ask",
  ctaTitle: "Not sure which stack fits your budget?", ctaText: "Pick your role and monthly budget on the home page to get a best-value stack, or audit the subscriptions you already pay for.",
  ctaRec: "Build my stack by budget →", ctaAudit: "Audit my subscriptions", otherTitle: "More comparisons",
  disclaimer: "Regular USD list prices before tax; promotions excluded. Credit conversions marked “estimate” are calculated from official credit rates or examples and real usage varies. TWD uses 1 USD ≈ NT$33.04. Independent site, not affiliated with any tool maker.",
  brandSub: "AI subscription cutter", footer: "© 2026 BundleCut · Independent site, not affiliated with any tool maker. No sign-up, no payment.", official: "Official page" },
 zh: { navRec: "一鍵配組合", navAudit: "重疊瘦身", navCaps: "能力與 CP 值", navCompare: "對決比較", light: "淺色", dark: "深色",
  crumbsHome: "首頁", crumbsCmp: "對決比較", checked: "價格於 2026-12-22 依官方定價頁核對", verdict: "快速結論",
  tableTitle: "價格、點數與實際產出", whoTitle: "哪一個適合你", faqTitle: "常見問題",
  ctaTitle: "不確定哪個組合適合你的預算？", ctaText: "到首頁選擇角色和每月預算，取得 CP 值最高的組合，或檢查你已經在付費的訂閱。",
  ctaRec: "依預算配我的組合 →", ctaAudit: "檢查我的訂閱", otherTitle: "其他對決比較",
  disclaimer: "美元原價（未含稅），不含促銷。標示「估算」的點數換算是依官方點數率或範例計算，實際用量因人而異。台幣以 1 美元 ≈ NT$33.04 換算。獨立網站，與任何工具廠商無關。",
  brandSub: "AI 訂閱瘦身站", footer: "© 2026 BundleCut · AI 訂閱瘦身站。獨立製作，與任何工具廠商無關。不需註冊，也不會收款。", official: "官方頁面" }
};
let LANG = "en", THEME = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
try { const l = localStorage.getItem("asa-lang"); if (l === "zh" || l === "en") LANG = l; } catch (e) {}
function applyLang() {
  const zh = LANG === "zh";
  document.documentElement.lang = zh ? "zh-Hant" : "en";
  document.querySelectorAll("[data-en]").forEach(e => { e.innerHTML = zh ? e.getAttribute("data-zh") : e.getAttribute("data-en"); });
  document.querySelectorAll("[data-t]").forEach(e => { e.textContent = T[LANG][e.getAttribute("data-t")]; });
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("act", b.dataset.lang === LANG));
  document.title = zh ? document.documentElement.getAttribute("data-title-zh") : document.documentElement.getAttribute("data-title-en");
  const md = document.querySelector('meta[name="description"]');
  md.setAttribute("content", zh ? md.getAttribute("data-zh") : md.getAttribute("data-en"));
  renderTheme();
}
function renderTheme() {
  document.documentElement.setAttribute("data-theme", THEME);
  document.getElementById("themeIcon").textContent = THEME === "dark" ? "☀" : "☾";
  document.getElementById("themeTxt").textContent = THEME === "dark" ? T[LANG].light : T[LANG].dark;
}
document.addEventListener("click", (e) => {
  const lb = e.target.closest("[data-lang]");
  if (lb) { LANG = lb.dataset.lang; try { localStorage.setItem("asa-lang", LANG); } catch (x) {} applyLang(); return; }
  if (e.target.closest("#themeBtn")) { THEME = THEME === "dark" ? "light" : "dark"; try { localStorage.setItem("asa-theme", THEME); } catch (x) {} renderTheme(); return; }
  if (e.target.closest("#menuBtn")) { const n = document.getElementById("navlinks"); const open = n.classList.toggle("open"); document.getElementById("menuBtn").setAttribute("aria-expanded", open); return; }
  if (e.target.closest("#navlinks a")) document.getElementById("navlinks").classList.remove("open");
});
applyLang();
