const config = require("../config");
const mockApi = require("../api/mock-api");

function request(options) {
  if (config.useMockApi) {
    return mockApi.handle(options);
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: `${config.apiBaseUrl}${options.url}`,
      method: options.method || "GET",
      data: options.data || {},
      header: {
        "content-type": "application/json",
        ...(options.header || {})
      },
      success(res) {
        const body = res.data || {};
        if (res.statusCode >= 200 && res.statusCode < 300 && body.code === 0) {
          resolve(body.data);
          return;
        }
        reject(new Error(body.message || "请求失败"));
      },
      fail(err) {
        reject(err);
      }
    });
  });
}

module.exports = {
  request
};
