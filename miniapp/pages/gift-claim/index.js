const { getGiftDetail } = require("../../api/egg-card");
const { formatMoney } = require("../../utils/format");

Page({
  data: {
    claimed: false,
    token: "",
    detail: null,
    amountText: "0.00"
  },

  async onLoad(options) {
    const token = options.token || "mock-share-token";
    const detail = await getGiftDetail(token);
    this.setData({
      token,
      detail,
      amountText: formatMoney(detail.amount)
    });
  },

  claim() {
    this.setData({ claimed: true });
  },

  copy(event) {
    wx.setClipboardData({ data: event.currentTarget.dataset.value });
  }
});
