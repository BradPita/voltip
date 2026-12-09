<div align="center">

<img src="../../apps/desktop/src-tauri/icons/128x128.png" alt="Voltip" width="96" />

# Voltip

### 按住快捷鍵說話，鬆開後文字落在游標處。

[![CI](https://github.com/sunerpy/voltip/actions/workflows/ci.yml/badge.svg)](https://github.com/sunerpy/voltip/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/sunerpy/voltip)](https://github.com/sunerpy/voltip/releases)
[![codecov](https://codecov.io/gh/sunerpy/voltip/branch/main/graph/badge.svg)](https://codecov.io/gh/sunerpy/voltip)
[![License](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue)](../../LICENSE)

[網站](https://voltip.firlab.app/zh/) · [在線體驗](https://voltip.firlab.app/zh/guide/try) · [影片](#影片) · [功能](#功能) · [安裝](#安裝) · [快速開始](#快速開始) · [隱私](#隱私) · [從原始碼建置](#從原始碼建置) · [文件](#文件) · [交流與反饋](#交流與反饋)

[English](../../README.md) · [简体中文](./README.zh-CN.md) · [**繁體中文**](./README.zh-TW.md)

</div>

---

Voltip 是 Windows、Linux、macOS 和 Android 上的語音輸入工具。在電腦上，按住快捷鍵時錄音，鬆開後交給雲端或本機模型識別，可選用 LLM 潤色，再貼上到當前有焦點的應用程式裡。Android 應用程式可以單獨使用，也可以當電腦的麥克風和鍵盤；iOS 版計劃在後續發布。

![Voltip 首頁：聽寫卡與快捷鍵、識別與潤色和麥克風、節省時間和最近的結果，側欄顯示中繼、已配對的手機和內建服務的今日用量](../site/public/screens/home-zh-light.webp)

## 影片

2 分 38 秒的使用教學：安裝、第一次聽寫、AI 潤色、語音編輯、本機識別、詞典與規則，以及歷史記錄。使用 0.1.3 錄製；[英文版](../../README.md#video)見英文 README。

https://github.com/user-attachments/assets/e5262be3-e140-43eb-bfc1-edf38dc53fff

## 功能

- 全域快捷鍵按住說話（預設 `Ctrl+Alt+Space`），也可以只用一個鍵，比如右 Ctrl 或滑鼠側鍵：按住說、鬆開出字；也可以按一下開始、再按一下結束，或者輕按一下鎖定，適合長段口述。錄音時螢幕上的懸浮膠囊顯示輸入強度、即時文字和結果。
- 識別可以走雲端服務商，也可以在本機跑。雲端：OpenAI、Groq、xAI Grok、Mistral AI、硅基流動、阿里雲百煉、火山引擎豆包語音、騰訊雲、訊飛、百度智能雲、階躍星辰、智譜 GLM、小米 MiMo，或任何 OpenAI 相容介面，其中阿里雲百煉、豆包語音、騰訊雲、訊飛、百度和階躍星辰還能邊說邊識別。本機：Qwen3-ASR 0.6B / 1.7B 和 Google 用於英文醫學口述的 MedASR（transcribe.cpp），SenseVoice、Paraformer（sherpa-onnx）。Qwen3-ASR 有 GPU 時在 GPU 上跑（Windows 和 Linux 用 Vulkan，在 NVIDIA 顯卡上實測過；macOS 用 Metal），沒有 GPU 時用 CPU。MedASR 要先同意 Google 的 HAI-DEF 使用條款才能下載，只用於你自己的聽寫。
- 邊說邊出字的即時預覽（流式 Zipformer 模型）；輸出方式可以是整段輸出、流式定稿或逐句即時插入。
- 可選的 LLM 潤色（OpenAI、Groq、Google AI Studio、xAI Grok、Mistral AI、硅基流動、阿里雲百煉、DeepSeek、Kimi、智譜 GLM、火山方舟、騰訊混元、小米 MiMo、OpenRouter、本機的 Ollama，或任意 OpenAI 相容介面）；個人詞典專門糾正識別器總聽錯的詞；字面和正則兩種替換規則；中文統一成簡體或繁體。
- 語音編輯：選中一段文字，按住 `Ctrl+Alt+E` 說「改得正式一點」或「翻譯成英文」，改寫結果直接替換選區。
- 場景：開始錄音時哪個應用程式正在使用中，就按它決定這一次的潤色風格、輸出方式、語言和給 AI 的補充要求。
- 長錄音：可以錄麥克風、電腦播放的聲音，或兩者混合，單次最長 2 小時。錄音時就分段識別，停止後很快出全文。在歷史記錄裡可以用 AI 預設分段處理長文（「中英互譯」得到譯文，「要點紀要」得到要點），也可以匯出 SRT 字幕素材或純文字。
- 手機當麥克風和鍵盤：Android 手機掃描 QR Code 或輸入 6 位碼完成配對。之後在手機上按住說話（音訊經端到端加密、用 Opus 壓縮傳輸），或輸入文字、傳送剪貼簿，文字出現在電腦的游標處。電腦可以一直開著配對，等下一部手機。
- 手機單獨使用：沒有電腦在線時，手機自己識別、潤色，並把文字複製到剪貼簿。手機有自己的語音和 AI 服務商、預設、詞典、規則、場景和歷史記錄，除本機模型外功能齊全。已配對電腦的歷史記錄和設定會同步到手機供檢視，手機單獨識別的記錄會把副本上傳到電腦。

## 安裝

### 一行命令安裝

Windows 10/11，在 PowerShell 裡執行：

```powershell
irm https://raw.githubusercontent.com/sunerpy/voltip/main/scripts/install.ps1 | iex
```

Linux（x86_64）和 macOS（Apple 晶片或 Intel 晶片），在終端機裡執行：

```bash
curl -fsSL https://raw.githubusercontent.com/sunerpy/voltip/main/scripts/install.sh | sh
```

腳本會挑出適合這臺電腦的安裝檔，連同 release 裡的 `SHA256SUMS` 一起下載，驗證不通過就什麼都不裝：

- Windows：以無訊息模式執行依使用者安裝的安裝程式（不會跳出系統管理員授權），裝完自動啟動 Voltip。
- Linux：有 apt 的系統用 `apt` 裝 `.deb`（會請你輸入密碼），否則把 AppImage 放到 `~/.local/bin`，並加進應用程式選單。
- macOS：自動識別晶片（在 Rosetta 終端機裡也一樣），下載對應的 dmg，把應用程式放進「應用程式」（沒有寫權限時放進 `~/Applications`）。這樣裝的應用程式開啟時不會被 Gatekeeper 攔下。

選項寫在管道後面的 `sh` 前：`curl -fsSL … | VOLTIP_VERSION=0.0.4 sh` 安裝指定版本而不是最新版，`VOLTIP_PACKAGE=appimage` 在 Debian 系的系統上也用 AppImage，`VOLTIP_INSTALL_DIR` 改變 AppImage 或 Mac 應用程式的位置。PowerShell 裡先執行 `$env:VOLTIP_VERSION = "0.0.4"`。上面的命令從 `main` 讀取腳本；想用某個版本隨附的那一份，把 `main` 換成它的標籤，比如 `v0.0.4`。

### 安裝檔

每個 [release](https://github.com/sunerpy/voltip/releases) 都附帶安裝檔、`SHA256SUMS` 和建置證明：

| 平臺 | 安裝檔 | 說明 |
|---|---|---|
| Windows 10/11 x64 | `*_x64-setup.exe`（按使用者安裝）、`*_x64-portable.zip`（解壓後執行 `voltip-desktop.exe`，旁邊的 DLL 不能刪） | 還沒有程式碼簽章，首次啟動時 SmartScreen 會提示。 |
| Linux x64 | `.deb`、`.AppImage` | 在 Ubuntu 22.04 上建置，要求 glibc 2.34 及以上；`.deb` 依賴 `libwebkit2gtk-4.1-0`、`libvulkan1` 和 BLAS（`libblas3`，0.0.5 起），AppImage 需要 FUSE 2（`libfuse2`）。支援 X11 和 Wayland。 |
| Linux x64 伺服器 | `voltip-server-*-linux-x64.tar.gz` | 用於沒有桌面的伺服器的本機語音服務（見下文）；`install.sh --server` 安裝，不需要 root。 |
| macOS 11+（Apple 晶片） | .dmg | M1 及更新 |
| macOS 11+（Intel 晶片） | .dmg | Intel 晶片的 Mac |
| Android 8.0+（64 位 Arm） | `Voltip_*_android_arm64.apk` | 在手機上開啟即可安裝。`.aab` 是上架 Google Play 用的安裝檔。從 0.0.50 起，應用程式介面使用 Android 原生控制項；可直接覆蓋安裝 0.0.49 及更早的版本，配對、設定和記錄都會保留。 |

Mac 的安裝檔是 `*_aarch64.dmg`（Apple 晶片）和 `*_x64.dmg`（Intel 晶片），以專案自己的自簽憑證簽章，沒有公證。在 Mac 上手動安裝：開啟 dmg，把 Voltip 拖到「應用程式」。應用程式沒有公證，第一次開啟會被攔下：macOS 15 起到「系統設定 → 隱私與安全性」裡點「仍要打開」；macOS 11 到 14 在「應用程式」裡按住 Control 點 Voltip，選「開啟」。也可以在終端機執行 `xattr -dr com.apple.quarantine /Applications/Voltip.app`。之後的更新在應用程式裡完成，麥克風和輔助使用的授權會保留。0.0.15 和 0.0.16 在安裝後交接鑰匙串條目的做法沒有生效，所以 0.0.16 安裝第一個帶安裝前交接修復的版本時，會為每個鑰匙串條目各詢問一次；兩個都帶修復的版本之間在應用程式內更新時不再詢問。聽寫無效時，在系統設定的「輔助使用」和「麥克風」裡把 Voltip 關掉再開啟。

release 裡的安裝檔內建了預設的識別和潤色服務，裝好就能直接聽寫，不用先配置。隨時可以換成別的服務商或本機模型。

想自己核對下載的檔案：拿它和 `SHA256SUMS` 裡對應的那一行比對（`sha256sum`，Mac 上用 `shasum -a 256`），再確認它出自這個倉庫的發布流程：

```bash
gh attestation verify Voltip_0.0.4_amd64.deb --repo sunerpy/voltip \
  --signer-workflow sunerpy/voltip/.github/workflows/release-candidate.yml
```

## 快速開始

1. 啟動 Voltip。它直接開啟首頁，用預設服務就能聽寫。缺少的權限（麥克風，macOS 上還有輔助使用）會顯示在首頁，按一下就能去授權；想一步步設定快捷鍵、引擎並試聽寫一次，可以在「設定 → 通用 → 設定嚮導」開啟。
2. 把游標放進任意輸入框，按住 `Ctrl+Alt+Space` 說話，鬆開。
3. 純 Wayland 會話裡沒有全域快捷鍵：在合成器裡給 `voltip-desktop --toggle` 綁一個快捷鍵（語音編輯用 `--edit-toggle`）。

<p align="center">
  <img src="./media/voltip-dictation-zh.webp" width="720" alt="游標位於筆記應用程式中：按住 Ctrl+Alt+Space 後，Voltip 的懸浮視窗依次顯示錄音、識別和潤色，說出的句子出現在游標處" />
</p>

想完全在本機識別，開啟側欄的「語音模型」，選「本機」，下載一個模型：推薦 Qwen3-ASR 0.6B（690 MB），最輕的是 SenseVoice-small（240 MB）。下載完之後，音訊不再離開這臺電腦。

程式還帶一套無介面的命令列，適合腳本和伺服器：

```bash
voltip-desktop --list-models                      # 模型庫，以及哪些已經裝好
voltip-desktop --download-model qwen3-asr-0.6b    # 可續傳，驗證 sha256
voltip-desktop --transcribe-file sample.wav --json
voltip-desktop --list-compute                     # CPU 執行緒數和這個建置能用的 GPU
```

這臺電腦上的其他程式（例如 Paseo 的手機聽寫）可以通過 OpenAI 相容的 `/v1/audio/transcriptions`
使用 Voltip 的識別、詞典和預設：在應用程式的「設定 → 本機服務」中開啟，或在沒有桌面的 Linux 伺服器上執行
`voltip-server`（`curl -fsSL https://raw.githubusercontent.com/sunerpy/voltip/main/scripts/install.sh | sh -s -- --server`）。
服務只監聽本機，每個請求都要攜帶令牌，詳見[本機服務](https://voltip.firlab.app/zh/recognition/service)。

## 隱私

音訊只發給你選的識別服務；用本機模型時哪兒也不發。引擎頁和首頁都寫著音訊和文字各發到哪裡。服務商金鑰存在系統鑰匙串裡（Windows 憑證管理器、macOS 鑰匙串、Linux 的 Secret Service），儲存後介面不再顯示。歷史記錄只存在本機，可以限制條數或者關掉。

手機和電腦用 Noise XX 握手配對，兩邊螢幕上核對同一個安全碼。兩臺裝置經中繼連線，傳輸本身是端到端加密的，中繼看不到音訊和文字；網路中斷後會自動重新連線。防護範圍見 [docs/threat-model.md](../threat-model.md)。

## 從原始碼建置

需要 Rust（版本見 `rust-toolchain.toml`）、Node 22 和 pnpm 9、`cmake`；Linux 上還要 Tauri 的系統依賴（`libwebkit2gtk-4.1-dev`、`libgtk-3-dev`、`libasound2-dev` 等，完整列表在 `.github/workflows/ci.yml`）。

```bash
pnpm install --frozen-lockfile
make desktop-dev      # 帶熱重載執行桌面版
make verify           # CI 跑的全部檢查：格式、lint、測試、覆蓋率、許可證
make help             # 其餘目標

# 打包。沒有內建預設服務（見下文）時，腳本會停下，除非明確說明就是要這樣：
VOLTIP_ALLOW_NO_BUILTIN_ENGINES=1 make linux-x64     # dist/linux-x64 下的 .deb、.rpm、.AppImage
VOLTIP_ALLOW_NO_BUILTIN_ENGINES=1 make windows-x64   # 在 Linux 上交叉建置 Windows 安裝程式和可攜版 zip
```

兩個打包腳本都會建置 Vulkan 後端：固定版本的 Vulkan SDK（Windows 還有 Khronos loader `vulkan-1.dll`）會下載到 `~/.cache/voltip-vulkan`，並驗證 SHA-256。

自己建置的版本沒有預設服務，在應用程式裡選一個服務商或本機模型即可。想內建自己的預設值，把 `.env.build.example` 複製成 `.env.build` 並填好，建置腳本會讀取它，每個值的含義見 `.github/README-secrets.md`。

每個安裝檔都帶 `THIRD-PARTY-NOTICES.txt`，列出它包含的 Rust crate、前端依賴、字體和原生庫（sherpa-onnx、ONNX Runtime、transcribe.cpp / ggml、Vulkan loader）的許可證全文。它由 `scripts/release/third-party-notices.py` 生成，打包腳本為此需要 `cargo-about`（`cargo install cargo-about --locked --features cli`）。

## 文件

使用指南見 [voltip.firlab.app](https://voltip.firlab.app/zh/)，提供中文和英文版本，頁面寫在 [docs/site](../site/README.md) 中。

設計文件：

- [docs/architecture.md](../architecture.md)：Rust 核心、兩個 Tauri 殼，以及它們之間怎麼通訊。
- [docs/dictation.md](../dictation.md)：聽寫流水線、引擎、模型、快捷鍵與文字插入。
- [docs/pairing.md](../pairing.md)、[docs/protocol.md](../protocol.md)、[docs/threat-model.md](../threat-model.md)：配對與加密通道。
- [docs/frontend.md](../frontend.md)：介面與 IPC 契約。
- [docs/runbook.md](../runbook.md)：建置、打包、中繼與發版。
- [docs/feedback.md](../feedback.md)：應用程式內反饋發出哪些內容，以及背後的介面。
- [docs/acceptance.md](../acceptance.md)：每個功能對應的實作與測試。

## 交流與反饋

- Telegram：[Voltip 交流群](https://t.me/+gUetkPz35KgwNDg1)
- 微信：Voltip 交流群和公眾號「六月水藍」。交流群的 QR Code 有效期為 7 天，每週更換一次；如果微信提示 QR Code 已過期，請關注公眾號或加入 Telegram 群。

| Telegram 交流群 | 微信交流群 | 公眾號「六月水藍」 |
| :---: | :---: | :---: |
| <img src="../site/public/community/telegram-group.png" width="180" alt="Voltip Telegram 交流群的 QR Code" /> | <img src="../site/public/community/wechat-group.png" width="180" alt="Voltip 微信交流群的 QR Code" /> | <img src="../site/public/community/wechat-official-account.jpg" width="180" alt="微信公眾號「六月水藍」的 QR Code" /> |

報告問題或提出功能建議，請在 [GitHub Issues](https://github.com/sunerpy/voltip/issues) 中提交，或使用應用程式側欄底部的「反饋」。

## 參與貢獻

歡迎提出 issue 與 pull request。程式碼結構和約定見 [AGENTS.md](../../AGENTS.md)，流程見 [CONTRIBUTING.md](../../CONTRIBUTING.md)；安全問題請按 [SECURITY.md](../../SECURITY.md) 私下報告。

## 許可證

[GNU Affero 通用公共許可證 3.0 或更高版本](../../LICENSE)（AGPL-3.0-or-later）。0.0.20 及之前的版本以
Apache License 2.0 發布，仍適用該許可證。
