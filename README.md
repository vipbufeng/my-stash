# my-stash

我自用的 Stash 覆写文件，用于第三方服务分流。

## 文件列表

| 文件 | 内容 | 策略组 |
|---|---|---|
| google.stoverride | Google 全家桶 + Google Voice | 🔍 Google / 🎙 Google Voice |
| tiktok.stoverride | TikTok | 🎵 TikTok |
| telegram.stoverride | Telegram | ✈️ Telegram |
| nettest.stoverride | cha.la / ip.net.coffee / test-ipv6.com / dnsleaktest.com | 🧪 检测工具 |

## 使用方法

Stash → 覆写 → 右上角 ＋ → 添加覆写 → 粘贴下面的链接，保存并打开开关。

```
https://raw.githubusercontent.com/vipbufeng/my-stash/main/google.stoverride
https://raw.githubusercontent.com/vipbufeng/my-stash/main/tiktok.stoverride
https://raw.githubusercontent.com/vipbufeng/my-stash/main/telegram.stoverride
https://raw.githubusercontent.com/vipbufeng/my-stash/main/nettest.stoverride
```

raw 链接打不开时，改用 jsDelivr 加速：

```
https://cdn.jsdelivr.net/gh/vipbufeng/my-stash@main/google.stoverride
https://cdn.jsdelivr.net/gh/vipbufeng/my-stash@main/tiktok.stoverride
https://cdn.jsdelivr.net/gh/vipbufeng/my-stash@main/telegram.stoverride
https://cdn.jsdelivr.net/gh/vipbufeng/my-stash@main/nettest.stoverride
```

## 注意事项

- Google Voice 需要选美国节点。
- TikTok 需要选对应地区的节点。
- 检测网站：打开 dnsleaktest.com 选 Extended test，如果出现本地运营商的 DNS，说明 DNS 泄漏。
