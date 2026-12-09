// 服务连通性检测磁贴：测试当前 Stash 路由下，访问该服务的延迟与状态
// 用法：在 stoverride 的 tiles 中通过 argument 传入 {"name":"google"}
const SERVICES = {
  google:      { title: "Google",       url: "https://www.google.com/generate_204", color: "#4285F4", icon: "globe" },
  googlevoice: { title: "Google Voice", url: "https://voice.google.com/",           color: "#34A853", icon: "phone.fill" },
  tiktok:      { title: "TikTok",       url: "https://www.tiktok.com/",             color: "#2B2B2B", icon: "music.note" },
  telegram:    { title: "Telegram",     url: "https://telegram.org/",               color: "#229ED9", icon: "paperplane.fill" },
};

let name = "google";
try {
  if (typeof $argument === "string" && $argument) name = JSON.parse($argument).name || name;
} catch (e) {}

const s = SERVICES[name];
if (!s) {
  $done({ title: "未知服务", content: String(name), backgroundColor: "#C0392B" });
} else {
  const start = Date.now();
  $httpClient.get(
    {
      url: s.url,
      timeout: 8,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
      },
    },
    (error, response) => {
      const ms = Date.now() - start;
      if (error || !response) {
        $done({
          title: s.title,
          content: "❌ 无法连接",
          icon: s.icon,
          backgroundColor: "#C0392B",
          url: s.url,
        });
        return;
      }
      const code = response.status;
      const ok = code < 400;
      $done({
        title: s.title,
        content: ok ? `✅ ${ms}ms` : `⚠️ HTTP ${code} · ${ms}ms`,
        icon: s.icon,
        backgroundColor: ok ? s.color : "#D68910",
        url: s.url,
      });
    }
  );
}
