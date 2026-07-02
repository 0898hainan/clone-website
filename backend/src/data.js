const user = {
  id: 1,
  nickname: "微信用户",
  eggBalance: 26800,
  isAdmin: true
};

const eggCardProducts = [
  {
    id: 101,
    name: "海岛福蛋 100元蛋卡",
    price: 10000,
    faceValue: 10000,
    validity: "2年"
  },
  {
    id: 102,
    name: "海岛福蛋 200元蛋卡",
    price: 20000,
    faceValue: 20000,
    validity: "2年"
  },
  {
    id: 103,
    name: "海岛福蛋 500元蛋卡",
    price: 50000,
    faceValue: 50000,
    validity: "2年"
  }
];

const giftBoxProducts = [
  {
    id: 201,
    name: "海岛福蛋臻选礼盒",
    spec: "鸡蛋 30 枚",
    price: 12800,
    desc: "礼盒高端风，快递配送，不做库存限制。"
  }
];

const myCards = [
  {
    id: 1,
    amount: 10000,
    cardNo: "DK202607010001",
    password: "A8K2P9Q1",
    status: "未兑换",
    expiresAt: "2028-07-01"
  },
  {
    id: 2,
    amount: 20000,
    cardNo: "DK202607010188",
    password: "K7M9X2Q8",
    status: "已赠送但未领取",
    expiresAt: "2028-07-01"
  },
  {
    id: 3,
    amount: 10000,
    cardNo: "DK202607010246",
    password: "已隐藏",
    status: "已兑换",
    expiresAt: "2028-07-01"
  }
];

const orders = [
  {
    id: 1,
    orderNo: "HD202607010001",
    name: "海岛福蛋臻选礼盒",
    amount: 12800,
    status: "待发货"
  },
  {
    id: 2,
    orderNo: "HD202607010002",
    name: "海岛福蛋 200元蛋卡",
    amount: 20000,
    status: "已完成"
  }
];

module.exports = {
  user,
  eggCardProducts,
  giftBoxProducts,
  myCards,
  orders
};
