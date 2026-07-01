App({
  globalData: {
    userInfo: {
      nickName: '张小明',
      avatarUrl: '',
      memberLevel: '黄金会员'
    },
    cartCount: 3,
    baseUrl: ''
  },

  onLaunch() {
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)
  }
})
