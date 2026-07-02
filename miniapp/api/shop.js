const { request } = require("../utils/request");

function getSettings() {
  return request({ url: "/shop/settings" });
}

function getEggCardProducts() {
  return request({ url: "/products/egg-cards" });
}

function getGiftBoxProducts() {
  return request({ url: "/products/gift-boxes" });
}

module.exports = {
  getSettings,
  getEggCardProducts,
  getGiftBoxProducts
};
