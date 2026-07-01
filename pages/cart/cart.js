const app = getApp()
const { products } = require('../../utils/data.js')

Page({
  data: {
    cartItems: [
      { id: 1, productId: 1, name: '无线蓝牙耳机 Pro', spec: '颜色：黑色', price: 299, quantity: 1, image: '/static/product-1.jpg', checked: true },
      { id: 2, productId: 2, name: '运动休闲跑步鞋', spec: '尺码：42', price: 199, quantity: 2, image: '/static/product-2.jpg', checked: true },
      { id: 3, productId: 3, name: '智能运动手表', spec: '颜色：红色', price: 459, quantity: 1, image: '/static/product-3.jpg', checked: false }
    ],
    allChecked: false,
    totalCount: 0,
    totalPrice: 0,
    isEmpty: false
  },

  onShow() {
    this.calculate()
  },

  onItemCheck(e) {
    const id = e.currentTarget.dataset.id
    const cartItems = this.data.cartItems
    const item = cartItems.find(i => i.id === id)
    if (item) item.checked = !item.checked
    this.setData({ cartItems })
    this.calculate()
  },

  onAllCheck() {
    const allChecked = !this.data.allChecked
    const cartItems = this.data.cartItems.map(item => ({ ...item, checked: allChecked }))
    this.setData({ cartItems, allChecked })
    this.calculate()
  },

  onQuantityChange(e) {
    const { id, type } = e.currentTarget.dataset
    const cartItems = this.data.cartItems
    const item = cartItems.find(i => i.id === id)
    if (!item) return
    if (type === 'minus' && item.quantity > 1) item.quantity--
    if (type === 'plus' && item.quantity < 99) item.quantity++
    this.setData({ cartItems })
    this.calculate()
  },

  calculate() {
    const cartItems = this.data.cartItems
    const checkedItems = cartItems.filter(i => i.checked)
    const totalPrice = checkedItems.reduce((sum, i) => sum + i.price * i.quantity, 0)
    const totalCount = checkedItems.reduce((sum, i) => sum + i.quantity, 0)
    const allChecked = cartItems.length > 0 && checkedItems.length === cartItems.length
    const isEmpty = cartItems.length === 0
    this.setData({ totalPrice, totalCount, allChecked, isEmpty })
  },

  onCheckout() {
    const checkedItems = this.data.cartItems.filter(i => i.checked)
    if (checkedItems.length === 0) {
      wx.showToast({ title: '请选择商品', icon: 'none' })
      return
    }
    wx.navigateTo({ url: '/pages/confirm-order/confirm-order' })
  },

  onGoHome() {
    wx.switchTab({ url: '/pages/home/home' })
  },

  onProductTap(e) {
    const id = e.currentTarget.dataset.productid
    wx.navigateTo({ url: '/pages/product-detail/product-detail?id=' + id })
  }
})
