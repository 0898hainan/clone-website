const { eggCardProducts, giftBoxProducts, myCards, orders } = require("../utils/mock");

const user = {
  id: 1,
  nickname: "微信用户",
  eggBalance: 26800,
  isAdmin: true
};

function delay(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), 120);
  });
}

function success(data) {
  return delay(data);
}

function handle(options) {
  const method = options.method || "GET";
  const url = options.url;

  if (method === "POST" && url === "/auth/wechat-login") {
    return success({ token: "mock-token", user });
  }

  if (method === "GET" && url === "/shop/settings") {
    return success({
      shopName: "海岛福蛋蛋卡商城",
      themeColor: "#4A2F24",
      logoUrl: "",
      homeBannerUrl: "",
      shareCardUrl: ""
    });
  }

  if (method === "GET" && url === "/products/egg-cards") {
    return success(eggCardProducts);
  }

  if (method === "GET" && url === "/products/gift-boxes") {
    return success(giftBoxProducts);
  }

  if (method === "POST" && url === "/orders/egg-card") {
    return success({
      orderNo: "HD202607010099",
      paymentParams: { mock: true },
      message: "模拟蛋卡订单已创建"
    });
  }

  if (method === "POST" && url === "/orders/gift-box") {
    return success({
      orderNo: "HD202607010188",
      status: "pending_shipment",
      message: "模拟礼盒订单已创建"
    });
  }

  if (method === "GET" && url === "/users/me") {
    return success(user);
  }

  if (method === "GET" && url === "/users/me/egg-cards") {
    return success(myCards);
  }

  if (method === "GET" && url === "/users/me/orders") {
    return success(orders);
  }

  if (method === "POST" && url === "/egg-cards/redeem") {
    return success({
      amount: 10000,
      balance: 36800,
      message: "兑换成功"
    });
  }

  if (method === "POST" && url === "/egg-cards/gifts") {
    return success({
      giftBatchNo: "GIFT202607010001",
      shareToken: "mock-share-token"
    });
  }

  if (method === "GET" && url.indexOf("/egg-cards/gifts/") === 0) {
    return success({
      senderNickname: "李女士",
      amount: 20000,
      expiresAt: "2028-07-01",
      cardNo: "DK202607010188",
      password: "K7M9X2Q8"
    });
  }

  if (method === "POST" && url.indexOf("/refunds") === 0) {
    return success({
      refundNo: "RF202607010001",
      status: "success"
    });
  }

  if (method === "GET" && url === "/admin/dashboard") {
    return success({
      cardSales: 860000,
      pendingShipment: 12,
      refunding: 0,
      balanceLogCount: 356
    });
  }

  return Promise.reject(new Error(`未实现的模拟接口：${method} ${url}`));
}

module.exports = {
  handle
};
