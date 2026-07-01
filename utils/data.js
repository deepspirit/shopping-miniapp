// 商品列表模拟数据
const products = [
  { id: 1, name: '无线蓝牙耳机 Pro', price: 299, originalPrice: 599, image: '/static/product-1.jpg', sales: 2368, category: '数码', tags: ['包邮', '正品保障'], specs: [{ name: '颜色', options: ['黑色', '白色', '红色'], selected: 0 }, { name: '规格', options: ['标准版', '升级版'], selected: 0 }] },
  { id: 2, name: '运动休闲跑步鞋', price: 199, originalPrice: 399, image: '/static/product-2.jpg', sales: 1580, category: '服饰', tags: ['包邮'], specs: [{ name: '颜色', options: ['白色', '黑色', '红色'], selected: 0 }, { name: '尺码', options: ['39', '40', '41', '42', '43'], selected: 3 }] },
  { id: 3, name: '智能运动手表', price: 459, originalPrice: 899, image: '/static/product-3.jpg', sales: 892, category: '数码', tags: ['包邮', '新品'], specs: [{ name: '颜色', options: ['黑色', '红色', '蓝色'], selected: 1 }, { name: '规格', options: ['标准版', '尊享版'], selected: 0 }] },
  { id: 4, name: '女士时尚手提包', price: 329, originalPrice: 699, image: '/static/product-4.jpg', sales: 756, category: '服饰', tags: ['包邮'], specs: [{ name: '颜色', options: ['红色', '黑色', '棕色'], selected: 0 }, { name: '规格', options: ['小号', '中号', '大号'], selected: 1 }] },
  { id: 5, name: '纯棉休闲T恤', price: 89, originalPrice: 159, image: '/static/product-5.jpg', sales: 5200, category: '服饰', tags: ['包邮', '热卖'], specs: [{ name: '颜色', options: ['白色', '黑色', '灰色', '蓝色'], selected: 0 }, { name: '尺码', options: ['S', 'M', 'L', 'XL', 'XXL'], selected: 2 }] },
  { id: 6, name: '无线充电器', price: 69, originalPrice: 129, image: '/static/product-6.jpg', sales: 3100, category: '数码', tags: ['包邮'], specs: [{ name: '颜色', options: ['白色', '黑色'], selected: 0 }] }
]

// 秒杀商品
const flashSaleProducts = [
  { id: 101, name: '无线蓝牙耳机 Pro', price: 199, originalPrice: 599, image: '/static/product-1.jpg', progress: 72, stock: 28, specs: [{ name: '颜色', options: ['黑色', '白色'], selected: 0 }] },
  { id: 102, name: '运动休闲跑步鞋', price: 129, originalPrice: 399, image: '/static/product-2.jpg', progress: 85, stock: 15, specs: [{ name: '尺码', options: ['39', '40', '41', '42', '43'], selected: 3 }] },
  { id: 103, name: '智能运动手表', price: 299, originalPrice: 899, image: '/static/product-3.jpg', progress: 58, stock: 42, specs: [{ name: '颜色', options: ['黑色', '红色'], selected: 0 }] },
  { id: 104, name: '女士时尚手提包', price: 199, originalPrice: 699, image: '/static/product-4.jpg', progress: 91, stock: 9, specs: [{ name: '颜色', options: ['红色', '黑色'], selected: 0 }] }
]

// 收货地址
const addresses = [
  { id: 1, name: '张三', phone: '13812345678', province: '北京市', city: '北京市', district: '朝阳区', detail: '建国路88号SOHO现代城A座1208室', isDefault: true },
  { id: 2, name: '李四', phone: '13956781234', province: '上海市', city: '上海市', district: '浦东新区', detail: '陆家嘴金融中心16楼1602室', isDefault: false },
  { id: 3, name: '王五', phone: '18690123456', province: '广东省', city: '广州市', district: '天河区', detail: '体育西路103号维多利广场B1层', isDefault: false }
]

// 订单列表
const orders = [
  {
    id: 'JD20240614160000',
    status: 'shipping',
    statusText: '待收货',
    items: [
      { productId: 1, name: '无线蓝牙耳机 Pro', spec: '黑色 标准版', price: 299, quantity: 1, image: '/static/product-1.jpg' },
      { productId: 2, name: '运动休闲跑步鞋', spec: '白色 42码', price: 199, quantity: 1, image: '/static/product-2.jpg' }
    ],
    totalPrice: 498,
    freight: 0,
    addressId: 1,
    createTime: '2024-06-14 16:00:00',
    payMethod: '微信支付',
    logistics: {
      company: '顺丰速运',
      trackingNo: 'SF1234567890',
      timeline: [
        { time: '2024-06-15 14:32', desc: '【北京市朝阳区】快递员张师傅正在为您派送', status: 'delivering' },
        { time: '2024-06-15 08:15', desc: '【北京市转运中心】快件已到达北京转运中心', status: 'transit' },
        { time: '2024-06-14 22:40', desc: '【上海市浦东分拨中心】快件已发出，下一站北京', status: 'transit' },
        { time: '2024-06-14 18:20', desc: '【商家】商家已发货', status: 'shipped' },
        { time: '2024-06-14 16:00', desc: '【商家】订单已支付', status: 'paid' }
      ]
    }
  },
  {
    id: 'JD20240610080000',
    status: 'pending_ship',
    statusText: '待发货',
    items: [
      { productId: 3, name: '智能运动手表', spec: '红色 标准版', price: 459, quantity: 1, image: '/static/product-3.jpg' }
    ],
    totalPrice: 459,
    freight: 0,
    addressId: 1,
    createTime: '2024-06-10 08:00:00',
    payMethod: '支付宝'
  },
  {
    id: 'JD20240605090000',
    status: 'pending_pay',
    statusText: '待付款',
    items: [
      { productId: 5, name: '纯棉休闲T恤', spec: '白色 L码', price: 89, quantity: 2, image: '/static/product-5.jpg' }
    ],
    totalPrice: 178,
    freight: 0,
    addressId: 2,
    createTime: '2024-06-05 09:00:00',
    payMethod: ''
  }
]

// 优惠券
const coupons = [
  { id: 1, amount: 20, condition: '满100可用', scope: '全场通用', expireDate: '2024-07-31', status: 'available' },
  { id: 2, amount: 50, condition: '满200可用', scope: '数码专区', expireDate: '2024-08-15', status: 'available' },
  { id: 3, amount: 10, condition: '满50可用', scope: '服饰专区', expireDate: '2024-07-20', status: 'available' },
  { id: 4, amount: 30, condition: '满150可用', scope: '全场通用', expireDate: '2024-05-15', status: 'expired' },
  { id: 5, amount: 15, condition: '满80可用', scope: '食品专区', expireDate: '2024-04-30', status: 'used' }
]

// 收藏
const favorites = [
  { productId: 1, name: '无线蓝牙耳机 Pro', price: 299, originalPrice: 599, image: '/static/product-1.jpg' },
  { productId: 2, name: '运动休闲跑步鞋', price: 199, originalPrice: 399, image: '/static/product-2.jpg' },
  { productId: 3, name: '智能运动手表', price: 459, originalPrice: 899, image: '/static/product-3.jpg' },
  { productId: 4, name: '女士时尚手提包', price: 329, originalPrice: 699, image: '/static/product-4.jpg' }
]

// 分类
const categories = [
  { id: 1, name: '食品饮料', icon: '🍎', children: ['零食坚果', '饼干蛋糕', '乳制品', '饮料冲调', '生鲜水果', '方便速食', '粮油调味', '茶叶茗茶', '进口食品'] },
  { id: 2, name: '服饰鞋包', icon: '👗', children: ['男装', '女装', '童装', '运动鞋', '休闲鞋', '女包', '男包', '配饰', '内衣'] },
  { id: 3, name: '手机数码', icon: '📱', children: ['手机', '平板', '耳机', '智能手表', '充电器', '数据线', '手机壳', '存储卡', '音响'] },
  { id: 4, name: '美妆护肤', icon: '💄', children: ['面部护肤', '彩妆', '香水', '美发', '身体护理', '男士护肤', '美容工具', '防晒', '面膜'] },
  { id: 5, name: '家居家装', icon: '🏠', children: ['家纺', '灯具', '厨房用品', '收纳整理', '清洁用品', '家居装饰', '卫浴', '五金工具', '家具'] },
  { id: 6, name: '运动户外', icon: '⚽', children: ['跑步', '篮球', '瑜伽', '游泳', '骑行', '登山', '健身器材', '运动服饰', '户外装备'] },
  { id: 7, name: '母婴童装', icon: '🍼', children: ['奶粉', '纸尿裤', '婴儿服饰', '婴幼儿食品', '童鞋', '玩具', '孕产妇', '喂养用品', '洗护用品'] },
  { id: 8, name: '图书文具', icon: '📚', children: ['文学小说', '教育考试', '少儿绘本', '科技经管', '文具', '办公', '本册', '字帖', '礼品书'] }
]

module.exports = {
  products,
  flashSaleProducts,
  addresses,
  orders,
  coupons,
  favorites,
  categories
}
