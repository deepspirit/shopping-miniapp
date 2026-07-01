const { favorites } = require('../../utils/data.js')

Page({
  data: {
    favorites: [],
    totalCount: 0
  },

  onLoad() {
    this.setData({ favorites, totalCount: favorites.length })
  },

  onRemoveFav(e) {
    const index = e.currentTarget.dataset.index
    const favorites = this.data.favorites
    favorites.splice(index, 1)
    this.setData({ favorites, totalCount: favorites.length })
    wx.showToast({ title: '已取消收藏', icon: 'none' })
  },

  onAddToCart(e) {
    const index = e.currentTarget.dataset.index
    const item = this.data.favorites[index]
    wx.showToast({ title: '已加入购物车', icon: 'success' })
  },

  onProductTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/product-detail/product-detail?id=' + id })
  }
})
