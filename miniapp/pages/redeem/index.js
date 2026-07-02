const { getMe } = require("../../api/user");
const { redeemEggCard } = require("../../api/egg-card");
const { formatMoney } = require("../../utils/format");

Page({
  data: {
    balanceText: "0.00",
    cardNo: "DK202607010001",
    password: "A8K2P9Q1"
  },

  async onLoad() {
    const user = await getMe();
    this.setData({ balanceText: formatMoney(user.eggBalance) });
  },

  onCardNo(event) {
    this.setData({ cardNo: event.detail.value });
  },

  onPassword(event) {
    this.setData({ password: event.detail.value });
  },

  async redeem() {
    if (!this.data.cardNo || !this.data.password) {
      wx.showToast({ title: "请填写完整", icon: "none" });
      return;
    }

    const result = await redeemEggCard({
      cardNo: this.data.cardNo,
      password: this.data.password
    });

    this.setData({ balanceText: formatMoney(result.balance) });
    wx.showToast({ title: "兑换成功", icon: "success" });
  }
});
