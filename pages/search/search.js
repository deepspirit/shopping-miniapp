const { products } = require('../../utils/data.js')

Page({
  data: {
    keyword: '蓝牙耳机',
    products: [],
    totalCount: 0,
    sortType: 'comprehensive'
  },

  onLoad(options) {
    if (options.keyword) {
      this.setData({ keyword: options.keyword })
    }
    this.doSearch()
  },

  onInput(e) {
    this.setData({ keyword: e.detail.value })
  },

  onSearch() {
    this.doSearch()
  },

  onClear() {
    this.setData({ keyword: '', products: [], totalCount: 0 })
  },

  onSortTap(e) {
    const sortType = e.currentTarget.dataset.type
    this.setData({ sortType })
    this.doSearch()
  },

  doSearch() {
    const keyword = this.data.keyword
    if (!keyword) return
    const allProducts = products
    const filtered = allProducts.filter(p => p.name.includes(keyword))
    this.setData({ products: filtered, totalCount: filtered.length })
  },

  onProductTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/product-detail/product-detail?id=' + id })
  }
})
