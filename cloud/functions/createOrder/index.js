// 云函数：创建订单
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

exports.main = async (event, context) => {
  const { OPENID } = cloud.getWXContext()
  const { items, addressId, payMethod, couponId } = event

  // 获取收货地址
  const addressRes = await db.collection('addresses').doc(addressId).get()
  const address = addressRes.data

  // 计算金额
  let goodsTotal = 0
  items.forEach(item => {
    goodsTotal += item.price * item.quantity
  })
  const freight = goodsTotal >= 99 ? 0 : 10
  let discount = 0
  if (couponId) {
    const couponRes = await db.collection('coupons').doc(couponId).get()
    const coupon = couponRes.data
    if (coupon.status === 'available' && goodsTotal >= coupon.minAmount) {
      discount = coupon.amount
      await db.collection('coupons').doc(couponId).update({
        data: { status: 'used', usedAt: db.serverDate() }
      })
    }
  }
  const totalPrice = goodsTotal + freight - discount

  // 生成订单号
  const now = new Date()
  const orderId = 'JD' + now.getFullYear() +
    String(now.getMonth() + 1).padStart(2, '0') +
    String(now.getDate()).padStart(2, '0') +
    String(now.getHours()).padStart(2, '0') +
    String(now.getMinutes()).padStart(2, '0') +
    String(now.getSeconds()).padStart(2, '0') +
    String(Math.floor(Math.random() * 10000)).padStart(4, '0')

  // 创建订单
  const order = {
    orderId,
    _openid: OPENID,
    status: 'pending_pay',
    statusText: '待付款',
    items,
    address,
    goodsTotal,
    freight,
    discount,
    totalPrice,
    payMethod: payMethod || '',
    couponId: couponId || '',
    createTime: db.serverDate()
  }

  await db.collection('orders').add({ data: order })

  // 扣减库存
  for (const item of items) {
    await db.collection('products').doc(item.productId).update({
      data: { sales: db.command.inc(item.quantity) }
    })
  }

  return { success: true, orderId, totalPrice }
}
