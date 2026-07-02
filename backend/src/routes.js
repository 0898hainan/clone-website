const { user, eggCardProducts, giftBoxProducts, myCards, orders } = require("./data");

const routes = [
  {
    method: "POST",
    path: "/api/auth/wechat-login",
    handler: async () => ({ token: "dev-token", user })
  },
  {
    method: "GET",
    path: "/api/shop/settings",
    handler: async () => ({
      shopName: "海岛福蛋蛋卡商城",
      themeColor: "#4A2F24",
      logoUrl: "",
      homeBannerUrl: "",
      shareCardUrl: ""
    })
  },
  {
    method: "GET",
    path: "/api/products/egg-cards",
    handler: async () => eggCardProducts
  },
  {
    method: "GET",
    path: "/api/products/gift-boxes",
    handler: async () => giftBoxProducts
  },
  {
    method: "POST",
    path: "/api/orders/egg-card",
    handler: async () => ({
      orderNo: "HD202607010099",
      paymentParams: { dev: true },
      message: "蛋卡订单已创建"
    })
  },
  {
    method: "POST",
    path: "/api/orders/gift-box",
    handler: async () => ({
      orderNo: "HD202607010188",
      status: "pending_shipment",
      message: "礼盒订单已创建"
    })
  },
  {
    method: "GET",
    path: "/api/users/me",
    handler: async () => user
  },
  {
    method: "GET",
    path: "/api/users/me/egg-cards",
    handler: async () => myCards
  },
  {
    method: "GET",
    path: "/api/users/me/orders",
    handler: async () => orders
  },
  {
    method: "POST",
    path: "/api/egg-cards/redeem",
    handler: async () => ({
      amount: 10000,
      balance: 36800,
      message: "兑换成功"
    })
  },
  {
    method: "POST",
    path: "/api/egg-cards/gifts",
    handler: async () => ({
      giftBatchNo: "GIFT202607010001",
      shareToken: "dev-share-token"
    })
  },
  {
    method: "GET",
    path: /^\/api\/egg-cards\/gifts\/[^/]+$/,
    handler: async () => ({
      senderNickname: "李女士",
      amount: 20000,
      expiresAt: "2028-07-01",
      cardNo: "DK202607010188",
      password: "K7M9X2Q8"
    })
  },
  {
    method: "POST",
    path: "/api/refunds",
    handler: async () => ({
      refundNo: "RF202607010001",
      status: "success"
    })
  },
  {
    method: "GET",
    path: "/api/admin/dashboard",
    handler: async () => ({
      cardSales: 860000,
      pendingShipment: 12,
      refunding: 0,
      balanceLogCount: 356
    })
  }
];

module.exports = {
  routes
};
