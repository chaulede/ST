# 题匠 · 中文试题生成器

这是一个纯前端静态版本，可直接上传到 GitHub Pages 公开测试。

## 文件

- `index.html`：主页面
- `fallback.js`：PDF、Word、课本内容识别与 OCR 回退
- `whiteboard.js`：白板题型布局
- `ai-settings.js`：DeepSeek、OpenAI、Gemini、Claude 配置界面
- `demo-data.js`：内置示例题型展示

## GitHub Pages

1. 将这些文件上传到 GitHub 仓库根目录。
2. 打开仓库的 Settings → Pages。
3. 选择 Deploy from a branch。
4. 选择 `main` 分支和 `/root` 文件夹。
5. 保存后等待 GitHub Pages 发布。

## 注意

- PDF.js、Mammoth、Tesseract.js 通过 CDN 加载，需要联网。
- 扫描 PDF 会使用 OCR，识别速度取决于页数和图片清晰度。
- 不要把任何 API Key 写入 GitHub 文件或代码中。
- 当前 AI 配置界面保存的是浏览器当前会话配置；正式公开使用时，建议通过自己的后端代理调用模型。

