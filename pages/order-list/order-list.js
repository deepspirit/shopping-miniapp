const { orders } = require('../../utils/data.js')

Page({
  data: {
    tabs: [
      { key: 'all', label: '全部' },
      { key: 'pending_pay', label: '待付款' },
      { key: 'pending_ship', label: '待发货' },
      { key: 'shipping', label: '待收货' },
      { key: 'completed', label: '待评价' }
    ],
    activeTab: 'all',
    allOrders: [],
    filteredOrders: []
  },

  onLoad: function (options) {
    var orderList = orders.map(function (order) {
      var totalCount = 0
      order.items.forEach(function (item) {
        totalCount += item.quantity
      })
      return Object.assign({}, order, { totalCount: totalCount })
    })

    this.setData({
      allOrders: orderList,
      filteredOrders: orderList
    })

    // If navigated with a specific tab
    if (options.tab) {
      this.setData({ activeTab: options.tab })
      this.filterOrders(options.tab)
    }
  },

  onShow: function () {
    // Refresh when coming back from other pages
  },

  onTabTap: function (e) {
    var key = e.currentTarget.dataset.key
    this.setData({ activeTab: key })
    this.filterOrders(key)
  },

  filterOrders: function (key) {
    var allOrders = this.data.allOrders
    var filtered = allOrders
    if (key !== 'all') {
      filtered = allOrders.filter(function (order) {
        return order.status === key
      })
    }
    this.setData({ filteredOrders: filtered })
  },

  onOrderDetail: function (e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/order-detail/order-detail?id=' + id
    })
  },

  onAction: function (e) {
    var id = e.currentTarget.dataset.id
    var action = e.currentTarget.dataset.action

    if (action === 'confirm') {
      var that = this
      wx.showModal({
        title: '提示',
        content: '确认已收到商品？',
        success: function (res) {
          if (res.confirm) {
            // Update order status locally
            var allOrders = that.data.allOrders
            allOrders = allOrders.map(function (order) {
              if (order.id === id) {
                return Object.assign({}, order, { status: 'completed', statusText: '待评价' })
              }
              return order
            })
            that.setData({
              allOrders: allOrders
            })
            that.filterOrders(that.data.activeTab)
            wx.showToast({ title: '已确认收货', icon: 'success' })
          }
        }
      })
    } else if (action === 'pay') {
      wx.navigateTo({
        url: '/pages/payment/payment?total=178&orderId=' + id
      })
    }
  }
})