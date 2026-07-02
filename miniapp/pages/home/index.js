Page({
  goCards() {
    wx.navigateTo({ url: "/pages/cards/index" });
  },

  goRedeem() {
    wx.navigateTo({ url: "/pages/redeem/index" });
  },

  goShop() {
    wx.switchTab({ url: "/pages/shop/index" });
  }
});
