/* ==========================================================================
   Snorlax Lakeside Slow-Life Interactive App
   Pure Vanilla JS · Zero External Dependencies · Offline & GitHub Pages Ready
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Data Definitions
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    theme: "snorlax_theme",
    foodKg: "snorlax_food_kg",
    affection: "snorlax_affection",
    friendBonds: "snorlax_friend_bonds",
  };

  const FRIENDS_DATA = [
    {
      id: "blastoise",
      dex: "NO. 0009",
      name: "水箭龟",
      subnames: "Blastoise · カメックス",
      type: "water",
      typeLabel: "属性 · 水",
      role: "湖畔清凉喷泉担当",
      emoji: "🌊",
      accent: "#2c82c9",
      soft: "rgba(44, 130, 201, 0.14)",
      ring: "rgba(44, 130, 201, 0.22)",
      avatar: "assets/images/friend-blastoise.jpg",
      bio: "性格沉稳可靠的湖畔守护者，每天中午都会准时来帮怕热的卡比兽喷一场自带彩虹的清凉水雾，还总顺路带一颗冰镇大西瓜。",
      greetFriend: "湖风吹得正舒服！卡比兽，今天要不要来一场清凉水雾降温？",
      greetSnorlax: "呼哇～最喜欢水箭龟的喷泉了，要是再配个冰镇大西瓜就更完美啦！",
      tapLines: [
        {
          friend: "嘿嘿，今天的水炮模式调成了「微风加湿档」，绝对不会淋湿野餐垫！",
          snorlax: "真贴心呀！水箭龟是最靠谱的湖畔大哥～",
        },
        {
          friend: "别看我背着大水炮，其实我最喜欢的事就是陪你一起晒太阳发呆。",
          snorlax: "那我们说好啦，今天下午谁都不许赶时间！",
        },
      ],
      secret:
        "其实水箭龟每次都会提前把西瓜沉在湖心最凉的泉眼冰镇两小时，只为了卡比兽咬下第一口时能露出眯眯眼的幸福表情。",
      moves: [
        {
          id: "mist",
          emoji: "🌈",
          title: "彩虹降温水雾",
          desc: "水炮调至细雾模式，在湖畔草地架起清凉小彩虹",
          badge: "清凉 +2 亲密",
          badgeKind: "mood",
          fx: "splash",
          sfx: "splash",
          bridgeIcon: "🌈",
          bridgeLabel: "清凉水雾",
          friendEmote: "💦",
          snorlaxEmote: "✨",
          particles: ["💦", "🌈", "💧", "✨", "🌊"],
          foodDelta: 0,
          affectionDelta: 2,
          snorlaxState: "happy",
          snorlaxStageSpeech: "水箭龟的彩虹水雾好清凉呀！夏天最舒服的事莫过于此～",
          friendLine: "水炮雾化全开！看，阳光穿过水雾刚好在肚皮上方搭了一道小彩虹！",
          snorlaxLine: "呼哇～凉丝丝的太舒服啦，整只卡比兽都被降温治愈了！",
        },
        {
          id: "melon",
          emoji: "🍉",
          title: "冰镇西瓜快递",
          desc: "用急冷水柱冰透一颗特大号湖畔西瓜滚到身旁",
          badge: "+50 kg 食量",
          badgeKind: "food",
          fx: "splash",
          sfx: "munch",
          bridgeIcon: "🍉",
          bridgeLabel: "冰镇快递",
          friendEmote: "🍉",
          snorlaxEmote: "😋",
          particles: ["🍉", "❄️", "💦", "✨", "💛"],
          foodDelta: 50,
          affectionDelta: 1,
          snorlaxState: "munching",
          snorlaxStageSpeech: "啊呜！水箭龟冰镇的大西瓜又脆又甜！(+50 kg)",
          friendLine: "接好咯！刚从湖底泉眼冰镇完的特大西瓜，咔嚓一分为二，一起分着吃！",
          snorlaxLine: "咕噜咕噜～咔嚓！冰甜多汁到连脚趾都开心得翘起来啦！(+50 kg)",
        },
        {
          id: "shell",
          emoji: "🛡️",
          title: "龟壳靠背午休",
          desc: "稳稳坐成天然大靠垫，一起靠着看云飘过湖面",
          badge: "安稳小憩",
          badgeKind: "sleep",
          fx: "zen",
          sfx: "lullaby",
          bridgeIcon: "☁️",
          bridgeLabel: "靠背看云",
          friendEmote: "😌",
          snorlaxEmote: "💤",
          particles: ["☁️", "🛡️", "🌊", "💤", "✨"],
          foodDelta: 0,
          affectionDelta: 1,
          snorlaxState: "sleeping",
          snorlaxStageSpeech: "靠着水箭龟稳稳的背壳晒太阳……好有安全感，呼噜 Zzz",
          friendLine: "放心靠过来吧，我的背壳稳如磐石，460 公斤也完全撑得住！",
          snorlaxLine: "呼噜……靠在水箭龟身后听湖水拍岸，好像马上就要做美梦了……Zzz",
        },
      ],
    },
    {
      id: "poliwhirl",
      dex: "NO. 0061",
      name: "蚊香蛙",
      subnames: "Poliwhirl · ニョロゾ",
      type: "water",
      typeLabel: "属性 · 水",
      role: "催眠旋涡午睡搭子",
      emoji: "🌀",
      accent: "#4c74d6",
      soft: "rgba(76, 116, 214, 0.14)",
      ring: "rgba(76, 116, 214, 0.22)",
      avatar: "assets/images/friend-poliwhirl.jpg",
      bio: "元气又爱玩的湖边常客！肚皮上圆滚滚的螺旋纹转起来超级催眠，总能在卡比兽失眠（虽然几乎不会）时一秒送它入梦。",
      greetFriend: "咕哇！卡比兽，今天要不要来比赛吹湖面大泡泡，还是直接开启午睡催眠？",
      greetSnorlax: "蚊香蛙的小白手套挥起来好可爱！先玩泡泡，玩累了就看你的肚皮旋涡睡觉～",
      tapLines: [
        {
          friend: "咕哇咕哇！盯着我的肚皮旋涡看三秒——是不是有点想打哈欠啦？",
          snorlax: "哈啊……好像真的有点困了，真神奇呀～",
        },
        {
          friend: "刚在浅水区游了两圈，身上的水珠在太阳下闪闪发光呢！",
          snorlax: "好羡慕会仰泳的蚊香蛙，我下水只能当漂浮大浮岛呢！",
        },
      ],
      secret:
        "每当夏日傍晚微风起时，蚊香蛙会把卡比兽浮在湖面上的肚皮当成专属跳水台，每次起跳前还会礼貌地拍三下喊口令。",
      moves: [
        {
          id: "hypnosis",
          emoji: "🌀",
          title: "肚皮旋涡催眠曲",
          desc: "轻轻晃动肚皮上的经典漩涡，一秒进入香甜深度午睡",
          badge: "同步入睡 💤",
          badgeKind: "sleep",
          fx: "hypnosis",
          sfx: "hypnosis",
          bridgeIcon: "🌀",
          bridgeLabel: "催眠漩涡",
          friendEmote: "🌀",
          snorlaxEmote: "💤",
          particles: ["🌀", "💤", "✨", "🫧", "☁️"],
          foodDelta: 0,
          affectionDelta: 2,
          snorlaxState: "sleeping",
          snorlaxStageSpeech: "盯着蚊香蛙的旋涡看了两秒……眼皮好暖好沉……呼噜 Zzz",
          friendLine: "咕哇～一圈、两圈、三圈……烦恼全都跟着小漩涡飘走咯～",
          snorlaxLine: "呼……呼噜……这一觉一定能梦到一整座树果山……Zzz",
        },
        {
          id: "bubbles",
          emoji: "🫧",
          title: "湖面泡泡接力赛",
          desc: "吐出一串七彩闪亮大泡泡，卡比兽伸出大爪子啪啪戳破",
          badge: "开心 +2 亲密",
          badgeKind: "mood",
          fx: "splash",
          sfx: "bubbles",
          bridgeIcon: "🫧",
          bridgeLabel: "泡泡接力",
          friendEmote: "🫧",
          snorlaxEmote: "😄",
          particles: ["🫧", "✨", "💧", "🌈", "🐾"],
          foodDelta: 0,
          affectionDelta: 2,
          snorlaxState: "happy",
          snorlaxStageSpeech: "啪！啪！和蚊香蛙一起戳彩虹泡泡太好玩啦！",
          friendLine: "看招——「泡沫光线·游园会模式」！比比谁能把最大那个泡泡顶在鼻尖！",
          snorlaxLine: "嘿嘿，接住了！泡泡破掉的时候水珠凉凉的，好开心呀！",
        },
        {
          id: "lilypad",
          emoji: "🪷",
          title: "荷叶双人发呆",
          desc: "蚊香蛙仰浮在荷塘边，卡比兽坐在木栈桥晃着大脚丫",
          badge: "治愈慢时光",
          badgeKind: "mood",
          fx: "zen",
          sfx: "zen",
          bridgeIcon: "🪷",
          bridgeLabel: "荷塘漂流",
          friendEmote: "🪷",
          snorlaxEmote: "😌",
          particles: ["🪷", "🌊", "🍃", "✨", "🫧"],
          foodDelta: 0,
          affectionDelta: 1,
          snorlaxState: "happy",
          snorlaxStageSpeech: "和蚊香蛙一起听荷叶上的水珠滚落，时间都变慢了～",
          friendLine: "就这样仰在水面上随波晃荡，连云朵都走得比我们慢呢。",
          snorlaxLine: "嗯嗯，慢一点也没关系，听着湖水叮咚响就已经很幸福啦。",
        },
      ],
    },
    {
      id: "pikachu",
      dex: "NO. 0025",
      name: "皮卡丘",
      subnames: "Pikachu · ピカチュウ",
      type: "electric",
      typeLabel: "属性 · 电",
      role: "元气烤果小队长",
      emoji: "⚡",
      accent: "#e5a01d",
      soft: "rgba(229, 160, 29, 0.16)",
      ring: "rgba(229, 160, 29, 0.25)",
      avatar: "assets/images/friend-pikachu.jpg",
      bio: "自带小太阳气场的元气小伙伴！总喜欢一溜烟爬到卡比兽软乎乎的圆肚皮上蹦蹦跳跳，还会用精准微电流把树果烤得外焦里甜。",
      greetFriend: "皮卡皮卡！卡比兽，我带着脆红苹果和最爱的番茄酱来湖边野餐啦！",
      greetSnorlax: "皮卡丘来啦！快跳到我肚皮上坐着，今天也拜托你的电烤树果绝技咯～",
      tapLines: [
        {
          friend: "皮卡～♪ 你的肚皮比任何软垫都要舒服，跳一下还能弹到半空中！",
          snorlax: "嘿嘿，痒痒的！皮卡丘尽管在上面当大蹦床吧～",
        },
        {
          friend: "皮卡丘发电小贴士：给红苹果充 0.5 秒电，果香会翻倍哦！",
          snorlax: "哇，口水已经要流下来了，再来十个也可以！",
        },
      ],
      secret:
        "皮卡丘曾把最珍藏的一整瓶番茄酱藏在野餐篮最底层，却在看到卡比兽睡醒后饥肠辘辘的样子时，毫不犹豫地挤了满满一颗爱心在饭团上。",
      moves: [
        {
          id: "roast",
          emoji: "⚡",
          title: "温柔电烤红苹果",
          desc: "精准控制微电流把湖畔红苹果烤出焦糖香气",
          badge: "+45 kg 食量",
          badgeKind: "food",
          fx: "spark",
          sfx: "spark",
          bridgeIcon: "⚡",
          bridgeLabel: "焦糖电烤",
          friendEmote: "⚡",
          snorlaxEmote: "🍎",
          particles: ["⚡", "🍎", "✨", "🔥", "💛"],
          foodDelta: 45,
          affectionDelta: 2,
          snorlaxState: "munching",
          snorlaxStageSpeech: "哇啊！皮卡丘烤的焦糖苹果外酥里甜，太香啦！(+45 kg)",
          friendLine: "皮卡——滋啦✨ 黄金 3 秒微电流完成！外皮微脆、果肉爆汁的焦糖苹果出炉！",
          snorlaxLine: "啊呜啊呜！暖烘烘的还有焦糖香，皮卡丘简直是湖畔米其林大厨！(+45 kg)",
        },
        {
          id: "trampoline",
          emoji: "🦘",
          title: "肚皮弹力大蹦床",
          desc: "皮卡丘踩着卡比兽的圆肚皮起跳，笑声传遍整片湖岸",
          badge: "元气 +2 亲密",
          badgeKind: "mood",
          fx: "spark",
          sfx: "boing",
          bridgeIcon: "💛",
          bridgeLabel: "弹力蹦床",
          friendEmote: "😄",
          snorlaxEmote: "😆",
          particles: ["💛", "⚡", "✨", "🐾", "🎵"],
          foodDelta: 0,
          affectionDelta: 2,
          snorlaxState: "happy",
          snorlaxStageSpeech: "哈哈哈哈！皮卡丘在肚皮上蹦蹦跳跳的，好痒好开心呀！",
          friendLine: "皮卡皮！一、二、跳——哇，居然弹得比大橡树的树枝还要高！",
          snorlaxLine: "嘿嘿嘿，我的肚皮弹力满分吧！小心别把小耳朵撞到云朵上哦～",
        },
        {
          id: "ketchup",
          emoji: "🍅",
          title: "分享最爱番茄酱",
          desc: "皮卡丘慷慨拿出珍藏番茄酱，给特大饭团画上笑脸",
          badge: "+30 kg 食量",
          badgeKind: "food",
          fx: "spark",
          sfx: "munch",
          bridgeIcon: "🍅",
          bridgeLabel: "番茄酱野餐",
          friendEmote: "🍅",
          snorlaxEmote: "🍙",
          particles: ["🍅", "🍙", "❤️", "✨", "💛"],
          foodDelta: 30,
          affectionDelta: 2,
          snorlaxState: "munching",
          snorlaxStageSpeech: "皮卡丘分给我它最宝贝的番茄酱！配大饭团超美味！(+30 kg)",
          friendLine: "皮卡～今天破例把最心爱的番茄酱挤一半在你的大饭团上，还画了笑脸哦！",
          snorlaxLine: "感动到要转圈圈啦！酸酸甜甜的番茄酱饭团，是友谊的味道！(+30 kg)",
        },
      ],
    },
    {
      id: "jigglypuff",
      dex: "NO. 0039",
      name: "胖丁",
      subnames: "Jigglypuff · プリン",
      type: "fairy",
      typeLabel: "属性 · 一般 / 妖精",
      role: "湖畔摇篮曲歌姬",
      emoji: "🎤",
      accent: "#e06b99",
      soft: "rgba(224, 107, 153, 0.15)",
      ring: "rgba(224, 107, 153, 0.24)",
      avatar: "assets/images/friend-jigglypuff.jpg",
      bio: "怀揣歌星梦想的粉红小气球！总爱在傍晚来湖畔举办个人演唱会，只是台下的卡比兽每次刚听到第二句就会呼呼睡着……",
      greetFriend: "波波利～♪ 卡比兽，今天的新歌绝对超好听，你可要睁大眼睛听到最后哦！",
      greetSnorlax: "我一定撑住不睡……吧？胖丁的歌声温柔得像棉花糖一样呀～",
      tapLines: [
        {
          friend: "咳咳，麦克风试音完成！今天在湖畔木栈桥开一场夕阳独唱会～",
          snorlax: "我已经搬好零食坐前排啦，拍拍爪子热烈鼓掌！",
        },
        {
          friend: "先说好哦，如果这次你又听到一半睡着，我可要把麦克风拧开画小胡子了！",
          snorlax: "唔……那我先把眼睛睁大一点点！",
        },
      ],
      secret:
        "尽管胖丁每次都会气鼓鼓地在卡比兽脸上画小漩涡，但它心里最喜欢给卡比兽唱歌——因为卡比兽总会在醒来后第一时间夸奖它是「全关都最棒的歌手」。",
      moves: [
        {
          id: "sing",
          emoji: "🎤",
          title: "湖畔星空摇篮曲",
          desc: "深吸一口气唱起悠扬小夜曲，温柔音波传遍湖畔",
          badge: "秒睡 Zzz",
          badgeKind: "sleep",
          fx: "lullaby",
          sfx: "lullabySong",
          bridgeIcon: "🎵",
          bridgeLabel: "摇篮小夜曲",
          friendEmote: "🎶",
          snorlaxEmote: "💤",
          particles: ["🎵", "🎶", "💤", "🌸", "✨"],
          foodDelta: 0,
          affectionDelta: 2,
          snorlaxState: "sleeping",
          snorlaxStageSpeech: "胖丁的歌声好温柔呀……才听了两句就……呼噜 Zzz",
          friendLine: "波波～波利波利～♪ 晚风轻轻吹，星星眨眨眼……欸？！怎么又睡着啦！",
          snorlaxLine: "呼噜……安可……再来一首……呼噜呼噜 Zzz",
        },
        {
          id: "doodle",
          emoji: "🖍️",
          title: "气鼓鼓麦克风涂鸦",
          desc: "胖丁鼓起腮帮子，在熟睡的卡比兽脸上画上可爱小胡子",
          badge: "俏皮 +2 亲密",
          badgeKind: "mood",
          fx: "lullaby",
          sfx: "boing",
          bridgeIcon: "🖍️",
          bridgeLabel: "圆脸涂鸦",
          friendEmote: "😤",
          snorlaxEmote: "🥸",
          particles: ["🖍️", "💢", "✨", "😄", "🎀"],
          foodDelta: 0,
          affectionDelta: 2,
          snorlaxState: "awake",
          snorlaxStageSpeech: "咦？湖面上的倒影怎么长了两撇可爱小胡子？哈哈是胖丁画的吧！",
          friendLine: "哼！谁让你每次都睡着！左边画个小漩涡，右边加两撇绅士小胡子，大功告成！",
          snorlaxLine: "哈哈哈哈照了下湖水，胖丁画得还挺帅气的嘛！下次我一定努力听完！",
        },
        {
          id: "float",
          emoji: "🎈",
          title: "粉红气球飘飘乐",
          desc: "胖丁鼓成软绵绵的大气球随风漂浮，卡比兽在下面护航",
          badge: "软萌治愈",
          badgeKind: "mood",
          fx: "lullaby",
          sfx: "bubbles",
          bridgeIcon: "🎈",
          bridgeLabel: "微风漂浮",
          friendEmote: "🎈",
          snorlaxEmote: "😊",
          particles: ["🎈", "☁️", "🌸", "✨", "🍃"],
          foodDelta: 0,
          affectionDelta: 1,
          snorlaxState: "happy",
          snorlaxStageSpeech: "胖丁飘在晴空里像一颗粉红棉花糖，我用大肚皮接着你哦！",
          friendLine: "呼——飘起来啦！从天上看下去，湖畔草地和卡比兽都圆滚滚的！",
          snorlaxLine: "别飘太远啦，落下来的时候直接扑进我软乎乎的肚皮就好！",
        },
      ],
    },
    {
      id: "bulbasaur",
      dex: "NO. 0001",
      name: "妙蛙种子",
      subnames: "Bulbasaur · フシギダネ",
      type: "grass",
      typeLabel: "属性 · 草 / 毒",
      role: "阳光树果小园丁",
      emoji: "🌿",
      accent: "#479c63",
      soft: "rgba(71, 156, 99, 0.15)",
      ring: "rgba(71, 156, 99, 0.24)",
      avatar: "assets/images/friend-bulbasaur.jpg",
      bio: "照料整片湖畔果林的温柔小园丁！只要有妙蛙种子在，枝头最高、最甜的橙橙果与文柚果都能用藤鞭稳稳摘进卡比兽怀里。",
      greetFriend: "种子种子～今天的树果吸饱了阳光特别甜，我帮你留了最大的一篮哦！",
      greetSnorlax: "太棒啦！妙蛙种子挑的树果从来都是全湖畔最香甜的～",
      tapLines: [
        {
          friend: "种子！背上的小种子晒够了太阳，感觉浑身都是草木清香呢～",
          snorlax: "靠近你就能闻到阳光和青草的味道，超让人安心的！",
        },
        {
          friend: "三叶草草地今天开了一大片小白花，特别适合铺野餐垫！",
          snorlax: "那我们赶紧占好大橡树下最阴凉的那块宝地吧！",
        },
      ],
      secret:
        "卡比兽每次吃饱树果后随手落在草地上的果核，妙蛙种子都会悄悄帮忙松土浇水——如今湖畔那片郁郁葱葱的小果林，正是它们一起种出来的。",
      moves: [
        {
          id: "harvest",
          emoji: "🌿",
          title: "藤鞭摘果大丰收",
          desc: "双藤轻巧一卷，把枝头最饱满的树果稳稳送进野餐篮",
          badge: "+60 kg 食量",
          badgeKind: "food",
          fx: "vines",
          sfx: "vines",
          bridgeIcon: "🍓",
          bridgeLabel: "藤鞭丰收",
          friendEmote: "🌿",
          snorlaxEmote: "😋",
          particles: ["🌿", "🫐", "🍋", "🍎", "✨"],
          foodDelta: 60,
          affectionDelta: 2,
          snorlaxState: "munching",
          snorlaxStageSpeech: "哇！妙蛙种子用藤鞭摘来满满一大篮树果，幸福爆棚！(+60 kg)",
          friendLine: "种子种子！藤鞭精准出击——高枝上的橙橙果、文柚果和红莓果全都装满篮子啦！",
          snorlaxLine: "啊呜啊呜！每一颗都饱满多汁，有园丁朋友真是天大的福气！(+60 kg)",
        },
        {
          id: "sunbathe",
          emoji: "☀️",
          title: "光合作用晒太阳",
          desc: "并排躺在三叶草草地上吸收午后暖阳，元气自然回满",
          badge: "暖阳 +2 亲密",
          badgeKind: "mood",
          fx: "vines",
          sfx: "vines",
          bridgeIcon: "☀️",
          bridgeLabel: "暖阳充电",
          friendEmote: "☀️",
          snorlaxEmote: "😌",
          particles: ["☀️", "🍃", "🍀", "✨", "💛"],
          foodDelta: 0,
          affectionDelta: 2,
          snorlaxState: "happy",
          snorlaxStageSpeech: "和妙蛙种子一起在草地上晒太阳光合作用，浑身暖洋洋的～",
          friendLine: "晒着暖融融的阳光，背上的种子都舒服地舒展开来啦！",
          snorlaxLine: "我也假装在进行「肚皮光合作用」，晒完之后胃口又变好啦～",
        },
        {
          id: "crown",
          emoji: "🌼",
          title: "编织三叶草花环",
          desc: "用灵巧藤鞭编出一顶小白花花环，戴在卡比兽头顶",
          badge: "花环祝福",
          badgeKind: "mood",
          fx: "vines",
          sfx: "chime",
          bridgeIcon: "🌼",
          bridgeLabel: "花环加冕",
          friendEmote: "🌼",
          snorlaxEmote: "🥰",
          particles: ["🌼", "🍀", "✨", "💚", "🦋"],
          foodDelta: 0,
          affectionDelta: 2,
          snorlaxState: "happy",
          snorlaxStageSpeech: "妙蛙种子给我戴上了三叶草小花环！今天我是湖畔花环大使～",
          friendLine: "悄悄用藤鞭编了好久！戴在两只尖耳朵中间刚刚好，连小蝴蝶都飞过来了！",
          snorlaxLine: "哇，好精致的小花环！我要戴着它骑小红车绕湖炫耀一整圈！",
        },
      ],
    },
    {
      id: "slowpoke",
      dex: "NO. 0079",
      name: "呆呆兽",
      subnames: "Slowpoke · ヤドン",
      type: "psychic",
      typeLabel: "属性 · 水 / 超能力",
      role: "极慢哲学发呆导师",
      emoji: "🎣",
      accent: "#df778f",
      soft: "rgba(223, 119, 143, 0.15)",
      ring: "rgba(223, 119, 143, 0.24)",
      avatar: "assets/images/friend-slowpoke.jpg",
      bio: "速度种族值 15 的慢生活终极大师！在呆呆兽眼里，连速度 30 的卡比兽骑车都算「风驰电掣」，两只凑在一起可以安静发呆一整天。",
      greetFriend: "呆……呆……（过了三秒）……呀，卡比兽，早上好……不对，已经是下午啦？",
      greetSnorlax: "没关系，在湖畔连时间也是慢悠悠的！来一起坐木栈桥放空吧～",
      tapLines: [
        {
          friend: "嗯……刚才那朵云像饭团……（五秒后）……现在它已经飘走变成棉花糖了。",
          snorlax: "哈哈，和你聊天完全不用着急，说慢一点我也听得清清楚楚！",
        },
        {
          friend: "有人问我们为什么不跑快一点……可是跑太快的话，湖风就追不上我们啦。",
          snorlax: "太有道理了！这句必须记进《卡比兽慢游哲学》第一页！",
        },
      ],
      secret:
        "有一次呆呆兽和卡比兽约定「谁先动就算输」的发呆比赛，结果从清晨一直比到橘子海日落，最后因为两只同时肚子咕噜叫而默契宣布并列冠军。",
      moves: [
        {
          id: "fishing",
          emoji: "🎣",
          title: "尾巴湖畔垂钓",
          desc: "把甜甜的粉红尾巴浸进清澈湖水，佛系钓起湖畔鲜果",
          badge: "+35 kg 食量",
          badgeKind: "food",
          fx: "zen",
          sfx: "bubbles",
          bridgeIcon: "🎣",
          bridgeLabel: "佛系垂钓",
          friendEmote: "🎣",
          snorlaxEmote: "🫐",
          particles: ["🎣", "💧", "🫐", "🌊", "✨"],
          foodDelta: 35,
          affectionDelta: 1,
          snorlaxState: "munching",
          snorlaxStageSpeech: "哇！呆呆兽的尾巴居然顺带捞上来一串冰凉湖畔树果！(+35 kg)",
          friendLine: "扑通……尾巴泡在水里凉凉的……欸，好像勾住了一整串顺流漂来的甜果子……",
          snorlaxLine: "哇塞，不愧是呆呆兽大师的佛系钓法！这串树果又冰又甜！(+35 kg)",
        },
        {
          id: "stare",
          emoji: "☁️",
          title: "极慢双人发呆大赛",
          desc: "SPD 15 与 SPD 30 的巅峰对决——比赛谁能更久不着急",
          badge: "禅意 +2 亲密",
          badgeKind: "mood",
          fx: "zen",
          sfx: "zen",
          bridgeIcon: "☁️",
          bridgeLabel: "放空发呆",
          friendEmote: "😶",
          snorlaxEmote: "😌",
          particles: ["☁️", "🍃", "✨", "🌊", "💭"],
          foodDelta: 0,
          affectionDelta: 2,
          snorlaxState: "happy",
          snorlaxStageSpeech: "和呆呆兽一起放空发呆，所有焦虑一下子全都归零啦～",
          friendLine: "呆…………（微风吹过三圈波纹）…………你刚才是不是也什么都没想？",
          snorlaxLine: "嗯……脑海里只有蓝蓝的天、软软的云，还有一点点晚饭的香气～",
        },
        {
          id: "yawn",
          emoji: "🥱",
          title: "传染式大哈欠",
          desc: "呆呆兽慢吞吞打出一个圆滚滚的大哈欠，一秒传染全场",
          badge: "同步入睡 💤",
          badgeKind: "sleep",
          fx: "hypnosis",
          sfx: "lullaby",
          bridgeIcon: "💤",
          bridgeLabel: "哈欠传染",
          friendEmote: "🥱",
          snorlaxEmote: "💤",
          particles: ["🥱", "💤", "☁️", "🌙", "✨"],
          foodDelta: 0,
          affectionDelta: 2,
          snorlaxState: "sleeping",
          snorlaxStageSpeech: "哈——啊……呆呆兽的哈欠太有魔力了，一起睡吧……Zzz",
          friendLine: "哈————啊……不知不觉太阳暖暖的，眼皮变得像云朵一样软了……",
          snorlaxLine: "哈——啊……我也被传染啦！今天的小睡就从现在开始……Zzz",
        },
      ],
    },
  ];

  const ABILITIES = {
    immunity: {
      name: "免疫（Immunity）",
      desc: "因为拥有无敌的铁胃与强健体魄，不会陷入「中毒」或「剧毒」状态。哪怕吃下放久了的树果，也能照单全收、安心午睡。",
    },
    thickfat: {
      name: "厚脂肪（Thick Fat）",
      desc: "覆盖全身的厚实软萌脂肪，让火属性与冰属性招式的伤害减半。冬天自带保暖被窝，夏天躺在树荫下也能保持凉爽惬意。",
    },
    gluttony: {
      name: "贪吃鬼（Gluttony · 隐藏特性）",
      desc: "原本 HP 降到 1/4 以下才会吃掉的树果，在 HP 一半以下就会迫不及待地提前吃掉——毕竟美食怎么能等太久呢？",
    },
  };

  const EVO_ORDER = ["munchlax", "snorlax", "gmax"];

  const EVOLUTIONS = {
    munchlax: {
      id: "munchlax",
      kind: "baby",
      title: "小卡比兽 · #0446",
      name: "小卡比兽",
      subnames: "Munchlax · ゴンベ · Gonbe",
      dex: "NATIONAL DEX #0446",
      stageBadge: "STAGE 01 · #0446",
      figureBadge: "形态图例 · #0446",
      gen: "第四世代 · 神奥",
      category: "大胃王宝可梦",
      method: "初始形态 · 大胃王宝可梦",
      image: "assets/images/evo-munchlax.jpg",
      imageAlt: "小卡比兽在湖畔草地抱着红苹果与橙橙果的形态图例",
      height: "0.6 m",
      weight: "105.0 kg",
      scalePct: 16,
      scaleLabel: "0.6 m · 小巧团子",
      quickSpecs: ["📏 身高 0.6 m", "⚖️ 体重 105.0 kg", "🍎 日食量 = 自身体重"],
      condition: "卡比兽携带「满腹薰香」培育孵化；亲密度达标后升级进化为卡比兽",
      specs: [
        { label: "身高 Height", value: "0.6 m" },
        { label: "体重 Weight", value: "105.0 kg" },
        { label: "每日食量", value: "105+ kg" },
        { label: "代表特性", value: "捡拾 / 厚脂肪" },
      ],
      bstLabel: "总和 BST 390",
      stats: [
        { name: "HP 体力", val: 135, width: 78, tone: "high" },
        { name: "攻击 ATK", val: 85, width: 56, tone: "strong" },
        { name: "防御 DEF", val: 40, width: 30, tone: "mid" },
        { name: "特攻 SPA", val: 40, width: 30, tone: "mid" },
        { name: "特防 SPD", val: 85, width: 56, tone: "strong" },
        { name: "速度 SPE", val: 5, width: 8, tone: "slow" },
      ],
      desc: "喜欢把食物藏在长长的体毛里，但常常自己忘掉藏在哪里。每天至少要吃掉和自己体重一样多的食物，几乎不咀嚼就会一口吞下，与训练家亲密度足够高后就会进化成卡比兽。",
      fieldNote:
        "🌿 湖畔观察笔记：小卡比兽在三叶草草地小跑时，毛茸茸的怀里偶尔会咕噜噜滚出昨天藏起来却忘了吃的脆苹果，连路过的皮卡丘都会笑着帮它捡回来。",
    },
    snorlax: {
      id: "snorlax",
      kind: "classic",
      title: "卡比兽 · #0143",
      name: "卡比兽",
      subnames: "Snorlax · カビゴン · Kabigon",
      dex: "NATIONAL DEX #0143",
      stageBadge: "STAGE 02 · #0143",
      figureBadge: "形态图例 · #0143",
      gen: "第一世代 · 关都",
      category: "瞌睡宝可梦",
      method: "亲密度进化 · 瞌睡宝可梦",
      image: "assets/images/evo-snorlax.jpg",
      imageAlt: "卡比兽坐在阳光湖畔草地挥手微笑的经典形态图例",
      height: "2.1 m",
      weight: "460.0 kg",
      scalePct: 44,
      scaleLabel: "2.1 m · 圆滚滚巨人",
      quickSpecs: ["📏 身高 2.1 m", "⚖️ 体重 460.0 kg", "🍽️ 日食量 400+ kg"],
      condition: "由小卡比兽通过高亲密度升级进化而成（亲密度达标即进化）",
      specs: [
        { label: "身高 Height", value: "2.1 m" },
        { label: "体重 Weight", value: "460.0 kg" },
        { label: "每日食量", value: "400+ kg" },
        { label: "代表特性", value: "免疫 / 厚脂肪" },
      ],
      bstLabel: "总和 BST 540",
      stats: [
        { name: "HP 体力", val: 160, width: 92, tone: "high" },
        { name: "攻击 ATK", val: 110, width: 72, tone: "strong" },
        { name: "防御 DEF", val: 65, width: 46, tone: "mid" },
        { name: "特攻 SPA", val: 65, width: 46, tone: "mid" },
        { name: "特防 SPD", val: 110, width: 72, tone: "strong" },
        { name: "速度 SPE", val: 30, width: 22, tone: "slow" },
      ],
      desc: "只要一天不吃够 400 公斤食物就不会满足；吃饱之后立刻进入梦乡。拥有连发霉树果也能安心消化的强健肠胃，平时温顺懒散，骑着小红车在湖边慢慢悠悠晃荡也是它的拿手好戏。",
      fieldNote:
        "🚲 湖畔观察笔记：平时不管怎么推都纹丝不动，只有吹响「宝可梦之笛」或者端出刚烤好的树果饭团时，才会慢悠悠睁开眯眯眼向你招手。",
    },
    gmax: {
      id: "gmax",
      kind: "gmax",
      title: "超极巨化卡比兽 · Gigantamax",
      name: "超极巨卡比兽",
      subnames: "Gigantamax Snorlax · キョダイマックス カビゴン",
      dex: "GALAR G-MAX · #0143",
      stageBadge: "SPECIAL · G-MAX",
      figureBadge: "形态图例 · G-MAX",
      gen: "第八世代 · 伽勒尔",
      category: "移动生态山丘",
      method: "超极巨化形态 · 身高 35.0 m+",
      image: "assets/images/evo-gmax.jpg",
      imageAlt: "超极巨卡比兽仰卧化作长满果树与草地山丘的特别形态图例",
      height: "35.0 m+",
      weight: "???.? kg",
      scalePct: 100,
      scaleLabel: "35.0 m+ · 移动山丘",
      quickSpecs: ["📏 身高 35.0 m+", "🌳 肚皮自带果树生态", "✨ 专属：超极巨资源再生"],
      condition: "拥有超极巨化因子的卡比兽，在伽勒尔能量点通过极巨腕带触发（持续 3 回合）",
      specs: [
        { label: "身高 Height", value: "35.0 m+" },
        { label: "体重 Weight", value: "???.? kg" },
        { label: "专属招式", value: "超极巨资源再生" },
        { label: "极巨体力", value: "HP 最高 ×2" },
      ],
      bstLabel: "极巨形态 · HP 翻倍",
      stats: [
        { name: "HP 极巨", val: "×2", width: 100, tone: "high" },
        { name: "攻击 ATK", val: 110, width: 72, tone: "strong" },
        { name: "防御 DEF", val: 65, width: 46, tone: "mid" },
        { name: "特攻 SPA", val: 65, width: 46, tone: "mid" },
        { name: "特防 SPD", val: 110, width: 72, tone: "strong" },
        { name: "速度 SPE", val: 30, width: 22, tone: "slow" },
      ],
      desc: "仰面躺着就能化身一座长满参天大树与青草的移动生态山丘！粘在肚皮上的树果种子与小石子跟着超极巨化能量一同爆发成长，施展专属招式「超极巨资源再生」时还能高概率回收全队吃掉的树果。",
      fieldNote:
        "☁️ 湖畔观察笔记：虽然巨大得宛如一座生机勃勃的绿色孤岛，但超极巨化后它依然懒得挪动半步——小鸟、蝴蝶和树果全都安心地栖息在它温暖的圆肚皮山坡上。",
    },
  };

  const TRIVIA_LIST = [
    {
      quote: "每天必须吃够 400 公斤食物，才会心满意足地入睡。",
      detail: "大约相当于 2000 个大苹果或者 3600 个饱满的三角饭团。在吃饱之前，任何闹钟都叫不动它去干活。",
    },
    {
      quote: "卡比兽的胃液强到连略微发霉的食物也能轻松消化。",
      detail: "正因如此它拥有「免疫」特性，从来不会吃坏肚子——吃货界的终极梦想体质！",
    },
    {
      quote: "孩子们会把睡着的卡比兽肚皮当成大蹦床，而它完全不会生气。",
      detail: "不仅软绵绵的极具弹性，卡比兽性格还超级温和，只会翻个身继续发出安稳的呼噜声。",
    },
    {
      quote: "关都地区 12 号和 16 号道路的经典路障：必须吹响「宝可梦之笛」。",
      detail: "不管是推搡还是大喊都叫不醒它，只有悠扬的宝可梦之笛旋律，能让它在美梦中缓缓睁开眼。",
    },
    {
      quote: "速度种族值只有 30，却拥有高达 160 的惊人 HP 与 110 攻击。",
      detail: "虽然平时慢吞吞的（甚至骑小红车也不紧不慢），但真认真起来，一记「终极冲击」威力惊人！",
    },
    {
      quote: "卡比兽的日文名「カビゴン」源自宝可梦设计师西野弘二的昵称。",
      detail: "据说当年开发团队里西野先生就非常爱吃又爱睡，大家干脆以他为原型创作出了这只人气爆棚的大可爱。",
    },
    {
      quote: "只要不是在吃东西，卡比兽几乎都在睡觉——但睡觉时其实也很警觉。",
      detail: "它会在睡梦中用超棒的嗅觉锁定方圆几公里内最新鲜的树果香气，闻到甜味就会默默爬起来。",
    },
    {
      quote: "睡饱再出发，是卡比兽教给训练家最重要的人生哲学。",
      detail: "世界很吵、节奏很快，但你可以随时像卡比兽一样，找一片湖边草地先歇一歇。",
    },
  ];

  const GALLERY_ITEMS = [
    {
      src: "assets/images/hero-cycling.jpg",
      tag: "10:30 · 晴空骑行",
      title: "湖畔小红车漫游",
      desc: "哪怕体重 460 公斤、速度只有 30，迎着夏日晴空和微风慢慢踩着小红车，也能把沿途的云和湖光都看个够。",
    },
    {
      src: "assets/images/scene-nap.jpg",
      tag: "13:30 · 树荫午睡",
      title: "三叶草草地大睡午觉",
      desc: "大橡树的树荫刚好洒在圆滚滚的肚皮上，小白蝶停在肚子上打盹，连风都放轻了脚步。",
    },
    {
      src: "assets/images/scene-feast.jpg",
      tag: "16:30 · 树果野餐",
      title: "400 kg 湖畔树果野餐会",
      desc: "红白格子野餐垫已经铺好！冰甜的橙橙果、多汁的文柚果、红苹果和刚捏好的大饭团，一个都不能少。",
    },
    {
      src: "assets/images/scene-sunset-flute.jpg",
      tag: "18:45 · 橘子海晚风",
      title: "木栈桥日落与宝可梦之笛",
      desc: "把小红车停在身旁，赤着脚坐在湖畔木栈桥上看橘子色的晚霞落进水面，等待下一首悠扬的笛声。",
    },
  ];

  const ROUTINE_SLOTS = [
    {
      id: "morning",
      startHour: 6,
      endHour: 10,
      time: "06:00 – 10:00",
      icon: "🍙",
      title: "自然醒 & 晨间树果早餐",
      desc: "揉揉眼睛闻着露水香气醒来，先吃掉今日份的前 120 公斤早餐补充元气。",
      moodText: "正在湖边慢慢享用早安饭团与新鲜露水树果～",
    },
    {
      id: "cycling",
      startHour: 10,
      endHour: 13,
      time: "10:00 – 13:00",
      icon: "🚲",
      title: "骑上小红车湖畔兜风",
      desc: "沿着晴空下的环湖步道慢悠悠骑行，看云朵倒映在水面，给路过的小镇居民挥手打招呼。",
      moodText: "正在晴空下骑着小红车沿湖吹风兜风中！",
    },
    {
      id: "nap",
      startHour: 13,
      endHour: 16,
      time: "13:00 – 16:00",
      icon: "💤",
      title: "大橡树下的黄金午睡",
      desc: "一天中最神圣的三小时！躺在柔软的三叶草草地上，让蝴蝶落在肚皮上一起打盹。",
      moodText: "正在三叶草草地的大树荫下发出安心的呼噜声……Zzz",
    },
    {
      id: "feast",
      startHour: 16,
      endHour: 18,
      time: "16:00 – 18:00",
      icon: "🍓",
      title: "400kg 目标冲刺野餐会",
      desc: "铺开格子野餐布，一次性扫光橙橙果、文柚果、苹果与饭团篮，幸福感直接拉满！",
      moodText: "正在红白格子野餐垫上大口炫树果与饭团！",
    },
    {
      id: "sunset",
      startHour: 18,
      endHour: 21,
      time: "18:00 – 21:00",
      icon: "🌅",
      title: "木栈桥晚风与日落发呆",
      desc: "坐在湖畔木栈桥边晃着脚丫看夕阳染红云层，听微风和远处飘来的宝可梦之笛旋律。",
      moodText: "正在木栈桥边晃着圆脚丫看橘子海晚霞～",
    },
    {
      id: "night",
      startHour: 21,
      endHour: 6,
      time: "21:00 – 06:00",
      icon: "🌙",
      title: "星空下的深沉美梦",
      desc: "心满意足吃够 400 公斤后，伴着湖畔虫鸣与晚风沉入甜美梦乡。晚安，明天见！",
      moodText: "已经吃饱喝足，伴着湖畔星光沉沉入睡啦……Zzz",
    },
  ];

  const BELLY_QUOTES = [
    "软绵绵的吧？欢迎把头靠过来一起发呆～",
    "嘿嘿，痒痒的……不过再多揉两下也没关系！",
    "肚皮弹力满分！今天的治愈能量已为你充满 ✨",
    "呼噜呼噜……这个力道刚刚好，快要睡着啦～",
    "摸摸卡比兽的圆肚皮，烦恼都会像云一样飘走！",
  ];

  /* ------------------------------------------------------------------------
     Web Audio API Synthesizer (Poké Flute & Cute UI SFX)
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  let soundEnabled = true;

  function ensureAudioContext() {
    if (!soundEnabled) return null;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone({ freq, startTime, duration, type = "sine", gainPeak = 0.14, vibrato = false }) {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2400, startTime);

    if (vibrato) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(5.4, startTime);
      lfoGain.gain.setValueAtTime(4.2, startTime);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start(startTime);
      lfo.stop(startTime + duration + 0.05);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.045);
    gain.gain.exponentialRampToValueAtTime(gainPeak * 0.72, startTime + duration * 0.65);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  function playPokeFluteMelody() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.03;
    // Gentle nostalgic flute-inspired pentatonic phrase (E5 - F5 - G5 - C6 - A5 - G5 - E5)
    const notes = [
      { f: 659.25, t: 0.0, d: 0.28 },
      { f: 698.46, t: 0.26, d: 0.24 },
      { f: 783.99, t: 0.48, d: 0.42 },
      { f: 1046.5, t: 0.92, d: 0.36 },
      { f: 880.0, t: 1.28, d: 0.3 },
      { f: 783.99, t: 1.56, d: 0.56 },
    ];
    notes.forEach((n) => {
      playTone({ freq: n.f, startTime: now + n.t, duration: n.d, type: "triangle", gainPeak: 0.13, vibrato: true });
      playTone({ freq: n.f * 2, startTime: now + n.t, duration: n.d, type: "sine", gainPeak: 0.028, vibrato: false });
    });
  }

  function playMunchSfx() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    playTone({ freq: 340, startTime: now, duration: 0.11, type: "triangle", gainPeak: 0.1 });
    playTone({ freq: 460, startTime: now + 0.14, duration: 0.11, type: "triangle", gainPeak: 0.1 });
    playTone({ freq: 587.33, startTime: now + 0.28, duration: 0.18, type: "sine", gainPeak: 0.11 });
  }

  function playBoingSfx() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.01;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(290, now + 0.28);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  function playCelebrationChime() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.03;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      playTone({ freq: f, startTime: now + idx * 0.1, duration: 0.42, type: "sine", gainPeak: 0.12 });
    });
  }

  function playLullabySfx() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    playTone({ freq: 392.0, startTime: now, duration: 0.28, type: "sine", gainPeak: 0.085 });
    playTone({ freq: 329.63, startTime: now + 0.26, duration: 0.42, type: "sine", gainPeak: 0.08 });
  }

  function playSplashSfx() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    // Soft filtered water mist hiss + sparkling droplets
    const bufferSize = Math.floor(ctx.sampleRate * 0.28);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1400, now);
    filter.Q.setValueAtTime(1.2, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);

    [587.33, 783.99, 1046.5].forEach((f, idx) => {
      playTone({ freq: f, startTime: now + 0.06 + idx * 0.075, duration: 0.16, type: "sine", gainPeak: 0.08 });
    });
  }

  function playHypnosisSfx() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    [523.25, 493.88, 440.0, 392.0].forEach((f, idx) => {
      playTone({
        freq: f,
        startTime: now + idx * 0.16,
        duration: 0.34,
        type: "triangle",
        gainPeak: 0.085,
        vibrato: true,
      });
    });
  }

  function playBubblePopSfx() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.01;
    [0, 0.11, 0.23].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const base = 360 + idx * 110;
      osc.type = "sine";
      osc.frequency.setValueAtTime(base, now + offset);
      osc.frequency.exponentialRampToValueAtTime(base * 1.9, now + offset + 0.09);
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.095, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.12);
    });
  }

  function playSparkSfx() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    // Playful sparkling electric chirp (cute double-beep + shimmer)
    playTone({ freq: 880.0, startTime: now, duration: 0.1, type: "triangle", gainPeak: 0.1 });
    playTone({ freq: 1174.66, startTime: now + 0.11, duration: 0.14, type: "triangle", gainPeak: 0.1 });
    playTone({ freq: 1567.98, startTime: now + 0.24, duration: 0.18, type: "sine", gainPeak: 0.08 });
  }

  function playJigglyLullabySfx() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.03;
    // Gentle original dreamy lullaby phrase
    const notes = [
      { f: 523.25, t: 0.0, d: 0.34 },
      { f: 659.25, t: 0.32, d: 0.26 },
      { f: 587.33, t: 0.56, d: 0.32 },
      { f: 493.88, t: 0.88, d: 0.32 },
      { f: 523.25, t: 1.2, d: 0.54 },
    ];
    notes.forEach((n) => {
      playTone({ freq: n.f, startTime: now + n.t, duration: n.d, type: "sine", gainPeak: 0.1, vibrato: true });
    });
  }

  function playVineRustleSfx() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    [392.0, 493.88, 587.33, 783.99].forEach((f, idx) => {
      playTone({ freq: f, startTime: now + idx * 0.07, duration: 0.26, type: "triangle", gainPeak: 0.085 });
    });
  }

  function playZenBellSfx() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    playTone({ freq: 440.0, startTime: now, duration: 0.65, type: "sine", gainPeak: 0.09 });
    playTone({ freq: 659.25, startTime: now + 0.06, duration: 0.58, type: "sine", gainPeak: 0.05 });
  }

  function playPartyFanfareSfx() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    [523.25, 659.25, 783.99, 659.25, 880.0, 1046.5].forEach((f, idx) => {
      playTone({ freq: f, startTime: now + idx * 0.085, duration: 0.3, type: "triangle", gainPeak: 0.1 });
    });
  }

  function playFriendSfx(kind) {
    switch (kind) {
      case "splash":
        playSplashSfx();
        break;
      case "hypnosis":
        playHypnosisSfx();
        break;
      case "bubbles":
        playBubblePopSfx();
        break;
      case "spark":
        playSparkSfx();
        break;
      case "lullabySong":
        playJigglyLullabySfx();
        break;
      case "lullaby":
        playLullabySfx();
        break;
      case "vines":
        playVineRustleSfx();
        break;
      case "zen":
        playZenBellSfx();
        break;
      case "munch":
        playMunchSfx();
        break;
      case "boing":
        playBoingSfx();
        break;
      case "chime":
        playCelebrationChime();
        break;
      case "party":
        playPartyFanfareSfx();
        break;
      default:
        playBoingSfx();
    }
  }

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Theme & Sound Controls + Header Scroll + Progress Bike
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("themeToggle");
  const soundToggleBtn = document.getElementById("soundToggle");
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  function applyTheme(theme) {
    if (theme === "dusk") {
      htmlEl.setAttribute("data-theme", "dusk");
      if (themeToggleBtn) {
        themeToggleBtn.innerHTML = '<span aria-hidden="true">🌙</span><span class="btn-label">晚风模式</span>';
        themeToggleBtn.setAttribute("aria-pressed", "true");
      }
    } else {
      htmlEl.removeAttribute("data-theme");
      if (themeToggleBtn) {
        themeToggleBtn.innerHTML = '<span aria-hidden="true">☀️</span><span class="btn-label">晴空模式</span>';
        themeToggleBtn.setAttribute("aria-pressed", "false");
      }
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch (_) {}
  }

  // Init Theme
  const savedTheme = (() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.theme);
    } catch (_) {
      return null;
    }
  })();
  applyTheme(savedTheme === "dusk" ? "dusk" : "day");

  themeToggleBtn?.addEventListener("click", () => {
    const isDusk = htmlEl.getAttribute("data-theme") === "dusk";
    const next = isDusk ? "day" : "dusk";
    applyTheme(next);
    showToast(next === "dusk" ? "已切换至晚风日落模式 🌅" : "已切换至晴空湖畔模式 ☀️");
  });

  soundToggleBtn?.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.classList.toggle("is-active", soundEnabled);
    soundToggleBtn.setAttribute("aria-pressed", String(soundEnabled));
    soundToggleBtn.innerHTML = soundEnabled
      ? '<span aria-hidden="true">🪈</span><span class="btn-label">音效已开</span>'
      : '<span aria-hidden="true">🔇</span><span class="btn-label">已静音</span>';
    showToast(soundEnabled ? "宝可梦之笛与互动音效已开启 🎵" : "已切换为静音模式");
  });

  navToggle?.addEventListener("click", () => {
    const expanded = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(expanded));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${pct}%`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollTop > 32);
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // Active nav highlight via IntersectionObserver
  const sections = document.querySelectorAll("main section[id]");
  const navAnchorMap = new Map();
  navLinks?.querySelectorAll("a[href^='#']").forEach((a) => {
    navAnchorMap.set(a.getAttribute("href").slice(1), a);
  });

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navAnchorMap.forEach((a) => a.classList.remove("active"));
            const targetLink = navAnchorMap.get(entry.target.id);
            targetLink?.classList.add("active");
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px" }
    );
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ------------------------------------------------------------------------
     Section 2: Interactive Snorlax Playground State Machine
     ------------------------------------------------------------------------ */
  const stageCard = document.getElementById("snorlaxStage");
  const snorlaxSvg = document.getElementById("snorlaxSvg");
  const moodPill = document.getElementById("moodPill");
  const moodText = document.getElementById("moodText");
  const speechBubble = document.getElementById("speechBubble");
  const particleLayer = document.getElementById("particleLayer");
  const feastValueEl = document.getElementById("feastValue");
  const feastBarEl = document.getElementById("feastBar");
  const feastStatusEl = document.getElementById("feastStatus");
  const affectionCountEl = document.getElementById("affectionCount");
  const resetFeastBtn = document.getElementById("resetFeastBtn");

  const MOOD_LABELS = {
    sleeping: "酣睡中 · Zzz",
    awake: "精神满满 · 醒来啦",
    munching: "大口干饭中！",
    happy: "心情超棒 · 软乎乎",
    full: "400kg 达成 · 幸福冬眠",
  };

  let foodKg = (() => {
    try {
      return Math.max(0, Number(localStorage.getItem(STORAGE_KEYS.foodKg)) || 0);
    } catch (_) {
      return 0;
    }
  })();

  let affection = (() => {
    try {
      return Math.max(0, Number(localStorage.getItem(STORAGE_KEYS.affection)) || 3);
    } catch (_) {
      return 3;
    }
  })();

  let currentState = foodKg >= 400 ? "full" : "sleeping";
  let stateTimeout = null;
  let quoteIdx = 0;

  function setSnorlaxState(nextState, speech) {
    currentState = nextState;
    if (stageCard) stageCard.setAttribute("data-state", nextState);
    if (moodPill) moodPill.setAttribute("data-mood", nextState);
    if (moodText) moodText.textContent = MOOD_LABELS[nextState] || MOOD_LABELS.sleeping;

    if (speech && speechBubble) {
      speechBubble.textContent = speech;
      speechBubble.classList.remove("pop");
      void speechBubble.offsetWidth;
      speechBubble.classList.add("pop");
    }
  }

  function updateMeters() {
    const pct = Math.min(100, (foodKg / 400) * 100);
    if (feastValueEl) feastValueEl.textContent = `${foodKg} / 400 kg`;
    if (feastBarEl) feastBarEl.style.width = `${pct}%`;
    if (affectionCountEl) affectionCountEl.textContent = `${affection}`;

    if (feastStatusEl) {
      if (foodKg === 0) {
        feastStatusEl.textContent = "肚子咕噜咕噜响，还没开饭呢～";
      } else if (foodKg < 200) {
        feastStatusEl.textContent = `才刚垫了个底，距离心满意足还差 ${400 - foodKg} kg！`;
      } else if (foodKg < 400) {
        feastStatusEl.textContent = `越吃越开心啦！再喂 ${400 - foodKg} kg 就能安稳午睡～`;
      } else {
        feastStatusEl.textContent = "今日 400 kg 达标！卡比兽露出了全世界最安详的笑容 ✨";
      }
    }

    try {
      localStorage.setItem(STORAGE_KEYS.foodKg, String(foodKg));
      localStorage.setItem(STORAGE_KEYS.affection, String(affection));
    } catch (_) {}
  }

  function spawnParticles(emojis, count = 6, originX = 50, originY = 48) {
    if (!particleLayer) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "floating-particle";
      el.textContent = emojis[i % emojis.length];
      const offsetX = (Math.random() - 0.5) * 34;
      const offsetY = (Math.random() - 0.5) * 14;
      el.style.left = `${originX + offsetX}%`;
      el.style.top = `${originY + offsetY}%`;
      el.style.setProperty("--dx", `${(Math.random() - 0.5) * 70}px`);
      el.style.setProperty("--rot", `${(Math.random() - 0.5) * 28}deg`);
      el.style.setProperty("--rot2", `${(Math.random() - 0.5) * 36}deg`);
      el.style.animationDelay = `${i * 75}ms`;
      particleLayer.appendChild(el);
      setTimeout(() => el.remove(), 1450);
    }
  }

  function spawnFlyingFood(emoji) {
    if (!particleLayer) return;
    const el = document.createElement("span");
    el.className = "flying-food";
    el.textContent = emoji;
    particleLayer.appendChild(el);
    setTimeout(() => el.remove(), 650);
  }

  function feedSnorlax(kg, emoji, itemName) {
    clearTimeout(stateTimeout);
    const wasFull = foodKg >= 400;
    foodKg += kg;
    affection += 1;

    spawnFlyingFood(emoji);
    playMunchSfx();

    setSnorlaxState("munching", `啊呜啊呜！${itemName}好香甜呀！(+${kg} kg)`);
    updateMeters();

    setTimeout(() => {
      spawnParticles([emoji, "✨", "💛"], 6, 52, 42);
    }, 320);

    stateTimeout = setTimeout(() => {
      if (!wasFull && foodKg >= 400) {
        playCelebrationChime();
        spawnParticles(["🎉", "✨", "💛", "🫐", "🍙", "💤"], 12, 50, 45);
        setSnorlaxState("full", "400 公斤达成！心满意足进入幸福冬眠模式啦～呼噜 Zzz");
        showToast("🎉 恭喜！今日 400 kg 美食目标达成！");
      } else if (foodKg >= 400) {
        setSnorlaxState("full", `虽然已经吃饱了，但甜点装在另一个胃里～（累计 ${foodKg} kg）`);
      } else {
        setSnorlaxState("happy", `好好吃！还想再来一点树果～（已吃 ${foodKg} / 400 kg）`);
      }
    }, 1150);
  }

  function wakeWithFlute(scrollIntoView = false) {
    clearTimeout(stateTimeout);
    playPokeFluteMelody();
    affection += 1;
    updateMeters();

    if (scrollIntoView) {
      document.getElementById("playground")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    spawnParticles(["🎵", "🎶", "✨", "🍃"], 8, 50, 34);
    setSnorlaxState("awake", "♪ 听到宝可梦之笛的旋律了！揉揉眼睛，准备骑小红车出门兜风啦～");
    showToast("🪈 悠扬的宝可梦之笛响起了！");

    stateTimeout = setTimeout(() => {
      setSnorlaxState("happy", "醒过来吹吹湖边的微风真舒服呀，要喂我一颗树果吗？");
    }, 4200);
  }

  function patBelly() {
    clearTimeout(stateTimeout);
    playBoingSfx();
    affection += 1;
    updateMeters();

    if (snorlaxSvg) {
      snorlaxSvg.classList.remove("squish");
      void snorlaxSvg.offsetWidth;
      snorlaxSvg.classList.add("squish");
    }

    const quote = BELLY_QUOTES[quoteIdx % BELLY_QUOTES.length];
    quoteIdx += 1;

    spawnParticles(["💛", "✨", "🐾"], 6, 50, 56);
    setSnorlaxState("happy", quote);

    stateTimeout = setTimeout(() => {
      if (foodKg >= 400) {
        setSnorlaxState("full", "吃得圆鼓鼓的，靠着肚皮一起睡午觉吧……Zzz");
      }
    }, 3800);
  }

  function putToNap() {
    clearTimeout(stateTimeout);
    playLullabySfx();
    spawnParticles(["💤", "☁️", "🍃"], 5, 58, 34);
    setSnorlaxState("sleeping", "呼噜……呼噜……再睡五分钟就去骑车……Zzz");
  }

  // Bind playground events
  document.querySelectorAll("[data-feed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const kg = Number(btn.getAttribute("data-kg")) || 40;
      const emoji = btn.getAttribute("data-emoji") || "🫐";
      const label = btn.getAttribute("data-label") || "树果";
      feedSnorlax(kg, emoji, label);
    });
  });

  document.getElementById("fluteActionBtn")?.addEventListener("click", () => wakeWithFlute(false));
  document.getElementById("heroFluteBtn")?.addEventListener("click", () => wakeWithFlute(true));
  document.getElementById("patBellyBtn")?.addEventListener("click", patBelly);
  document.getElementById("napActionBtn")?.addEventListener("click", putToNap);

  snorlaxSvg?.addEventListener("click", patBelly);
  snorlaxSvg?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      patBelly();
    }
  });

  resetFeastBtn?.addEventListener("click", () => {
    foodKg = 0;
    updateMeters();
    setSnorlaxState("sleeping", "新的一天开始啦！今天也要朝 400 公斤树果出发～");
    showToast("今日食量已重置为 0 kg");
  });

  // Initialize Playground UI
  setSnorlaxState(
    currentState,
    currentState === "full"
      ? "今天已经吃饱 400 公斤啦！正安稳地晒着太阳打盹……Zzz"
      : "呼噜……欢迎来到湖畔小屋，点点我的圆肚皮或吹响笛子叫醒我吧～"
  );
  updateMeters();

  function syncFriendInteractionWithSnorlax({ foodDelta = 0, affectionDelta = 1, snorlaxState = "happy", snorlaxSpeech = "" }) {
    clearTimeout(stateTimeout);
    const wasFull = foodKg >= 400;
    foodKg += foodDelta;
    affection += affectionDelta;
    updateMeters();

    if (snorlaxState && snorlaxSpeech) {
      setSnorlaxState(snorlaxState, snorlaxSpeech);
    }

    if (foodDelta > 0 && !wasFull && foodKg >= 400) {
      setTimeout(() => {
        playCelebrationChime();
        spawnParticles(["🎉", "✨", "💛", "🫐", "🍙", "💤"], 10, 50, 45);
        setSnorlaxState("full", "在湖畔朋友们的投喂下达成 400 公斤啦！心满意足进入幸福冬眠……Zzz");
        showToast("🎉 好朋友助力成功！今日 400 kg 美食目标达成！");
      }, 650);
    } else if (snorlaxState === "munching") {
      stateTimeout = setTimeout(() => {
        setSnorlaxState(
          foodKg >= 400 ? "full" : "happy",
          foodKg >= 400
            ? `和湖畔朋友们一起吃得超满足！（累计 ${foodKg} kg）`
            : `好朋友送的美食太好吃了～（已吃 ${foodKg} / 400 kg）`
        );
      }, 1800);
    }
  }

  /* ------------------------------------------------------------------------
     Section 3: Snorlax's Friends Interactive Hangout (#friends)
     ------------------------------------------------------------------------ */
  const friendsRosterEl = document.getElementById("friendsRoster");
  const friendStageEl = document.getElementById("friendStage");
  const friendParticleLayer = document.getElementById("friendParticleLayer");
  const friendStatusTextEl = document.getElementById("friendStatusText");
  const friendSyncBadgeEl = document.getElementById("friendSyncBadge");
  const activeFriendActorBtn = document.getElementById("activeFriendActor");
  const stageSnorlaxActorBtn = document.getElementById("stageSnorlaxActor");
  const stageFriendImgEl = document.getElementById("stageFriendImg");
  const stageFriendBadgeEl = document.getElementById("stageFriendBadge");
  const friendEmoteEl = document.getElementById("friendEmote");
  const snorlaxCoopEmoteEl = document.getElementById("snorlaxCoopEmote");
  const bridgeFxOrbEl = document.getElementById("bridgeFxOrb");
  const bridgeLabelEl = document.getElementById("bridgeLabel");
  const friendDialogueRowEl = document.getElementById("friendDialogueRow");
  const snorlaxDialogueRowEl = document.getElementById("snorlaxDialogueRow");
  const friendSpeakerEl = document.getElementById("friendSpeaker");
  const friendLineEl = document.getElementById("friendLine");
  const snorlaxReplyEl = document.getElementById("snorlaxReply");
  const friendDexNoEl = document.getElementById("friendDexNo");
  const friendTypeBadgeEl = document.getElementById("friendTypeBadge");
  const friendRoleTagEl = document.getElementById("friendRoleTag");
  const friendNameEl = document.getElementById("friendName");
  const friendSubnamesEl = document.getElementById("friendSubnames");
  const friendBondRankEl = document.getElementById("friendBondRank");
  const friendBondStarsEl = document.getElementById("friendBondStars");
  const friendBioEl = document.getElementById("friendBio");
  const friendMovesListEl = document.getElementById("friendMovesList");
  const friendSecretBoxEl = document.getElementById("friendSecretBox");
  const secretTitleEl = document.getElementById("secretTitle");
  const secretProgressEl = document.getElementById("secretProgress");
  const secretContentEl = document.getElementById("secretContent");
  const totalFriendInteractionsEl = document.getElementById("totalFriendInteractions");
  const friendsPartyBtn = document.getElementById("friendsPartyBtn");

  const BOND_RANKS = [
    { min: 0, label: "Lv.1 湖畔新邻", stars: 1 },
    { min: 2, label: "Lv.2 湖畔熟面孔", stars: 2 },
    { min: 4, label: "Lv.3 野餐好搭子", stars: 3 },
    { min: 7, label: "Lv.4 最佳慢游友", stars: 4 },
    { min: 10, label: "Lv.5 湖畔灵魂挚友", stars: 5 },
  ];

  const SECRET_UNLOCK_THRESHOLD = 3;

  let friendBonds = (() => {
    const defaults = {};
    FRIENDS_DATA.forEach((f) => {
      defaults[f.id] = 0;
    });
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.friendBonds) || "{}");
      if (parsed && typeof parsed === "object") {
        FRIENDS_DATA.forEach((f) => {
          defaults[f.id] = Math.max(0, Number(parsed[f.id]) || 0);
        });
      }
    } catch (_) {}
    return defaults;
  })();

  let activeFriendId = FRIENDS_DATA[0].id;
  let friendFxTimer = null;
  let friendTapCounts = {};

  function saveFriendBonds() {
    try {
      localStorage.setItem(STORAGE_KEYS.friendBonds, JSON.stringify(friendBonds));
    } catch (_) {}
  }

  function getFriendById(id) {
    return FRIENDS_DATA.find((f) => f.id === id) || FRIENDS_DATA[0];
  }

  function getBondInfo(count) {
    let info = BOND_RANKS[0];
    for (const rank of BOND_RANKS) {
      if (count >= rank.min) info = rank;
    }
    return info;
  }

  function spawnFriendParticles(emojis, count = 8) {
    if (!friendParticleLayer) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "floating-particle";
      el.textContent = emojis[i % emojis.length];
      el.style.left = `${22 + Math.random() * 56}%`;
      el.style.top = `${30 + Math.random() * 34}%`;
      el.style.setProperty("--dx", `${(Math.random() - 0.5) * 90}px`);
      el.style.setProperty("--rot", `${(Math.random() - 0.5) * 32}deg`);
      el.style.setProperty("--rot2", `${(Math.random() - 0.5) * 40}deg`);
      el.style.animationDelay = `${i * 65}ms`;
      friendParticleLayer.appendChild(el);
      setTimeout(() => el.remove(), 1450);
    }
  }

  function triggerDialoguePop() {
    [friendDialogueRowEl, snorlaxDialogueRowEl].forEach((row) => {
      if (!row) return;
      row.classList.remove("pop");
      void row.offsetWidth;
      row.classList.add("pop");
    });
  }

  function setFriendStageFx(fxName, durationMs = 1500) {
    if (!friendStageEl) return;
    clearTimeout(friendFxTimer);
    friendStageEl.setAttribute("data-fx", fxName);
    friendStageEl.classList.remove("is-reacting");
    void friendStageEl.offsetWidth;
    friendStageEl.classList.add("is-reacting");

    friendFxTimer = setTimeout(() => {
      friendStageEl.classList.remove("is-reacting");
      friendStageEl.setAttribute("data-fx", "idle");
    }, durationMs);
  }

  function updateFriendSyncHint(text, highlight = false) {
    if (!friendSyncBadgeEl) return;
    friendSyncBadgeEl.textContent = text;
    friendSyncBadgeEl.classList.toggle("is-synced", highlight);
  }

  function updateTotalFriendCount() {
    if (!totalFriendInteractionsEl) return;
    const total = Object.values(friendBonds).reduce((sum, n) => sum + n, 0);
    totalFriendInteractionsEl.textContent = `${total} 次`;
  }

  function renderFriendsRoster() {
    if (!friendsRosterEl) return;
    friendsRosterEl.innerHTML = FRIENDS_DATA.map((friend) => {
      const isActive = friend.id === activeFriendId;
      const count = friendBonds[friend.id] || 0;
      return `
        <button
          type="button"
          class="friend-chip-card ${isActive ? "active" : ""}"
          role="tab"
          aria-selected="${isActive}"
          data-friend-id="${friend.id}"
          style="--friend-accent: ${friend.accent}; --friend-soft: ${friend.soft}; --friend-ring: ${friend.ring};"
        >
          <span class="friend-chip-emoji" aria-hidden="true">${friend.emoji}</span>
          <span class="friend-chip-avatar">
            <img src="${friend.avatar}" alt="${friend.name}头像" width="136" height="136" loading="lazy" />
          </span>
          <span class="friend-chip-name">${friend.name}</span>
          <span class="friend-chip-sub">${friend.dex}</span>
          <span class="friend-chip-hearts" data-bond-badge="${friend.id}">💛 ${count}</span>
        </button>
      `;
    }).join("");

    friendsRosterEl.querySelectorAll("[data-friend-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextId = btn.getAttribute("data-friend-id");
        if (nextId) {
          selectFriend(nextId, true);
        }
      });
    });
  }

  function syncFriendsRosterState() {
    if (!friendsRosterEl) return;
    friendsRosterEl.querySelectorAll("[data-friend-id]").forEach((btn) => {
      const id = btn.getAttribute("data-friend-id");
      const isActive = id === activeFriendId;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
      const badge = btn.querySelector("[data-bond-badge]");
      if (badge) {
        badge.textContent = `💛 ${friendBonds[id] || 0}`;
      }
    });
  }

  function renderActiveFriendMoves(friend) {
    if (!friendMovesListEl) return;
    friendMovesListEl.innerHTML = friend.moves
      .map(
        (move) => `
        <button type="button" class="friend-move-btn" data-friend-move="${move.id}">
          <span class="friend-move-left">
            <span class="action-emoji" aria-hidden="true">${move.emoji}</span>
            <span class="friend-move-meta">
              <strong>${move.title}</strong>
              <span>${move.desc}</span>
            </span>
          </span>
          <span class="friend-move-effect is-${move.badgeKind}">${move.badge}</span>
        </button>
      `
      )
      .join("");

    friendMovesListEl.querySelectorAll("[data-friend-move]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const moveId = btn.getAttribute("data-friend-move");
        const move = friend.moves.find((m) => m.id === moveId);
        if (move) triggerFriendMove(friend, move);
      });
    });
  }

  function renderActiveFriendDetails(friend) {
    const count = friendBonds[friend.id] || 0;
    const bond = getBondInfo(count);
    const starsStr = "★".repeat(bond.stars) + "☆".repeat(5 - bond.stars);

    if (friendDexNoEl) friendDexNoEl.textContent = friend.dex;
    if (friendTypeBadgeEl) {
      friendTypeBadgeEl.textContent = friend.typeLabel;
      friendTypeBadgeEl.setAttribute("data-type", friend.type);
    }
    if (friendRoleTagEl) friendRoleTagEl.textContent = friend.role;
    if (friendNameEl) friendNameEl.textContent = friend.name;
    if (friendSubnamesEl) friendSubnamesEl.textContent = friend.subnames;
    if (friendBondRankEl) friendBondRankEl.textContent = bond.label;
    if (friendBondStarsEl) friendBondStarsEl.textContent = starsStr;
    if (friendBioEl) friendBioEl.textContent = friend.bio;

    if (friendSecretBoxEl && secretTitleEl && secretProgressEl && secretContentEl) {
      const unlocked = count >= SECRET_UNLOCK_THRESHOLD;
      friendSecretBoxEl.classList.toggle("unlocked", unlocked);
      secretTitleEl.textContent = unlocked
        ? `🔓 已解锁 · ${friend.name}的湖畔小秘密`
        : `🔒 湖畔小秘密（与${friend.name}互动 ${SECRET_UNLOCK_THRESHOLD} 次解锁）`;
      secretProgressEl.textContent = `${Math.min(count, SECRET_UNLOCK_THRESHOLD)} / ${SECRET_UNLOCK_THRESHOLD}`;
      secretContentEl.textContent = unlocked
        ? friend.secret
        : `再和${friend.name}互动 ${SECRET_UNLOCK_THRESHOLD - count} 次，就能看到它和卡比兽之间悄悄珍藏的湖畔小故事啦～`;
    }

    updateTotalFriendCount();
  }

  function incrementFriendBond(friend, delta = 1) {
    const prev = friendBonds[friend.id] || 0;
    const next = prev + delta;
    friendBonds[friend.id] = next;
    saveFriendBonds();

    if (prev < SECRET_UNLOCK_THRESHOLD && next >= SECRET_UNLOCK_THRESHOLD) {
      setTimeout(() => {
        showToast(`🔓 解锁了${friend.name}与卡比兽的湖畔小秘密！`);
      }, 300);
    }
    syncFriendsRosterState();
    renderActiveFriendDetails(getFriendById(activeFriendId));
  }

  function selectFriend(friendId, withGreetingFx = false) {
    const friend = getFriendById(friendId);
    activeFriendId = friend.id;

    if (friendStageEl) {
      friendStageEl.setAttribute("data-friend", friend.id);
    }
    if (stageFriendImgEl) {
      stageFriendImgEl.src = friend.avatar;
      stageFriendImgEl.alt = `${friend.name}头像`;
    }
    if (stageFriendBadgeEl) stageFriendBadgeEl.textContent = friend.name;
    if (friendEmoteEl) friendEmoteEl.textContent = friend.emoji;
    if (snorlaxCoopEmoteEl) snorlaxCoopEmoteEl.textContent = "😊";
    if (bridgeFxOrbEl) bridgeFxOrbEl.textContent = friend.emoji;
    if (bridgeLabelEl) bridgeLabelEl.textContent = "湖畔相聚";
    if (friendStatusTextEl) friendStatusTextEl.textContent = `${friend.name}已来到湖畔 · 准备互动`;
    if (friendSpeakerEl) friendSpeakerEl.textContent = friend.name;
    if (friendLineEl) friendLineEl.textContent = friend.greetFriend;
    if (snorlaxReplyEl) snorlaxReplyEl.textContent = friend.greetSnorlax;

    updateFriendSyncHint("💡 点击头像打招呼，或点击右侧招式联动", false);
    syncFriendsRosterState();
    renderActiveFriendDetails(friend);
    renderActiveFriendMoves(friend);

    if (withGreetingFx) {
      playFriendSfx(friend.moves[0]?.sfx || "boing");
      setFriendStageFx("greet", 900);
      spawnFriendParticles([friend.emoji, "✨", "💛"], 5);
      triggerDialoguePop();
    }
  }

  function triggerFriendMove(friend, move) {
    playFriendSfx(move.sfx);
    setFriendStageFx(move.fx, 1600);
    spawnFriendParticles(move.particles, 9);

    if (friendStatusTextEl) friendStatusTextEl.textContent = `${friend.name}正在施展「${move.title}」`;
    if (friendEmoteEl) friendEmoteEl.textContent = move.friendEmote;
    if (snorlaxCoopEmoteEl) snorlaxCoopEmoteEl.textContent = move.snorlaxEmote;
    if (bridgeFxOrbEl) bridgeFxOrbEl.textContent = move.bridgeIcon;
    if (bridgeLabelEl) bridgeLabelEl.textContent = move.bridgeLabel;
    if (friendSpeakerEl) friendSpeakerEl.textContent = friend.name;
    if (friendLineEl) friendLineEl.textContent = move.friendLine;
    if (snorlaxReplyEl) snorlaxReplyEl.textContent = move.snorlaxLine;
    triggerDialoguePop();

    incrementFriendBond(friend, 1);

    syncFriendInteractionWithSnorlax({
      foodDelta: move.foodDelta || 0,
      affectionDelta: move.affectionDelta || 1,
      snorlaxState: move.snorlaxState,
      snorlaxSpeech: move.snorlaxStageSpeech,
    });

    if (move.foodDelta > 0) {
      updateFriendSyncHint(`🔗 已同步投喂卡比兽 +${move.foodDelta} kg！`, true);
    } else if (move.snorlaxState === "sleeping") {
      updateFriendSyncHint("🔗 卡比兽已在互动小屋进入美梦 Zzz", true);
    } else {
      updateFriendSyncHint(`🔗 湖畔亲密度 +${move.affectionDelta || 1} ❤️`, true);
    }
  }

  activeFriendActorBtn?.addEventListener("click", () => {
    const friend = getFriendById(activeFriendId);
    const idx = friendTapCounts[friend.id] || 0;
    const pair = friend.tapLines[idx % friend.tapLines.length];
    friendTapCounts[friend.id] = idx + 1;

    playBoingSfx();
    setFriendStageFx("greet", 1000);
    spawnFriendParticles([friend.emoji, "💛", "✨"], 6);

    if (friendStatusTextEl) friendStatusTextEl.textContent = `和${friend.name}挥手打招呼啦！`;
    if (friendEmoteEl) friendEmoteEl.textContent = "👋";
    if (snorlaxCoopEmoteEl) snorlaxCoopEmoteEl.textContent = "🥰";
    if (bridgeFxOrbEl) bridgeFxOrbEl.textContent = "💛";
    if (bridgeLabelEl) bridgeLabelEl.textContent = "暖心问候";
    if (friendSpeakerEl) friendSpeakerEl.textContent = friend.name;
    if (friendLineEl) friendLineEl.textContent = pair.friend;
    if (snorlaxReplyEl) snorlaxReplyEl.textContent = pair.snorlax;
    triggerDialoguePop();

    incrementFriendBond(friend, 1);
    syncFriendInteractionWithSnorlax({
      foodDelta: 0,
      affectionDelta: 1,
      snorlaxState: "happy",
      snorlaxSpeech: `和${friend.name}一起在湖边聊天真开心呀～`,
    });
    updateFriendSyncHint(`💛 与${friend.name}默契度 +1！`, true);
  });

  stageSnorlaxActorBtn?.addEventListener("click", () => {
    const friend = getFriendById(activeFriendId);
    playBoingSfx();
    setFriendStageFx("greet", 1000);
    spawnFriendParticles(["🐾", "💛", "✨", friend.emoji], 6);

    if (friendStatusTextEl) friendStatusTextEl.textContent = `卡比兽和${friend.name}软绵绵击掌！`;
    if (friendEmoteEl) friendEmoteEl.textContent = "🤝";
    if (snorlaxCoopEmoteEl) snorlaxCoopEmoteEl.textContent = "😄";
    if (bridgeFxOrbEl) bridgeFxOrbEl.textContent = "🐾";
    if (bridgeLabelEl) bridgeLabelEl.textContent = "肚皮击掌";
    if (friendSpeakerEl) friendSpeakerEl.textContent = friend.name;
    if (friendLineEl) friendLineEl.textContent = `耶！和卡比兽击掌的感觉软乎乎的超有弹性！`;
    if (snorlaxReplyEl) snorlaxReplyEl.textContent = `嘿嘿，能和${friend.name}成为湖畔好朋友，是今天最幸福的事～`;
    triggerDialoguePop();

    incrementFriendBond(friend, 1);
    syncFriendInteractionWithSnorlax({
      foodDelta: 0,
      affectionDelta: 1,
      snorlaxState: "happy",
      snorlaxSpeech: `和${friend.name}完成了湖畔友谊击掌！✨`,
    });
    updateFriendSyncHint("🐾 友谊击掌完成！亲密度 +1", true);
  });

  friendsPartyBtn?.addEventListener("click", () => {
    playFriendSfx("party");
    setFriendStageFx("party", 2600);
    spawnFriendParticles(["🌊", "🌀", "⚡", "🎤", "🌿", "🎣", "🍉", "🍙", "✨", "🎉"], 16);

    FRIENDS_DATA.forEach((f) => {
      friendBonds[f.id] = (friendBonds[f.id] || 0) + 1;
    });
    saveFriendBonds();
    syncFriendsRosterState();
    renderActiveFriendDetails(getFriendById(activeFriendId));

    // Make all 6 roster cards bounce in a joyful wave
    friendsRosterEl?.querySelectorAll(".friend-chip-card").forEach((card, idx) => {
      card.classList.remove("party-dance");
      void card.offsetWidth;
      setTimeout(() => {
        card.classList.add("party-dance");
        setTimeout(() => card.classList.remove("party-dance"), 1400);
      }, idx * 90);
    });

    if (friendStatusTextEl) friendStatusTextEl.textContent = "🎉 全员湖畔野餐派对进行中！";
    if (friendEmoteEl) friendEmoteEl.textContent = "🎉";
    if (snorlaxCoopEmoteEl) snorlaxCoopEmoteEl.textContent = "🥳";
    if (bridgeFxOrbEl) bridgeFxOrbEl.textContent = "🧺";
    if (bridgeLabelEl) bridgeLabelEl.textContent = "全员大野餐";
    if (friendSpeakerEl) friendSpeakerEl.textContent = "湖畔全员";
    if (friendLineEl) {
      friendLineEl.textContent =
        "水箭龟冰好了西瓜，妙蛙种子摘满树果，皮卡丘烤香了苹果，蚊香蛙吹起彩虹泡泡，胖丁开嗓，呆呆兽也带着微笑赶到啦！";
    }
    if (snorlaxReplyEl) {
      snorlaxReplyEl.textContent =
        "哇——谢谢大家！有你们一起在湖边吹风、野餐、睡午觉，真是全世界最棒的一天！(+40 kg)";
    }
    triggerDialoguePop();

    syncFriendInteractionWithSnorlax({
      foodDelta: 40,
      affectionDelta: 3,
      snorlaxState: "happy",
      snorlaxSpeech: "全员湖畔野餐派对太快乐啦！谢谢水箭龟、蚊香蛙、皮卡丘和大家～(+40 kg)",
    });
    updateFriendSyncHint("🎉 全员默契 +1 · 卡比兽野餐 +40 kg！", true);
    showToast("🎉 湖畔全员野餐开始！全员默契 +1，卡比兽收获 +40 kg 美食！");
  });

  // Initialize Friends Module
  renderFriendsRoster();
  selectFriend(FRIENDS_DATA[0].id, false);

  /* ------------------------------------------------------------------------
     Section 4: Pokédex Interactive Abilities, Stats, Evolutions & Trivia
     ------------------------------------------------------------------------ */
  const abilityDescEl = document.getElementById("abilityDesc");
  document.querySelectorAll("[data-ability]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-ability");
      const info = ABILITIES[key];
      if (!info) return;
      document.querySelectorAll("[data-ability]").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      if (abilityDescEl) {
        abilityDescEl.innerHTML = `<strong>${info.name}：</strong>${info.desc}`;
      }
    });
  });

  // Evolution Form Switcher, Figure Showcase & Full Dossier Modal
  const evoCardEl = document.getElementById("evoCard");
  const evoDetailEl = document.getElementById("evoDetail");
  const evoFigureBtn = document.getElementById("evoFigureBtn");
  const evoFigureImgEl = document.getElementById("evoFigureImg");
  const evoFigureBadgeEl = document.getElementById("evoFigureBadge");
  const evoDetailTitleEl = document.getElementById("evoDetailTitle");
  const evoDetailMethodEl = document.getElementById("evoDetailMethod");
  const evoQuickSpecsEl = document.getElementById("evoQuickSpecs");
  const evoDetailDescEl = document.getElementById("evoDetailDesc");
  const openEvoArchiveBtn = document.getElementById("openEvoArchiveBtn");

  const evoArchiveModal = document.getElementById("evoArchiveModal");
  const evoModalDialog = document.getElementById("evoModalDialog");
  const evoModalCloseBtn = document.getElementById("evoModalClose");
  const evoModalImgEl = document.getElementById("evoModalImg");
  const evoModalStageBadgeEl = document.getElementById("evoModalStageBadge");
  const evoModalScaleNoteEl = document.getElementById("evoModalScaleNote");
  const evoModalScaleBarsEl = document.getElementById("evoModalScaleBars");
  const evoModalDexEl = document.getElementById("evoModalDex");
  const evoModalGenEl = document.getElementById("evoModalGen");
  const evoModalCategoryEl = document.getElementById("evoModalCategory");
  const evoModalTitleEl = document.getElementById("evoModalTitle");
  const evoModalSubnamesEl = document.getElementById("evoModalSubnames");
  const evoModalConditionEl = document.getElementById("evoModalCondition");
  const evoModalSpecsEl = document.getElementById("evoModalSpecs");
  const evoModalBstEl = document.getElementById("evoModalBst");
  const evoModalStatsEl = document.getElementById("evoModalStats");
  const evoModalDescEl = document.getElementById("evoModalDesc");
  const evoModalFieldNoteEl = document.getElementById("evoModalFieldNote");
  const evoModalPrevBtn = document.getElementById("evoModalPrev");
  const evoModalNextBtn = document.getElementById("evoModalNext");

  let activeEvoKey = "snorlax";
  let lastEvoModalOpener = null;

  function renderEvoArchiveModal(key) {
    const info = EVOLUTIONS[key];
    if (!info) return;

    if (evoModalDialog) evoModalDialog.setAttribute("data-evo", key);

    document.querySelectorAll("[data-evo-modal-tab]").forEach((tab) => {
      const isMatch = tab.getAttribute("data-evo-modal-tab") === key;
      tab.classList.toggle("active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });

    if (evoModalImgEl) {
      evoModalImgEl.src = info.image;
      evoModalImgEl.alt = info.imageAlt;
    }
    if (evoModalStageBadgeEl) evoModalStageBadgeEl.textContent = info.stageBadge;
    if (evoModalScaleNoteEl) evoModalScaleNoteEl.textContent = `当前：${info.height}`;
    if (evoModalDexEl) evoModalDexEl.textContent = info.dex;
    if (evoModalGenEl) evoModalGenEl.textContent = info.gen;
    if (evoModalCategoryEl) evoModalCategoryEl.textContent = info.category;
    if (evoModalTitleEl) evoModalTitleEl.textContent = info.name;
    if (evoModalSubnamesEl) evoModalSubnamesEl.textContent = info.subnames;
    if (evoModalConditionEl) evoModalConditionEl.textContent = info.condition;
    if (evoModalBstEl) evoModalBstEl.textContent = info.bstLabel;
    if (evoModalDescEl) evoModalDescEl.textContent = info.desc;
    if (evoModalFieldNoteEl) evoModalFieldNoteEl.textContent = info.fieldNote;

    if (evoModalScaleBarsEl) {
      evoModalScaleBarsEl.innerHTML = EVO_ORDER.map((id) => {
        const item = EVOLUTIONS[id];
        const isCurrent = id === key;
        return `
          <button
            type="button"
            class="evo-scale-row is-${item.kind} ${isCurrent ? "is-active" : ""}"
            data-scale-evo="${id}"
            aria-label="切换查看${item.name}档案"
          >
            <span class="evo-scale-name">${item.name}</span>
            <span class="evo-scale-track" aria-hidden="true">
              <span class="evo-scale-fill" style="width: ${item.scalePct}%"></span>
            </span>
            <span class="evo-scale-val">${item.height}</span>
          </button>
        `;
      }).join("");

      evoModalScaleBarsEl.querySelectorAll("[data-scale-evo]").forEach((rowBtn) => {
        rowBtn.addEventListener("click", () => {
          const nextKey = rowBtn.getAttribute("data-scale-evo");
          if (nextKey) selectEvolution(nextKey, { playSfx: true });
        });
      });
    }

    if (evoModalSpecsEl) {
      evoModalSpecsEl.innerHTML = info.specs
        .map(
          (spec) => `
          <div class="evo-modal-spec-item">
            <span>${spec.label}</span>
            <strong>${spec.value}</strong>
          </div>
        `
        )
        .join("");
    }

    if (evoModalStatsEl) {
      evoModalStatsEl.innerHTML = info.stats
        .map(
          (stat) => `
          <div class="evo-modal-stat-row">
            <span class="evo-modal-stat-name">${stat.name}</span>
            <span class="evo-modal-stat-val">${stat.val}</span>
            <div class="stat-track">
              <div class="stat-bar ${stat.tone}" data-modal-stat-width="${stat.width}"></div>
            </div>
          </div>
        `
        )
        .join("");

      requestAnimationFrame(() => {
        evoModalStatsEl.querySelectorAll("[data-modal-stat-width]").forEach((bar) => {
          bar.style.width = `${bar.getAttribute("data-modal-stat-width")}%`;
        });
      });
    }
  }

  function selectEvolution(key, { playSfx = false, animate = true } = {}) {
    const info = EVOLUTIONS[key];
    if (!info) return;
    activeEvoKey = key;

    if (evoCardEl) evoCardEl.setAttribute("data-active-evo", key);

    document.querySelectorAll("[data-evo]").forEach((b) => {
      const isMatch = b.getAttribute("data-evo") === key;
      b.classList.toggle("active", isMatch);
      b.setAttribute("aria-pressed", String(isMatch));
      b.setAttribute("aria-selected", String(isMatch));
    });

    document.querySelectorAll("[data-legend-evo]").forEach((item) => {
      item.classList.toggle("is-active", item.getAttribute("data-legend-evo") === key);
    });

    if (evoFigureImgEl) {
      evoFigureImgEl.src = info.image;
      evoFigureImgEl.alt = info.imageAlt;
    }
    if (evoFigureBadgeEl) evoFigureBadgeEl.textContent = info.figureBadge;
    if (evoDetailTitleEl) evoDetailTitleEl.textContent = info.title;
    if (evoDetailMethodEl) evoDetailMethodEl.textContent = info.method;
    if (evoDetailDescEl) evoDetailDescEl.textContent = info.desc;

    if (evoQuickSpecsEl) {
      evoQuickSpecsEl.innerHTML = info.quickSpecs
        .map((chip) => `<span class="evo-spec-chip">${chip}</span>`)
        .join("");
    }

    if (animate && evoDetailEl) {
      evoDetailEl.classList.remove("is-switching");
      void evoDetailEl.offsetWidth;
      evoDetailEl.classList.add("is-switching");
    }

    if (evoArchiveModal?.classList.contains("open")) {
      renderEvoArchiveModal(key);
    }

    if (playSfx) {
      playZenBellSfx();
    }
  }

  function openEvoArchiveModal(key = activeEvoKey, opener = null) {
    if (!evoArchiveModal) return;
    lastEvoModalOpener = opener || document.activeElement;
    selectEvolution(key, { playSfx: false, animate: false });
    renderEvoArchiveModal(key);
    evoArchiveModal.classList.add("open");
    evoArchiveModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    playZenBellSfx();
    setTimeout(() => {
      evoModalCloseBtn?.focus();
    }, 60);
  }

  function closeEvoArchiveModal() {
    if (!evoArchiveModal || !evoArchiveModal.classList.contains("open")) return;
    evoArchiveModal.classList.remove("open");
    evoArchiveModal.setAttribute("aria-hidden", "true");
    if (!document.getElementById("lightbox")?.classList.contains("open")) {
      document.body.style.overflow = "";
    }
    if (lastEvoModalOpener && typeof lastEvoModalOpener.focus === "function") {
      lastEvoModalOpener.focus();
    }
  }

  function stepEvolution(delta) {
    const idx = EVO_ORDER.indexOf(activeEvoKey);
    const nextIdx = (idx + delta + EVO_ORDER.length) % EVO_ORDER.length;
    selectEvolution(EVO_ORDER[nextIdx], { playSfx: true });
  }

  document.querySelectorAll("[data-evo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-evo");
      if (key) selectEvolution(key, { playSfx: true });
    });
  });

  document.querySelectorAll("[data-evo-modal-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-evo-modal-tab");
      if (key) selectEvolution(key, { playSfx: true });
    });
  });

  openEvoArchiveBtn?.addEventListener("click", () => {
    openEvoArchiveModal(activeEvoKey, openEvoArchiveBtn);
  });

  evoFigureBtn?.addEventListener("click", () => {
    openEvoArchiveModal(activeEvoKey, evoFigureBtn);
  });

  evoModalCloseBtn?.addEventListener("click", closeEvoArchiveModal);
  evoModalPrevBtn?.addEventListener("click", () => stepEvolution(-1));
  evoModalNextBtn?.addEventListener("click", () => stepEvolution(1));

  evoArchiveModal?.addEventListener("click", (e) => {
    if (e.target === evoArchiveModal) closeEvoArchiveModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!evoArchiveModal?.classList.contains("open")) return;
    if (e.key === "Escape") closeEvoArchiveModal();
    if (e.key === "ArrowLeft") stepEvolution(-1);
    if (e.key === "ArrowRight") stepEvolution(1);
  });

  selectEvolution("snorlax", { playSfx: false, animate: false });

  // Trivia Deck
  let triviaIndex = 0;
  const triviaQuoteEl = document.getElementById("triviaQuote");
  const triviaDetailEl = document.getElementById("triviaDetail");
  const triviaCounterEl = document.getElementById("triviaCounter");

  function renderTrivia(index) {
    triviaIndex = (index + TRIVIA_LIST.length) % TRIVIA_LIST.length;
    const item = TRIVIA_LIST[triviaIndex];
    if (triviaQuoteEl) triviaQuoteEl.textContent = item.quote;
    if (triviaDetailEl) triviaDetailEl.textContent = item.detail;
    if (triviaCounterEl) {
      triviaCounterEl.textContent = `${String(triviaIndex + 1).padStart(2, "0")} / ${String(TRIVIA_LIST.length).padStart(2, "0")}`;
    }
  }

  document.getElementById("prevTriviaBtn")?.addEventListener("click", () => renderTrivia(triviaIndex - 1));
  document.getElementById("nextTriviaBtn")?.addEventListener("click", () => renderTrivia(triviaIndex + 1));
  document.getElementById("randomTriviaBtn")?.addEventListener("click", () => {
    let next = Math.floor(Math.random() * TRIVIA_LIST.length);
    if (next === triviaIndex) next = (next + 1) % TRIVIA_LIST.length;
    renderTrivia(next);
  });
  renderTrivia(0);

  // Animate Base Stats & Scroll Reveals
  const statBars = document.querySelectorAll(".stat-bar[data-width]");
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    const statsCard = document.getElementById("statsCard");
    if (statsCard) {
      const statsObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              statBars.forEach((bar) => {
                bar.style.width = `${bar.getAttribute("data-width")}%`;
              });
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      statsObs.observe(statsCard);
    }
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    statBars.forEach((bar) => {
      bar.style.width = `${bar.getAttribute("data-width")}%`;
    });
  }

  /* ------------------------------------------------------------------------
     Section 4: Curated Gallery Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  let lightboxIdx = 0;

  function openLightbox(idx) {
    lightboxIdx = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[lightboxIdx];
    if (!item || !lightbox) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = `${item.title}（${item.tag}）`;
    lightboxDesc.textContent = item.desc;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    if (!evoArchiveModal?.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll("[data-gallery-idx]").forEach((card) => {
    card.addEventListener("click", () => {
      openLightbox(Number(card.getAttribute("data-gallery-idx")) || 0);
    });
  });

  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev")?.addEventListener("click", () => openLightbox(lightboxIdx - 1));
  document.getElementById("lightboxNext")?.addEventListener("click", () => openLightbox(lightboxIdx + 1));

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lightboxIdx - 1);
    if (e.key === "ArrowRight") openLightbox(lightboxIdx + 1);
  });

  /* ------------------------------------------------------------------------
     Section 5: Live 24-Hour Lakeside Routine
     ------------------------------------------------------------------------ */
  const nowClockEl = document.getElementById("nowClock");
  const nowActivityEl = document.getElementById("nowActivity");
  const routineGridEl = document.getElementById("routineGrid");

  function findSlotForHour(hour) {
    return (
      ROUTINE_SLOTS.find((slot) => {
        if (slot.startHour < slot.endHour) {
          return hour >= slot.startHour && hour < slot.endHour;
        }
        return hour >= slot.startHour || hour < slot.endHour;
      }) || ROUTINE_SLOTS[0]
    );
  }

  let selectedRoutineId = null;

  function renderRoutine(selectedId = selectedRoutineId) {
    selectedRoutineId = selectedId;
    const now = new Date();
    const hour = now.getHours();
    const hh = String(hour).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const liveSlot = findSlotForHour(hour);
    const activeSlot = selectedId
      ? ROUTINE_SLOTS.find((s) => s.id === selectedId) || liveSlot
      : liveSlot;

    if (nowClockEl) {
      nowClockEl.textContent = `当前时间 ${hh}:${mm}`;
    }
    if (nowActivityEl) {
      const prefix = activeSlot.id === liveSlot.id ? "此刻卡比兽" : `${activeSlot.time} 卡比兽`;
      nowActivityEl.textContent = `${prefix}${activeSlot.moodText}`;
    }

    if (routineGridEl) {
      routineGridEl.innerHTML = ROUTINE_SLOTS.map((slot) => {
        const isLive = slot.id === liveSlot.id;
        const isActive = slot.id === activeSlot.id;
        return `
          <button type="button" class="routine-card ${isActive ? "is-now" : ""}" data-routine-id="${slot.id}">
            <div class="routine-top">
              <span class="routine-time">${slot.time}</span>
              <span class="routine-icon" aria-hidden="true">${slot.icon}</span>
            </div>
            <h3>${slot.title}</h3>
            <p>${slot.desc}</p>
            ${isLive ? '<span class="routine-now-tag">● 正在进行中</span>' : ""}
          </button>
        `;
      }).join("");

      routineGridEl.querySelectorAll("[data-routine-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          renderRoutine(btn.getAttribute("data-routine-id"));
        });
      });
    }
  }

  renderRoutine(null);
  setInterval(() => renderRoutine(), 60000);
})();
