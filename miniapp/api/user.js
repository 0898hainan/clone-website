const { request } = require("../utils/request");

function login() {
  return request({
    url: "/auth/wechat-login",
    method: "POST",
    data: { code: "mock-code" }
  });
}

function getMe() {
  return request({ url: "/users/me" });
}

function getMyEggCards() {
  return request({ url: "/users/me/egg-cards" });
}

function getMyOrders() {
  return request({ url: "/users/me/orders" });
}

module.exports = {
  login,
  getMe,
  getMyEggCards,
  getMyOrders
};
