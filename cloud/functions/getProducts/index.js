// 云函数：获取商品列表
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

exports.main = async (event, context) => {
  const { categoryId, keyword, sort, page = 1, pageSize = 20 } = event
  let query = db.collection('products')

  // 分类筛选
  if (categoryId) query = query.where({ categoryId })

  // 关键词搜索
  if (keyword) {
    query = query.where({
      name: db.RegExp({ regexp: keyword, options: 'i' })
    })
  }

  // 排序
  let orderField = 'sales'
  let orderDirection = 'desc'
  if (sort === 'price_asc') { orderField = 'price'; orderDirection = 'asc' }
  if (sort === 'price_desc') { orderField = 'price'; orderDirection = 'desc' }
  if (sort === 'newest') { orderField = 'createTime'; orderDirection = 'desc' }

  const countRes = await query.count()
  const total = countRes.total

  const products = await query
    .orderBy(orderField, orderDirection)
    .skip((page - 1) * pageSize)
    .limit(pageSize)
    .get()

  return { success: true, data: products.data, total, page, pageSize }
}
