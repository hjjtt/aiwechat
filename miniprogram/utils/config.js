const BASE_URL = 'http://localhost:9090'

// 腾讯位置服务 Key（申请：https://lbs.qq.com/dev/console/key/manage）
//
// 注意：该 Key 会随小程序包下发到客户端，本质上无法保密，因此它不放在这里入库，
// 而是留空占位。上线前在控制台做两件事替代"藏 Key"：
//   1. 开启「小程序 AppID 绑定」，只允许本项目 AppID 调用；
//   2. 设置日配额与用量告警，异常激增时能及时发现。
// 留空时逆地理编码会降级为直接显示经纬度，下单与导航不受影响。
const QQ_MAP_KEY = ''

module.exports = {
  BASE_URL,
  QQ_MAP_KEY
}
