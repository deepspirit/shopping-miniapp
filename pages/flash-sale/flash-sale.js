const { flashSaleProducts } = require('../../utils/data.js')

Page({
  data: {
    timeSlots: [
      { time: '10:00', status: 'ended', label: '已结束' },
      { time: '14:00', status: 'active', label: '抢购中' },
      { time: '20:00', status: 'upcoming', label: '即将开始' }
    ],
    currentSlot: 1,
    products: [],
    countdown: { hours: '02', minutes: '15', seconds: '30' }
  },

  onLoad() {
    this.setData({ products: flashSaleProducts })
    this.startCountdown()
  },

  startCountdown() {
    this.timer = setInterval(() => {
      let { hours, minutes, seconds } = this.data.countdown
      let total = parseInt(hours) * 3600 + parseInt(minutes) * 60 + parseInt(seconds)
      if (total <= 0) { clearInterval(this.timer); return }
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

  onSlotTap(e) {
    const index = e.currentTarget.dataset.index
    this.setData({ currentSlot: index })
  },

  onProductTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/product-detail/product-detail?id=' + id })
  }
})
