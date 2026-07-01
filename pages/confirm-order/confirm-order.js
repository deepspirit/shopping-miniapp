const { addresses, products } = require('../../utils/data.js')
const { maskPhone, generateOrderId } = require('../../utils/util.js')

Page({
  data: {
    address: {},
    maskedPhone: '',
    orderItems: [],
    payMethods: [
      { value: 'wechat', label: '微信支付', icon: 'wechat' },
      { value: 'alipay', label: '支付宝', icon: 'alipay' },
      { value: 'bank', label: '银行卡', icon: 'bank' }
    ],
    selectedPayMethod: 'wechat',
    goodsTotal: 0,
    freight: 0,
    totalPrice: 0
  },

  onLoad: function (options) {
    // Use default address
    var defaultAddr = addresses.find(function (a) { return a.isDefault }) || addresses[0]
    var masked = maskPhone(defaultAddr.phone)

    // Simulate order items from cart (using first two products as example)
    var orderItems = [
      {
        productId: 1,
        name: '无线蓝牙耳机 Pro',
        spec: '黑色 标准版',
        price: 299,
        quantity: 1,
        image: '/static/product-1.jpg'
      },
      {
        productId: 2,
        name: '运动休闲跑步鞋',
        spec: '白色 42码',
        price: 199,
        quantity: 1,
        image: '/static/product-2.jpg'
      }
    ]

    var goodsTotal = 0
    orderItems.forEach(function (item) {
      goodsTotal += item.price * item.quantity
    })

    var freight = 0
    var totalPrice = goodsTotal + freight

    this.setData({
      address: defaultAddr,
      maskedPhone: masked,
      orderItems: orderItems,
      goodsTotal: goodsTotal,
      freight: freight,
      totalPrice: totalPrice
    })
  },

  onSelectAddress: function () {
    wx.showToast({ title: '选择地址', icon: 'none' })
  },

  selectPayMethod: function (e) {
    var value = e.currentTarget.dataset.value
    this.setData({ selectedPayMethod: value })
  },

  onSubmit: function () {
    var orderId = generateOrderId()
    wx.navigateTo({
      url: '/pages/payment/payment?total=' + this.data.totalPrice + '&orderId=' + orderId
    })
  }
})