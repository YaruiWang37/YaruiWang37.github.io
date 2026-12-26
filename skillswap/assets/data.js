/* ===========================================================
   易技 SkillSwap · 模拟数据（演示用，非真实用户）
   =========================================================== */

const ME = {
  id: 'me',
  name: '小满',
  initial: '满',
  color: '#0F5C46',
  city: '中国香港',
  area: '九龙塘',
  role: '城大 MSc 在读',
  credit: 92,
  swaps: 7,
  coins: 6.5,
  teach: ['手机摄影', 'Excel 数据整理', '小红书内容运营'],
  learn: ['吉他', '粤语', 'Python 数据分析'],
  avail: ['工作日晚上', '周末下午'],
  mode: '线上 / 线下都可',
  bio: '用手机拍出能直接发朋友圈的照片；帮同学把乱成一团的表格变干净。'
};

/* 技能近邻图：用于「没有完全对口的人」时的降级匹配 */
const NEAR = {
  '吉他': ['尤克里里', '电吉他'],
  '尤克里里': ['吉他'],
  '电吉他': ['吉他'],
  '粤语': ['粤语纠音', '粤语进阶'],
  '粤语纠音': ['粤语'],
  '粤语进阶': ['粤语'],
  '手机摄影': ['人像摄影', 'vlog 拍摄'],
  '人像摄影': ['手机摄影'],
  'Python 数据分析': ['SQL', 'Excel 数据整理'],
  'SQL': ['Python 数据分析'],
  'Excel 数据整理': ['Python 数据分析', 'PPT 美化'],
  '小红书内容运营': ['剪辑 Premiere', '手机摄影'],
  '剪辑 Premiere': ['小红书内容运营'],
  '雅思口语': ['粤语'],
  'Figma UI': ['PPT 美化'],
  'PPT 美化': ['Figma UI', 'Excel 数据整理']
};

const CATS = {
  '乐器': ['吉他', '尤克里里', '电吉他'],
  '编程': ['Python 数据分析', 'SQL'],
  '语言': ['粤语', '粤语纠音', '粤语进阶', '雅思口语'],
  '影像': ['手机摄影', '人像摄影', '剪辑 Premiere'],
  '设计': ['Figma UI'],
  '职场': ['Excel 数据整理', 'PPT 美化', '小红书内容运营'],
  '生活': ['咖啡手冲', '陶艺', '手语'],
  '身体': ['自由泳']
};

function catOf(skill) {
  for (const k in CATS) if (CATS[k].includes(skill)) return k;
  return '其他';
}

const USERS = [
  {
    id: 'u1', name: '阿 Ken', initial: 'K', color: '#2E6B5A',
    role: '独立音乐人 · 6 年琴龄', area: '九龙城', city: '中国香港',
    teach: ['吉他'], learn: ['手机摄影', '剪辑 Premiere'],
    avail: ['周末下午', '工作日晚上'], mode: '线下', dist: 1.2,
    credit: 96, swaps: 12, level: '可教学 · 有演出与教学经验',
    bio: '不教考级，只教你能弹唱第一首歌。带琴上门，第一节课就能弹出完整的《晴天》副歌。',
    proof: ['街头演出 30+ 场', '教过 9 位零基础学员', '学员作品视频 4 条']
  },
  {
    id: 'u2', name: '陈可', initial: '可', color: '#8C5A3C',
    role: '港大在读 · 粤语母语', area: '西环', city: '中国香港',
    teach: ['粤语'], learn: ['Excel 数据整理', 'PPT 美化'],
    avail: ['工作日晚上'], mode: '线上', dist: 0,
    credit: 94, swaps: 8, level: '可教学 · 母语者',
    bio: '从点餐、问路、租房三件套开始，先敢开口再纠音。拒绝背单词表式教学。',
    proof: ['带过 6 位内地同学过日常对话', '自制 12 段情景录音']
  },
  {
    id: 'u3', name: '周牧', initial: '牧', color: '#3A5B8C',
    role: '数据分析师 · 4 年', area: '观塘', city: '中国香港',
    teach: ['Python 数据分析', 'SQL'], learn: ['小红书内容运营', '手机摄影'],
    avail: ['工作日晚上', '周末下午'], mode: '线上', dist: 0,
    credit: 90, swaps: 5, level: '可教学 · 在职实战',
    bio: '用你自己的数据做作业：把你的记账表、成绩表跑出结论。学完能独立做一份分析报告。',
    proof: ['在职 4 年 · 电商与零售方向', '带过 3 位转行学员']
  },
  {
    id: 'u4', name: '林知夏', initial: '夏', color: '#A0567A',
    role: '自由摄影师 · 5 年', area: '深水埗', city: '中国香港',
    teach: ['人像摄影'], learn: ['尤克里里'],
    avail: ['周末下午'], mode: '线下', dist: 3.4,
    credit: 89, swaps: 4, level: '可教学 · 商业接单',
    bio: '教你在街市、楼梯口、天桥底找光。带一台手机出门就够，不用买相机。',
    proof: ['商业拍摄 200+ 组', '作品见于 3 本独立杂志']
  },
  {
    id: 'u5', name: '何一', initial: '一', color: '#5C7A3A',
    role: '大四 · 尤克里里社社长', area: '九龙塘', city: '中国香港',
    teach: ['尤克里里'], learn: ['Excel 数据整理'],
    avail: ['工作日晚上', '周末下午', '周末晚上'], mode: '线下', dist: 0.6,
    credit: 85, swaps: 3, level: '入门可教',
    bio: '一个下午四和弦，能弹二十首歌。适合完全没碰过乐器的人。',
    proof: ['社团 40 人 · 组织过 6 场路边弹唱']
  },
  {
    id: 'u6', name: '段然', initial: '然', color: '#7A5C9E',
    role: '乐队吉他手', area: '旺角', city: '中国香港',
    teach: ['电吉他'], learn: ['PPT 美化'],
    avail: ['周末晚上'], mode: '线下', dist: 2.8,
    credit: 80, swaps: 1, level: '入门可教',
    bio: '想学失真和 solo 的可以找我，先从推弦手型开始。',
    proof: ['乐队演出 12 场']
  },
  {
    id: 'u7', name: '刘一舟', initial: '舟', color: '#B0764A',
    role: '港中大在读 · 本地生', area: '沙田', city: '中国香港',
    teach: ['粤语纠音'], learn: ['Excel 数据整理'],
    avail: ['工作日晚上'], mode: '线上', dist: 0,
    credit: 78, swaps: 1, level: '入门可教',
    bio: '专治「听得懂但说不出口」，一句一句跟读到语调自然。',
    proof: ['语言交换伙伴 3 人']
  },
  {
    id: 'u8', name: 'Mia', initial: 'M', color: '#3C7F8C',
    role: '产品设计师 · 3 年', area: '中环', city: '中国香港',
    teach: ['Figma UI'], learn: ['手机摄影', 'Python 数据分析'],
    avail: ['工作日晚上'], mode: '线上', dist: 0,
    credit: 91, swaps: 6, level: '可教学 · 在职实战',
    bio: '从 0 做一套能放进作品集的界面，讲清每个间距为什么这么定。',
    proof: ['带过 4 位转行学员', '作品集辅导 2 人上岸']
  },
  {
    id: 'u9', name: '苏晴', initial: '晴', color: '#B4593F',
    role: '雅思老师 · 7 分档', area: '铜锣湾', city: '中国香港',
    teach: ['雅思口语'], learn: ['小红书内容运营'],
    avail: ['工作日晚上', '周末上午'], mode: '线上', dist: 0,
    credit: 88, swaps: 5, level: '可教学 · 持证',
    bio: '不背模板，练到能自然接住考官追问。每次课录音，回去听自己的问题。',
    proof: ['学员口语 6.5→7.5 案例 3 例']
  },
  {
    id: 'u10', name: '阿离', initial: '离', color: '#4A6B8C',
    role: '短视频剪辑 · 2 年', area: '葵涌', city: '中国香港',
    teach: ['剪辑 Premiere'], learn: ['手机摄影'],
    avail: ['周末下午'], mode: '线上', dist: 0,
    credit: 86, swaps: 4, level: '可教学 · 商单经验',
    bio: '教你把一堆素材剪成 60 秒有节奏的片子，卡点、字幕、转场一次讲透。',
    proof: ['商单 60+', '账号矩阵 3 个']
  },
  {
    id: 'u11', name: '温宁', initial: '宁', color: '#8A7A3C',
    role: '社福机构 · 手语志愿讲师', area: '油麻地', city: '中国香港',
    teach: ['手语'], learn: ['手机摄影'],
    avail: ['周末下午', '周末上午'], mode: '线下', dist: 2.1,
    credit: 92, swaps: 9, level: '可教学 · 志愿讲师',
    bio: '手语不是手势比划，是一门有语法的语言。从自我介绍和日常问候开始。',
    proof: ['志愿服务 200 小时', '带过 5 期入门班']
  },
  {
    id: 'u12', name: '老周', initial: '周', color: '#6B5040',
    role: '咖啡师 · 8 年', area: '上环', city: '中国香港',
    teach: ['咖啡手冲'], learn: ['小红书内容运营'],
    avail: ['周末上午'], mode: '线下', dist: 6.2,
    credit: 87, swaps: 7, level: '可教学 · 在职',
    bio: '同一支豆子冲出三种味道，你就懂水温、粉量和手法在干什么了。',
    proof: ['咖啡馆主理人', '带过 5 位店员']
  },
  {
    id: 'u13', name: '田川', initial: '川', color: '#2F6B4A',
    role: '游泳教练 · 持证', area: '将军澳', city: '中国香港',
    teach: ['自由泳'], learn: ['手机摄影'],
    avail: ['周末上午'], mode: '线下', dist: 7.5,
    credit: 83, swaps: 2, level: '可教学 · 持证',
    bio: '零基础到能连续游 200 米，重点解决换气呛水和腿沉。',
    proof: ['教练证 · 学员 20+']
  },
  {
    id: 'u14', name: '大可', initial: '可', color: '#96603F',
    role: '陶艺工作室主理人', area: '火炭', city: '中国香港',
    teach: ['陶艺'], learn: ['Excel 数据整理'],
    avail: ['周末下午'], mode: '线下', dist: 9.1,
    credit: 84, swaps: 3, level: '可教学 · 工作室开放',
    bio: '两小时捏出一只自己能用的杯子，烧制后寄给你。',
    proof: ['工作室开放日 12 期']
  }
];

/* 技能局：线下多人互换，解决冷启动 */
const GIGS = [
  {
    id: 'g1', day: '14', mon: 'NOV', title: '深水埗技能局 · 8 人 8 技',
    place: '深水埗 · 白田街共享空间',
    desc: '每人教 10 分钟，一次体验 8 种技能。本期已确认：吉他 / 摄影 / 手语 / 咖啡 / 粤语纠音',
    tags: ['线下', '8 人小班', '免费'],
    spots: '余 2 席'
  },
  {
    id: 'g2', day: '16', mon: 'NOV', title: '理工科转行 · 数据分析互换场',
    place: '线上 · 腾讯会议',
    desc: '会 Excel 的教 Python 的做透视表，会 Python 的教写第一段爬虫。互相当老师。',
    tags: ['线上', '6 人', '需完成 1 次交换'],
    spots: '余 4 席'
  },
  {
    id: 'g3', day: '22', mon: 'NOV', title: '城南乐器角 · 零基础弹唱',
    place: '旺角 · 乐队排练室',
    desc: '四把吉他、三把尤克里里现场借。两小时内每人弹会一首完整的歌。',
    tags: ['线下', '乐器', '器材出借'],
    spots: '已满 · 可候补'
  }
];

/* 我已有的交换 */
const EXCHANGES = [
  {
    id: 'x1', status: 'pending', who: 'u1', withTeach: '手机摄影', withLearn: '吉他',
    times: 4, done: 0, mode: '线下 · 九龙城', minutes: 60,
    nextAt: '待你确认首课时间', note: '阿 Ken 提议周六 15:00 在他家，第一次先学持琴和 C 和弦。',
    agenda: ['确认首课时间与地点', '商定 4 次课的目标', '交换联系方式']
  },
  {
    id: 'x2', status: 'active', who: 'u2', withTeach: 'Excel 数据整理', withLearn: '粤语',
    times: 4, done: 1, mode: '线上 · 腾讯会议', minutes: 45,
    nextAt: '11 月 10 日（周二）20:00', note: '第 2 次：她教我点餐与问路对话，我教她 VLOOKUP 和数据透视表。',
    agenda: ['情景对话：茶餐厅点单', '纠音：入声与九声', 'Excel：VLOOKUP 实战', '作业：把自己的课程表做成透视表']
  },
  {
    id: 'x3', status: 'active', who: 'u3', withTeach: '小红书内容运营', withLearn: 'Python 数据分析',
    times: 3, done: 1, mode: '线上 · 腾讯会议', minutes: 60,
    nextAt: '11 月 12 日（周四）21:00', note: '第 2 次：用我的小红书后台数据跑一遍阅读量归因。',
    agenda: ['pandas 读取 CSV', '按日期分组统计', '做一张趋势图', '作业：分析自己账号的爆款规律']
  },
  {
    id: 'x4', status: 'review', who: 'u11', withTeach: '手机摄影', withLearn: '手语',
    times: 2, done: 2, mode: '线下 · 油麻地', minutes: 60,
    nextAt: '已完成 · 等待互评', note: '温宁已提交评价。你评价后，2 技点将结算到账。',
    agenda: ['手语：自我介绍与问候', '手语：数字与时间', '摄影：逆光人像补光', '摄影：手机人像模式实拍']
  },
  {
    id: 'x5', status: 'done', who: 'u8', withTeach: '小红书内容运营', withLearn: 'Figma UI',
    times: 3, done: 3, mode: '线上', minutes: 60,
    nextAt: '2026 年 8 月 完成', note: '你给了 5 星：「第一次知道间距也能讲出道理」。',
    agenda: ['Figma 基础与自动布局', '组件与变体', '做一套个人主页界面']
  },
  {
    id: 'x6', status: 'done', who: 'u12', withTeach: 'Excel 数据整理', withLearn: '咖啡手冲',
    times: 1, done: 1, mode: '线下 · 上环', minutes: 90,
    nextAt: '2026 年 6 月 完成', note: '你给了 5 星：「第一次喝出酸和苦的区别」。',
    agenda: ['认识豆子与研磨度', '三段式注水实操']
  }
];

/* 信用分明细 */
const CREDIT_DETAIL = [
  { k: '履约率', v: '100%', d: '7 次交换全部按时到场', w: 100 },
  { k: '互评均分', v: '4.9 / 5', d: '来自 6 位交换伙伴', w: 96 },
  { k: '教学质量', v: '4.9 / 5', d: '学员反馈「讲得清楚、有作业」', w: 98 },
  { k: '响应速度', v: '2.4 小时', d: '平均首次回复时间', w: 88 }
];

/* 热门搜索技能 */
const SKILL_SUGGEST = [
  '吉他', '尤克里里', '电吉他', '粤语', '粤语纠音', '雅思口语',
  '手机摄影', '人像摄影', '剪辑 Premiere', 'Python 数据分析', 'SQL',
  'Figma UI', 'Excel 数据整理', 'PPT 美化', '小红书内容运营',
  '咖啡手冲', '陶艺', '手语', '自由泳'
];
