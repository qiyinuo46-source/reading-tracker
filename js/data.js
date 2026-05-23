const LOCATIONS = [
    // ========== 中国 — 直辖市 ==========
    { id: 'beijing', name: '北京市', type: 'municipality', country: '中国', lat: 39.9042, lng: 116.4074 },
    { id: 'shanghai', name: '上海市', type: 'municipality', country: '中国', lat: 31.2304, lng: 121.4737 },
    { id: 'tianjin', name: '天津市', type: 'municipality', country: '中国', lat: 39.3434, lng: 117.3616 },
    { id: 'chongqing', name: '重庆市', type: 'municipality', country: '中国', lat: 29.4316, lng: 106.9123 },

    // ========== 中国 — 特别行政区 ==========
    { id: 'hongkong', name: '香港特别行政区', type: 'sar', country: '中国', lat: 22.3193, lng: 114.1694 },
    { id: 'macao', name: '澳门特别行政区', type: 'sar', country: '中国', lat: 22.1987, lng: 113.5439 },

    // ========== 中国 — 省 / 自治区 ==========
    { id: 'taiwan', name: '台湾省', type: 'province', country: '中国', lat: 23.6978, lng: 120.9605 },
    { id: 'jiangsu', name: '江苏省', type: 'province', country: '中国', lat: 32.8970, lng: 119.8371 },
    { id: 'zhejiang', name: '浙江省', type: 'province', country: '中国', lat: 29.1829, lng: 120.0934 },
    { id: 'guangdong', name: '广东省', type: 'province', country: '中国', lat: 23.3790, lng: 113.7633 },
    { id: 'shaanxi', name: '陕西省', type: 'province', country: '中国', lat: 35.1917, lng: 108.8701 },
    { id: 'xinjiang', name: '新疆维吾尔自治区', type: 'province', country: '中国', lat: 41.1129, lng: 85.2401 },
    { id: 'fujian', name: '福建省', type: 'province', country: '中国', lat: 25.9034, lng: 118.0860 },
    { id: 'shandong', name: '山东省', type: 'province', country: '中国', lat: 36.3427, lng: 118.1498 },
    { id: 'sichuan', name: '四川省', type: 'province', country: '中国', lat: 30.6512, lng: 103.8263 },
    { id: 'hubei', name: '湖北省', type: 'province', country: '中国', lat: 30.9756, lng: 112.2707 },
    { id: 'henan', name: '河南省', type: 'province', country: '中国', lat: 33.8820, lng: 113.6140 },
    { id: 'hunan', name: '湖南省', type: 'province', country: '中国', lat: 27.6098, lng: 111.7089 },
    { id: 'yunnan', name: '云南省', type: 'province', country: '中国', lat: 24.9748, lng: 101.4870 },
    { id: 'heilongjiang', name: '黑龙江省', type: 'province', country: '中国', lat: 47.8616, lng: 127.7615 },
    { id: 'hebei', name: '河北省', type: 'province', country: '中国', lat: 38.4615, lng: 115.6750 },
    { id: 'shanxi', name: '山西省', type: 'province', country: '中国', lat: 37.5170, lng: 112.0366 },
    { id: 'liaoning', name: '辽宁省', type: 'province', country: '中国', lat: 41.2950, lng: 122.6085 },
    { id: 'jilin', name: '吉林省', type: 'province', country: '中国', lat: 43.6663, lng: 126.1923 },
    { id: 'anhui', name: '安徽省', type: 'province', country: '中国', lat: 31.8257, lng: 117.2264 },
    { id: 'jiangxi', name: '江西省', type: 'province', country: '中国', lat: 27.6140, lng: 115.7221 },
    { id: 'guangxi', name: '广西壮族自治区', type: 'province', country: '中国', lat: 23.6426, lng: 108.2812 },
    { id: 'hainan', name: '海南省', type: 'province', country: '中国', lat: 19.1957, lng: 109.7453 },
    { id: 'guizhou', name: '贵州省', type: 'province', country: '中国', lat: 26.8147, lng: 106.8750 },
    { id: 'gansu', name: '甘肃省', type: 'province', country: '中国', lat: 37.2719, lng: 104.1262 },
    { id: 'qinghai', name: '青海省', type: 'province', country: '中国', lat: 35.4190, lng: 96.0590 },
    { id: 'neimenggu', name: '内蒙古自治区', type: 'province', country: '中国', lat: 44.0910, lng: 114.1320 },
    { id: 'xizang', name: '西藏自治区', type: 'province', country: '中国', lat: 31.6930, lng: 88.2930 },
    { id: 'ningxia', name: '宁夏回族自治区', type: 'province', country: '中国', lat: 37.2692, lng: 106.1655 },

    // ========== 世界国家 ==========
    { id: 'china', name: '中国', type: 'country', country: '中国', lat: 35.8617, lng: 104.1954 },
    { id: 'uk', name: '英国', type: 'country', country: '英国', lat: 55.3781, lng: -3.4360 },
    { id: 'france', name: '法国', type: 'country', country: '法国', lat: 46.2276, lng: 2.2137 },
    { id: 'russia', name: '俄罗斯', type: 'country', country: '俄罗斯', lat: 61.5240, lng: 105.3188 },
    { id: 'usa', name: '美国', type: 'country', country: '美国', lat: 37.0902, lng: -95.7129 },
    { id: 'japan', name: '日本', type: 'country', country: '日本', lat: 36.2048, lng: 138.2529 },
    { id: 'germany', name: '德国', type: 'country', country: '德国', lat: 51.1657, lng: 10.4515 },
    { id: 'italy', name: '意大利', type: 'country', country: '意大利', lat: 41.8719, lng: 12.5674 },
    { id: 'spain', name: '西班牙', type: 'country', country: '西班牙', lat: 40.4637, lng: -3.7492 },
    { id: 'portugal', name: '葡萄牙', type: 'country', country: '葡萄牙', lat: 39.3999, lng: -8.2245 },
    { id: 'netherlands', name: '荷兰', type: 'country', country: '荷兰', lat: 52.1326, lng: 5.2913 },
    { id: 'belgium', name: '比利时', type: 'country', country: '比利时', lat: 50.5039, lng: 4.4699 },
    { id: 'switzerland', name: '瑞士', type: 'country', country: '瑞士', lat: 46.8182, lng: 8.2275 },
    { id: 'austria', name: '奥地利', type: 'country', country: '奥地利', lat: 47.2000, lng: 13.1000 },
    { id: 'sweden', name: '瑞典', type: 'country', country: '瑞典', lat: 60.1282, lng: 18.6435 },
    { id: 'norway', name: '挪威', type: 'country', country: '挪威', lat: 60.4720, lng: 8.4689 },
    { id: 'denmark', name: '丹麦', type: 'country', country: '丹麦', lat: 56.2639, lng: 9.5018 },
    { id: 'finland', name: '芬兰', type: 'country', country: '芬兰', lat: 61.9241, lng: 25.7482 },
    { id: 'iceland', name: '冰岛', type: 'country', country: '冰岛', lat: 64.9631, lng: -19.0208 },
    { id: 'ireland', name: '爱尔兰', type: 'country', country: '爱尔兰', lat: 53.4129, lng: -8.2439 },
    { id: 'poland', name: '波兰', type: 'country', country: '波兰', lat: 51.9194, lng: 19.1451 },
    { id: 'czech', name: '捷克', type: 'country', country: '捷克', lat: 49.8175, lng: 15.4730 },
    { id: 'hungary', name: '匈牙利', type: 'country', country: '匈牙利', lat: 47.1625, lng: 19.5033 },
    { id: 'romania', name: '罗马尼亚', type: 'country', country: '罗马尼亚', lat: 45.9432, lng: 24.9668 },
    { id: 'bulgaria', name: '保加利亚', type: 'country', country: '保加利亚', lat: 42.7339, lng: 25.4858 },
    { id: 'greece', name: '希腊', type: 'country', country: '希腊', lat: 39.0742, lng: 21.8243 },
    { id: 'turkey', name: '土耳其', type: 'country', country: '土耳其', lat: 38.9637, lng: 35.2433 },
    { id: 'ukraine', name: '乌克兰', type: 'country', country: '乌克兰', lat: 48.3794, lng: 31.1656 },
    { id: 'canada', name: '加拿大', type: 'country', country: '加拿大', lat: 56.1304, lng: -106.3468 },
    { id: 'mexico', name: '墨西哥', type: 'country', country: '墨西哥', lat: 23.6345, lng: -102.5528 },
    { id: 'brazil', name: '巴西', type: 'country', country: '巴西', lat: -14.2350, lng: -51.9253 },
    { id: 'argentina', name: '阿根廷', type: 'country', country: '阿根廷', lat: -38.4161, lng: -63.6167 },
    { id: 'chile', name: '智利', type: 'country', country: '智利', lat: -35.6751, lng: -71.5429 },
    { id: 'peru', name: '秘鲁', type: 'country', country: '秘鲁', lat: -9.1899, lng: -75.0152 },
    { id: 'colombia', name: '哥伦比亚', type: 'country', country: '哥伦比亚', lat: 4.5709, lng: -74.2973 },
    { id: 'india', name: '印度', type: 'country', country: '印度', lat: 20.5937, lng: 78.9629 },
    { id: 'pakistan', name: '巴基斯坦', type: 'country', country: '巴基斯坦', lat: 30.3753, lng: 69.3451 },
    { id: 'bangladesh', name: '孟加拉国', type: 'country', country: '孟加拉国', lat: 23.6850, lng: 90.3563 },
    { id: 'nepal', name: '尼泊尔', type: 'country', country: '尼泊尔', lat: 28.3949, lng: 84.1240 },
    { id: 'srilanka', name: '斯里兰卡', type: 'country', country: '斯里兰卡', lat: 7.8731, lng: 80.7718 },
    { id: 'afghanistan', name: '阿富汗', type: 'country', country: '阿富汗', lat: 33.9399, lng: 67.7099 },
    { id: 'iran', name: '伊朗', type: 'country', country: '伊朗', lat: 32.4279, lng: 53.6880 },
    { id: 'iraq', name: '伊拉克', type: 'country', country: '伊拉克', lat: 33.2232, lng: 43.6793 },
    { id: 'saudi', name: '沙特阿拉伯', type: 'country', country: '沙特阿拉伯', lat: 23.8859, lng: 45.0792 },
    { id: 'uae', name: '阿联酋', type: 'country', country: '阿联酋', lat: 23.4241, lng: 53.8478 },
    { id: 'israel', name: '以色列', type: 'country', country: '以色列', lat: 31.0461, lng: 34.8516 },
    { id: 'egypt', name: '埃及', type: 'country', country: '埃及', lat: 26.8206, lng: 30.8025 },
    { id: 'southafrica', name: '南非', type: 'country', country: '南非', lat: -30.5595, lng: 22.9375 },
    { id: 'nigeria', name: '尼日利亚', type: 'country', country: '尼日利亚', lat: 9.0820, lng: 8.6753 },
    { id: 'kenya', name: '肯尼亚', type: 'country', country: '肯尼亚', lat: -0.0236, lng: 37.9062 },
    { id: 'morocco', name: '摩洛哥', type: 'country', country: '摩洛哥', lat: 31.7917, lng: -7.0926 },
    { id: 'korea-south', name: '韩国', type: 'country', country: '韩国', lat: 35.9078, lng: 127.7669 },
    { id: 'korea-north', name: '朝鲜', type: 'country', country: '朝鲜', lat: 40.3399, lng: 127.5101 },
    { id: 'mongolia', name: '蒙古', type: 'country', country: '蒙古', lat: 46.8625, lng: 103.8467 },
    { id: 'kazakhstan', name: '哈萨克斯坦', type: 'country', country: '哈萨克斯坦', lat: 48.0196, lng: 68.3977 },
    { id: 'australia', name: '澳大利亚', type: 'country', country: '澳大利亚', lat: -25.2744, lng: 133.7751 },
    { id: 'newzealand', name: '新西兰', type: 'country', country: '新西兰', lat: -40.9006, lng: 174.8859 },
    { id: 'cuba', name: '古巴', type: 'country', country: '古巴', lat: 21.5218, lng: -77.7812 },
    { id: 'jamaica', name: '牙买加', type: 'country', country: '牙买加', lat: 18.1096, lng: -77.2975 },
    { id: 'vietnam', name: '越南', type: 'country', country: '越南', lat: 14.0583, lng: 108.2772 },
    { id: 'thailand', name: '泰国', type: 'country', country: '泰国', lat: 15.8700, lng: 100.9925 },
    { id: 'indonesia', name: '印度尼西亚', type: 'country', country: '印度尼西亚', lat: -0.7893, lng: 113.9213 },
    { id: 'philippines', name: '菲律宾', type: 'country', country: '菲律宾', lat: 12.8797, lng: 121.7740 },
    { id: 'malaysia', name: '马来西亚', type: 'country', country: '马来西亚', lat: 4.2105, lng: 101.9758 },
    { id: 'singapore', name: '新加坡', type: 'country', country: '新加坡', lat: 1.3521, lng: 103.8198 },
    { id: 'myanmar', name: '缅甸', type: 'country', country: '缅甸', lat: 21.9162, lng: 95.9560 },
    { id: 'cambodia', name: '柬埔寨', type: 'country', country: '柬埔寨', lat: 12.5657, lng: 104.9910 },
    { id: 'laos', name: '老挝', type: 'country', country: '老挝', lat: 19.8563, lng: 102.4955 },
    { id: 'latam', name: '拉丁美洲', type: 'country', country: '拉丁美洲', lat: -8.7832, lng: -55.4915 },
    { id: 'syria', name: '叙利亚', type: 'country', country: '叙利亚', lat: 34.8021, lng: 38.9968 },
    { id: 'lebanon', name: '黎巴嫩', type: 'country', country: '黎巴嫩', lat: 33.8547, lng: 35.8623 },
    { id: 'jordan', name: '约旦', type: 'country', country: '约旦', lat: 30.5852, lng: 36.2384 },
    { id: 'algeria', name: '阿尔及利亚', type: 'country', country: '阿尔及利亚', lat: 28.0339, lng: 1.6596 },
    { id: 'ethiopia', name: '埃塞俄比亚', type: 'country', country: '埃塞俄比亚', lat: 9.1450, lng: 40.4897 },
    { id: 'ghana', name: '加纳', type: 'country', country: '加纳', lat: 7.9465, lng: -1.0232 },
    { id: 'senegal', name: '塞内加尔', type: 'country', country: '塞内加尔', lat: 14.4974, lng: -14.4524 },

    // ========== 世界城市 ==========
    { id: 'london', name: '伦敦', type: 'city', country: '英国', lat: 51.5074, lng: -0.1278 },
    { id: 'paris', name: '巴黎', type: 'city', country: '法国', lat: 48.8566, lng: 2.3522 },
    { id: 'stpetersburg', name: '圣彼得堡', type: 'city', country: '俄罗斯', lat: 59.9343, lng: 30.3351 },
    { id: 'moscow', name: '莫斯科', type: 'city', country: '俄罗斯', lat: 55.7558, lng: 37.6173 },
    { id: 'newyork', name: '纽约', type: 'city', country: '美国', lat: 40.7128, lng: -74.0060 },
    { id: 'tokyo', name: '东京', type: 'city', country: '日本', lat: 35.6762, lng: 139.6503 },
    { id: 'kyoto', name: '京都', type: 'city', country: '日本', lat: 35.0116, lng: 135.7681 },
    { id: 'izu', name: '伊豆', type: 'city', country: '日本', lat: 34.9000, lng: 138.9333 },
    { id: 'seoul', name: '首尔', type: 'city', country: '韩国', lat: 37.5665, lng: 126.9780 },
    { id: 'sokcho', name: '束草', type: 'city', country: '韩国', lat: 38.2070, lng: 128.5918 }
];

const LIBRARY_BOOKS = [
    // ========== 中国 — 上海市 ==========
    { id: 'b001', title: '繁花', author: '金宇澄', locationId: 'shanghai', locationName: '上海市', cover: '', description: '描写上海市民生活变迁的长篇小说，获第九届茅盾文学奖', rating: 4.6 },
    { id: 'b002', title: '长恨歌', author: '王安忆', locationId: 'shanghai', locationName: '上海市', cover: '', description: '以上海小姐王琦瑶的一生展现上海几十年的时代变迁', rating: 4.5 },
    { id: 'b003', title: '倾城之恋', author: '张爱玲', locationId: 'shanghai', locationName: '上海市', cover: '', description: '一段发生在上海与香港的爱情故事', rating: 4.3 },
    { id: 'b004', title: '半生缘', author: '张爱玲', locationId: 'shanghai', locationName: '上海市', cover: '', description: '讲述上海都市中男女的爱情与命运', rating: 4.4 },
    { id: 'b005', title: '子夜', author: '茅盾', locationId: 'shanghai', locationName: '上海市', cover: '', description: '中国现代文学经典，描绘三十年代上海民族工业的挣扎', rating: 4.5 },
    { id: 'b006', title: '围城', author: '钱钟书', locationId: 'shanghai', locationName: '上海市', cover: '', description: '中国现代文学经典讽刺小说', rating: 4.7 },

    // ========== 中国 — 北京市 ==========
    { id: 'b007', title: '骆驼祥子', author: '老舍', locationId: 'beijing', locationName: '北京市', cover: '', description: '描述旧北京一个人力车夫的悲惨命运', rating: 4.5 },
    { id: 'b008', title: '四世同堂', author: '老舍', locationId: 'beijing', locationName: '北京市', cover: '', description: '反映抗日战争时期北平市民的生活', rating: 4.7 },
    { id: 'b009', title: '茶馆', author: '老舍', locationId: 'beijing', locationName: '北京市', cover: '', description: '老舍经典话剧作品', rating: 4.6 },

    // ========== 中国 — 广东省 ==========
    { id: 'b010', title: '三家巷', author: '欧阳山', locationId: 'guangdong', locationName: '广东省', sublocation: '广州', cover: '', description: '以广州三家巷为背景，展现大革命时期的社会风貌', rating: 4.4 },
    { id: 'b011', title: '雅马哈鱼档', author: '章以武', locationId: 'guangdong', locationName: '广东省', sublocation: '广州', cover: '', description: '改革开放初期广州个体户的鲜活写照', rating: 4.2 },

    // ========== 中国 — 浙江省 ==========
    { id: 'b012', title: '茶人三部曲', author: '王旭烽', locationId: 'zhejiang', locationName: '浙江省', sublocation: '杭州', cover: '', description: '以杭州茶文化为背景，讲述茶人世家的百年沧桑，获茅盾文学奖', rating: 4.7 },

    // ========== 中国 — 江苏省 ==========
    { id: 'b013', title: '红楼梦', author: '曹雪芹', locationId: 'jiangsu', locationName: '江苏省', sublocation: '南京', cover: '', description: '中国古典四大名著之一，中国封建社会的百科全书', rating: 4.9 },
    { id: 'b014', title: '儒林外史', author: '吴敬梓', locationId: 'jiangsu', locationName: '江苏省', sublocation: '南京', cover: '', description: '中国古代讽刺文学的巅峰之作', rating: 4.7 },
    { id: 'b015', title: '推拿', author: '毕飞宇', locationId: 'jiangsu', locationName: '江苏省', sublocation: '南京', cover: '', description: '描写南京一家盲人推拿中心的故事，获茅盾文学奖', rating: 4.5 },

    // ========== 中国 — 陕西省 ==========
    { id: 'b016', title: '白鹿原', author: '陈忠实', locationId: 'shaanxi', locationName: '陕西省', sublocation: '西安', cover: '', description: '渭河平原五十年变迁的雄奇史诗，获茅盾文学奖', rating: 4.8 },
    { id: 'b017', title: '平凡的世界', author: '路遥', locationId: 'shaanxi', locationName: '陕西省', sublocation: '西安', cover: '', description: '中国当代文学经典，展现普通人在大时代中的奋斗', rating: 4.8 },
    { id: 'b018', title: '秦腔', author: '贾平凹', locationId: 'shaanxi', locationName: '陕西省', sublocation: '西安', cover: '', description: '以秦腔为线索描写陕南农村的变迁，获茅盾文学奖', rating: 4.6 },

    // ========== 中国 — 重庆市 ==========
    { id: 'b019', title: '红岩', author: '罗广斌、杨益言', locationId: 'chongqing', locationName: '重庆市', cover: '', description: '以重庆渣滓洞监狱为背景的革命经典小说', rating: 4.5 },

    // ========== 中国 — 新疆 ==========
    { id: 'b020', title: '我的阿勒泰', author: '李娟', locationId: 'xinjiang', locationName: '新疆维吾尔自治区', sublocation: '阿勒泰地区', cover: '', description: '记录新疆阿勒泰地区游牧生活的散文集', rating: 4.6 },

    // ========== 中国 — 全国范围 ==========
    { id: 'b021', title: '三国演义', author: '罗贯中', locationId: 'china', locationName: '中国', cover: '', description: '中国古典四大名著之一', rating: 4.8 },
    { id: 'b022', title: '水浒传', author: '施耐庵', locationId: 'china', locationName: '中国', cover: '', description: '中国古典四大名著之一', rating: 4.7 },
    { id: 'b023', title: '西游记', author: '吴承恩', locationId: 'china', locationName: '中国', cover: '', description: '中国古典四大名著之一', rating: 4.8 },
    { id: 'b024', title: '活着', author: '余华', locationId: 'china', locationName: '中国', cover: '', description: '中国当代文学经典，讲述普通人在苦难中的坚韧', rating: 4.8 },
    { id: 'b025', title: '三体', author: '刘慈欣', locationId: 'china', locationName: '中国', cover: '', description: '中国科幻文学的里程碑之作', rating: 4.9 },

    // ========== 英国 ==========
    { id: 'b026', title: '雾都孤儿', author: '查尔斯·狄更斯', locationId: 'london', locationName: '伦敦', cover: '', description: '狄更斯经典作品，描绘19世纪伦敦底层孤儿的生活', rating: 4.6 },
    { id: 'b027', title: '达洛维夫人', author: '弗吉尼亚·伍尔夫', locationId: 'london', locationName: '伦敦', cover: '', description: '意识流小说经典，记录达洛维夫人一天中筹备晚宴的思绪', rating: 4.3 },
    { id: 'b028', title: '一九八四', author: '乔治·奥威尔', locationId: 'london', locationName: '伦敦', cover: '', description: '反乌托邦文学经典，对极权主义的深刻警示', rating: 4.8 },
    { id: 'b029', title: '傲慢与偏见', author: '简·奥斯汀', locationId: 'uk', locationName: '英国', cover: '', description: '英国文学史上最受欢迎的小说之一', rating: 4.7 },
    { id: 'b030', title: '简·爱', author: '夏洛蒂·勃朗特', locationId: 'uk', locationName: '英国', cover: '', description: '女性独立意识的文学里程碑', rating: 4.5 },
    { id: 'b031', title: '月亮与六便士', author: '毛姆', locationId: 'uk', locationName: '英国', cover: '', description: '以高更为原型，探讨艺术理想与现实生活的冲突', rating: 4.6 },

    // ========== 法国 ==========
    { id: 'b032', title: '悲惨世界', author: '维克多·雨果', locationId: 'paris', locationName: '巴黎', cover: '', description: '法国文学史上最伟大的小说之一，一部关于救赎的史诗', rating: 4.8 },
    { id: 'b033', title: '巴黎圣母院', author: '维克多·雨果', locationId: 'paris', locationName: '巴黎', cover: '', description: '浪漫主义文学代表作，以巴黎圣母院为中心展开的悲剧故事', rating: 4.7 },
    { id: 'b034', title: '追忆似水年华', author: '马塞尔·普鲁斯特', locationId: 'paris', locationName: '巴黎', cover: '', description: '意识流文学巅峰，对时间与记忆的深刻探索', rating: 4.8 },
    { id: 'b035', title: '红与黑', author: '司汤达', locationId: 'france', locationName: '法国', cover: '', description: '法国现实主义文学经典，于连的野心与悲剧', rating: 4.7 },
    { id: 'b036', title: '茶花女', author: '小仲马', locationId: 'france', locationName: '法国', cover: '', description: '法国浪漫主义文学经典爱情悲剧', rating: 4.6 },
    { id: 'b037', title: '局外人', author: '阿尔贝·加缪', locationId: 'france', locationName: '法国', cover: '', description: '存在主义文学经典，对现代人精神困境的深刻描绘', rating: 4.7 },

    // ========== 俄罗斯 ==========
    { id: 'b038', title: '罪与罚', author: '陀思妥耶夫斯基', locationId: 'stpetersburg', locationName: '圣彼得堡', cover: '', description: '俄国文学经典，对犯罪心理和人性的深度剖析', rating: 4.8 },
    { id: 'b039', title: '叶甫盖尼·奥涅金', author: '普希金', locationId: 'stpetersburg', locationName: '圣彼得堡', cover: '', description: '俄罗斯第一部现实主义诗体小说，「多余人」形象的经典', rating: 4.5 },
    { id: 'b040', title: '大师与玛格丽特', author: '布尔加科夫', locationId: 'moscow', locationName: '莫斯科', cover: '', description: '魔幻现实主义先驱，以莫斯科为舞台的讽刺杰作', rating: 4.7 },
    { id: 'b041', title: '安娜·卡列尼娜', author: '列夫·托尔斯泰', locationId: 'russia', locationName: '俄罗斯', cover: '', description: '探讨爱情、婚姻与社会道德的经典巨著', rating: 4.8 },
    { id: 'b042', title: '战争与和平', author: '列夫·托尔斯泰', locationId: 'russia', locationName: '俄罗斯', cover: '', description: '俄罗斯文学的巅峰之作，史诗般的宏篇巨制', rating: 4.9 },
    { id: 'b043', title: '静静的顿河', author: '肖洛霍夫', locationId: 'russia', locationName: '俄罗斯', cover: '', description: '诺贝尔文学奖获奖作品，哥萨克人的史诗', rating: 4.7 },

    // ========== 美国 ==========
    { id: 'b044', title: '了不起的盖茨比', author: 'F.S.菲茨杰拉德', locationId: 'newyork', locationName: '纽约', cover: '', description: '描绘1920年代「爵士时代」美国梦的兴衰', rating: 4.6 },
    { id: 'b045', title: '麦田里的守望者', author: 'J.D.塞林格', locationId: 'newyork', locationName: '纽约', cover: '', description: '美国青春文学经典，对成人世界虚伪的批判', rating: 4.3 },
    { id: 'b046', title: '愤怒的葡萄', author: '约翰·斯坦贝克', locationId: 'usa', locationName: '美国', cover: '', description: '诺贝尔文学奖获奖作品，大萧条时期农民的苦难与尊严', rating: 4.6 },
    { id: 'b047', title: '喧哗与骚动', author: '威廉·福克纳', locationId: 'usa', locationName: '美国', cover: '', description: '意识流小说经典，美国南方没落家族的悲歌', rating: 4.5 },
    { id: 'b048', title: '在路上', author: '杰克·凯鲁亚克', locationId: 'usa', locationName: '美国', cover: '', description: '"垮掉的一代"代表作，对自由与反叛的颂歌', rating: 4.4 },
    { id: 'b049', title: '杀死一只知更鸟', author: '哈珀·李', locationId: 'usa', locationName: '美国', cover: '', description: '关于种族歧视与正义的经典成长小说', rating: 4.7 },
    { id: 'b050', title: '老人与海', author: '海明威', locationId: 'usa', locationName: '美国', cover: '', description: '诺贝尔文学奖获奖作品，人类不屈意志的赞歌', rating: 4.7 },

    // ========== 日本 ==========
    { id: 'b051', title: '挪威的森林', author: '村上春树', locationId: 'tokyo', locationName: '东京', cover: '', description: '关于青春、爱情与失去的日本文学经典', rating: 4.2 },
    { id: 'b052', title: '人间失格', author: '太宰治', locationId: 'tokyo', locationName: '东京', cover: '', description: '日本「无赖派」文学代表作，对人性阴暗面的赤裸剖白', rating: 4.5 },
    { id: 'b053', title: '雪国', author: '川端康成', locationId: 'japan', locationName: '日本', cover: '', description: '诺贝尔文学奖获奖作品，描绘日本的雪国风光与虚无之美', rating: 4.5 },
    { id: 'b054', title: '金阁寺', author: '三岛由纪夫', locationId: 'japan', locationName: '日本', cover: '', description: '以金阁寺烧毁事件为蓝本，探讨美与毁灭', rating: 4.4 },
    { id: 'b055', title: '伊豆的舞女', author: '川端康成', locationId: 'japan', locationName: '日本', cover: '', description: '川端康成早期代表作，纯美而哀伤的青春故事', rating: 4.3 },
    { id: 'b056', title: '源氏物语', author: '紫式部', locationId: 'japan', locationName: '日本', cover: '', description: '世界上最早的长篇小说之一，日本古典文学巅峰', rating: 4.6 },

    // ========== 德国 ==========
    { id: 'b057', title: '西线无战事', author: '埃里希·马里亚·雷马克', locationId: 'germany', locationName: '德国', cover: '', description: '反战文学经典，以一战德军士兵视角展现战争残酷', rating: 4.7 },
    { id: 'b058', title: '朗读者', author: '本哈德·施林克', locationId: 'germany', locationName: '德国', cover: '', description: '关于罪责、羞耻与爱情的深刻思考', rating: 4.5 },
    { id: 'b059', title: '荒原狼', author: '赫尔曼·黑塞', locationId: 'germany', locationName: '德国', cover: '', description: '诺贝尔文学奖获奖作品，现代人精神危机的经典写照', rating: 4.6 },
    { id: 'b060', title: '浮士德', author: '歌德', locationId: 'germany', locationName: '德国', cover: '', description: '德国文学最伟大的作品之一', rating: 4.7 },

    // ========== 意大利 ==========
    { id: 'b061', title: '约婚夫妇', author: '亚历山德罗·曼佐尼', locationId: 'italy', locationName: '意大利', cover: '', description: '意大利文学经典，以17世纪米兰为背景的历史小说', rating: 4.3 },
    { id: 'b062', title: '玫瑰的名字', author: '翁贝托·埃科', locationId: 'italy', locationName: '意大利', cover: '', description: '中世纪修道院中的悬疑与知识迷宫', rating: 4.6 },
    { id: 'b063', title: '那不勒斯四部曲', author: '埃莱娜·费兰特', locationId: 'italy', locationName: '意大利', cover: '', description: '两个女人跨越六十年的友谊与命运史诗', rating: 4.8 },
    { id: 'b064', title: '神曲', author: '但丁', locationId: 'italy', locationName: '意大利', cover: '', description: '意大利文学的不朽史诗，西方文学的基石', rating: 4.8 },

    // ========== 拉丁美洲 ==========
    { id: 'b065', title: '百年孤独', author: '加夫列尔·加西亚·马尔克斯', locationId: 'latam', locationName: '拉丁美洲', cover: '', description: '魔幻现实主义巅峰之作，布恩迪亚家族七代人的传奇', rating: 4.9 },
    { id: 'b066', title: '城市与狗', author: '马里奥·巴尔加斯·略萨', locationId: 'latam', locationName: '拉丁美洲', cover: '', description: '结构现实主义经典，以军校为舞台的权力与暴力批判', rating: 4.4 },
    { id: 'b067', title: '佩德罗·巴拉莫', author: '胡安·鲁尔福', locationId: 'latam', locationName: '拉丁美洲', cover: '', description: '魔幻现实主义开山之作，亡魂絮语的墨西哥乡村', rating: 4.6 },

    // ========== 阿富汗 ==========
    { id: 'b068', title: '陌生的阿富汗：一个女人的独行漫记', author: '班卓', locationId: 'afghanistan', locationName: '阿富汗', cover: '', description: '一位中国女性在阿富汗的独自旅行记录，展现真实的阿富汗', rating: 4.4 },

    // ========== 丹麦 ==========
    { id: 'b069', title: '丹麦一年', author: '海伦·拉塞尔', locationId: 'denmark', locationName: '丹麦', cover: '', description: '一位英国记者在丹麦的生活观察，探索北欧幸福密码', rating: 4.2 },

    // ========== 其他国家经典 ==========
    { id: 'b070', title: '一千零一夜', author: '民间故事', locationId: 'egypt', locationName: '埃及', cover: '', description: '阿拉伯文学的瑰宝', rating: 4.7 },
    { id: 'b071', title: '流动的盛宴', author: '海明威', locationId: 'paris', locationName: '巴黎', cover: '', description: '海明威回忆1920年代在巴黎的年轻岁月', rating: 4.6 },
    { id: 'b072', title: '十日谈', author: '薄伽丘', locationId: 'italy', locationName: '意大利', cover: '', description: '文艺复兴时期意大利文学代表作', rating: 4.3 },
    { id: 'b073', title: '少年维特之烦恼', author: '歌德', locationId: 'germany', locationName: '德国', cover: '', description: '德国文学经典，浪漫主义代表作', rating: 4.4 },

    // ========== 中国 — 新增各省书籍（来自 booksData） ==========
    { id: 'b074', title: '白洋淀纪事', author: '孙犁', locationId: 'hebei', locationName: '河北省', cover: '', description: '以白洋淀为背景的短篇小说集，展现河北水乡的风土人情', rating: 4.3 },
    { id: 'b075', title: '小二黑结婚', author: '赵树理', locationId: 'shanxi', locationName: '山西省', cover: '', description: '山药蛋派代表作，描写解放区农村青年争取婚姻自由的故事', rating: 4.2 },
    { id: 'b076', title: '茫茫的草原', author: '玛拉沁夫', locationId: 'neimenggu', locationName: '内蒙古自治区', cover: '', description: '蒙古族作家描绘内蒙古草原壮丽风光与牧民生活的长篇小说', rating: 4.3 },
    { id: 'b077', title: '天津闲人', author: '林希', locationId: 'tianjin', locationName: '天津市', cover: '', description: '以天津为背景，描绘市井百态与时代变迁', rating: 4.2 },
    { id: 'b078', title: '迷人的海', author: '邓刚', locationId: 'liaoning', locationName: '辽宁省', cover: '', description: '以大连海域为背景，讲述两代海碰子的故事', rating: 4.3 },
    { id: 'b079', title: '春香', author: '金仁顺', locationId: 'jilin', locationName: '吉林省', cover: '', description: '朝鲜族作家以延边为背景的动人故事', rating: 4.2 },
    { id: 'b080', title: '呼兰河传', author: '萧红', locationId: 'heilongjiang', locationName: '黑龙江省', cover: '', description: '萧红最具代表性的作品，以童年视角描绘东北小城呼兰的风土人情', rating: 4.7 },
    { id: 'b081', title: '应物兄', author: '李洱', locationId: 'henan', locationName: '河南省', cover: '', description: '获第十届茅盾文学奖，以知识分子的视角描绘当代中国的精神图景', rating: 4.5 },
    { id: 'b082', title: '烦恼人生', author: '池莉', locationId: 'hubei', locationName: '湖北省', cover: '', description: '新写实主义代表作，记录武汉普通工人一天的生活', rating: 4.4 },
    { id: 'b083', title: '边城', author: '沈从文', locationId: 'hunan', locationName: '湖南省', cover: '', description: '中国现代文学经典，以湘西小镇茶峒为背景的纯美爱情故事', rating: 4.8 },
    { id: 'b084', title: '台北人', author: '白先勇', locationId: 'taiwan', locationName: '台湾省', cover: '', description: '由十四篇短篇小说组成，描绘从大陆流亡到台湾的各色人物', rating: 4.7 },
    { id: 'b085', title: '羊道三部曲', author: '李娟', locationId: 'xinjiang', locationName: '新疆维吾尔自治区', cover: '', description: '记录新疆哈萨克牧民的游牧生活，文笔清新自然', rating: 4.6 },
    { id: 'b086', title: '木垒河', author: '', locationId: 'xinjiang', locationName: '新疆维吾尔自治区', cover: '', description: '以新疆木垒地区为背景的乡土文学作品', rating: 4.1 },
    { id: 'b087', title: '虚士', author: '', locationId: 'xinjiang', locationName: '新疆维吾尔自治区', cover: '', description: '描绘新疆大地上人与自然的故事', rating: 4.0 },
    { id: 'b088', title: '本巴', author: '', locationId: 'xinjiang', locationName: '新疆维吾尔自治区', cover: '', description: '以新疆为背景的长篇小说', rating: 4.0 },
    { id: 'b089', title: '死水微澜', author: '李劼人', locationId: 'sichuan', locationName: '四川省', cover: '', description: '以成都为背景，描绘清末四川社会风貌的经典之作', rating: 4.6 },
    { id: 'b090', title: '家', author: '巴金', locationId: 'sichuan', locationName: '四川省', cover: '', description: '激流三部曲之首，以成都高家为背景控诉封建家族制度', rating: 4.8 },
    { id: 'b091', title: '尘埃落定', author: '阿来', locationId: 'sichuan', locationName: '四川省', cover: '', description: '获茅盾文学奖，以藏族土司制度为背景的史诗巨作', rating: 4.7 },
    { id: 'b092', title: '夜谭十记', author: '马识途', locationId: 'sichuan', locationName: '四川省', cover: '', description: '以四川为背景的短篇小说集，其中《盗官记》被改编为电影《让子弹飞》', rating: 4.5 },
    { id: 'b093', title: '大波', author: '李劼人', locationId: 'sichuan', locationName: '四川省', cover: '', description: '以四川保路运动为背景的历史小说', rating: 4.4 },
    { id: 'b094', title: '在其香居茶馆里', author: '沙汀', locationId: 'sichuan', locationName: '四川省', cover: '', description: '以四川乡镇茶馆为舞台的讽刺短篇小说', rating: 4.3 },
    { id: 'b095', title: '创业史', author: '柳青', locationId: 'shaanxi', locationName: '陕西省', cover: '', description: '描绘陕西农村社会主义改造的史诗性作品', rating: 4.4 },
    { id: 'b096', title: '主角', author: '陈彦', locationId: 'shaanxi', locationName: '陕西省', cover: '', description: '获茅盾文学奖，讲述秦腔名伶的沉浮人生', rating: 4.7 },
    { id: 'b097', title: '红高粱家族', author: '莫言', locationId: 'shandong', locationName: '山东省', cover: '', description: '诺贝尔文学奖得主莫言代表作，以高密东北乡为背景的壮丽史诗', rating: 4.7 },
    { id: 'b098', title: '呐喊', author: '鲁迅', locationId: 'zhejiang', locationName: '浙江省', cover: '', description: '鲁迅第一部短篇小说集，中国现代文学的奠基之作', rating: 4.9 },
    { id: 'b099', title: '荷花淀', author: '孙犁', locationId: 'hebei', locationName: '河北省', cover: '', description: '孙犁代表作，以白洋淀为背景描写抗战时期的诗意篇章', rating: 4.4 },
    { id: 'b100', title: '大淖记事', author: '汪曾祺', locationId: 'jiangsu', locationName: '江苏省', cover: '', description: '汪曾祺经典短篇小说，描绘江苏水乡的风土人情', rating: 4.5 },
    { id: 'b101', title: '一句顶一万句', author: '刘震云', locationId: 'henan', locationName: '河南省', cover: '', description: '获茅盾文学奖，以河南延津为背景探讨中国人的沟通与孤独', rating: 4.7 },
    { id: 'b102', title: '上海文学地图', author: '', locationId: 'shanghai', locationName: '上海市', cover: '', description: '以上海各个地标为线索，梳理上海文学的发展脉络', rating: 4.1 },
    { id: 'b103', title: '海上花列传', author: '韩邦庆', locationId: 'shanghai', locationName: '上海市', cover: '', description: '中国第一部方言小说，以吴语写就的上海妓院生活画卷', rating: 4.5 },
    { id: 'b104', title: '看上去很美', author: '王朔', locationId: 'beijing', locationName: '北京市', cover: '', description: '王朔以北京大院为背景的成长小说', rating: 4.3 },
    { id: 'b105', title: '穆斯林的葬礼', author: '霍达', locationId: 'beijing', locationName: '北京市', cover: '', description: '获茅盾文学奖，讲述北京一个穆斯林家族三代人的命运沉浮', rating: 4.7 },
    { id: 'b106', title: '京华烟云', author: '林语堂', locationId: 'beijing', locationName: '北京市', cover: '', description: '林语堂用英文写就的长篇巨著，展现北平三大家族的兴衰', rating: 4.7 },
    { id: 'b107', title: '金粉世家', author: '张恨水', locationId: 'beijing', locationName: '北京市', cover: '', description: '张恨水代表作，描写北京豪门金家的兴衰与爱情悲剧', rating: 4.5 },
    { id: 'b108', title: '凉州十八拍', author: '叶舟', locationId: 'gansu', locationName: '甘肃省', cover: '', description: '以甘肃凉州为背景的史诗性长篇小说', rating: 4.4 },
    { id: 'b109', title: '皮囊', author: '蔡崇达', locationId: 'fujian', locationName: '福建省', cover: '', description: '以福建闽南小镇为背景的散文集，探讨故乡、亲人与命运', rating: 4.5 },
    { id: 'b110', title: '潮汐图', author: '林棹', locationId: 'guangdong', locationName: '广东省', cover: '', description: '以19世纪广东珠江三角洲为背景的奇幻历史小说', rating: 4.3 },
    { id: 'b111', title: '冬泳', author: '班宇', locationId: 'liaoning', locationName: '辽宁省', cover: '', description: '以沈阳铁西区为背景的短篇小说集，描绘东北下岗工人的生活', rating: 4.4 },

    // ========== 日本 — 新增书籍 ==========
    { id: 'b112', title: '舞舞舞', author: '村上春树', locationId: 'tokyo', locationName: '东京', cover: '', description: '村上春树以东京为舞台的超现实悬疑小说', rating: 4.2 },
    { id: 'b113', title: '古都', author: '川端康成', locationId: 'kyoto', locationName: '京都', cover: '', description: '诺贝尔文学奖获奖作品，以京都四季为背景的双胞胎姐妹故事', rating: 4.6 },
    { id: 'b114', title: '潮骚', author: '三岛由纪夫', locationId: 'japan', locationName: '日本', cover: '', description: '三岛由纪夫以海岛为舞台的纯爱小说，歌颂青春与生命力', rating: 4.4 },

    // ========== 韩国 — 新增书籍 ==========
    { id: 'b115', title: '你的夏天还好吗', author: '金爱烂', locationId: 'seoul', locationName: '首尔', cover: '', description: '韩国当代作家金爱烂的短篇小说集，描绘都市年轻人的生活', rating: 4.3 },
    { id: 'b116', title: '束草的冬天', author: '埃莉萨·秀雅·迪萨潘', locationId: 'sokcho', locationName: '束草', cover: '', description: '以韩国束草为背景，讲述一段发生在冬日的邂逅', rating: 4.2 },
    { id: 'b117', title: '素食者', author: '韩江', locationId: 'korea-south', locationName: '韩国', cover: '', description: '2024年诺贝尔文学奖获奖作品，以三个视角讲述一个拒绝吃肉的女性', rating: 4.6 },

    // ========== 挪威 — 新增书籍 ==========
    { id: 'b118', title: '我的奋斗', author: '卡尔·奥韦·克瑙斯高', locationId: 'norway', locationName: '挪威', cover: '', description: '挪威作家克瑙斯高的自传体小说六部曲，被誉为当代文学现象', rating: 4.4 },
    { id: 'b119', title: '玩偶之家', author: '易卜生', locationId: 'norway', locationName: '挪威', cover: '', description: '易卜生经典戏剧，被视为女性解放的先驱之作', rating: 4.6 },
    { id: 'b120', title: '有人在此', author: '约恩·福瑟', locationId: 'norway', locationName: '挪威', cover: '', description: '2023年诺贝尔文学奖得主福瑟的戏剧作品', rating: 4.2 },
    { id: 'b121', title: '孤筏重洋', author: '托尔·海尔达尔', locationId: 'norway', locationName: '挪威', cover: '', description: '真实冒险记录，作者乘木筏横渡太平洋的传奇经历', rating: 4.5 },
    { id: 'b122', title: '复活节岛的秘密', author: '托尔·海尔达尔', locationId: 'norway', locationName: '挪威', cover: '', description: '海尔达尔对复活节岛神秘文明的科学考察记录', rating: 4.3 },
    { id: 'b123', title: '我是个年轻人，我心情不太好', author: '阿澜·卢', locationId: 'norway', locationName: '挪威', cover: '', description: '挪威青春文学经典，一个年轻人对人生的幽默思考', rating: 4.2 },
    { id: 'b124', title: '安德森教授的夜晚', author: '达格·索尔斯塔', locationId: 'norway', locationName: '挪威', cover: '', description: '挪威当代重要作家索尔斯塔的代表作', rating: 4.1 },

    // ========== 瑞典 — 新增书籍 ==========
    { id: 'b125', title: '长袜子皮皮', author: '阿斯特丽德·林格伦', locationId: 'sweden', locationName: '瑞典', cover: '', description: '瑞典国宝级儿童文学作品，全世界孩子的最爱', rating: 4.6 },
    { id: 'b126', title: '沉石与火舌', author: '托马斯·特朗斯特罗姆', locationId: 'sweden', locationName: '瑞典', cover: '', description: '诺贝尔文学奖得主特朗斯特罗姆的诗集', rating: 4.5 },
    { id: 'b127', title: '巨大的谜语', author: '托马斯·特朗斯特罗姆', locationId: 'sweden', locationName: '瑞典', cover: '', description: '特朗斯特罗姆晚年诗集，简洁而深邃', rating: 4.4 },
    { id: 'b128', title: '唯余细节', author: '伊娃·根伯格', locationId: 'sweden', locationName: '瑞典', cover: '', description: '瑞典当代作家的细腻之作', rating: 4.1 },
    { id: 'b129', title: '一个叫欧维的男人决定去死', author: '弗雷德里克·巴克曼', locationId: 'sweden', locationName: '瑞典', cover: '', description: '全球畅销书，一个脾气古怪的老头与邻居间的温暖故事', rating: 4.6 },
    { id: 'b130', title: '焦虑的人', author: '弗雷德里克·巴克曼', locationId: 'sweden', locationName: '瑞典', cover: '', description: '巴克曼关于银行劫案与人质危机的暖心喜剧', rating: 4.4 },
    { id: 'b131', title: '时间的礼物', author: '弗雷德里克·巴克曼', locationId: 'sweden', locationName: '瑞典', cover: '', description: '一部关于时间、生命与选择的中篇小说', rating: 4.3 },
    { id: 'b132', title: '外婆的道歉信', author: '弗雷德里克·巴克曼', locationId: 'sweden', locationName: '瑞典', cover: '', description: '一个关于爱、原谅与守护的暖心故事', rating: 4.5 },
    { id: 'b133', title: '清单人生', author: '弗雷德里克·巴克曼', locationId: 'sweden', locationName: '瑞典', cover: '', description: '一个按清单生活的女人走出舒适圈的故事', rating: 4.3 },
    { id: 'b134', title: '我可能错了', author: '比约恩·纳提科·林德布劳', locationId: 'sweden', locationName: '瑞典', cover: '', description: '瑞典前僧侣的人生感悟，关于放下与接纳', rating: 4.4 },
    { id: 'b135', title: '约瑟芬', author: '玛丽亚·格里佩', locationId: 'sweden', locationName: '瑞典', cover: '', description: '瑞典著名儿童文学作家的经典作品', rating: 4.1 },
    { id: 'b136', title: '归宿', author: '妮妮·霍克维斯', locationId: 'sweden', locationName: '瑞典', cover: '', description: '瑞典当代文学作品', rating: 4.0 },

    // ========== 芬兰 — 新增书籍 ==========
    { id: 'b137', title: '我必须徒步穿越太阳系', author: '艾迪特·索德格朗', locationId: 'finland', locationName: '芬兰', cover: '', description: '芬兰瑞典语现代主义诗人索德格朗的诗集', rating: 4.4 },
    { id: 'b138', title: '夏夜的人们', author: '弗朗斯·埃米尔·西兰帕', locationId: 'finland', locationName: '芬兰', cover: '', description: '诺贝尔文学奖得主西兰帕描绘芬兰乡村夏夜的经典之作', rating: 4.3 },
    { id: 'b139', title: '神圣的贫困', author: '弗朗斯·埃米尔·西兰帕', locationId: 'finland', locationName: '芬兰', cover: '', description: '西兰帕代表作，描绘芬兰农民的贫困与尊严', rating: 4.3 },
    { id: 'b140', title: '清洗', author: '索菲·奥克萨宁', locationId: 'finland', locationName: '芬兰', cover: '', description: '横跨爱沙尼亚与芬兰的史诗，获多项国际文学大奖', rating: 4.5 },
    { id: 'b141', title: '遇见野兔的那一年', author: '阿托·帕西林纳', locationId: 'finland', locationName: '芬兰', cover: '', description: '芬兰国民作家帕西林纳的幽默冒险小说', rating: 4.3 },
    { id: 'b142', title: '库勒尔坎', author: '阿历克斯·基维', locationId: 'finland', locationName: '芬兰', cover: '', description: '芬兰文学之父基维的代表作', rating: 4.2 },

    // ========== 丹麦 — 新增书籍 ==========
    { id: 'b143', title: '安徒生童话', author: '安徒生', locationId: 'denmark', locationName: '丹麦', cover: '', description: '丹麦文学瑰宝，全世界最著名的童话集', rating: 4.8 },
    { id: 'b144', title: '非此即彼', author: '克尔凯郭尔', locationId: 'denmark', locationName: '丹麦', cover: '', description: '存在主义哲学先驱克尔凯郭尔的代表作', rating: 4.5 },
    { id: 'b145', title: '恐惧与颤栗', author: '克尔凯郭尔', locationId: 'denmark', locationName: '丹麦', cover: '', description: '克尔凯郭尔以亚伯拉罕献祭以撒为线索探讨信仰的本质', rating: 4.5 },
    { id: 'b146', title: '爱的作为', author: '克尔凯郭尔', locationId: 'denmark', locationName: '丹麦', cover: '', description: '克尔凯郭尔关于基督教爱之观念的哲学沉思', rating: 4.4 },
    { id: 'b147', title: '论反讽概念', author: '克尔凯郭尔', locationId: 'denmark', locationName: '丹麦', cover: '', description: '克尔凯郭尔的博士论文，以苏格拉底为对象探讨反讽', rating: 4.3 },
    { id: 'b148', title: '哲学片段', author: '克尔凯郭尔', locationId: 'denmark', locationName: '丹麦', cover: '', description: '克尔凯郭尔以假名发表的哲学著作', rating: 4.3 },

    // ========== 冰岛 — 新增书籍 ==========
    { id: 'b149', title: '鱼没有脚', author: '约恩·卡尔曼·斯特凡松', locationId: 'iceland', locationName: '冰岛', cover: '', description: '冰岛作家斯特凡松描绘冰岛渔村生活的诗意小说', rating: 4.4 },
    { id: 'b150', title: '种玫瑰的男人', author: '奥杜·阿娃·奥拉夫斯多蒂', locationId: 'iceland', locationName: '冰岛', cover: '', description: '冰岛女作家的暖心之作，关于园艺与人生', rating: 4.2 }
];

const SAMPLE_USER_RECORDS = [
    {
        id: 'record001',
        userId: 'demo',
        bookTitle: '骆驼祥子',
        bookAuthor: '老舍',
        locationId: 'beijing',
        locationName: '北京市',
        readDate: '2024-01-15',
        review: '这本书让我深刻感受到了旧北京底层人民的生活。祥子的命运令人唏嘘，老舍的笔触细腻而真实。',
        cover: '',
        createdAt: '2024-01-15T10:30:00Z'
    },
    {
        id: 'record002',
        userId: 'demo',
        bookTitle: '挪威的森林',
        bookAuthor: '村上春树',
        locationId: 'tokyo',
        locationName: '东京',
        readDate: '2024-02-20',
        review: '很唯美的文字，讲述青春与失去的主题。直子和绿子两个人物给我留下了深刻的印象。',
        cover: '',
        createdAt: '2024-02-20T14:20:00Z'
    },
    {
        id: 'record003',
        userId: 'demo',
        bookTitle: '悲惨世界',
        bookAuthor: '雨果',
        locationId: 'paris',
        locationName: '巴黎',
        readDate: '2024-03-10',
        review: '一部震撼人心的史诗巨著，展现了人性的光辉与救赎。',
        cover: '',
        createdAt: '2024-03-10T09:15:00Z'
    },
    {
        id: 'record004',
        userId: 'demo',
        bookTitle: '傲慢与偏见',
        bookAuthor: '简·奥斯汀',
        locationId: 'uk',
        locationName: '英国',
        readDate: '2024-04-05',
        review: '伊丽莎白和达西的故事太经典了！每次重读都有新的感悟。',
        cover: '',
        createdAt: '2024-04-05T16:45:00Z'
    }
];

const MOCK_USERS = [
    { id: 'demo', username: 'demo', password: 'demo123' }
];

class DataStore {
    constructor() {
        this.currentUser = null;
        this.userRecords = [];
        this.bookStatuses = {};  // { bookId: 'reading' | 'to-read' | 'finished' }
        this.init();
    }

    init() {
        try {
            const savedUsers = localStorage.getItem('registeredUsers');
            if (savedUsers) {
                const parsed = JSON.parse(savedUsers);
                if (Array.isArray(parsed)) {
                    MOCK_USERS.push(...parsed);
                }
            }
        } catch (e) {
            console.warn('加载已注册用户失败:', e);
        }
        try {
            const savedUser = localStorage.getItem('currentUser');
            if (savedUser) {
                this.currentUser = JSON.parse(savedUser);
                this.loadUserRecords();
                this.loadBookStatuses();
            }
        } catch (e) {
            console.warn('加载当前用户失败:', e);
            localStorage.removeItem('currentUser');
        }
    }

    getLocations() { return LOCATIONS; }

    getLocationById(id) { return LOCATIONS.find(loc => loc.id === id); }

    getCities() {
        return LOCATIONS.filter(loc => loc.type === 'city');
    }

    getCountries() {
        return LOCATIONS.filter(loc => loc.type === 'country');
    }

    getChinaRegions() {
        return LOCATIONS.filter(loc =>
            loc.country === '中国' && ['province', 'municipality', 'sar'].includes(loc.type)
        );
    }

    getSubRegions(countryId) {
        if (countryId === 'china') {
            return this.getChinaRegions();
        }
        const country = this.getLocationById(countryId);
        if (country && country.type === 'country') {
            return LOCATIONS.filter(loc => loc.type === 'city' && loc.country === country.name);
        }
        return [];
    }

    getLibraryBooks(locationFilter = '') {
        if (!locationFilter) return LIBRARY_BOOKS;
        return LIBRARY_BOOKS.filter(book => book.locationId === locationFilter);
    }

    getLibraryBookById(id) {
        return LIBRARY_BOOKS.find(book => book.id === id);
    }

    loadUserRecords() {
        if (this.currentUser) {
            const key = `records_${this.currentUser.id}`;
            const saved = localStorage.getItem(key);
            if (saved) {
                try { this.userRecords = JSON.parse(saved); } catch (e) { this.userRecords = []; }
            } else {
                this.userRecords = [];
                if (this.currentUser.id === 'demo') {
                    this.userRecords = SAMPLE_USER_RECORDS.map(r => ({...r}));
                    try { localStorage.setItem(key, JSON.stringify(this.userRecords)); } catch (e) {}
                }
            }
        }
    }

    saveUserRecords() {
        if (this.currentUser) {
            localStorage.setItem(`records_${this.currentUser.id}`, JSON.stringify(this.userRecords));
        }
    }

    addRecord(record) {
        const newRecord = {
            ...record,
            id: 'record' + Date.now(),
            userId: this.currentUser.id,
            createdAt: new Date().toISOString()
        };
        this.userRecords.push(newRecord);
        this.saveUserRecords();
        return newRecord;
    }

    updateRecord(id, updates) {
        const index = this.userRecords.findIndex(r => r.id === id);
        if (index !== -1) {
            this.userRecords[index] = { ...this.userRecords[index], ...updates };
            this.saveUserRecords();
            return this.userRecords[index];
        }
        return null;
    }

    deleteRecord(id) {
        const index = this.userRecords.findIndex(r => r.id === id);
        if (index !== -1) {
            this.userRecords.splice(index, 1);
            this.saveUserRecords();
            return true;
        }
        return false;
    }

    getUserRecords() { return this.userRecords; }

    getUserRecordById(id) { return this.userRecords.find(r => r.id === id); }

    // ---------- Book Status（reading / to-read / finished）----------

    _statusKey() { return `bookStatuses_${this.currentUser?.id || 'anon'}`; }

    loadBookStatuses() {
        try {
            const saved = localStorage.getItem(this._statusKey());
            this.bookStatuses = saved ? JSON.parse(saved) : {};
        } catch (e) { this.bookStatuses = {}; }
    }

    saveBookStatuses() {
        try { localStorage.setItem(this._statusKey(), JSON.stringify(this.bookStatuses)); } catch (e) {}
    }

    setBookStatus(bookId, status) {
        this.bookStatuses[bookId] = status;
        this.saveBookStatuses();
    }

    getBookStatus(bookId) { return this.bookStatuses[bookId] || null; }

    getBooksByStatus(status) {
        return Object.entries(this.bookStatuses)
            .filter(([, s]) => s === status)
            .map(([bookId]) => this.getLibraryBookById(bookId))
            .filter(Boolean);
    }

    login(username, password) {
        const user = MOCK_USERS.find(u => u.username === username && u.password === password);
        if (user) {
            this.currentUser = { id: user.id, username: user.username };
            try { localStorage.setItem('currentUser', JSON.stringify(this.currentUser)); } catch (e) {}
            this.loadUserRecords();
            this.loadBookStatuses();
            return true;
        }
        return false;
    }

    register(username, password) {
        const exists = MOCK_USERS.find(u => u.username === username);
        if (exists) return { success: false, message: '用户名已存在' };
        const newUser = { id: 'user' + Date.now(), username, password };
        MOCK_USERS.push(newUser);
        this.persistUsers();
        this.currentUser = { id: newUser.id, username: newUser.username };
        try { localStorage.setItem('currentUser', JSON.stringify(this.currentUser)); } catch (e) {}
        this.userRecords = [];
        return { success: true };
    }

    persistUsers() {
        try {
            const registered = MOCK_USERS.filter(u => u.id !== 'demo');
            localStorage.setItem('registeredUsers', JSON.stringify(registered));
        } catch (e) {}
    }

    logout() {
        this.currentUser = null;
        this.userRecords = [];
        localStorage.removeItem('currentUser');
    }

    getCurrentUser() { return this.currentUser; }
    isLoggedIn() { return this.currentUser !== null; }

    getStats() {
        const now = new Date();
        const thisMonth = now.getMonth();
        const thisYear = now.getFullYear();

        const thisMonthRecords = this.userRecords.filter(r => {
            const d = new Date(r.readDate);
            return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
        });
        const thisYearRecords = this.userRecords.filter(r => {
            const d = new Date(r.readDate);
            return d.getFullYear() === thisYear;
        });
        const uniqueLocations = [...new Set(this.userRecords.map(r => r.locationId))];

        const locationStats = {};
        this.userRecords.forEach(r => {
            if (!locationStats[r.locationName]) locationStats[r.locationName] = 0;
            locationStats[r.locationName]++;
        });

        const timelineData = this.getTimelineData();
        return {
            totalBooks: this.userRecords.length,
            totalLocations: uniqueLocations.length,
            thisMonth: thisMonthRecords.length,
            thisYear: thisYearRecords.length,
            locationStats,
            timelineData
        };
    }

    getTimelineData() {
        const months = [];
        const now = new Date();
        let cumulative = 0;
        for (let i = 5; i >= 0; i--) {
            const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const monthName = `${date.getMonth() + 1}月`;
            const count = this.userRecords.filter(r => {
                const rd = new Date(r.readDate);
                return rd.getFullYear() === date.getFullYear() && rd.getMonth() === date.getMonth();
            }).length;
            cumulative += count;
            months.push({ month: monthName, count, cumulative });
        }
        return months;
    }

    getRecommendedBooksByLocation(locationId) {
        return LIBRARY_BOOKS.filter(book => book.locationId === locationId);
    }

    getMapMarkers() {
        const markers = {};
        this.userRecords.forEach(record => {
            const location = this.getLocationById(record.locationId);
            if (location) {
                if (!markers[record.locationId]) {
                    markers[record.locationId] = { location, records: [] };
                }
                markers[record.locationId].records.push(record);
            }
        });
        return Object.values(markers);
    }
}

// DataStore is instantiated by ReadingTracker; no global instance needed

// ================================================================
//  WGS84 → GCJ-02 坐标转换（内联实现，无需外部依赖）
// ================================================================
const WGS84_TO_GCJ02 = (function() {
    const a = 6378245.0;
    const ee = 0.00669342162296594323;
    const PI = Math.PI;

    function transformLat(x, y) {
        let ret = -100.0 + 2.0 * x + 3.0 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
        ret += (20.0 * Math.sin(6.0 * x * PI) + 20.0 * Math.sin(2.0 * x * PI)) * 2.0 / 3.0;
        ret += (20.0 * Math.sin(y * PI) + 40.0 * Math.sin(y / 3.0 * PI)) * 2.0 / 3.0;
        ret += (160.0 * Math.sin(y / 12.0 * PI) + 320.0 * Math.sin(y * PI / 30.0)) * 2.0 / 3.0;
        return ret;
    }

    function transformLng(x, y) {
        let ret = 300.0 + x + 2.0 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
        ret += (20.0 * Math.sin(6.0 * x * PI) + 20.0 * Math.sin(2.0 * x * PI)) * 2.0 / 3.0;
        ret += (20.0 * Math.sin(x * PI) + 40.0 * Math.sin(x / 3.0 * PI)) * 2.0 / 3.0;
        ret += (150.0 * Math.sin(x / 12.0 * PI) + 300.0 * Math.sin(x / 30.0 * PI)) * 2.0 / 3.0;
        return ret;
    }

    function isOutOfChina(lng, lat) {
        return lng < 72.004 || lng > 137.8347 || lat < 0.8293 || lat > 55.8271;
    }

    return function(lng, lat) {
        if (isOutOfChina(lng, lat)) return [lng, lat];
        const dLat = transformLat(lng - 105.0, lat - 35.0);
        const dLng = transformLng(lng - 105.0, lat - 35.0);
        const radLat = lat / 180.0 * PI;
        let magic = Math.sin(radLat);
        magic = 1 - ee * magic * magic;
        const sqrtMagic = Math.sqrt(magic);
        const dLatFinal = (dLat * 180.0) / ((a * (1 - ee)) / (magic * sqrtMagic) * PI);
        const dLngFinal = (dLng * 180.0) / (a / sqrtMagic * Math.cos(radLat) * PI);
        return [lng + dLngFinal, lat + dLatFinal];
    };
})();

// ================================================================
//  bookData — 地区 → { recommended, read }
//  由 LIBRARY_BOOKS 自动生成；read 数据通过 refreshBookDataReads() 刷新
// ================================================================
const bookData = {};

(function buildBookData() {
    LIBRARY_BOOKS.forEach(book => {
        const loc = LOCATIONS.find(l => l.id === book.locationId);
        const key = loc ? loc.name : book.locationName;
        if (!key) return;
        if (!bookData[key]) {
            bookData[key] = { recommended: [], read: [] };
        }
        if (!bookData[key].recommended.find(b => b.title === book.title)) {
            bookData[key].recommended.push({ title: book.title, author: book.author });
        }
    });
})();

window.refreshBookDataReads = function(dataStore) {
    Object.keys(bookData).forEach(key => { bookData[key].read = []; });
    const records = dataStore.getUserRecords();
    records.forEach(r => {
        const loc = dataStore.getLocationById(r.locationId);
        const key = loc ? loc.name : r.locationName;
        if (key && bookData[key]) {
            bookData[key].read.push({
                title: r.bookTitle,
                author: r.bookAuthor,
                date: r.readDate || ''
            });
        }
        // Also aggregate sub-locations to parent country
        if (loc && loc.type !== 'country' && loc.country && bookData[loc.country]) {
            bookData[loc.country].read.push({
                title: r.bookTitle,
                author: r.bookAuthor,
                date: r.readDate || '',
                _subloc: loc.name
            });
        }
    });
};

window.updateBookPanel = function(regionName) {
    const data = bookData[regionName];
    const recommended = data ? data.recommended : [];
    const read = data ? data.read : [];

    document.getElementById('map-info-books').innerHTML = recommended.length
        ? recommended.map(b => `<div class="map-info-book-item"><strong>${b.title}</strong><p>${b.author}</p></div>`).join('')
        : '<p class="map-hover-empty">暂无推荐书籍</p>';

    document.getElementById('map-read-books').innerHTML = read.length
        ? read.map(r => {
            const extra = r._subloc ? ` (${r._subloc})` : '';
            return `<div class="map-info-book-item"><strong>${r.title}${extra}</strong><p>${r.author}${r.date ? ' · ' + r.date : ''}</p></div>`;
        }).join('')
        : '<p class="map-hover-empty">该地点暂无读书记录</p>';
};

window.resetBookPanel = function() {
    document.getElementById('map-info-books').innerHTML = '<p>将鼠标悬停在地图上的国家/省份上查看推荐书籍。</p>';
    document.getElementById('map-read-books').innerHTML = '<p>将鼠标悬停在已标记地点上查看你读过的书。</p>';
};
