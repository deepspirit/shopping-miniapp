const { orders } = require('../../utils/data.js')

Page({
  data: {
    status: 'success',
    orderId: '',
    total: '0.00',
    orderItems: []
  },

  onLoad: function (options) {
    var status = options.status || 'success'
    var orderId = options.orderId || ''
    var total = options.total || '498.00'

    // Use the first order as demo data
    var demoOrder = orders[0] || {}
    var orderItems = demoOrder.items || []

    this.setData({
      status: status,
      orderId: orderId,
      total: total,
      orderItems: orderItems
    })
  },

  onViewOrder: function () {
    wx.navigateTo({
      url: '/pages/order-list/order-list'
    })
  },

  onContinueShopping: function () {
    wx.switchTab({
      url: '/pages/home/home'
    })
  }
})