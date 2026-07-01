const { addresses } = require('../../utils/data.js')
const { maskPhone } = require('../../utils/util.js')

Page({
  data: {
    addresses: []
  },

  onLoad() {
    const list = addresses.map(a => ({ ...a, phone: maskPhone(a.phone) }))
    this.setData({ addresses: list })
  },

  onAddAddress() {
    wx.showToast({ title: '新增地址功能演示', icon: 'none' })
  },

  onEditAddress(e) {
    const id = e.currentTarget.dataset.id
    wx.showToast({ title: '编辑地址功能演示', icon: 'none' })
  },

  onDeleteAddress(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '提示',
      content: '确定删除该地址吗？',
      success: (res) => {
        if (res.confirm) {
          const addresses = this.data.addresses.filter(a => a.id !== id)
          this.setData({ addresses })
          wx.showToast({ title: '已删除', icon: 'success' })
        }
      }
    })
  },

  onSetDefault(e) {
    const id = e.currentTarget.dataset.id
    const addresses = this.data.addresses.map(a => ({ ...a, isDefault: a.id === id }))
    this.setData({ addresses })
  }
})
