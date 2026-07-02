const { getEggCardProducts } = require("../../api/shop");
const { createEggCardOrder } = require("../../api/order");
const { formatMoney } = require("../../utils/format");

Page({
  data: {
    cards: []
  },

  async onLoad() {
    const products = await getEggCardProducts();
    this.setData({
      cards: products.map((item) => ({
        ...item,
        priceText: formatMoney(item.price)
      }))
    });
  },

  async buyCard(event) {
    const id = event.currentTarget.dataset.id;
    await createEggCardOrder({ productId: id, quantity: 1 });
    wx.showModal({
      title: "购买成功",
      content: "已创建蛋卡订单。真实版本会在微信支付成功后生成卡号和密码。",
      showCancel: false,
      success: () => {
        wx.navigateTo({ url: "/pages/my-cards/index" });
      }
    });
  }
});
