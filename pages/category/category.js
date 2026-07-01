const { categories, products } = require('../../utils/data.js')

Page({
  data: {
    categories: [],
    currentIndex: 0,
    subcategories: [],
    recommendProducts: []
  },

  onLoad() {
    this.setData({
      categories,
      subcategories: categories[0].children,
      recommendProducts: products.slice(0, 2)
    })
  },

  onCategoryTap(e) {
    const index = e.currentTarget.dataset.index
    this.setData({
      currentIndex: index,
      subcategories: categories[index].children
    })
  },

  onProductTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/product-detail/product-detail?id=' + id })
  }
})
