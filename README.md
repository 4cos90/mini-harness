# mini-harness

从零手写一个支持 RSI（递归自我改进）的 Agent Harness。当前进度：agent loop + read / write 两个工具。

## 运行

需要 Node.js 20.6+（用到 `--env-file`）。

```bash
git clone https://github.com/4cos90/mini-harness.git
cd mini-harness
npm install
```

在项目根目录新建 `.env`（模型服务地址和 key 换成你自己的）：

```env
ANTHROPIC_BASE_URL=<模型 API 地址>
ANTHROPIC_AUTH_TOKEN=<你的 API key>
```

模型名在 `llm.js` 的 `MODEL` 里改。

启动：

```bash
node --env-file=.env index.js "你的问题"
```

例如：

```bash
node --env-file=.env index.js "读一下 E:\mini-harness\hello.md 这个文件"
```

## 已有工具

- `read(path)` — 读取文件内容（仅支持绝对路径）
- `write(path, content)` — 写入文件内容（仅支持绝对路径，会覆盖已有内容）
