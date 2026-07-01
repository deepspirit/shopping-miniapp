const app = getApp()
const { products, flashSaleProducts } = require('../../utils/data.js')

Page({
  data: {
    product: null,
    selectedSpecs: [],
    quantity: 1,
    collected: false
  },

  onLoad(options) {
    const id = parseInt(options.id) || 1
    let product = products.find(p => p.id === id)
    if (!product) product = flashSaleProducts.find(p => p.id === id)
    if (!product) product = products[0]

    const selectedSpecs = (product.specs || []).map(s => ({
      name: s.name,
      options: s.options,
      selectedIndex: s.selected || 0
    }))

    this.setData({ product, selectedSpecs })
    wx.setNavigationBarTitle({ title: product ? product.name : '商品详情' })
  },

  onSpecTap(e) {
    const { specIndex, optionIndex } = e.currentTarget.dataset
    const selectedSpecs = this.data.selectedSpecs
    selectedSpecs[specIndex].selectedIndex = optionIndex
    this.setData({ selectedSpecs })
  },

  onCollect() {
    this.setData({ collected: !this.data.collected })
    wx.showToast({ title: this.data.collected ? '已收藏' : '已取消', icon: 'none' })
  },

  onAddToCart() {
    wx.showToast({ title: '已加入购物车', icon: 'success' })
    const cartCount = (app.globalData.cartCount || 0) + 1
    app.globalData.cartCount = cartCount
  },

  onBuyNow() {
    wx.navigateTo({ url: '/pages/confirm-order/confirm-order' })
  },

  onQuantityMinus() {
    if (this.data.quantity > 1) {
      this.setData({ quantity: this.data.quantity - 1 })
    }
  },

  onQuantityPlus() {
    if (this.data.quantity < 99) {
      this.setData({ quantity: this.data.quantity + 1 })
    }
  },

  onShareAppMessage() {
    const product = this.data.product
    return {
      title: product.name,
      path: '/pages/product-detail/product-detail?id=' + product.id
    }
  }
})
