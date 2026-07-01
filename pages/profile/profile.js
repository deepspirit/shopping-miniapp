const app = getApp()
const { orders } = require('../../utils/data.js')

Page({
  data: {
    userInfo: {},
    orderCounts: { pending_pay: 0, pending_ship: 0, shipping: 0, pending_review: 0 }
  },

  onLoad() {
    const userInfo = app.globalData.userInfo
    this.setData({ userInfo })
  },

  onShow() {
    const counts = { pending_pay: 0, pending_ship: 0, shipping: 0, pending_review: 0 }
    orders.forEach(order => {
      if (order.status === 'pending_pay') counts.pending_pay++
      if (order.status === 'pending_ship') counts.pending_ship++
      if (order.status === 'shipping') counts.shipping++
    })
    this.setData({ orderCounts: counts })
  },

  onViewAllOrders() {
    wx.navigateTo({ url: '/pages/order-list/order-list' })
  },

  onOrderTap(e) {
    const status = e.currentTarget.dataset.status
    wx.navigateTo({ url: '/pages/order-list/order-list?tab=' + status })
  },

  onAddress() {
    wx.navigateTo({ url: '/pages/address/address' })
  },

  onCoupon() {
    wx.navigateTo({ url: '/pages/coupon/coupon' })
  },

  onFavorite() {
    wx.navigateTo({ url: '/pages/favorite/favorite' })
  }
})
