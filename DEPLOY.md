# 星光地图部署说明

这是一个无需后端的静态网站。上传压缩包解压后的全部内容，保持 `index.html` 和 `assets` 文件夹在同一层即可。

## 本地预览

不要直接双击 `index.html`，建议使用静态服务器打开，例如 VS Code Live Server，或在项目根目录运行：

```powershell
py -m http.server 4173
```

然后访问 `http://localhost:4173/`。

## 上传到静态托管平台

将压缩包解压后的所有文件上传到网站根目录。最终目录至少应包含：

- `index.html`
- `app.js`
- `memories.js`
- 所有 CSS 文件
- `assets/images/`（22 张回忆照片和 2 张点击特效图）
- `assets/audio/`（背景音乐和 5 段语音）

正式分享时使用不带 `?edit=1` 的网址。`?edit=1` 只是编辑预览模式。

## 资源检查

网站中的照片和音频都使用相对路径，上传时不要单独上传 HTML；必须连同 `assets` 文件夹一起上传。

## GitHub Pages

1. 新建一个 GitHub 仓库。
2. 将本目录中的文件直接上传到仓库根目录，不要只上传 zip，也不要再套一层文件夹。
3. 确认仓库首页能直接看到 `index.html` 和 `assets` 文件夹。
4. 打开仓库的 `Settings` → `Pages`。
5. 在 `Build and deployment` 中选择 `Deploy from a branch`。
6. Branch 选择 `main`，目录选择 `/ (root)`，点击保存。
7. 等待一两分钟后，用 GitHub Pages 生成的网址访问。

仓库根目录应该类似这样：

```text
index.html
app.js
memories.js
styles.css
editor.css
envelope.css
seals.css
final.css
photos.css
tap.css
.nojekyll
assets/
  images/
  audio/
```
