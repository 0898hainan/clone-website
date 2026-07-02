App({
  globalData: {
    user: {
      id: 1,
      nickname: "微信用户",
      eggBalance: 26800,
      isAdmin: true
    }
  },

  formatMoney(value) {
    return (value / 100).toFixed(2);
  }
});
