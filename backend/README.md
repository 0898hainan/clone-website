# 海岛福蛋蛋卡商城后端 API 骨架

这是 MVP 阶段的后端接口骨架，当前使用内存模拟数据，不依赖数据库，也不需要安装第三方包。

## 启动

```bash
cd backend
npm run dev
```

默认地址：

```text
http://127.0.0.1:3000/api
```

## 小程序联调

小程序默认使用 mock API。如果要请求本地后端，把：

```js
// miniapp/config.js
useMockApi: true
```

改成：

```js
useMockApi: false
```

## 已提供接口

- `POST /api/auth/wechat-login`
- `GET /api/shop/settings`
- `GET /api/products/egg-cards`
- `GET /api/products/gift-boxes`
- `POST /api/orders/egg-card`
- `POST /api/orders/gift-box`
- `GET /api/users/me`
- `GET /api/users/me/egg-cards`
- `GET /api/users/me/orders`
- `POST /api/egg-cards/redeem`
- `POST /api/egg-cards/gifts`
- `GET /api/egg-cards/gifts/:token`
- `POST /api/refunds`
- `GET /api/admin/dashboard`

## 下一步

1. 接入数据库。
2. 增加真实微信登录。
3. 增加真实微信支付下单和回调。
4. 增加蛋卡生成、兑换事务锁。
5. 增加后台素材上传。
