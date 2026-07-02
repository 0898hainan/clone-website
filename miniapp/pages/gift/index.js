const { createGift } = require("../../api/egg-card");

Page({
  async shareGift() {
    const result = await createGift({ eggCardIds: [2] });
    wx.showModal({
      title: "分享卡片已生成",
      content: `分享批次：${result.giftBatchNo}`,
      showCancel: false,
      success: () => {
        wx.navigateTo({ url: `/pages/gift-claim/index?token=${result.shareToken}` });
      }
    });
  }
});
