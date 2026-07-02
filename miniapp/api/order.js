const { request } = require("../utils/request");

function createEggCardOrder(data) {
  return request({
    url: "/orders/egg-card",
    method: "POST",
    data
  });
}

function createGiftBoxOrder(data) {
  return request({
    url: "/orders/gift-box",
    method: "POST",
    data
  });
}

function createRefund(data) {
  return request({
    url: "/refunds",
    method: "POST",
    data
  });
}

module.exports = {
  createEggCardOrder,
  createGiftBoxOrder,
  createRefund
};
