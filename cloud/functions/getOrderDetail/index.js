// 云函数：获取订单详情（含物流）
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

exports.main = async (event, context) => {
  const { OPENID } = cloud.getWXContext()
  const { orderId } = event

  const orderRes = await db.collection('orders').where({ orderId, _openid: OPENID }).get()
  if (!orderRes.data.length) return { success: false, error: '订单不存在' }
  const order = orderRes.data[0]

  // 获取物流信息
  let logistics = null
  if (order.logisticsCompany && order.trackingNo) {
    const logisticsRes = await db.collection('logistics')
      .where({ orderId })
      .orderBy('time', 'desc')
      .get()
    logistics = {
      company: order.logisticsCompany,
      trackingNo: order.trackingNo,
      timeline: logisticsRes.data
    }
  }

  return { success: true, data: { ...order, logistics } }
}
