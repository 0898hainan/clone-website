const { request } = require("../utils/request");

function redeemEggCard(data) {
  return request({
    url: "/egg-cards/redeem",
    method: "POST",
    data
  });
}

function createGift(data) {
  return request({
    url: "/egg-cards/gifts",
    method: "POST",
    data
  });
}

function getGiftDetail(token) {
  return request({ url: `/egg-cards/gifts/${token}` });
}

module.exports = {
  redeemEggCard,
  createGift,
  getGiftDetail
};
