const { generateOrderId } = require('../../utils/util.js')

Page({
  data: {
    total: '0.00',
    orderId: '',
    payMethods: [
      { value: 'wechat', label: '微信支付', icon: 'wechat' },
      { value: 'alipay', label: '支付宝', icon: 'alipay' },
      { value: 'bank', label: '银行卡', icon: 'bank' }
    ],
    selectedMethod: 'wechat'
  },

  onLoad: function (options) {
    var total = options.total || '0.00'
    var orderId = options.orderId || generateOrderId()
    this.setData({
      total: total,
      orderId: orderId
    })
  },

  selectPayment: function (e) {
    var value = e.currentTarget.dataset.value
    this.setData({ selectedMethod: value })
  },

  onConfirmPay: function () {
    wx.showLoading({ title: '支付中...' })
    var that = this
    setTimeout(function () {
      wx.hideLoading()
      wx.redirectTo({
        url: '/pages/payment-result/payment-result?total=' + that.data.total + '&orderId=' + that.data.orderId + '&status=success'
      })
    }, 1500)
  }
})