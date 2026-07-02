const { getMe } = require("../../api/user");
const { formatMoney } = require("../../utils/format");

Page({
  data: {
    nickname: "",
    balanceText: "0.00",
    isAdmin: false
  },

  async onShow() {
    const user = await getMe();
    getApp().globalData.user = user;
    this.setData({
      nickname: user.nickname,
      balanceText: formatMoney(user.eggBalance),
      isAdmin: user.isAdmin
    });
  },

  goMyCards() {
    wx.navigateTo({ url: "/pages/my-cards/index" });
  },

  goOrders() {
    wx.navigateTo({ url: "/pages/orders/index" });
  },

  goAdmin() {
    wx.navigateTo({ url: "/pages/admin/index" });
  }
});
