const { createGiftBoxOrder } = require("../../api/order");

Page({
  async submitOrder() {
    await createGiftBoxOrder({
      productId: 201,
      quantity: 1,
      eggBalancePaid: 10000,
      wechatPaid: 2800
    });

    wx.showModal({
      title: "支付成功",
      content: "订单已进入待发货。真实版本会根据蛋卡余额和微信支付结果更新订单。",
      showCancel: false,
      success: () => {
        wx.navigateTo({ url: "/pages/orders/index" });
      }
    });
  }
});
