# The Tide Archive · 潮汐档案

[Try it live](https://samuelnnorto-crypto.github.io/tide-archive/) · [中文说明](#中文说明)

The island goes underwater at dawn. You have one night to decide whose account the last radio broadcast will preserve.

![The Tide Archive · 潮汐档案 preview](docs/preview.png)

## Walkthrough

Switch between English and Chinese without losing the thread. At each of four decisions, weigh evidence against trust. Click a past choice to rewind. Every ending is reachable. After the last bell, save the decision log as JSON.

The story, characters and vector landscape are original. The engine replays the choice path to derive both trust scores and the evidence set. A joint broadcast requires consent, a list of names and positive trust from both witnesses. The browser stores the current path and discovered endings locally if permitted.

## Run locally

From the project root, run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/). Run `npm test` with Node 22 or newer. No package installation is required. Inter and IBM Plex Mono licenses are included in `fonts`. This independent portfolio project was created and tested with Codex assistance.

## 中文说明

[在线演示](https://samuelnnorto-crypto.github.io/tide-archive/)

天亮后白礁岛即将沉入水下。你只剩一夜，决定最后的广播里应该留下谁的证词。

四轮选择，四种结局。点击航迹中的旧选择回到当时，可随时切换语言。第三声钟后能导出 JSON 决策记录。

原创人物、故事和矢量海岸场景。引擎根据选择记录重新计算两位角色的信任值与线索。双声道结局需要口述授权、名单和双方信任。浏览器允许时，存档和已发现结局保留在本机。

在仓库根目录执行 `python -m http.server 8000 --bind 127.0.0.1`，打开[本地页面](http://127.0.0.1:8000/)。用 Node 22 或更高版本运行 `npm test`，无需安装依赖。字体许可位于 `fonts` 文件夹。个人作品制作与测试使用了 Codex 辅助。
