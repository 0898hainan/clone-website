const { getDashboard } = require("../../api/admin");
const { formatMoney } = require("../../utils/format");

Page({
  data: {
    dashboard: {
      cardSalesText: "0.00",
      pendingShipment: 0,
      refunding: 0,
      balanceLogCount: 0
    }
  },

  async onLoad() {
    const dashboard = await getDashboard();
    this.setData({
      dashboard: {
        ...dashboard,
        cardSalesText: formatMoney(dashboard.cardSales)
      }
    });
  }
});
