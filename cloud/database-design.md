# 购物小程序 - 云数据库集合设计

## 集合列表

### 1. products（商品表）
| 字段 | 类型 | 说明 | 索引 |
|------|------|------|------|
| _id | string | 商品ID | 主键 |
| _openid | string | 商家openid | |
| name | string | 商品名称 | 全文搜索 |
| price | number | 售价 | |
| originalPrice | number | 原价 | |
| image | string | 主图URL | |
| images | array | 详情图URL列表 | |
| categoryId | string | 分类ID | 普通索引 |
| sales | number | 销量 | |
| stock | number | 库存 | |
| tags | array | 标签(包邮/热卖等) | |
| specs | array | 规格选项 | |
| description | string | 商品描述 | |
| status | string | 状态(on_sale/off_sale) | |
| createTime | date | 创建时间 | |

### 2. orders（订单表）
| 字段 | 类型 | 说明 |
|------|------|------|
| _id | string | 订单记录ID |
| _openid | string | 用户openid |
| orderId | string | 订单编号(业务ID) |
| status | string | 状态: pending_pay/pending_ship/shipping/completed/cancelled |
| statusText | string | 状态文本 |
| items | array | 商品列表[{productId,name,spec,price,quantity,image}] |
| address | object | 收货地址快照 |
| goodsTotal | number | 商品总额 |
| freight | number | 运费 |
| discount | number | 优惠金额 |
| totalPrice | number | 实付金额 |
| payMethod | string | 支付方式 |
| couponId | string | 使用的优惠券ID |
| logisticsCompany | string | 物流公司 |
| trackingNo | string | 运单号 |
| createTime | date | 下单时间 |
| payTime | date | 支付时间 |
| shipTime | date | 发货时间 |
| confirmTime | date | 确认收货时间 |
| updateTime | date | 更新时间 |

### 3. addresses（收货地址表）
| 字段 | 类型 | 说明 |
|------|------|------|
| _id | string | 地址ID |
| _openid | string | 用户openid |
| name | string | 收货人姓名 |
| phone | string | 手机号 |
| province | string | 省 |
| city | string | 市 |
| district | string | 区 |
| detail | string | 详细地址 |
| isDefault | boolean | 是否默认 |

### 4. coupons（优惠券表）
| 字段 | 类型 | 说明 |
|------|------|------|
| _id | string | 优惠券ID |
| _openid | string | 用户openid |
| amount | number | 优惠金额 |
| minAmount | number | 最低消费金额 |
| scope | string | 使用范围 |
| expireDate | string | 过期日期 |
| status | string | 状态: available/used/expired |
| usedAt | date | 使用时间 |

### 5. logistics（物流记录表）
| 字段 | 类型 | 说明 |
|------|------|------|
| _id | string | 记录ID |
| orderId | string | 关联订单编号 |
| time | date | 物流时间 |
| desc | string | 物流描述 |
| status | string | 状态 |

### 6. favorites（收藏表）
| 字段 | 类型 | 说明 |
|------|------|------|
| _id | string | 收藏ID |
| _openid | string | 用户openid |
| productId | string | 商品ID |
| createTime | date | 收藏时间 |

## 权限规则

所有集合默认权限: 仅创建者可读写
