const { getGiftBoxProducts } = require("../../api/shop");
const { formatMoney } = require("../../utils/format");

Page({
  data: {
    products: []
  },

  async onLoad() {
    const products = await getGiftBoxProducts();
    this.setData({
      products: products.map((item) => ({
        ...item,
        priceText: formatMoney(item.price)
      }))
    });
  },

  goCheckout(event) {
    wx.navigateTo({ url: `/pages/checkout/index?id=${event.currentTarget.dataset.id}` });
  }
});
