const { getMyEggCards } = require("../../api/user");
const { formatMoney } = require("../../utils/format");

Page({
  data: {
    cards: []
  },

  async onLoad() {
    const cards = await getMyEggCards();
    this.setData({
      cards: cards.map((item) => ({
        ...item,
        amountText: formatMoney(item.amount)
      }))
    });
  },

  goGift() {
    wx.navigateTo({ url: "/pages/gift/index" });
  }
});
