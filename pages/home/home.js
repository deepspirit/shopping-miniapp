const app = getApp()
const { products, categories } = require('../../utils/data.js')

Page({
  data: {
    categories: [],
    products: [],
    countdown: {
      hours: '02',
      minutes: '15',
      seconds: '30'
    }
  },

  onLoad() {
    this.setData({
      categories: categories,
      products: products
    })
    this.startCountdown()
  },

  startCountdown() {
    this.timer = setInterval(() => {
      let { hours, minutes, seconds } = this.data.countdown
      let total = parseInt(hours) * 3600 + parseInt(minutes) * 60 + parseInt(seconds)
      if (total <= 0) {
        clearInterval(this.timer)
        return
      }
      total--
      const h = String(Math.floor(total / 3600)).padStart(2, '0')
      const m = String(Math.floor((total % 3600) / 60)).padStart(2, '0')
      const s = String(total % 60).padStart(2, '0')
      this.setData({ countdown: { hours: h, minutes: m, seconds: s } })
    }, 1000)
  },

  onUnload() {
    if (this.timer) clearInterval(this.timer)
  },

  onSearch() {
    wx.navigateTo({ url: '/pages/search/search' })
  },

  onCategoryTap() {
    wx.navigateTo({ url: '/pages/category/category' })
  },

  onFlashSale() {
    wx.switchTab({ url: '/pages/flash-sale/flash-sale' })
  },

  onProductTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/product-detail/product-detail?id=' + id })
  }
})
