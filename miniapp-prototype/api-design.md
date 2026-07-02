# 海岛福蛋蛋卡商城 API 结构

## 统一返回格式

```json
{
  "code": 0,
  "message": "ok",
  "data": {}
}
```

错误时：

```json
{
  "code": 400,
  "message": "该蛋卡不可用",
  "data": null
}
```

## 用户与登录

- `POST /api/auth/wechat-login`
  - 入参：`code`
  - 返回：`token`, `user`

- `GET /api/users/me`
  - 返回：当前用户、蛋卡余额、管理员标记

## 店铺与素材

- `GET /api/shop/settings`
  - 返回：店铺名称、主题色、Logo、首页图、分享图

## 商品

- `GET /api/products/egg-cards`
  - 返回：蛋卡商品列表

- `GET /api/products/gift-boxes`
  - 返回：礼盒商品列表

## 订单

- `POST /api/orders/egg-card`
  - 创建蛋卡订单，只允许微信支付

- `POST /api/orders/gift-box`
  - 创建礼盒订单，支持余额、微信、混合支付

- `GET /api/users/me/orders`
  - 返回我的订单

## 蛋卡

- `GET /api/users/me/egg-cards`
  - 返回我的蛋卡

- `POST /api/egg-cards/redeem`
  - 入参：`cardNo`, `password`
  - 返回：兑换金额、兑换后余额

- `POST /api/egg-cards/gifts`
  - 入参：`eggCardIds`
  - 返回：赠送批次号、分享 token

- `GET /api/egg-cards/gifts/:token`
  - 返回：赠送人、金额、有效期、领取后可见的卡号密码

## 退款

- `POST /api/refunds`
  - 入参：`orderId`, `reason`
  - 返回：退款单号、状态

## 后台

- `GET /api/admin/dashboard`
  - 返回：蛋卡销售额、待发货数、退款中数、余额流水数

后续还需要补充：
- 素材上传接口
- 蛋卡商品管理接口
- 礼盒商品管理接口
- 蛋卡记录管理接口
- 订单发货接口
- 用户余额流水接口
