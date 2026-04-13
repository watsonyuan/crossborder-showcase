# 商品管理后台使用指南

## 📦 文件说明

- `admin.html` - 商品管理后台页面
- `products.json` - 商品数据存储文件
- `index.html` - 前台展示页面（已修改为读取 products.json）

## 🚀 快速开始

### 1️⃣ 访问后台管理页面

```
https://watsonyuan.github.io/crossborder-showcase/admin.html
```

### 2️⃣ 首次使用需要配置 GitHub Token

1. 访问 https://github.com/settings/tokens
2. 点击 **Generate new token (classic)**
3. 填写备注（如：Product Admin）
4. 勾选 **repo** 权限（全部）
5. 点击 **Generate token**
6. 复制生成的 Token（只显示一次！）
7. 在后台页面粘贴 Token

### 3️⃣ 管理商品

- **添加商品**：点击"+ 添加商品"按钮
- **编辑商品**：点击商品卡片上的"编辑"按钮
- **上传图片**：点击商品图片区域，支持直接上传到 SM.MS 免费图床
- **启用/禁用**：点击"启用"或"禁用"按钮
- **删除商品**：点击"删除"按钮

### 4️⃣ 保存更改

编辑完成后，点击 **💾 保存更改** 按钮

系统会自动：
1. 更新 products.json 文件
2. 提交到 GitHub
3. GitHub Pages 会在 1-2 分钟后自动更新

## 📸 图片上传

### 方式 A：直接上传（推荐）
点击商品图片区域，选择图片文件，系统会自动上传到 SM.MS 免费图床。

### 方式 B：使用图床链接
1. 访问 https://sm.ms/ 或 https://imgbb.com/
2. 上传图片
3. 复制图片链接
4. 在编辑商品时粘贴到"商品图片"字段

## 🌐 访问前台页面

```
https://watsonyuan.github.io/crossborder-showcase/
```

## 📊 数据导出

点击 **📤 导出数据** 按钮，可以下载 products.json 的备份文件。

## ⚠️ 注意事项

1. **GitHub Token 安全**：
   - Token 只保存在你的浏览器本地
   - 不要分享给他人
   - 如需重置，访问 GitHub Token 设置页面

2. **更新延迟**：
   - GitHub Pages 更新需要 1-2 分钟
   - 如果没看到变化，请刷新页面（Ctrl+Shift+R）

3. **图片限制**：
   - 建议使用免费图床（SM.MS、ImgBB）
   - 单张图片建议不超过 5MB
   - 格式推荐：JPG、PNG、WebP

## 🎨 自定义样式

如需修改商品卡片样式，编辑 `style.css` 中的 `.product-card` 相关样式。

## 📱 移动端适配

后台和前台都已适配移动端，可以在手机上使用。

## 🔧 故障排除

### 问题：保存失败
- 检查 GitHub Token 是否有效
- 确认 Token 有 repo 权限
- 检查网络连接

### 问题：图片上传失败
- 检查图片大小（建议<5MB）
- 尝试使用其他图床
- 或直接粘贴图片链接

### 问题：前台不显示商品
- 等待 GitHub Pages 更新（1-2 分钟）
- 强制刷新页面（Ctrl+Shift+R）
- 检查 products.json 格式是否正确

## 💡 高级用法

### 批量导入商品
编辑 `products.json` 文件，按以下格式添加：

```json
{
  "products": [
    {
      "id": 7,
      "name": "商品名称",
      "description": "商品描述",
      "price": "¥XX 起",
      "tag": "标签",
      "tagColor": "#颜色代码",
      "emoji": "📦",
      "image": "图片链接",
      "enabled": true
    }
  ]
}
```

### 自定义排序
修改 products.json 中商品的顺序即可。

---

**祝你使用愉快！** 🎉
