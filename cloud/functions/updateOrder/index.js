// 云函数：更新订单状态
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

exports.main = async (event, context) => {
  const { OPENID } = cloud.getWXContext()
  const { orderId, action } = event

  const orderRes = await db.collection('orders').where({ orderId, _openid: OPENID }).get()
  if (!orderRes.data.length) return { success: false, error: '订单不存在' }
  const order = orderRes.data[0]

  const updates = { updateTime: db.serverDate() }

  switch (action) {
    case 'pay':
      if (order.status !== 'pending_pay') return { success: false, error: '订单状态不可支付' }
      updates.status = 'pending_ship'
      updates.statusText = '待发货'
      updates.payMethod = event.payMethod || '微信支付'
      updates.payTime = db.serverDate()
      break
    case 'ship':
      if (order.status !== 'pending_ship') return { success: false, error: '订单状态不可发货' }
      updates.status = 'shipping'
      updates.statusText = '待收货'
      updates.shipTime = db.serverDate()
      updates.logisticsCompany = event.logisticsCompany || '顺丰速运'
      updates.trackingNo = event.trackingNo || ''
      break
    case 'confirm':
      if (order.status !== 'shipping') return { success: false, error: '订单状态不可确认收货' }
      updates.status = 'completed'
      updates.statusText = '已完成'
      updates.confirmTime = db.serverDate()
      break
    case 'cancel':
      if (order.status !== 'pending_pay') return { success: false, error: '只能取消待付款订单' }
      updates.status = 'cancelled'
      updates.statusText = '已取消'
      updates.cancelTime = db.serverDate()
      // 恢复库存
      for (const item of order.items) {
        await db.collection('products').doc(item.productId).update({
          data: { sales: db.command.inc(-item.quantity) }
        })
      }
      break
    default:
      return { success: false, error: '未知操作' }
  }

  await db.collection('orders').where({ orderId, _openid: OPENID }).update({ data: updates })

  return { success: true, status: updates.status, statusText: updates.statusText }
}
