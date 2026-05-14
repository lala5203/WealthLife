# 🚀 GitHub Pages 部署指南

## 📋 前置准备

### 1️⃣ 安装 Git
下载地址：https://git-scm.com/download/win

安装时一路点击 Next 即可。

### 2️⃣ 注册 GitHub 账号
访问：https://github.com

## 🔧 部署步骤（详细版）

### 第一步：创建 GitHub 仓库

1. 登录 GitHub
2. 点击右上角的 "+" → "New repository"
3. 仓库名填：`WealthLife`
4. 选择 "Public"（公开）
5. 点击 "Create repository"

### 第二步：上传代码

#### 方法A：网页上传（最简单）

1. 打开你刚创建的仓库
2. 点击 "uploading an existing file"
3. 拖拽 `WealthLife` 文件夹里的所有文件到网页上
4. 底部填写提交信息：`Initial commit`
5. 点击 "Commit changes"

#### 方法B：命令行上传

```bash
# 1. 进入项目文件夹
cd C:\Users\Administrator\Desktop\trae\WealthLife

# 2. 初始化 Git
git init

# 3. 添加所有文件
git add .

# 4. 提交
git commit -m "Initial commit"

# 5. 关联远程仓库（换成你的用户名）
git remote add origin https://github.com/你的用户名/WealthLife.git

# 6. 推送代码
git branch -M main
git push -u origin main
```

### 第三步：开启 GitHub Pages

1. 进入你的仓库
2. 点击顶部 "Settings" 标签
3. 左侧菜单找到 "Pages"
4. 在 "Build and deployment" 部分：
   - Source: 选择 `Deploy from a branch`
   - Branch: 选择 `main` 分支，文件夹选择 `/ (root)`
5. 点击 "Save"

### 第四步：等待部署

等待 2-3 分钟，刷新页面，你会看到：
```
Your site is live at https://你的用户名.github.io/WealthLife/
```

## 📱 测试游戏

访问你的链接：`https://你的用户名.github.io/WealthLife/game-standalone.html`

## 🎯 快捷方式（推荐）

### 使用 GitHub Desktop

1. 下载 GitHub Desktop：https://desktop.github.com/
2. 安装后登录
3. File → Add Local Repository
4. 选择你的 `WealthLife` 文件夹
5. 点击 "Publish repository"

### 使用 Vercel（更快！）

1. 访问：https://vercel.com
2. 用 GitHub 登录
3. 点击 "New Project"
4. 导入你的 `WealthLife` 仓库
5. 点击 "Deploy"
6. 1分钟后就获得了你的游戏链接！

## 🆘 常见问题

### Q: 部署后游戏打不开？
A: 确保访问的是 `game-standalone.html` 而不是 `index.html`

### Q: 如何更新游戏？
A: 修改文件后重新上传到 GitHub 即可，Pages 会自动更新。

### Q: 可以自定义域名吗？
A: 可以！在 Pages 设置中可以绑定你自己的域名。

## 📞 需要帮助？

如果遇到问题，可以：
- 查看 GitHub Pages 官方文档
- 或者截图给我，我帮你解决！

---

**祝你部署成功！🎉**
