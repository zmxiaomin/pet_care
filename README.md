# 毛球小院动态 Web 应用

这个项目已从直接分发 `index.html` 的静态站点，重构为基于 Node.js 的动态 Web 应用。

## 目录结构

- `src/server.js`: Node HTTP 服务入口，负责页面渲染、静态资源托管和预约 API。
- `src/data/site-data.js`: 页面展示数据，服务、价格、流程、门店信息都集中在这里维护。
- `src/views/home.js`: 首页服务端渲染模板。
- `public/styles.css`: 页面样式。
- `public/app.js`: 前端交互，包括移动端菜单、预约提交和门店轮播。
- `assets/`: 门店图片等静态素材。

## 启动

```bash
npm start
```

默认访问地址：

```text
http://127.0.0.1:3000
```

可以通过环境变量调整监听地址和端口：

```bash
HOST=127.0.0.1 PORT=4000 npm start
```

## 动态能力

- `GET /`: 由 Node 根据 `siteData` 动态渲染首页。
- `POST /api/bookings`: 接收预约表单 JSON 并写入当前进程内存。
- `GET /api/bookings`: 查看当前进程内已提交的预约记录。

当前预约数据保存在内存中，服务重启后会清空。后续可以把 `bookings` 替换为数据库、文件存储或第三方 CRM。
