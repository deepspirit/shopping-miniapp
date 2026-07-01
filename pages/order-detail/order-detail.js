const { orders, addresses } = require('../../utils/data.js')
const { maskPhone } = require('../../utils/util.js')

Page({
  data: {
    order: {},
    address: {},
    maskedPhone: ''
  },

  onLoad: function (options) {
    var id = options.id || 'JD20240614160000'
    var order = orders.find(function (o) { return o.id === id }) || orders[0]

    var addr = addresses.find(function (a) { return a.id === order.addressId }) || addresses[0]
    var masked = maskPhone(addr.phone)

    this.setData({
      order: order,
      address: addr,
      maskedPhone: masked
    })
  },

  onConfirmReceipt: function () {
    var that = this
    wx.showModal({
      title: '提示',
      content: '确认已收到商品？',
      success: function (res) {
        if (res.confirm) {
          var order = that.data.order
          var updatedOrder = Object.assign({}, order, {
            statusText: '已完成'
          })
          that.setData({ order: updatedOrder })
          wx.showToast({ title: '已确认收货', icon: 'success' })
        }
      }
    })
  },

  onReorder: function () {
    var items = this.data.order.items || []
    if (items.length > 0) {
      var firstItem = items[0]
      wx.navigateTo({
        url: '/pages/product-detail/product-detail?id=' + firstItem.productId
      })
    }
  }
})