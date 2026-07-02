# 海岛福蛋蛋卡商城 MVP 数据库设计

## 设计原则
- 金额字段统一用分保存，例如 100 元保存为 `10000`。
- 蛋卡余额必须通过流水表变动，不能只改用户余额。
- 蛋卡只能兑换一次，兑换时要用事务锁定卡记录。
- 购买蛋卡只能微信支付，不能使用蛋卡余额。
- 礼盒订单支持微信支付、蛋卡余额支付、混合支付。
- 退款自动退回蛋卡余额，并写入余额流水。

## 1. 用户表 `users`

保存小程序用户身份和余额。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| openid | varchar(64) | 微信 openid，唯一 |
| unionid | varchar(64) | 微信 unionid，可空 |
| nickname | varchar(64) | 微信昵称 |
| avatar_url | varchar(500) | 头像 |
| phone | varchar(20) | 手机号，可空 |
| egg_balance | int | 蛋卡余额，单位分 |
| status | varchar(20) | normal / disabled |
| created_at | datetime | 创建时间 |
| updated_at | datetime | 更新时间 |

关键索引：
- `unique(openid)`

## 2. 管理员表 `admins`

用于网页后台和小程序管理员页面登录。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| username | varchar(50) | 管理员账号，唯一 |
| password_hash | varchar(255) | 密码哈希 |
| name | varchar(50) | 管理员名称 |
| role | varchar(30) | super_admin / operator |
| status | varchar(20) | normal / disabled |
| last_login_at | datetime | 最后登录时间 |
| created_at | datetime | 创建时间 |

## 3. 素材表 `media_assets`

后台上传 Logo、商品图片、首页图、分享图都放这里。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| type | varchar(30) | logo / home_banner / share_card / product_main / product_detail |
| file_url | varchar(500) | 图片地址 |
| file_name | varchar(255) | 原文件名 |
| mime_type | varchar(50) | 文件类型 |
| size | int | 文件大小 |
| width | int | 图片宽 |
| height | int | 图片高 |
| uploader_admin_id | bigint | 上传管理员 |
| created_at | datetime | 创建时间 |

## 4. 店铺配置表 `shop_settings`

保存当前正在使用的 Logo、首页图、分享图等。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| shop_name | varchar(100) | 海岛福蛋蛋卡商城 |
| theme_color | varchar(20) | 咖啡色主色，例如 #4a2f24 |
| logo_asset_id | bigint | 当前 Logo |
| home_banner_asset_id | bigint | 首页主视觉图 |
| share_card_asset_id | bigint | 分享卡片图 |
| customer_service_text | varchar(100) | 客服说明 |
| updated_at | datetime | 更新时间 |

## 5. 商品表 `products`

同时保存蛋卡商品和礼盒商品。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| product_type | varchar(20) | egg_card / gift_box |
| name | varchar(100) | 商品名称 |
| subtitle | varchar(200) | 副标题 |
| price | int | 售价，单位分 |
| face_value | int | 蛋卡面额，礼盒商品为空 |
| spec | varchar(100) | 规格，例如 鸡蛋30枚 |
| main_image_asset_id | bigint | 商品主图 |
| detail | text | 商品详情 |
| status | varchar(20) | on_sale / off_sale |
| sort_order | int | 排序 |
| created_at | datetime | 创建时间 |
| updated_at | datetime | 更新时间 |

业务规则：
- `product_type = egg_card` 时，`face_value` 必填。
- `product_type = gift_box` 时，不做库存字段。
- 蛋卡商品下单时只允许微信支付。

## 6. 商品详情图片表 `product_images`

礼盒详情图、轮播图。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| product_id | bigint | 商品 ID |
| asset_id | bigint | 图片素材 ID |
| image_type | varchar(20) | gallery / detail |
| sort_order | int | 排序 |
| created_at | datetime | 创建时间 |

## 7. 蛋卡表 `egg_cards`

每张真实卡号密码一条记录。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| card_no | varchar(32) | 卡号，唯一 |
| password_hash | varchar(255) | 密码哈希 |
| password_plain_encrypted | varchar(500) | 加密后的明文密码，用于购买后展示和复制 |
| face_value | int | 面额，单位分 |
| status | varchar(30) | unused / gifted_unclaimed / redeemed / expired / voided |
| buyer_user_id | bigint | 购买人 |
| current_holder_user_id | bigint | 当前领取人，可空 |
| product_id | bigint | 来源蛋卡商品 |
| order_id | bigint | 来源订单 |
| expires_at | datetime | 过期时间，购买后 2 年 |
| gifted_at | datetime | 最近一次赠送时间 |
| claimed_at | datetime | 最近一次领取时间 |
| redeemed_by_user_id | bigint | 兑换人 |
| redeemed_at | datetime | 兑换时间 |
| voided_by_admin_id | bigint | 作废管理员 |
| voided_at | datetime | 作废时间 |
| created_at | datetime | 创建时间 |
| updated_at | datetime | 更新时间 |

关键索引：
- `unique(card_no)`
- `index(status)`
- `index(buyer_user_id)`
- `index(current_holder_user_id)`

状态说明：
- `unused`：已购买，未兑换，未被领取。
- `gifted_unclaimed`：已进入赠送链路，未兑换。
- `redeemed`：已兑换。
- `expired`：已过期。
- `voided`：后台手动作废。

重要说明：
- “领取”不等于兑换。
- 一张卡可以多次转发，但谁先输入卡号密码兑换成功，谁获得余额。
- 原购买人在卡被别人领取后，不能继续查看卡号密码。

## 8. 蛋卡赠送记录表 `egg_card_gifts`

记录每一次赠送和领取。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| gift_batch_no | varchar(40) | 一次赠送批次号 |
| egg_card_id | bigint | 蛋卡 ID |
| sender_user_id | bigint | 赠送人 |
| receiver_user_id | bigint | 领取人，可空 |
| share_token | varchar(80) | 分享链接 token |
| status | varchar(20) | shared / claimed |
| claimed_at | datetime | 领取时间 |
| created_at | datetime | 创建时间 |

关键索引：
- `index(gift_batch_no)`
- `index(share_token)`
- `index(egg_card_id)`

## 9. 订单表 `orders`

蛋卡订单和礼盒订单共用。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| order_no | varchar(40) | 订单号，唯一 |
| user_id | bigint | 下单用户 |
| order_type | varchar(20) | egg_card / gift_box |
| status | varchar(30) | pending_payment / pending_shipment / pending_receipt / completed / cancelled / refunding / refunded |
| total_amount | int | 商品总额，单位分 |
| egg_balance_paid | int | 蛋卡余额支付金额 |
| wechat_paid | int | 微信支付金额 |
| refund_amount | int | 已退款金额 |
| receiver_name | varchar(50) | 收货人，蛋卡订单可空 |
| receiver_phone | varchar(20) | 收货手机号 |
| receiver_address | varchar(255) | 收货地址 |
| paid_at | datetime | 支付时间 |
| shipped_at | datetime | 发货时间 |
| completed_at | datetime | 完成时间 |
| cancelled_at | datetime | 取消时间 |
| created_at | datetime | 创建时间 |
| updated_at | datetime | 更新时间 |

关键索引：
- `unique(order_no)`
- `index(user_id, status)`

状态说明：
- `pending_payment`：待付款
- `pending_shipment`：待发货
- `pending_receipt`：待收货
- `completed`：已完成
- `cancelled`：已取消
- `refunding`：退款中
- `refunded`：已退款

## 10. 订单明细表 `order_items`

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| order_id | bigint | 订单 ID |
| product_id | bigint | 商品 ID |
| product_name | varchar(100) | 下单时商品名快照 |
| product_type | varchar(20) | egg_card / gift_box |
| price | int | 单价 |
| quantity | int | 数量 |
| subtotal | int | 小计 |
| face_value | int | 蛋卡面额快照 |
| created_at | datetime | 创建时间 |

## 11. 微信支付记录表 `wechat_payments`

记录微信支付回调。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| order_id | bigint | 订单 ID |
| payment_no | varchar(64) | 本系统支付单号 |
| wechat_transaction_id | varchar(64) | 微信交易号 |
| amount | int | 支付金额 |
| status | varchar(20) | pending / success / failed / refunded |
| paid_at | datetime | 支付成功时间 |
| callback_raw | text | 微信回调原文 |
| created_at | datetime | 创建时间 |

关键索引：
- `unique(payment_no)`
- `unique(wechat_transaction_id)`

## 12. 蛋卡余额流水表 `egg_balance_logs`

所有余额变化都写入这里。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| user_id | bigint | 用户 ID |
| change_type | varchar(30) | redeem / purchase_pay / refund / admin_adjust |
| amount | int | 变动金额，增加为正，减少为负 |
| balance_before | int | 变动前余额 |
| balance_after | int | 变动后余额 |
| related_order_id | bigint | 关联订单，可空 |
| related_egg_card_id | bigint | 关联蛋卡，可空 |
| remark | varchar(255) | 备注 |
| created_at | datetime | 创建时间 |

关键索引：
- `index(user_id, created_at)`

## 13. 退款表 `refunds`

客户发起退款后自动退回蛋卡余额。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| refund_no | varchar(40) | 退款单号，唯一 |
| order_id | bigint | 订单 ID |
| user_id | bigint | 用户 ID |
| amount | int | 退款金额 |
| refund_to | varchar(20) | egg_balance |
| status | varchar(20) | processing / success / failed |
| reason | varchar(255) | 退款原因 |
| processed_at | datetime | 处理时间 |
| created_at | datetime | 创建时间 |

## 14. 收货地址表 `user_addresses`

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| user_id | bigint | 用户 ID |
| receiver_name | varchar(50) | 收货人 |
| phone | varchar(20) | 手机号 |
| province | varchar(50) | 省 |
| city | varchar(50) | 市 |
| district | varchar(50) | 区 |
| detail | varchar(255) | 详细地址 |
| is_default | boolean | 是否默认 |
| created_at | datetime | 创建时间 |
| updated_at | datetime | 更新时间 |

## 15. 服务通知记录表 `service_notifications`

记录微信服务通知发送情况。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | bigint | 主键 |
| user_id | bigint | 用户 ID |
| template_type | varchar(30) | egg_card_paid / egg_card_redeemed / order_shipped |
| related_order_id | bigint | 关联订单 |
| related_egg_card_id | bigint | 关联蛋卡 |
| status | varchar(20) | pending / sent / failed |
| error_message | varchar(255) | 失败原因 |
| sent_at | datetime | 发送时间 |
| created_at | datetime | 创建时间 |

## 关键业务流程

### A. 购买蛋卡
1. 用户选择蛋卡商品和数量。
2. 创建 `orders`，`order_type = egg_card`，只允许微信支付。
3. 微信支付成功后，更新订单为 `pending_shipment` 或直接 `completed`。
4. 按购买数量生成多条 `egg_cards`。
5. 每张卡生成唯一 `card_no` 和随机密码。
6. 设置 `expires_at = paid_at + 2年`。
7. 发送购买成功服务通知。

### B. 赠送蛋卡
1. 用户在“我的蛋卡”选择一张或多张未兑换蛋卡。
2. 创建同一个 `gift_batch_no` 的多条 `egg_card_gifts`。
3. 生成微信分享 `share_token`。
4. 接收人打开链接并登录后，点击领取。
5. 更新 `egg_cards.current_holder_user_id`。
6. 原购买人不能再查看卡号密码。

### C. 兑换蛋卡
1. 用户微信登录。
2. 输入卡号和密码。
3. 校验卡状态必须可用、未过期、密码正确。
4. 用事务锁定 `egg_cards`。
5. 更新卡状态为 `redeemed`。
6. 增加 `users.egg_balance`。
7. 写入 `egg_balance_logs`，类型为 `redeem`。
8. 发送兑换成功服务通知。

### D. 购买礼盒
1. 用户选择礼盒商品。
2. 填写收货地址。
3. 选择蛋卡余额、微信支付或混合支付。
4. 创建 `orders` 和 `order_items`。
5. 如果使用蛋卡余额，扣减 `users.egg_balance` 并写入 `egg_balance_logs`。
6. 如果还需微信支付，等待微信支付成功。
7. 支付完成后订单进入 `pending_shipment`。

### E. 退款
1. 用户在订单页点击申请退款。
2. 创建 `refunds`，无需后台审核。
3. 订单状态变为 `refunding`。
4. 将整笔退款金额退回 `users.egg_balance`。
5. 写入 `egg_balance_logs`，类型为 `refund`。
6. 退款成功后订单状态变为 `refunded`。

## 需要重点防止的问题
- 同一张蛋卡被两个人同时兑换：兑换时必须事务锁定蛋卡记录。
- 蛋卡余额被重复扣减：扣款和订单状态更新必须在同一事务里。
- 微信支付重复回调：`wechat_transaction_id` 必须唯一，回调要幂等。
- 蛋卡余额购买蛋卡：下单校验 `order_type = egg_card` 时禁止余额支付。
- 明文密码泄露：数据库不直接保存裸明文，展示用字段要加密存储，后台默认不显示完整密码。
