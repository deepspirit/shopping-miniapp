const { coupons } = require('../../utils/data.js')

Page({
  data: {
    currentTab: 'available',
    coupons: []
  },

  onLoad() {
    this.filterCoupons()
  },

  onTabTap(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({ currentTab: tab })
    this.filterCoupons()
  },

  filterCoupons() {
    const tab = this.data.currentTab
    const filtered = coupons.filter(c => c.status === tab)
    this.setData({ coupons: filtered })
  },

  onUseCoupon() {
    wx.switchTab({ url: '/pages/home/home' })
  }
})
