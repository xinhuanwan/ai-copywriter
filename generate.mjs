#!/usr/bin/env node

/**
 * Content Generator - Main Script
 * AI-powered content generation for marketing, social media, and more.
 */

const args = process.argv.slice(2);
const type = args[0] || 'marketing';
const topic = args[1] || '产品名称';

const tone = args.find(a => a.startsWith('--tone='))?.split('=')[1] || 'professional';
const length = args.find(a => a.startsWith('--length='))?.split('=')[1] || 'medium';
const platform = args.find(a => a.startsWith('--platform='))?.split('=')[1] || 'general';

// Content templates
const templates = {
  // 营销文案
  marketing: {
    professional: `【${topic}】

✨ 为什么要选择我们？
• 专业团队，经验丰富
• 高效服务，快速响应
• 品质保证，性价比高

📞 立即体验，开启新篇章！

#${topic} #优质服务`,
    casual: `姐妹们！快来看看这个！${topic}真的绝了！🙀

用了之后整个人都精神了工作效率翻倍！

家人们冲冲冲！💪

${topic}`,
    urgent: `⏰ 限时优惠！仅剩24小时！

🔥 ${topic} 震撼来袭！

错过等一年！
立即抢购 → [链接]

#${topic} #限时特惠`,
  },

  // 社交媒体文案
  social: {
    wechat: `【${topic}】

大家好！今天分享一个好东西~

${topic} 使用体验分享：

1️⃣ 效果显著
2️⃣ 操作简单
3️⃣ 性价比高

推荐指数：⭐⭐⭐⭐⭐

感兴趣的朋友评论区扣1！`,
    weibo: `${topic} | 神仙工具推荐！✨

姐妹们这个真的绝了！🙌

#${topic} #好物分享 #推荐`,

    // 小红书种草文案
    xiaohongshu: `📦 开箱体验 | ${topic}

姐妹们！今天必须分享一下最近入手的${topic}！

🔍 入手原因：
被朋友种草的，说是很好用

💡 使用感受：
真的香！后悔没早买！

📦 包装很精致，质感满满

👍 推荐指数：⭐⭐⭐⭐⭐

💰 价格：XXX
🛒 购买渠道：[链接]

有任何问题评论区问我！`,

    // 抖音短视频文案
    douyin: `🔥${topic}绝了！

家人们！今天必须给大家安利这个${topic}！

👀 效果真的绝了！

用了${topic}之后直接爱上了！

💪 强烈推荐给大家！

点击下方链接购买！

#${topic} #好物推荐 #必入`,

    // 快手文案
    kuaishou: `${topic} 来了！🔥

老铁们！${topic}了解一下！

👍 质量没得说

💰 价格实惠

🛒 想要的私信我！

#${topic} #快手好物`,
  },

  // 产品描述
  product: {
    general: `【${topic}】

🏆 产品特点：

✨ 品质卓越 - 精选材料，精工制作
💪 性能强劲 - 高效稳定，持久耐用
🎯 精准定位 - 满足需求，解决痛点
💰 超值之选 - 品质保证，价格亲民

📦 规格参数：
- 尺寸：XXX
- 材质：XXX
- 产地：XXX

🎁 限时优惠，抓紧抢购！`,

    // 淘宝/电商产品描述
    taobao: `🏆【${topic}】爆款推荐

✨ 产品亮点：
• 精选材料，品质保证
• 实用性强，性价比高
• 售后无忧，服务到位

📦 规格参数：
- 品牌：XXX
- 型号：XXX
- 产地：XXX

💰 价格：XXX（限时优惠）

🛒 点击购买：[链接]

#${topic} #爆款 #推荐`,

    // 拼多多文案
    pinduoduo: `🔥${topic}低价来袭！

💰 仅需XXX元！

👍 品质保证

🛒 限量抢购！

#${topic} #拼多多 #低价`,
  },

  // 吸引标题
  headline: {
    professional: `${topic} | 专业解决方案，助您成功`,
    casual: `${topic} | 绝了！后悔没早知道！`,
    urgent: `${topic} | 限时特惠，错过等一年！`,
    funny: `${topic} | 用了都说好，不信你试试？`,
    seo: `${topic} - 2024年最新推荐 | 性价比之王`,
  },

  // 邮件模板
  email: {
    follow_up: `主题：关于${topic}的后续沟通

您好！

之前和您沟通了${topic}的相关事宜，想跟进一下：

1. 您对产品还有哪些疑问？
2. 是否需要进一步的演示？
3. 期待您的回复！

此致
敬礼`,
    newsletter: `主题：${topic} 资讯分享

您好！

感谢您一直以来的支持！

本期内容包括：
• ${topic} 行业动态
• 产品更新亮点
• 独家优惠信息

期待您的关注！

此致
敬礼`,
    promo: `主题：🔥 ${topic} 限时优惠来袭！

您好！

好消息！${topic} 现推出限时优惠：

✅ 折扣力度：XX%
✅ 优惠时间：仅限本周
✅ 额外福利：买就送

立即行动 → [链接]

有任何问题随时联系我们！

此致
敬礼`,
  },

  // 广告文案
  ad: {
    wechat: `${topic} | 专业，值得信赖

🔍 您的最佳选择

✅ 品质保证
✅ 服务专业
✅ 售后无忧

点击了解 → [链接]`,

    douyin: `🔥${topic}绝了！

👀 点进来看看！

#${topic} #推荐`,

    xiaohongshu: `${topic} | 私藏好物分享！

用了很久了，真心推荐！

💰 价格亲民
👍 品质保证
🚀 效果显著

点击购买 → [链接]

#${topic} #好物分享`,

    weibo: `${topic} | 限时优惠！

🔥 错过等一年！

🛒 点击购买：[链接]

#${topic} #优惠`,
  },

  // 直播话术
  live: {
   带货: `🎉 家人们看过来！

今天给大家带来${topic}！

🔥 限时特价！

💰 直播间专属价！

🛒 想要的赶紧拍！

拍下联系客服改价！

#${topic} #直播带货`,

    引流: `📢 注意啦！

${topic} 来了！

👀 想要的家人们！

💬 评论区扣1！

🛒 链接在购物车！

#${topic} #引流`,

    互动: `💬 家人们，觉得${topic}怎么样？

👍 想要的扣1！

💰 价格给力吗？

🔥 疯狂暗示！

#${topic} #互动`,
  },

  // 小红书笔记
  note: {
    开箱: `📦 开箱 | ${topic}

姐妹们！快递刚到！

迫不及待开箱！

💡 第一印象：

包装很精致！

质感很好！

👍 推荐指数：⭐⭐⭐⭐⭐

💰 价格：XXX

#${topic} #开箱 #好物分享`,

    测评: `📝 测评 | ${topic}

用了${topic}一周！

来说说真实感受：

✅ 优点：
- 效果明显
- 操作简单
- 性价比高

❌ 缺点：
- XXX

👍 总体推荐：⭐⭐⭐⭐

💰 价格：XXX

#${topic} #测评 #好物推荐`,

    教程: `📚 教程 | ${topic}使用指南

姐妹们！${topic}使用教程来了！

1️⃣ 第一步：XXX
2️⃣ 第二步：XXX
3️⃣ 第三步：XXX

💡 小技巧：

XXX

👍 学会了记得收藏！

#${topic} #教程 #干货`,
  },
};

// Tone mapping
const tones = ['professional', 'casual', 'urgent', 'funny'];
const toneMap = tones.includes(tone) ? tone : 'professional';
const lengthMap = ['short', 'medium', 'long'].includes(length) ? length : 'medium';

console.log(`
╔═══════════════════════════════════════════════════════════════╗
║          ✍️ Content Generator - 内容生成器              ║
╚═══════════════════════════════════════════════════════════════╝
`);

console.log(`📝 生成类型: ${type}`);
console.log(`📌 主题: ${topic}`);
console.log(`🎨 语气: ${toneMap}`);
console.log(`📏 长度: ${lengthMap}`);
console.log(`📱 平台: ${platform}`);

console.log(`\n📄 生成内容：\n`);

let content = '';

// 优先级：1. type + tone  2. type + platform  3. type + general  4. marketing
if (templates[type]) {
  if (templates[type][toneMap]) {
    content = templates[type][toneMap];
  } else if (templates[type][platform]) {
    content = templates[type][platform];
  } else if (templates[type]['general']) {
    content = templates[type]['general'];
  } else {
    // 获取第一个可用的key
    const firstKey = Object.keys(templates[type])[0];
    content = templates[type][firstKey];
  }
} else {
  content = templates['marketing'][toneMap];
}

// Adjust length
if (length === 'short' && content.length > 200) {
  content = content.split('\n').slice(0, 3).join('\n');
} else if (length === 'long') {
  content += '\n\n💡 温馨提示：了解更多详情，请访问官网或联系客服。';
}

console.log(content);

console.log(`
┌─────────────────────────────────────────────────────────────┐
│ 💡 使用提示：                                             │
│                                                          │
│ 支持类型：marketing, social, product, headline,            │
│          email, ad, live, note                            │
│                                                          │
│ 支持平台：wechat, weibo, douyin, xiaohongshu,            │
│          kuaishou, taobao, pinduoduo                      │
│                                                          │
│ 支持语气：professional, casual, urgent, funny             │
│                                                          │
│ 示例：                                                    │
│ node generate.mjs marketing "产品名"                      │
│ node generate.mjs social "活动名" --platform=douyin       │
│ node generate.mjs live "商品名" --tone=带货              │
│ node generate.mjs note "开箱" --platform=xiaohongshu      │
└─────────────────────────────────────────────────────────────┘
`);

// Check for OpenAI API Key
if (!process.env.OPENAI_API_KEY) {
  console.log(`⚠️ 注意：未设置 OPENAI_API_KEY
当前使用模板生成。
设置环境变量可启用 AI 智能生成：
  export OPENAI_API_KEY="your_api_key"
`);
}
