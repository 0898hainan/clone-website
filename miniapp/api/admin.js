const { request } = require("../utils/request");

function getDashboard() {
  return request({ url: "/admin/dashboard" });
}

module.exports = {
  getDashboard
};
