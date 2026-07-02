const { getMyOrders } = require("../../api/user");
const { createRefund } = require("../../api/order");
const { formatMoney } = require("../../utils/format");

Page({
  data: {
    orders: []
  },

  async onLoad() {
    const orders = await getMyOrders();
    this.setData({
      orders: orders.map((item) => ({
        ...item,
        amountText: formatMoney(item.amount)
      }))
    });
  },

  async refund(event) {
    await createRefund({ orderId: event.currentTarget.dataset.id });
    wx.showToast({ title: "已申请退款", icon: "success" });
  }
});
