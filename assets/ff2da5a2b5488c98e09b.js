// The same score and renderAt() drive preview, stills, MP4 and SRT.
const DongpoMovie=(()=>{
const theme=["assets/0e6a37b3bf7a832b0d0b.mp3", "assets/db2ba2c8d248ccf9fd2c.mp3", "assets/cdeb4aad676d400c4313.mp3", "assets/26ef929992f0e8ed79f6.mp3", "assets/c1a4ae6192569b7cf420.mp3", "assets/b767fcbadc899d67d442.mp3", "assets/791a150b38f8af107f27.mp3", "assets/0792bcd953f1dc8eec8f.mp3"],cue=[[1.1, 5.033, 8.395, 11.561, 15.841, 19.112], [1.1, 4.717, 8.695, 12.372, 15.687, 19.005, 23.435, 27.865], [1.1, 4.114, 7.835, 10.549, 13.307, 16.427, 19.707, 22.465, 25.841, 29.563, 31.743, 33.643, 36.042, 38.14, 42.784, 45.498, 48.815, 51.829, 55.204], [1.1, 3.38, 5.478, 8.658, 10.907, 12.657, 15.937, 18.291, 20.749, 24.216, 26.569, 29.583, 32.552, 35.161, 37.672, 40.13, 41.822, 45.648, 48.002, 50.971, 54.051, 56.3], [1.1, 4.626, 8.708, 12.385], [1.1, 4.975, 8.337, 11.306], [1.1, 4.975, 8.441, 12.721], [1.1, 5.741, 9.823, 14.203, 18.226, 21.706, 25.382, 29.256]],lengths=[25.517, 33.759, 60.795, 61.731, 18.083, 16.747, 18.058, 34.698]
const cast=[1,12,7,0,2,2,3,4,8,16,2,null,null,2,null,null,8,null,15,17,7,null,4,null,5,2,2,11,null,null,null]
const el=n=>document.getElementById('cin'+n)
const limit=t=>Math.max(0,Math.min(1,t)),ease=x=>(x=limit(x),x*x*(3-2*x)),mix=(a,b,f)=>a+(b-a)*f
const titles=films.map(f=>f.motif)
const red='#993e29',ink='#233d38',paper='#f4ecda'
const image=async src=>{const im=new Image();im.src=src;await im.decode();return im}
const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const urlOf=k=>window.captureTextures?.[k]||getComputedStyle(document.documentElement).getPropertyValue('--'+k).trim().slice(4,-1).replace(/^["']|["']$/g,'')
const point=n=>[sites[n][0],-my(sites[n][1])]
const first=v=>stages[v].start
const poemText=v=>works[films[v].work][6].replaceAll('|','').match(/[^，。？！；]+[，。？！；]?/g)
// Each pair shares its contour. The second appearance changes its destination.
const direction={"motifs":{"silk":{"name":"双丝与共月","notes":[0,2,7,4]},"trace":{"name":"雪爪与舟痕","notes":[0,5,7],"cadence":[0]},"lamp":{"name":"舟灯与窗灯","notes":[0,7,5,2]},"fruit":{"name":"秋果与荔枝","notes":[0,4,7,9,7]}},"acts":[{"scene":"01-meishan","style":"绢本风俗画 · 以双蛾牵出春市","intent":{"meaning":"读子由寄诗，回想儿时的热闹","rhetoric":"回环"},"brushwork":"杏黄绢底，双蛾映光，摊棚略画","camera":"随兄弟穿过挑担人，停在箔摊前，再退回远山","rendering":"墨线、纤维与远近分层","performance":{"cue":4,"word":"诗来","at":0.53,"action":"市集消隐，双蛾从远山前飞过"},"review":"看得出是成年后的回忆吗？","arc":"追忆 → 欢腾 → 惘然","palette":{"杏黄":"#e4b667","春绿":"#829760","朱砂":"#b3452d"},"motif":"silk","echo":"一缕光从左蛾飘向右蛾，退市后再从右蛾飘回，留待密州合成共月。","music":{"cue":0,"root":62,"beat":0.43,"voice":"pluck"},"shots":[{"text":"忆昔与子皆童丱，","emotion":"惊喜","shot":"桑枝下小茧轻摇，两只蛾从不同方向入画","tone":"杏黄","energy":2,"zoom":4,"focus":[62,45]},{"text":"年年废书走市观。","emotion":"雀跃","shot":"挑担人迎面经过，兄弟奔向箔摊，哥哥先收步","tone":"春绿","energy":4,"zoom":6,"focus":[70,54],"rig":{"truck":0.13,"dolly":0.21}},{"text":"市人争夸斗巧智，","emotion":"好奇","shot":"哥哥指物，弟弟踮脚，商贩展开蚕箔","tone":"朱砂","energy":5,"zoom":10,"focus":[59,52],"rig":{"truck":0.24,"dolly":0.29}},{"text":"野人喑哑遭欺谩。","emotion":"不平","shot":"商贩收箔，农人缩手低头，兄弟收势","tone":"朱砂","energy":2,"zoom":10,"focus":[59,52],"rig":{"truck":0.11,"dolly":0.12}},{"text":"诗来使我感旧事，","emotion":"怅惘","shot":"檐线淡入山雾，双蛾重新靠近","tone":"杏黄","energy":2,"zoom":4,"focus":[52,44]},{"text":"不悲去国悲流年。","emotion":"惜时","shot":"双蛾分飞，翅光淡去，停成一卷旧画","tone":"杏黄","energy":1,"zoom":0,"focus":[50,50]}]},{"scene":"02-fengxiang","style":"寒林行旅 · 雪地留白大于行迹","intent":{"meaning":"问一生能留下什么","rhetoric":"比喻"},"brushwork":"淡墨寒林，雪岸留出大片空白","camera":"沿雪路望向左岸，跟雁落地，抬眼见塔，随人走过旧寺，回看山路","rendering":"近处的枝石和坏壁按步程掠过，远塔守住山路尽头","performance":{"cue":2,"word":"指爪","at":0.6,"action":"足迹停留在空出的雪岸"},"review":"雁在路左落脚时，能否同时看清雪路？四枚爪印是否避开题字？抬眼见塔、经过残墙时还能认出原路吗？","arc":"设问 → 留痕 → 再上路","palette":{"冷墨":"#344956","雪白":"#e7eef2","灰褐":"#927864"},"motif":"trace","echo":"一行足迹隐入雪地，三十九年后海面接住这一问。","music":{"cue":0,"root":57,"beat":0.72,"voice":"air"},"shots":[{"text":"人生到处知何似？","emotion":"叩问","shot":"沿路望去，一雁从雁阵左下方落向雪岸","tone":"冷墨","energy":2,"zoom":0,"focus":[50,44]},{"text":"应似飞鸿踏雪泥。","emotion":"会意","shot":"视线跟到路左的雁足，右侧仍看得见雪辙","tone":"雪白","energy":3,"zoom":5,"focus":[35,63]},{"text":"泥上偶然留指爪，","emotion":"惊觉","shot":"雁飞出画，视线留在原处，雪路旁留下四枚爪印","tone":"灰褐","energy":4,"zoom":5,"focus":[35,63]},{"text":"鸿飞那复计东西。","emotion":"茫然","shot":"顺着末两枚爪印抬眼，雾中露出塔尖","tone":"雪白","energy":2,"zoom":0,"focus":[53,42]},{"text":"老僧已死成新塔，","emotion":"寂寥","shot":"从树下望见新塔，沿着雪地里的旧辙往前走","tone":"冷墨","energy":2,"zoom":4,"focus":[57,44],"rig":{"truck":-0.08,"dolly":0.23}},{"text":"坏壁无由见旧题。","emotion":"失落","shot":"经过寺墙时向右看一眼，残墨已经辨不清了","tone":"灰褐","energy":1,"zoom":7,"focus":[66,51],"rig":{"truck":0.16,"dolly":0.31}},{"text":"往日崎岖还记否？","emotion":"追问","shot":"从墙边望回雪路，驴耳从右侧入画，骑者擦身而过","tone":"冷墨","energy":3,"zoom":4,"focus":[53,60]},{"text":"路长人困蹇驴嘶。","emotion":"困顿","shot":"目送蹇驴走远，蹄下的雪路接入纸本画卷","tone":"雪白","energy":1,"zoom":0,"focus":[50,50]}]},{"scene":"03-mizhou","style":"绢本设色 · 隔帘问月","intent":{"meaning":"以天上之寒衬人间之暖","rhetoric":"虚实"},"brushwork":"白描淡设色，帘边留出问月的空处，灯照近物","camera":"由酒盏带到目光，越过人物看山月，从云雾直接切到青石上的人影，隔帘入室，末句切往异地","rendering":"透视网格承接手与杯，石地接三维投影，室内按灯位布光","performance":{"cue":8,"word":"人间","at":0.68,"action":"风停，巾带的影子垂下"},"review":"人影收住时石缝是否始终不动？千里起音时是否已经看见异地灯火？","arc":"问天 → 畏寒 → 落地 → 怀人","palette":{"月白":"#dee8f3","黛蓝":"#24385c","烛暖":"#f1b26a"},"motif":"silk","echo":"双丝留在题签，话音越过两间书房。","music":{"cue":17,"root":62,"beat":0.75,"voice":"air"},"shots":[{"text":"明月几时有？","emotion":"仰问","shot":"从酒盏抬起镜头，短暂看见侧脸","tone":"月白","energy":2,"zoom":0,"focus":[58,36],"rig":{"key":0.8,"fill":1.07}},{"text":"把酒问青天。","emotion":"昂扬","shot":"腕先起，盏在胸前停一拍再举","tone":"烛暖","energy":3,"zoom":0,"focus":[61,49],"rig":{"key":1.11,"fill":0.86}},{"text":"不知天上宫阙，","emotion":"神往","shot":"随杯上移，侧脸出画，云后见月","tone":"黛蓝","energy":3,"zoom":1,"focus":[58,34]},{"text":"今夕是何年。","emotion":"迷离","shot":"宫阙从山雾里透出，月在枫梢旁","tone":"月白","energy":2,"zoom":2,"focus":[50,38]},{"text":"我欲乘风归去，","emotion":"陶醉","shot":"越过酒盏，云海让出长廊","tone":"月白","energy":4,"zoom":2,"focus":[57,29],"rig":{"lift":0.13}},{"text":"又恐琼楼玉宇，","emotion":"迟疑","shot":"镜头下移，月亮出画，云雾掩住长廊","tone":"黛蓝","energy":3,"zoom":3,"focus":[57,29]},{"text":"高处不胜寒。","emotion":"清冷","shot":"切至青石，人影随月光渐清","tone":"黛蓝","energy":1,"zoom":0,"focus":[55,36],"rig":{"fill":0.88}},{"text":"起舞弄清影，","emotion":"舒展","shot":"定镜俯看石地，杯影落下，巾带的影子随风扬起","tone":"月白","energy":4,"zoom":0,"focus":[64,58],"rig":{"key":1.12,"fill":0.84}},{"text":"何似在人间。","emotion":"眷恋","shot":"人影微微低头，风歇，巾带垂下","tone":"烛暖","energy":2,"zoom":0,"focus":[61,59],"rig":{"key":0.81,"fill":1.25}},{"text":"转朱阁，","emotion":"流连","shot":"近帘掠过，帘后露出窗棂下的桌案","tone":"烛暖","energy":2,"zoom":1,"focus":[65,49]},{"text":"低绮户，","emotion":"幽微","shot":"光落到桌边的信纸上","tone":"黛蓝","energy":2,"zoom":2,"focus":[61,57],"rig":{"key":0.83,"fill":0.85}},{"text":"照无眠。","emotion":"孤清","shot":"人俯身停在灯下，空椅仍在对面","tone":"月白","energy":1,"zoom":2,"focus":[61,57],"rig":{"key":0.75,"fill":0.9}},{"text":"不应有恨，","emotion":"克制","shot":"近看两盏，手边一盏略微提起","tone":"烛暖","energy":2,"zoom":0,"focus":[57,54]},{"text":"何事长向别时圆？","emotion":"怨望","shot":"杯底悬停，再落到木面","tone":"黛蓝","energy":4,"zoom":0,"focus":[56,37],"rig":{"key":0.86,"fill":0.87}},{"text":"人有悲欢离合，","emotion":"体谅","shot":"再见帘与空椅，手指松开","tone":"烛暖","energy":3,"zoom":0,"focus":[62,52]},{"text":"月有阴晴圆缺，","emotion":"释怀","shot":"让月光从庭院漫过空椅","tone":"月白","energy":2,"zoom":0,"focus":[60,44],"rig":{"fill":1.13}},{"text":"此事古难全。","emotion":"低回","shot":"守住空席与搁下的杯子","tone":"黛蓝","energy":1,"zoom":0,"focus":[60,44]},{"text":"但愿人长久，","emotion":"祝愿","shot":"目光停在空椅和两只酒盏上","tone":"月白","energy":2,"zoom":0,"focus":[50,50]},{"text":"千里共婵娟。","emotion":"相知","shot":"切去另一处窗下，手把灯挪近书页","tone":"月白","energy":1,"zoom":0,"focus":[50,50]}]},{"scene":"04-huangzhou","style":"焦墨江山 · 由大江收至舟灯","intent":{"meaning":"先有惊涛，后有古人，终归一舟","rhetoric":"怀古"},"brushwork":"沿峭壁坡向斧劈，浪头留白","camera":"沿江压低，仰崖，落回接触线","rendering":"同一岸线驱动浪峰、飞沫、退水和机震","performance":{"cue":7,"word":"拍岸","at":0.54,"action":"首道主浪撞岸，次浪接入千堆雪"},"review":"白沫从崖根生成吗？江月收尾是否比拍岸安静？","arc":"奔涌 → 怀古 → 自嘲 → 酹月","palette":{"焦墨":"#263136","青灰":"#63868c","银白":"#dfebed"},"motif":"lamp","echo":"舟上一灯对江月，儋州再见时已成窗灯。","music":{"cue":11,"root":50,"beat":0.52,"voice":"pluck"},"shots":[{"text":"大江东去，","emotion":"开阔","shot":"沿江面展开，舟在崖下","tone":"青灰","energy":3,"zoom":1,"focus":[53,50]},{"text":"浪淘尽，","emotion":"激越","shot":"压向水纹，借波峰带出转折","tone":"银白","energy":4,"zoom":4,"focus":[55,63],"rig":{"truck":0.84}},{"text":"千古风流人物。","emotion":"苍茫","shot":"让江岸退开，给千古留远景","tone":"青灰","energy":2,"zoom":0,"focus":[50,50]},{"text":"故垒西边，","emotion":"寻迹","shot":"横移到故垒一侧","tone":"焦墨","energy":3,"zoom":4,"focus":[64,46]},{"text":"人道是，","emotion":"迟疑","shot":"扶住山壁，留出传闻的口气","tone":"焦墨","energy":2,"zoom":4,"focus":[64,46]},{"text":"三国周郎赤壁。","emotion":"凝望","shot":"由垒及崖，逼近石壁","tone":"青灰","energy":3,"zoom":6,"focus":[62,43],"rig":{"dolly":1.24}},{"text":"乱石穿空，","emotion":"震动","shot":"顺石脊仰看崖顶","tone":"焦墨","energy":4,"zoom":8,"focus":[62,26],"rig":{"dolly":1.86,"lift":0.59}},{"text":"惊涛拍岸，","emotion":"惊心","shot":"镜头落到拍岸处，紧随浪头","tone":"青灰","energy":5,"zoom":10,"focus":[59,69],"rig":{"dolly":2.45,"lift":-0.21}},{"text":"卷起千堆雪。","emotion":"惊叹","shot":"白沫铺开，放宽两岸","tone":"银白","energy":5,"zoom":5,"focus":[57,62],"rig":{"dolly":1.21}},{"text":"江山如画，","emotion":"壮美","shot":"升高远望江山全幅","tone":"青灰","energy":3,"zoom":0,"focus":[50,50]},{"text":"一时多少豪杰。","emotion":"追慕","shot":"等远帆浮现，转入想象","tone":"银白","energy":3,"zoom":2,"focus":[54,51]},{"text":"遥想公瑾当年，","emotion":"向往","shot":"向船阵靠拢，记忆接管江面","tone":"青灰","energy":3,"zoom":5,"focus":[56,54]},{"text":"小乔初嫁了，","emotion":"温柔","shot":"短驻帆影，暂缓江势","tone":"银白","energy":2,"zoom":5,"focus":[56,54]},{"text":"雄姿英发。","emotion":"昂扬","shot":"收紧船阵，让帆的竖势立住","tone":"焦墨","energy":4,"zoom":8,"focus":[60,48],"rig":{"truck":0.79,"dolly":1.12}},{"text":"羽扇纶巾，","emotion":"从容","shot":"平看帆樯，保持横向行进","tone":"青灰","energy":3,"zoom":7,"focus":[60,48]},{"text":"谈笑间，","emotion":"轻快","shot":"按住船头，火光之前稍停","tone":"银白","energy":2,"zoom":7,"focus":[60,48]},{"text":"樯橹灰飞烟灭。","emotion":"震撼","shot":"随飞灰骤退，船阵渐隐","tone":"焦墨","energy":5,"zoom":1,"focus":[55,52]},{"text":"故国神游，","emotion":"怅然","shot":"空江接回孤舟","tone":"青灰","energy":2,"zoom":3,"focus":[52,52]},{"text":"多情应笑我，","emotion":"自嘲","shot":"向舟灯靠近，远岸退暗","tone":"焦墨","energy":2,"zoom":6,"focus":[52,63],"rig":{"dolly":0.28}},{"text":"早生华发。","emotion":"感伤","shot":"守住冷光，留一息停顿","tone":"银白","energy":2,"zoom":6,"focus":[52,63]},{"text":"人生如梦，","emotion":"空明","shot":"慢退至水天之间","tone":"青灰","energy":1,"zoom":3,"focus":[54,48]},{"text":"一尊还酹江月。","emotion":"沉静","shot":"舟灯让位于月影，定在纸本江面","tone":"银白","energy":1,"zoom":0,"focus":[50,50]}]},{"scene":"05-hangzhou","style":"没骨花鸟 · 枯枝与果实同卷","intent":{"meaning":"从衰残里识得好时节","rhetoric":"对照"},"brushwork":"残荷破边，菊枝直立，末句才给足橙黄","camera":"同一片湖上，黄菊叠入橙黄，再慢慢拉开","rendering":"叶面皱褶、霜枝细点、花果叠化与落水涟漪","performance":{"cue":3,"word":"橙黄","at":0.34,"action":"枝上橙绿落定"},"review":"能否一眼分出荷的低垂、菊的力道和果实的丰盈？","arc":"衰飒 → 傲霜 → 珍重","palette":{"秋褐":"#8f6846","橘绿":"#637f43","橙黄":"#efa43e"},"motif":"fruit","echo":"黄菊的颜色落到两枚秋橙上，下一幕换作荔红。","music":{"cue":2,"root":65,"beat":0.46,"voice":"pluck"},"shots":[{"text":"荷尽已无擎雨盖，","emotion":"萧瑟","shot":"贴近倾斜的莲蓬，先看空处","tone":"秋褐","energy":1,"zoom":6,"focus":[60,54],"rig":{"truck":2,"lift":1,"magnify":1.065,"key":0.74,"fill":1.31}},{"text":"菊残犹有傲霜枝。","emotion":"坚韧","shot":"荷影淡去，近看弯垂的菊花与挺直的霜枝","tone":"秋褐","energy":3,"zoom":9,"focus":[65,50],"rig":{"truck":3,"lift":1,"magnify":1.09,"key":0.79,"fill":1.18}},{"text":"一年好景君须记，","emotion":"殷切","shot":"沿枝梢轻推，停在下方一朵黄菊","tone":"橘绿","energy":2,"zoom":3,"focus":[62,36],"rig":{"key":0.68,"fill":1.22}},{"text":"最是橙黄橘绿时。","emotion":"欣喜","shot":"黄菊原处叠出双橙，缓缓拉开，露滴落入湖面","tone":"橙黄","energy":4,"zoom":7,"focus":[65,39],"rig":{"truck":2,"magnify":1.05,"key":0.82,"fill":1.21}}]},{"scene":"06-huizhou","style":"荔阴分果 · 身在天涯，自有春天","intent":{"meaning":"谪居的日子里，东坡和邻人也能同享一盘鲜果","rhetoric":"夸张"},"brushwork":"山用淡石青，折枝见朱红，人物用淡墨勾衣纹，左岸留白","camera":"跟豆娘仰望两枝，俯冲时切到竹盘，循落核退到树下两人","rendering":"工笔折枝间豆娘振翅，岸上两人白描淡彩，衣袖覆膝","performance":{"cue":2,"word":"荔枝","at":0.46,"action":"叶影移开，半壳荔枝里的果肉见光"},"review":"近枝掠过时能否跟住豆娘？果核落定后能否一直看见那只竹盘，直到两人同框？","arc":"山中初霁 → 果熟 → 尝鲜 → 分甘","palette":{"石青":"#829b98","荔红":"#ab5345","暖白":"#e9dfc9"},"motif":"fruit","echo":"杭州枝上的果色，在惠州落进两个人中间的一盘荔枝。","music":{"cue":2,"root":67,"beat":0.36,"voice":"pluck"},"shots":[{"text":"罗浮山下四时春，","emotion":"清寂","shot":"水滴落下，豆娘掠水而起，镜头跟着抬高","tone":"石青","energy":2,"zoom":0,"focus":[54,46]},{"text":"卢橘杨梅次第新。","emotion":"欣喜","shot":"豆娘从卢橘飞向杨梅，近叶擦过，焦点越过枝头追到远枝","tone":"石青","energy":3,"zoom":2,"focus":[58,48],"rig":{"truck":0.11}},{"text":"日啖荔枝三百颗，","emotion":"快意","shot":"顺俯冲切入竹盘，光扫过白肉，一粒核落在盘前，轻弹两下","tone":"荔红","energy":4,"zoom":0,"focus":[52,51],"rig":{"truck":0.12,"dolly":0.21,"lift":-0.08}},{"text":"不辞长作岭南人。","emotion":"亲近","shot":"从盘沿退到两人拢袖相对，停半秒，再退到荔阴外","tone":"暖白","energy":1,"zoom":0,"focus":[61,65]}]},{"scene":"07-danzhou","style":"淡彩水墨 · 竹径开合见灯火","intent":{"meaning":"半醉时认路的会心一刻","rhetoric":"自嘲"},"brushwork":"浓墨写竹，枯笔断续勾出石路，夜色中只留窗灯一点暖","camera":"循竹径缓行，驻足低头，再沿路望向窗灯","rendering":"绢底分层罩染，竹影、山岚随视线俯仰","performance":{"cue":2,"word":"牛矢","at":0.34,"action":"脚步暂歇，低头辨认路上痕迹"},"review":"路上的线索能看清吗？停顿自然还是像卡帧？","arc":"微醺 → 迷路 → 会心 → 归家","palette":{"竹青":"#466a54","暮紫":"#524365","灯暖":"#f5b869"},"motif":"lamp","echo":"江上漂泊的灯有了窗框，归路落在一点暖色。","music":{"cue":3,"root":62,"beat":0.56,"voice":"pluck"},"shots":[{"text":"半醒半醉问诸黎，","emotion":"微醺","shot":"循小径轻晃，问路时稍偏头","tone":"竹青","energy":3,"zoom":1,"focus":[52,58],"rig":{"dolly":0.09}},{"text":"竹刺藤梢步步迷。","emotion":"迷糊","shot":"从竹藤下走过，目光沿弯道稍迟疑","tone":"暮紫","energy":4,"zoom":2,"focus":[58,51],"rig":{"truck":-0.08,"dolly":0.16}},{"text":"但寻牛矢觅归路，","emotion":"会心","shot":"低头辨认路上的牛矢，脚步停一拍","tone":"竹青","energy":1,"zoom":2,"focus":[58,51],"rig":{"lift":-0.073,"dolly":0.16}},{"text":"家在牛栏西复西。","emotion":"亲切","shot":"穿过枝隙，目光落在牛栏后的窗灯","tone":"灯暖","energy":2,"zoom":1,"focus":[65,44],"rig":{"truck":0.085,"dolly":0.27}}]},{"scene":"08-qiongzhou","style":"天海本清 · 夜渡","intent":{"meaning":"风雨一生，天海本清。年轻时回看雪爪，晚年任舟痕散去。","rhetoric":"留白"},"brushwork":"交错的墨浪逐渐舒展，青灰海面只留断续银光","camera":"沿舷移出，越舷望月，退回听涛。在尾联前的停顿中切向远舟","rendering":"风雨先止，云底移过月盘，余涌托舟，双道尾流渐散","performance":{"cue":2,"word":"月明","at":0.6,"action":"云底让开月盘，水面稍后才亮"},"review":"颔联是否留足一片空海？人敛袖时能否看出在听？舟痕能否在题字消失前散入细浪？","arc":"身在风雨 → 见月 → 听海 → 释然","palette":{"深蓝":"#304453","银白":"#dfe5df","淡青":"#94adb4"},"motif":"trace","echo":"雪泥之问化作船后水痕，尾音回到起音。","music":{"cue":7,"root":57,"beat":0.79,"voice":"air"},"shots":[{"text":"参横斗转欲三更，","emotion":"迎风","shot":"隔湿甲板望向迎风低头的背影，星斗在雨隙中闪现","tone":"深蓝","energy":3,"zoom":0,"focus":[36,41]},{"text":"苦雨终风也解晴。","emotion":"静候","shot":"沿木舷移过背影，雨先收，绳索旁仍见余浪","tone":"深蓝","energy":3,"zoom":0,"focus":[70,36]},{"text":"云散月明谁点缀？","emotion":"凝望","shot":"越过木舷，云沿移过月面，水上初见碎银","tone":"银白","energy":2,"zoom":0,"focus":[71,25],"rig":{"lift":0.025}},{"text":"天容海色本澄清。","emotion":"澄明","shot":"守住同一片空海，任横波在远处淡去","tone":"淡青","energy":1,"zoom":0,"focus":[71,25],"rig":{"lift":0.025}},{"text":"空余鲁叟乘桴意，","emotion":"自省","shot":"循月光退回舷内，霜鬓从左侧入画","tone":"淡青","energy":2,"zoom":0,"focus":[44,35]},{"text":"粗识轩辕奏乐声。","emotion":"倾听","shot":"敛袖听木声，身影随一阵余涌轻摇","tone":"银白","energy":2,"zoom":0,"focus":[44,35]},{"text":"九死南荒吾不恨，","emotion":"坦然","shot":"句间切远舟，月心和海平线留在原处，双桅船向右前方驶远","tone":"淡青","energy":2,"zoom":0,"focus":[34,64]},{"text":"兹游奇绝冠平生。","emotion":"释然","shot":"定机目送，舟痕散回海中，诗尽仍留细浪","tone":"淡青","energy":1,"zoom":0,"focus":[40,61]}]}]}
function motifFor(v){
 const act=direction.acts[v]
 const reprise=direction.acts.findIndex(a=>a.motif===act.motif)!==v
 const motif=direction.motifs[act.motif]
 const notes=reprise&&motif.cadence?[...motif.notes,...motif.cadence]:motif.notes
 return {act,reprise,notes,name:motif.name}
}

// Small brush ornaments in the margin of the title, in paper coordinates.
function drawMotif(ctx,v,x,y,scale,dark=false){
 const {act,reprise}=motifFor(v)
 const colors=Object.values(act.palette)
 ctx.save()
 ctx.translate(x,y);ctx.scale(scale,scale)
 ctx.strokeStyle=dark?'#eee3c8':ink
 ctx.lineWidth=2.6;ctx.lineCap='round';ctx.lineJoin='round'
 const stroke=d=>ctx.stroke(new Path2D(d))
 const dot=(x,y,r,c)=>{
  ctx.fillStyle=c
  ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();ctx.stroke()
 }
 if(act.motif==='silk'){
  if(reprise)dot(85,-6,13,colors[0])
  stroke('M0 5 Q25 -19 51 1 T102 1 M2 -3 Q30 19 51 0 T104 6')
 }else if(act.motif==='trace'){
  if(reprise)stroke('M0 12 Q37 12 94 -6 Q62 11 39 17 M54 -7 L95 -7 L86 0 L64 0 Z M76 -8 L76 -25 L89 -10 Z')
  else for(const [x,y] of [[12,6],[43,-6],[72,1],[95,-12]]){
   ctx.save();ctx.translate(x,y);ctx.scale(1-x/180,1-x/180)
   stroke('M-6 8 L1 0 L0 -13 M1 0 L-10 -7 M1 0 L12 -1');ctx.restore()
  }
 }else if(act.motif==='lamp'){
  if(reprise)stroke('M6 1 L50 -20 L98 0 M22 -5 V15 H82 V-5 M40 -9 H60 V10 H40 Z')
  else stroke('M0 14 Q26 11 44 15 T104 13 M10 -2 H94 L79 8 H25 Z M39 -4 V-15 H63 V-4')
  dot(51,reprise?1:-9,5,reprise?colors[2]:'#f5b869')
 }else{
  stroke('M1 7 Q29 -16 100 -7 M35 -6 Q47 -28 69 -19 Q59 -10 35 -6 M65 -8 L53 6 M65 -8 L72 4')
  dot(51,9,11,reprise?colors[1]:colors[2]);dot(74,6,9,colors[1])
 }
 ctx.restore()
}

// Absolute sample positions keep the short phrases identical on seek and export.
function playMotifs(score,channels,rate){
 if(!score.motifs)return
 for(const x of score.list){
  if(x.kind!=='poem')continue
  const {act,notes}=motifFor(x.v)
  const {cue,beat,root,voice}=act.music
  if(cue<(x.firstCue??0))continue
  const start=x.start+x.lead+x.body[cue][0]
  const stop=Math.min(score.total,x.end-(x.hold||0))
  // The off-screen crack precedes the light on the fruit. Delay the
  // answering notes until after that moment on either recording.
  let pickup=start
  if(act.scene==='06-huizhou'){
   const line=x.body[cue+1][0]-x.body[cue][0]
   const split=start+line*Math.max(0,act.performance.at-.14)
   let seed=1096
   for(const [delay,gain] of [[0,.036],[.029,.019],[.093,.012]]){
    const at=Math.round((split+delay)*rate)
    let previous=0
    for(let i=0;i<.061*rate&&at+i<stop*rate;i++){
     seed=(1664525*seed+1013904223)>>>0
     const noise=seed/2147483648-1
     const sound=gain*(noise-.58*previous)*Math.exp(-i/(rate*.013))
     channels[0][at+i]+=sound
     channels[1][at+i]+=.91*sound
     previous=noise
    }
   }
   // The kernel strikes the mat 50, 370 and 520 ms after the accent
   // on the 3.2 s art clock. Scale the intervals with the recording.
   for(const [delay,gain] of [[.05,.067],[.37,.031],[.52,.016]]){
    const at=Math.round((start+line*(act.performance.at+delay/3.2))*rate)
    for(let i=0;i<.075*rate&&at+i<stop*rate;i++){
     const t=i/rate
     const tick=Math.sin(2*Math.PI*716*t)+.53*Math.sin(2*Math.PI*1830*t)
     const sound=gain*tick*Math.exp(-t/.009)
     channels[0][at+i]+=sound
     channels[1][at+i]+=.95*sound
    }
   }
   pickup=start+line*.78
  }
  const air=voice==='air'
  for(const [j,note] of notes.entries()){
   const onset=pickup+j*beat
   const length=Math.min(air?2.35:1.8,stop-onset)
   const offset=Math.round(onset*rate)
   const omega=2*Math.PI*440*2**((root+note-69)/12)
   const pan=.12*Math.sin(j*2)
   for(let i=0;i<Math.floor(length*rate);i++){
    const t=i/rate,p=omega*t
    const env=ease(t/(air ? .15 : .015))*ease((length-t)/.45)*Math.exp(-(air?1.25:2.8)*t)
    const body=air?Math.sin(p+.09*Math.sin(29*t))+.12*Math.sin(2*p)
                  :Math.sin(p)+.36*Math.sin(2.001*p)+.2*Math.sin(3.008*p)*Math.exp(-5*t)
    const sample=(air ? .038 : .048)*env*body
    channels[0][offset+i]+=sample*(1-pan)
    channels[1][offset+i]+=sample*(1+pan)
   }
  }
 }
}

// The prison, chapter title and hillside share one sequence in the film.
// Times are relative to the recorded voice, including after a seek.
const passageArt={"wutai": "assets/1b23c62ae36d275cffbc.webp", "dongpo": "assets/bca765fd689326cc69c8.webp", "brothers": "assets/ce61af4d31ebea876deb.webp", "leizhou": "assets/5081c1bb5d5da530338b.webp", "meishan": "assets/f1857935d7432eda953e.webp", "meishan-tall": "assets/7a464429bba3c55fe29a.webp"}
function joinsPassage(a,b){
 if(!a||!b)return false
 if(a.kind==='place'&&a.j===25&&b.kind==='place'&&b.j===26)return true
 return (a.kind==='place'&&a.j===13&&b.kind==='chapter'&&b.v===3)||
        (a.kind==='chapter'&&a.v===3&&b.kind==='place'&&b.j===14)||
        (a.kind==='place'&&a.j===14&&b.kind==='poem'&&b.v===3)
}
function passageCuts(x){
 const at=i=>x.lead+x.body[i][0]
 return x.j===13?[at(1),at(2),at(3)-.18,at(4),x.len]:
  [0,at(1),at(2),at(3)-.92,x.len]
}
function createPassage({ctx,W,H,tall,ratio,ctxSave,rect,gradient,write,caption,springMemory}){
 const cache=new Map()
 function art(name){
  if(!cache.has(name))cache.set(name,image(passageArt[name]).catch(()=>null))
  return cache.get(name)
 }
 function load(x){
  // If a plate cannot be fetched the regular map and city still play.
  if(x.kind==='chapter'&&x.v===3)return art('dongpo')
  if(x.kind!=='place')return
  if(x.childhood)return art(tall?'meishan-tall':'meishan')
  if(x.j===13)return art('wutai')
  if(x.j===14)return art('dongpo')
  if(x.j===5||x.j===25)return art('brothers')
  if(x.j===26){
   if(!cache.has('farewell'))cache.set('farewell',Promise.all([art('brothers'),art('leizhou')])
    .then(([pair,shore])=>pair&&shore?{pair,shore}:null))
   return cache.get('farewell')
  }
 }
 // Focus in plate coordinates. Hold the letter and the seeds still.
 const focus=[[.56,.57],[.58,.69],[.51,.50],[.66,.49],
              [.65,.59],[.61,.56],[.58,.55],[.60,.54]]
 function picture(im,id,u,t){
  const k=id%4,w=im.width/2,h=im.height/2,[x,y]=focus[id]
  const zoom=[1+.08*u,1.11-.09*u,1.02,1+.16*u,1.07-.07*u,1+.05*u,1,1.12-.12*u][id]
  // 4px guard band prevents the neighbouring shot bleeding across the seam.
  const sw=Math.min(w-8,(h-8)*W/H)/zoom,sh=sw*H/W
  const left=(k%2)*w+Math.max(4,Math.min(w-sw-4,w*x-sw*(tall?.5:x)))
  const top=Math.floor(k/2)*h+(h-sh)*y
  ctx.drawImage(im,left,top,sw,sh,0,0,W,H)
  // In atlas pixels, so the ink and falling crumbs follow the crop on both axes.
  ctx.save()
  ctx.scale(W/sw,H/sh)
  ctx.translate(-left,-top)
  if(id===1){
   const spread=ease(t/3.1)
   const ink=ctx.createRadialGradient(1354,382,0,1354,382,4+9*spread)
   ink.addColorStop(0,'#151415e0');ink.addColorStop(1,'#241a1200')
   ctx.translate(1354,382);ctx.scale(1,.33);ctx.translate(-1354,-382)
   ctx.fillStyle=ink;ctx.fillRect(1338,366,32,32)
  }
  if(id===6){
   for(let n=0;n<36;n++){
    const age=t-.43-3.6*(.5+.5*Math.sin(87*n))
    if(age<0||age>.66)continue
    const x=382+27*Math.cos(n*11)-age*(46+45*Math.sin(n))
    const y=800+18*Math.sin(n*9)+age*(36+70*Math.cos(n))+490*age*age
    ctx.fillStyle=n%3?'#2c1c10':'#906439'
    ctx.beginPath();ctx.arc(x,y,.55+n%5*.24,0,Math.PI*2);ctx.fill()
   }
  }
  ctx.restore()
 }
 function atmosphere(id,t){
  // Dust crosses the window beam. A few flecks of blossom drift on the hill.
  const inside=id===0||id===3
  if(!inside&&id!==4&&id!==7)return
  ctx.save()
  ctx.fillStyle=inside?'#ffedbf':'#fff7e0'
  for(let k=0;k<(inside?62:12);k++){
   const depth=.5+.5*Math.sin(7.1*k)
   const y=(k*.618+t*(inside?.021:.064)*(1+depth))%1
   const x=inside?(id===0?(tall?.03:.28)+y*.38:.63)+.15*Math.sin(k*7+t*.3):
    (1+(k*.31-t*.049)%1)%1+.036*Math.sin(12*y+k)
   ctx.globalAlpha=(inside?.36:.68)*Math.sin(Math.PI*y)*depth
   ctx.beginPath()
   const r=(.6+depth*1.5)*H/1080
   ctx.ellipse(x*W,y*H,inside?r:r*2.4,r*.7,k+t*1.5,0,Math.PI*2)
   ctx.fill()
  }
  ctx.restore()
 }
 const brothers=brotherScenes({ctx,W,H,tall,ratio,ctxSave,rect,gradient,write,springMemory})
 function shot(x,s,im,previous,next){
  if(x.kind==='place'&&[5,25,26].includes(x.j)){
   if(!brothers(x,s,im))return false
   subtitle(x,s)
   return true
  }
  const chapter=x.kind==='chapter',prison=x.j===13&&!chapter
  const cuts=chapter?[0,x.len]:passageCuts(x)
  const i=Math.min(3,cuts.findLastIndex(t=>s>=t))
  if(i<0)return false
  const id=(prison?0:4)+i
  const t=s-cuts[i],length=cuts[i+1]-cuts[i]
  // No cut or restart in the middle of the walk, even on direct seek.
  const pre=i===0&&previous?.kind==='chapter'&&previous.v===3?previous.len:0
  const post=chapter&&joinsPassage(x,next)?passageCuts(next)[1]:0
  const u=ease((t+pre)/(length+pre+post))
  picture(im,id,u,t)
  atmosphere(id,t+pre)
  if(chapter){
   const alpha=ease(s/.68)*ease((x.len-s)/.72)
   ctxSave(alpha,()=>{
    const a=tall?80:126,b=tall?345:430
    rect(gradient(0,0,tall?0:W*.55,tall?740:0,'#f6ead5ef','#f6ead500'))
    write('第四幕　'+periods[3][1],a,b-132,34,red,'Song',6)
    write(periods[3][0],a-10,b,tall?120:141,ink,'Brush',10)
    rect(red,a,b+102,74,3)
    write(titles[3],a,b+171,44,ink,'DongpoInk,Song',9)
   })
   return true
  }
  if(!prison&&i===0)ctxSave(ease(s/.48)*ease((length-t)/.56),()=>{
   const [,year,name]=stops[x.j]
   rect(gradient(0,0,0,H*.25,'#34271980','#34271900'),0,0,W,H*.25)
   ctx.shadowColor='#342719';ctx.shadowBlur=ratio*8
   write(name+'　'+year+' 年',tall?72:122,tall?176:120,tall?44:36,'#fff6df','Song',4)
  })
  subtitle(x,s)
  return true
 }
 function subtitle(x,s){
  const remaining=x.len-s-(x.hold||0)
  ctxSave(ease(s/.55)*ease(remaining/.55),()=>rect(gradient(0,H*.69,0,H,'#100f0b00','#100f0b68','#100f0b98'),0,H*.69,W,H*.31))
  const k=x.body.findLastIndex(([at])=>s>=at+x.lead)
  if(k>=(x.firstCue??0))ctxSave(ease((s-x.lead-x.body[k][0])/.16)*ease((remaining-.38)/.5),()=>{
   const text=x.body[k][1],color='#fff7e4'
   ctx.shadowColor='#100f0b';ctx.shadowBlur=ratio*8
   if(tall){ctx.translate(0,104);caption(text,color)}
   else write(text,W/2,978,44,color,'Song',3,'center')
  })
 }
 return {load,shot}
}

// Quiet, repeatable foley on the same clock as the cuts. The listening
// edition's isolated voice has no score and must stay completely dry.
// Let the sea carry the middle couplets. Anchor each change to the
// selected reading, leaving the four-note reply to playMotifs.
function crossingSound(x,sound){
 const at=i=>x.start+x.lead+x.body[i][0]
 const start=at(0), end=x.end-.68
 const wet=at(1)-start, clear=at(2)-start, listen=at(4)-start, far=at(6)-start
 sound(start,end-start,0,(t,low,high)=>{
  const rain=1-ease((t-wet)/(clear-wet))
  const shore=ease((t-listen)/1.3)*(1-ease((t-far+.9)/1.6))
  const tide=.74+.21*Math.sin(1.7*t)+.15*Math.sin(2.43*t+.73)
  const water=(.058*low+.0055*high)*tide*(.48+.84*rain+.65*shore)
  return (water+.014*high*rain)*ease(t/.52)*ease((end-start-t)/2)
 })
 // Short double flaps, then the hull taking weight in the pauses.
 for(const [cue,offset,pan] of [[1,-.57,-.28],[1,-.39,-.24],[2,-1.03,.18],[5,-.52,.28],[6,-.69,.18]]){
  sound(at(cue)+offset,.64,pan,(t,low,high)=>{
   const flex=Math.sin(742*t+2.2*Math.sin(26*t))+.35*Math.sin(1713*t)
   return (.012*flex+.032*low)*Math.exp(-7*t)+.034*high*Math.exp(-24*t)
  })
 }
}
function passageSound(score,channels,rate){
 function sound(start,duration,pan,sample){
  const offset=Math.round(start*rate)
  let seed=1079,low=0,mid=0
  for(let i=0;i<duration*rate&&offset+i<channels[0].length;i++){
   const t=i/rate
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   const n=seed/2147483648-1
   low+=.023*(n-low);mid+=.24*(n-mid)
   const a=sample(t,low,mid-low)*ease(t/.006)*ease((duration-t)/.09)
   channels[0][offset+i]+=a*(1-pan)
   channels[1][offset+i]+=a*(1+pan)
  }
 }
 if(score.list[0]?.kind==='opening'&&!score.dry)openingSound(score.list[1],sound)
 if(!score.music.length&&!score.motifs)return
 for(const x of score.list){
  if(x.kind==='poem'&&x.v===7)crossingSound(x,sound)
  if(x.kind==='poem'&&x.v===2)mizhouSound(x,sound)
  if(!score.music.length||x.kind!=='place')continue
  if(x.j===26)farewellSound(x,sound)
  if(x.j===13){
   const [door,,letter]=passageCuts(x)
   // Wood impact followed by a short, damped cavity resonance.
   sound(x.start+door-.045,.91,-.1,(t,low,high)=>
    .17*Math.exp(-27*t)*(high+low)+Math.exp(-7*t)*(.066*Math.sin(445*t)+.034*Math.sin(792*t)))
   for(const dt of [-.14,.09])sound(x.start+letter+dt,.32,.18,(t,low,high)=>
    .057*high*Math.sin(10*t)**2)
  }
  if(x.j===14){
   const [,earth]=passageCuts(x)
   for(const dt of [-.21,.87,2.03])sound(x.start+earth+dt,.68,.08,(t,low,high)=>
    (.31*low+.069*high)*Math.exp(-6*t))
   // Bring the water in before the picture cuts to the boat.
   for(const [dt,pan] of [[-1.35,-.25],[.6,.15],[2.35,-.12]]){
    sound(x.end+dt,3.25,pan,(t,low,high)=>
     (.14*low+.024*high)*ease(t/.65)*ease((3.25-t)/2.4))
   }
  }
 }
}

// Cue-relative offsets keep the wind, cup and distant lamp tied to the
// selected reading. An excerpt must never spill into the preceding scene.
function mizhouSound(x,sound){
 const at=(i,f=0)=>x.start+x.lead+mix(x.body[i][0],x.body[i+1]?.[0]??(x.len-x.lead-.6),f)
 function event(i,f,span,pan,fn){
  const start=at(i,f),length=Math.min(span,x.end-start-.55)
  if(start>=x.start&&length>0)sound(start,length,pan,fn)
 }
 function air(i,f,span,level,pan){
  event(i,f,span,pan,(t,low,high)=>level*(low+.082*high)*
   (.74+.16*Math.sin(t*2.4)+.1*Math.sin(t*4.71))*Math.sin(Math.PI*t/span)**2)
 }
 air(0,0,10,.054,-.3)
 air(3,.4,11.2,.111,.33)
 air(4,.4,9,.071,-.35)
 air(7,0,5.25,.057,.23)
 air(9,0,6.4,.028,.17)
 air(18,0,5.04,.043,-.13)
 for(const [i,f,span] of [[1,.03,1.27],[14,.51,1.16],[18,.61,1.04]]){
  event(i,f,span,.17,(t,low,high)=>.033*(high+.52*low)*Math.sin(Math.PI*t/span)**2*(.68+.32*Math.sin(t*18)))
 }
 event(13,.762,.65,-.11,(t,low,high)=>.073*high*Math.exp(-56*t)
  +.034*Math.sin(1615*t)*Math.exp(-28*t)+.013*Math.sin(9634*t)*Math.exp(-8*t))
 event(18,.21,1.61,.28,(t,low,high)=>(.084*low+.014*high)*Math.sin(Math.PI*t/1.61)**2)
 event(18,.5,.49,.24,(t,low)=>Math.exp(-22*t)*(.043*Math.sin(1320*t)+.112*low))
}

// Use the full film's dialogue and scene clocks. A negative lead means
// that the edit begins partway into a source, including in dry preview.
function brothersCut(full){
 const list=[],sub=[],music=[]
 let total=0
 function take(kind,j,first=0,until,hold=0){
  const x=full.list.find(x=>x.kind===kind&&x.j===j)
  const at=i=>x.lead+x.body[i][0]
  const start=total,from=first?at(first)-(kind==='poem'?.5:.18):0
  const to=until==null?x.len:at(until)
  const lead=x.lead-from,len=to-from+hold
  total+=len
  list.push({...x,start,end:total,len,lead,firstCue:first,hold,trimEnd:until!=null})
  for(let i=first;i<(until??x.body.length);i++){
   sub.push({start:start+at(i)-from,end:Math.min(total-hold-.45,start+(x.body[i+1]?at(i+1):to)-from),text:x.body[i][1]})
  }
  if(kind==='place'&&full.music.length){
   const last=music.at(-1)
   if(last?.v===x.v&&last.end===start)last.end=total
   else music.push({v:x.v,start,end:total})
  }
 }
 take('poem',0)           // 眉山 · 不悲去国悲流年
 take('place',5,0,1)     // 郑州 · 第一次送别
 take('poem',10,12)      // 密州 · 不应有恨
 take('place',13,0,4)    // 汴京 · 诗托子由
 take('place',25,2)      // 藤州 · 路上遇见
 take('place',26,0,undefined,2.8)
 return {scope:'brothers',role:full.role,list,sub,music,total}
}
function farewellCues(x){
 const at=i=>x.lead+x.body[i][0]
 const autumn=at(1),summer=at(2)
 return {autumn,childhood:mix(autumn,summer,.54),summer,sea:summer+1.06}
}

// Brothers stay in the same left/right order in the four ink illustrations.
// Use a wider field of view on portrait screens for the two faces.
function brotherScenes({ctx,W,H,tall,ratio,ctxSave,rect,gradient,write,springMemory}){
 const shore=leizhouShore(ctx,W,H,tall)
 function pair(im,id,u){
  const w=im.width/2,h=im.height/2
  const [cx,cy]=[[.49,.4],[.516,.37],[.5,.52],[.494,.56]][id]
  const zoom=[1+.07*u,1.065-.065*u,1.13-.13*u,1+.08*u][id]
  const sw=(w-12)/zoom,sh=(h-12)/zoom
  const left=id%2*w+6+(w-12-sw)*cx,top=Math.floor(id/2)*h+6+(h-12-sh)*cy
  if(!tall){ctx.drawImage(im,left,top,sw,sh,0,0,W,H);return}
  // A horizontal picture window leaves the foreheads and joined hands intact.
  const dh=[1320,1040,1660,1210][id],dw=dh*sw/sh,y=(H-dh)*.445
  rect('#26251f')
  ctx.drawImage(im,left,top,sw,sh,W/2-dw*cx,y,dw,dh)
  rect(gradient(0,y+3,0,y+190,'#26251f','#26251f00'),0,y-2,W,192)
  rect(gradient(0,y+dh-218,0,y+dh-3,'#26251f00','#26251f'),0,y+dh-218,W,220)
 }
 function label(text,t,length){
  ctxSave(ease(t/.64)*ease((length-t)/.75),()=>{
   const y=tall?180:108
   if(!tall)rect(gradient(0,0,0,245,'#171d1ccb','#171d1c00'),0,0,W,245)
   ctx.shadowColor='#181711';ctx.shadowBlur=ratio*8
   write(text,tall?W/2:112,y,tall?44:36,'#fff5da','Song',5,tall?'center':'left')
  })
 }
 function leaves(t){
  ctx.save()
  for(let k=0;k<12;k++){
   const x=(k*.381+t*.067)%1,y=(.11+k*.623+t*.095)%1
   ctx.fillStyle=k%2?'#8a4926':'#aa6e3a'
   ctx.globalAlpha=.74*Math.sin(Math.PI*y)
   ctx.beginPath();ctx.ellipse(W*x,H*y+13*Math.sin(t*2+k),6+k%5,2.6,t+k,0,Math.PI*2);ctx.fill()
  }
  ctx.restore()
 }
 return (x,s,im)=>{
  const at=i=>x.lead+x.body[i][0]
  if(x.j===5){
   if(s>=at(1))return false
   pair(im,0,ease(s/at(1)));leaves(s)
   label('郑州　'+works[films[1].work][2]+' 年',s,at(1))
  }else if(x.j===25){
   if(s<at(2)&&x.firstCue!==2)return false
   if(s<at(3)){
    pair(im,1,ease((s-at(2))/(at(3)-at(2))))
    label('藤州　'+stops[25][1]+' 年',s-at(2),at(3)-at(2))
   }else pair(im,2,ease((s-at(3))/(x.len-at(3))))
  }else{
   const {autumn,childhood,summer,sea}=farewellCues(x)
   if(s<autumn){
    pair(im.pair,3,ease(s/autumn))
    label('雷州　'+stops[26][1]+' 年',s,autumn)
   }else if(s<childhood){
    pair(im.pair,0,1-ease((s-autumn)/(childhood-autumn)));leaves(s-autumn)
   }else if(s<summer){
    const flash=springMemory((s-childhood)/(summer-childhood))
    const zoom=tall?1:1.44
    ctx.drawImage(flash,-W*.5*(zoom-1),-H*.69*(zoom-1),W*zoom,H*zoom)
   }else if(s<sea)pair(im.pair,3,1)
   else shore(im.shore,s-sea)
  }
  return true
 }
}

// Project the boat along a receding line on the water. All geometry, wake
// and reflection use the same waterline and clock, never frame increments.
function leizhouShore(ctx,W,H,tall){
 function path(d,fill,stroke,width=1){
  const p=new Path2D(d)
  if(fill){ctx.fillStyle=fill;ctx.fill(p)}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(p)}
 }
 function boat(t){
  const dark='#312f28'
  path('M-98 -26 Q-43 -7 84 -24 L102 -33 Q93 -8 72 -1 L-65 0 Q-85 -4 -98 -26',dark)
  path('M-93 -21 Q-19 -5 95 -26 M-85 -14 Q3 -2 87 -18',null,'#ab8054',1.8)
  path('M-55 -16 Q-54 -41 -44 -42 L-6 -43 Q5 -42 7 -15Z','#75543b',dark,2)
  path('M-55 -16 Q-54 -42 -44 -42 Q-34 -40 -32 -15Z','#282925')
  for(let i=0;i<5;i++){
   const x=-44+i*9
   path('M'+x+' -42 q10 0 12 26',null,i%2?dark:'#c09761',1.6)
  }
  path('M10 -14 L6 -139 M-77 -15 L6 -131 L80 -22 M10 -94 L-53 -22',null,dark,1.15)
  path('M11 -13 L6 -139',null,dark,3)
  // Sail ribs bow slightly in the breeze, with the leech free above the deck.
  ctx.save();ctx.translate(6,-131);ctx.transform(1,0,.04*Math.sin(t*1.6),1,0,0)
  const cloth=ctx.createLinearGradient(-10,50,56,46)
  cloth.addColorStop(0,'#593f2a');cloth.addColorStop(.22,'#ae7951')
  cloth.addColorStop(.65,'#9d6035');cloth.addColorStop(1,'#513e31')
  path('M-12 5 L29 11 Q55 54 57 97 L-14 104 Q-8 55 -12 5',cloth,dark,1.6)
  path('M-11 6 L-5 8 L-2 101 L-13 103Z','#ce9e68')
  for(let i=0;i<8;i++){
   const y=6+13.8*i,edge=29+6.45*i-.35*i*i
   if(i<7){
    const shade=ctx.createLinearGradient(0,y+2,-1,y+13)
    shade.addColorStop(0,'#281c16aa');shade.addColorStop(.72,'#f0c18220');shade.addColorStop(1,'#fce2a755')
    path('M-10 '+y+' Q9 '+(y+5)+' '+edge+' '+(y+5-i*1.58)+' l1 12 Q5 '+(y+18)+' -10 '+(y+14)+'Z',shade)
   }
   path('M-14 '+y+' Q9 '+(y+5)+' '+edge+' '+(y+5-i*1.58),null,'#422e25',1.8)
  }
  path('M-3 -5 L1 111 M16 8 Q15 54 22 100 M28 10 Q36 58 40 98',null,'#443023a8',1)
  ctx.rotate(.095*Math.sin(t*4.6))
  path('M-3 0 Q-14 -8 -25 -4 T-42 -7 L-32 0 Q-15 -3 -3 4','#833b24')
  ctx.restore()
  path('M-41 -42 L-60 -17 M-35 -40 L-13 -16 M63 -21 L71 -32 L76 -22 M-63 -7 Q5 -2 76 -13',null,'#211e19',1.5)
  path('M-79 -19 L-76 -38 Q-72 -46 -67 -37 L-62 -17Z','#2e3537')
  path('M-77 -41 Q-82 -50 -75 -51 L-75 -54 L-71 -53 Q-67 -48 -71 -41Z',dark)
  path('M-78 -36 L-85 -27 L-75 -29 M-72 -34 L-63 -25 L-69 -36','#444341')
 }
 return (im,t)=>{
  const scale=H/941,view=W/scale
  const left=tall?388:(1672-view)/2
  ctx.save()
  ctx.scale(scale,scale);ctx.translate(-left,0)
  ctx.drawImage(im,0,0,1672,941)
  for(let i=0;i<250;i++){
   const x=(i*237.6)%1672,y=316+(i*44.7)%580
   if(x<600&&y>407)continue
   ctx.fillStyle=i%2?'#fff2be':'#fcd197'
   ctx.globalAlpha=(.16+.14*Math.sin(i+t*2.9))*(1-(y-316)/790)
   ctx.fillRect(x,y+Math.sin(i+t)*1.4,4+19*(.5+.5*Math.cos(i*9+t*2.3)),1.3)
  }
  const depth=1/(1+t*.115)
  const x=(tall?705:801)+(tall?265:746)*(1-depth),y=300+286*depth
  const size=(tall?.91:1.34)*depth
  ctx.translate(x,y);ctx.scale(size,size)
  ctx.globalAlpha=.62+.32*depth
  for(let i=0;i<46;i++){
   const d=(i*13.3+t*35)%244,side=i%2?1:-1
   ctx.fillStyle=i%3?'#fff2ca':'#575549'
   ctx.globalAlpha=.45*(1-d/244)
   ctx.fillRect(43-d*.89,1+d*(.21+side*.08)+3*Math.sin(i+t*4),8+13*Math.sin(i)**2,1.35)
  }
  for(let i=0;i<50;i++){
   ctx.globalAlpha=.45*(1-i/50)
   ctx.fillStyle=i%3?'#312f2a':'#914721'
   const w=i<7?109-i*8:28+18*Math.sin(i)**2
   ctx.fillRect((i<7?-4:17)-w/2+14*Math.sin(i*7+t*2.4),i*2+.3,w,1.3)
  }
  ctx.globalAlpha=.62+.32*depth
  ctx.translate(0,1.4*Math.sin(2.5*t));ctx.rotate(.017*Math.sin(t*2.2))
  boat(t)
  ctx.restore()
 }
}

function farewellSound(x,sound){
 const {childhood,summer,sea}=farewellCues(x)
 for(const start of [-.42,1.66,sea-.6,sea+1.3,sea+3.4,sea+5.5]){
  sound(x.start+start,Math.min(3.45,x.len-start),.18*Math.sin(start),(t,low,high)=>
   (.135*low+.032*high)*ease(t/.81)*ease((3.45-t)/2.46))
 }
 // Two different cadences, stopping at the cut back to the older hands.
 for(const step of [.271,.309]){
  for(let at=childhood-(step===.271?.23:.09);at<summer-.08;at+=step){
   sound(x.start+at,.14,step===.271?.12:-.12,(t,low,high)=>
    (.14*low+.037*high+.028*Math.sin(799*t))*Math.exp(-26*t))
  }
 }
}

// The two readings contain different internal pauses. Align to the recorded
// breaks around the question, including the pause after “长大以后”.
function openingLines(m){
 const [birth,story,principle,ask,grow,question]=captionsText[0].match(/小时候，[^。]+。|[^，。？]+[，。？]/g)
 const pause=i=>m.duration*m.pauses.at(i)
 return [[0,birth],[pause(0),story],[pause(-4),principle],[pause(-3),ask],[pause(-2),grow],[pause(-1),question]]
}

// Film only. The tour still travels from Huangzhou to Meishan on the map.
function createOpening({ctx,W,H,tall,ratio,ctxSave,rect,gradient,write,vertical,caption,stamp,poemFace,sceneBuffer}){
 function river(x,t){
  const cut=x.lead+x.body[1][0]+.19
  const tilt=1-ease((t-.32)/(cut-.68))
  const stage=sceneBuffer(1.1+t,t,t<cut,tilt)
  ctx.drawImage(stage,0,0,W,H)
  ctxSave(ease((t-cut-.17)/.66)*ease((x.len-.46-t)/.76),()=>{
   ctx.shadowBlur=ratio*8;ctx.shadowColor='#fff2d2'
   vertical('黄州',tall?196:234,tall?266:186,tall?68:58,ink,poemFace)
   vertical('元丰五年',tall?108:161,tall?272:195,tall?39:33,red,'Song')
  })
 }
 // The outer edges of each panel are expendable. Keep both faces in the
 // phone aperture and place the two profiles' eyes on the same vertical.
 function panel(im,i,u,t){
  const w=im.width/2,h=im.height/2
  const [cx,cy]=[[.536,.57],[.49,.39],[.44,.31],[.46,.225]][i]
  const zoom=[1+.049*u,1+.053*u,1.024+.038*u,1.07-.06*u][i]
  const dh=Math.max(H,W*(h-8)/(w-8))*zoom,dw=dh*(w-8)/(h-8)
  const dx=(W-dw)*cx,dy=(H-dh)*cy
  ctx.drawImage(im,i%2*w+4,Math.floor(i/2)*h+4,w-8,h-8,dx,dy,dw,dh)
  ctx.save()
  ctx.translate(dx,dy);ctx.scale(dw,dh)
  // Fine sunlit dust remains in the shaft of light between the readers.
  if(i===1)for(let n=0;n<29;n++){
   const x=.416+.048*Math.sin(n*14+.23*t),y=(n*.618+t*.012)%1
   ctx.globalAlpha=.5*Math.sin(n*43+t*.72)**2*ease((.59-y)*5)
   ctx.fillStyle='#ffe8a8'
   ctx.fillRect(x,y,.0015,.0023)
  }
  if(i===3)for(let n=0;n<64;n++){
   const y=(tall?.32:.475)+(n*.01337)%(tall?.17:.29)
   const x=(tall?.857:.812)+.098*Math.cos(n*51)+.015*Math.sin(2*t+n)
   ctx.globalAlpha=.56*Math.sin(t*1.92+n*.28)**4
   ctx.fillStyle='#ffe6aa'
   ctx.fillRect(x,y,.021+.016*Math.sin(n),.0019)
  }
  ctx.restore()
 }
 function home(x,t,im,fallback){
  const k=x.body.findLastIndex(([start])=>start<=t)
  const cuts=[0,x.body[1][0],x.body[3][0],x.body[5][0],x.len]
  const i=Math.min(3,cuts.findLastIndex(v=>t>=v))
  const u=ease((t-cuts[i])/(cuts[i+1]-cuts[i]))
  if(im)panel(im,i,u,t)
  else{
   const w=fallback.width/2,h=fallback.height/3,dw=H*w/h
   ctx.drawImage(fallback,4,4,w-8,h-8,(W-dw)/2,0,dw,H)
  }
  if(i===0)ctxSave(ease((t-.08)/.64)*ease((cuts[1]-t)/.6),()=>{
   ctx.shadowColor='#211910';ctx.shadowBlur=ratio*9
   vertical('眉山',tall?142:197,tall?221:162,72,'#fff2d1',poemFace)
  })
  rect(gradient(0,tall?1300:801,0,H,'#18191000','#15151166','#13120edd'))
  const end=x.body[k+1]?.[0]??x.len-.08
  ctxSave(ease((t-x.body[k][0])/.16)*ease((end-t)/.19),()=>{
   ctx.shadowColor='#17140b';ctx.shadowBlur=ratio*8
   const line=x.body[k][1],color='#fff4da'
   if(tall)caption(line,color)
   else write(line,960,964,44,color,'Song',4,'center')
  })
 }
 function title(t){
  const x=tall?182:300,y=tall?294:204,size=tall?112:126
  for(const [i,ch] of [...'东坡行记'].entries()){
   ctxSave(ease((t-.06-i*.145)/.42),()=>vertical(ch,x,y+i*size*1.13,size,ink,poemFace))
  }
  ctxSave(ease((t-.94)/.42),()=>stamp('行記',tall?158:181,tall?816:602))
 }
 return {river,home,title}
}

// Use the same two low resonances as the last knock at Changzhou.
// The final lap anticipates the return to the boat and subsides under the silk.
function openingSound(home,sound){
 const question=home.start+home.body.at(-1)[0]
 for(const [start,pan,gain] of [[.03,.17,1.3],[2.23,-.16,1],[4.52,.12,.86],[7.22,-.21,1],
  [question-.78,-.16,1],[question+1.55,.22,.88],[home.end-.54,-.15,.76]]){
  sound(start,2.76,pan,(t,low,high)=>gain*(.104*low+.017*high)*(1-Math.exp(-5*t))*Math.exp(-1.55*t))
 }
 sound(home.start-.64,.52,-.17,t=>.028*(1-Math.exp(-870*t))*Math.exp(-17*t)*
  (Math.sin(798*t)+.58*Math.sin(1420*t)+.29*Math.sin(3003*t)))
}

function arrange(scope='all',role='f',withMusic=false,motifs=false){
 if(scope==='brothers')return {...brothersCut(arrange('all',role,withMusic)),motifs}
 const list=[],sub=[],music=[]
 let t=0
 const add=(kind,v,j,len,lead=0,source=null,body=[])=>{
  if(online&&source)source=audioSource(source)
  const x={kind,v,j,len,lead,source,body,start:t,end:t+len}
  list.push(x)
  body.forEach(([s,text,until],k)=>sub.push({start:t+lead+s,end:t+lead+(until??body[k+1]?.[0]??(len-lead-.45)),text}))
  t+=len
 }
 function poem(v,j){
  const text=poemText(v)
  add('poem',v,j,lengths[v]+3.4,2.8,theme[v],cue[v].map((s,k)=>[s,text[k]]))
 }
 const prologue=scope==='all'||scope==='intro'
 if(prologue){
  const words=poemText(3)
  const starts=online?openingVerse.speech:cue[3].slice(0,3).map(c=>c-cue[3][0])
  add('opening',3,14,8.4,online?1.5:.96,online?webEdition.efVerse:media.p05.url,starts.map((c,k)=>[c,words[k]]))
 }
 for(const [v,st] of stages.entries()){
  if(scope==='p'+v){poem(v,works[films[v].work][3]);continue}
  if(scope!=='all'&&scope!=='c'+v&&scope!=='sample'&&!(scope==='intro'&&v===0))continue
  if(scope==='sample'&&v!==2&&v!==3)continue
  const start=t
  if(!(prologue&&v===0)&&(scope!=='sample'||v===3))add('chapter',v,first(v),4.25)
  const route=scope==='intro'?[0]:scope==='sample'?(v===2?[13]:[14,15]):st.indices
  for(const j of route){
   if(j===30){
    add('ending',v,j,changzhou.duration,0,changzhou.audio[role],changzhou.lines)
    continue
   }
   const m=track(sid(j),role)
   const childhood=prologue&&j===0
   const lines=childhood?openingLines(m):captionSegments(j,role)
   add('place',v,j,m.duration+(childhood?.08:1.75),childhood?0:.86,m.url,lines)
   if(childhood)list.at(-1).childhood=true
   if(works[films[v].work][3]===j){
    if(scope==='intro'){
     // Stop in the breath before the third line, without moving either cue.
     const end=cue[v][2]-.08
     add('poem',v,j,2.8+end,2.8,theme[v],cue[v].slice(0,2).map((c,k)=>[c,poemText(v)[k]]))
     list.at(-1).trimEnd=true
    }else poem(v,j)
   }
  }
  if(withMusic)music.push({start:v===0?0:start,end:t,v})
 }
 if(scope==='ending')add('ending',7,30,changzhou.duration,0,changzhou.audio[role],changzhou.lines)
 if(!list.length)throw Error('请选择一个章节')
 return {scope,role,list,sub,music,motifs,total:t}
}
function srt(score){
 const fmt=t=>new Date(Math.round(t*1000)).toISOString().slice(11,23).replace('.',',')
 return score.sub.map(({start,end,text},k)=>`${k+1}\n${fmt(start)} --> ${fmt(end)}\n${text}\n`).join('\n')
}
let resources
async function assets(){
 if(resources)return resources
 const geo=sheet(5000,4300),g=geo.getContext('2d')
 // The visitor may enter the cinema before the map's deferred image exists.
 const terrain=typeof webEdition==='undefined'?image($('#base image').getAttribute('href')):
  Promise.all([mapShade().decode(),refineMap()]).then(()=>mapShade())
 const [relief,portraits,more,...art]=await Promise.all([terrain,image(urlOf('people')),image(urlOf('more')),...[0,1,2,3].map(n=>image(urlOf('city'+n))),...films.map(x=>image(x.poster))])
 await Promise.all([document.fonts.load(typeof webEdition==='undefined'?'64px Brush':'64px DongpoTitle','东坡童丱東祐'),document.fonts.load('32px Song'),document.fonts.load('64px DongpoInk','大江'),document.fonts.load('64px DongpoBrush','明月'),document.fonts.load('64px DongpoHand','童丱')])
 g.setTransform(100,0,0,100,-8800,5300)
 g.fillStyle='#b1d1ce';g.fillRect(88,-53,50,43)
 const path=cls=>new Path2D($('#base .'+cls).getAttribute('d'))
 g.fillStyle='#f1e7cf';g.fill(path('land0'))
 g.globalCompositeOperation='multiply';g.globalAlpha=.92
 g.drawImage(relief,67.5,-56.25,78.75,56.25)
 g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#a6c9c4';g.fill(path('lakes0'))
 for(const [j,width] of [.057,.036,.02].entries()){g.lineWidth=width;g.strokeStyle='#709996';g.stroke(path('rivers10'+j))}


 resources={geo,portraits,more,city:art.slice(0,4),poster:art.slice(4)}
 return resources
}
function renderer(canvas,score){
 const tall=canvas.height>canvas.width,W=tall?1080:1920,H=tall?1920:1080
 const ctx=canvas.getContext('2d',{alpha:false}),ratio=canvas.width/W
 let res,frame=null,active=-1,clock=250,painted=-1,init,abort=false
 const ctxSave=(alpha,fn)=>{if(alpha<=0)return;ctx.save();ctx.globalAlpha*=limit(alpha);fn();ctx.restore()}
 function rect(color,x=0,y=0,w=W,h=H){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 function gradient(x,y,x1,y1,...colors){let g=ctx.createLinearGradient(x,y,x1,y1);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g}
 function write(s,x,y,size,color=ink,family='Song',spacing=3,align='left'){
  ctx.font=`${size}px ${family==='Brush'&&typeof webEdition!=='undefined'?'DongpoTitle,Song':family}, serif`;ctx.fillStyle=color;ctx.textAlign=align;ctx.letterSpacing=spacing+'px';ctx.textBaseline='middle';ctx.fillText(s,x,y)
 }
 function stamp(s,x,y){
  if(typeof paintStamp==='function'&&paintStamp(ctx,s,x,y))return
  ctx.fillStyle=red;ctx.beginPath();ctx.roundRect(x,y,49,88,7);ctx.fill()
  Array.from(s).forEach((c,k)=>write(c,x+25,y+25+k*37,34,paper,'Brush',0,'center'))
 }
 function mist(t,strength=1){
  ctxSave(strength,()=>{
   for(let k=0;k<7;k++){
    const x=((k*429+t*(14+3*k))%2760)-370,y=610+132*Math.sin(k*11+t*.16)
    const g=ctx.createRadialGradient(0,0,0,0,0,485)
    g.addColorStop(0,'#fff9e953');g.addColorStop(1,'#ffface00')
    ctx.save();ctx.translate(x,y);ctx.scale(1,.17+.08*Math.cos(k));rect(g,-490,-490,980,980);ctx.restore()
   }
  })
 }
 function birds(t,v){
  ctx.save();ctx.strokeStyle='#233f3db0';ctx.lineWidth=2.3;ctx.lineCap='round'
  for(let k=0;k<6;k++){
   let x=W-150-t*29+k*42,y=226+Math.sin(k*2.6)*35+12*Math.sin(.64*t+k)
   let f=Math.sin(t*4.15-k*1.4),z=8+6*Math.sin(k*3.47+v)
   ctx.beginPath();ctx.moveTo(x-1.3*z,y-z*f);ctx.quadraticCurveTo(x-.3*z,y-7,x,y);ctx.quadraticCurveTo(x+.5*z,y-6,x+z,y-z*f);ctx.stroke()
  }ctx.restore()
 }
 function geoScene(j,s){
  const prev=stops[Math.max(0,j-1)][2],dest=stops[j][2],[x,y]=point(prev),[a,b]=point(dest)
  const dx=a-x,dy=b-y,u=ease((s-.35)/4.9),z=ease(s/8)
  const sc=tall?Math.min(180,745/(.1+Math.abs(dx)),510/(.1+Math.abs(dy)))*(1+.08*z):Math.min(131,945/(.1+Math.abs(dx)),515/(.1+Math.abs(dy)))*(1+.32*z)
  const ox=tall?540-(x+dx*(.5+.055*z))*sc:1285-(x+dx*(.5+.44*z))*sc
  const oy=tall?916-(y+dy*(.5+.055*z))*sc:465-(y+dy*(.5+.44*z))*sc
  ctx.drawImage(res.geo,ox+88*sc,oy-53*sc,50*sc,43*sc)
  if(tall)wash(520,1280)
  else{
  rect(gradient(0,0,990,0,'#f8efdd','#f9f0dfe8','#fbf2e100'))
  rect(gradient(0,685,0,H,'#f6edd900','#f6edd9dc','#f6edd9'))
  }
  const pt=n=>{let [lng,lat]=point(n);return [ox+sc*lng,oy+sc*lat]}
  function line(p,q,f,clr,w){
   const [x0,y0]=pt(p),[x1,y1]=pt(q),mx=(x0+x1)/2+(y1-y0)*.126,my=(y0+y1)/2-(x1-x0)*.126
   const cx=mix(x0,mx,f),cy=mix(y0,my,f),xx=mix(cx,mix(mx,x1,f),f),yy=mix(cy,mix(my,y1,f),f)
   ctx.strokeStyle=clr;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(cx,cy,xx,yy);ctx.stroke()
   return [xx,yy]
  }
  line(prev,dest,u,'#fff9e0b5',10)
  const [ex,ey]=line(prev,dest,u,red,5)
  ctx.strokeStyle='#ad3c2888';ctx.lineWidth=2;ctx.beginPath();ctx.arc(ex,ey,16+5*Math.sin(s*3),0,2*Math.PI);ctx.stroke()
  for(const name of new Set([prev,dest])){
   const [X,Y]=pt(name),c=name===dest?red:ink,r=11
   ctx.beginPath();ctx.arc(X,Y,r,0,2*Math.PI);ctx.fillStyle=c;ctx.fill();ctx.strokeStyle=paper;ctx.lineWidth=4;ctx.stroke()
   ctxSave(1,()=>{ctx.shadowColor='#fff8e0';ctx.shadowBlur=5;write(name,X,Y+(tall?(Y>916?56:-56):(Y>540?44:-43)),tall?44:34,c,'Song',4,'center')})
  }
 }
 // The portrait composition keeps the route clear between the title and subtitles.
 function wash(top,bottom){
  rect(gradient(0,top-185,0,top+145,paper,'#f4ecdae0','#f4ecda00'),0,0,W,top+145)
  rect(gradient(0,bottom-130,0,bottom+197,'#f4ecda00','#f4ecdae0',paper),0,bottom-130,W,H-bottom+130)
 }
 function centered(text,y,size,color=ink,font='Song',spacing=3){
  const fit=Math.min(size,906/Array.from(text).length-spacing)
  write(text,W/2,y,fit,color,font,spacing,'center')
 }
 function caption(line,color=ink){
  if(line.length<=16)return centered(line,1615,52,color)
  const mid=Math.ceil(line.length/2)
  let cut=mid,best=Infinity
  for(let j=4;j<=line.length-4;j++){
   const cost=Math.abs(j-mid)+(/[，。？！、；]/.test(line[j-1])?0:line[j]==='由'?8:20)
   if(cost<best){cut=j;best=cost}
  }
  while(/[，。？！、；”》]/.test(line[cut]))cut++
  centered(line.slice(0,cut),1577,52,color)
  centered(line.slice(cut),1655,52,color)
 }
 // Request one detailed city while the route is moving. A failed request
 // keeps the existing sprite. Export already has the full texture sheets.
 let cityDetail
 function requestCity(j){
  if(window.captureTextures||typeof cityArt==='undefined'||audioTier()!=='original')return
  const name=stops[j][2],url=cityArt[name]?.large
  if(!url||cityDetail?.name===name)return
  const entry=cityDetail={name}
  image(url).then(im=>{entry.im=im}).catch(()=>{})
 }
 function cityScene(j,s){
  const n=cities.indexOf(stops[j][2]),g=Math.floor(n/6),slot=n%6,im=res.city[g],w=im.width/2,h=im.height/(g===3?2:3)
  const pad=Math.max(3,Math.round(w/200))
  const detail=cityDetail?.name===stops[j][2]&&cityDetail.im
  const drawCity=(...dest)=>detail?ctx.drawImage(detail,...dest):
   ctx.drawImage(im,slot%2*w+pad,Math.floor(slot/2)*h+pad,w-2*pad,h-2*pad,...dest)
  if(tall){
   const dw=1750+7*s,dh=dw*h/w
   drawCity(540-dw/2+48*Math.sin(s*.12),914-dh/2,dw,dh)
   wash(545,1250)
   ctx.save();ctx.translate(0,347);mist(s,.35);ctx.translate(0,104);birds(s,stops[j][0]);ctx.restore()
   return
  }
  rect(paper);const width=1710+s*8,height=width*h/w
  ctx.globalCompositeOperation='multiply'
  drawCity(1180-width*.5+30*Math.sin(.115*s),500-height*.5,width,height)
  ctx.globalCompositeOperation='source-over'
  rect(gradient(0,0,1100,0,'#f4ecda','#f4ecdae9','#f4ecda50','#f4ecda00'))
  rect(gradient(0,0,0,196,'#f4ecda','#f4ecda00'))
  rect(gradient(0,740,0,H,'#f4ecda00','#f4ecdaec',paper))
  mist(s,.35);birds(s,stops[j][0])
 }
 function place(x,s){
  const {j,v,body}=x,[,year,name,event]=stops[j],r=ease((s-4.8)/3.5)
  requestCity(j)
  if(tall)rect(paper)
  if(r<1)geoScene(j,s)
  if(r>0)ctxSave(r,()=>cityScene(j,s))
  ctxSave(ease(s/.78),()=>{
   if(tall){
    centered('第'+pad(j+1)+'站　·　'+year+' 年',165,39,red)
    centered(name,327+28*(1-ease(s/2)),164,ink,'Brush',15)
    rect(red,497,437,86,4)
    centered(event,516,52)
    const k=cast[j]
    if(k!=null)ctxSave(ease((s-6)/1.5)*ease((x.len-s-1)/1.35),()=>{
     const im=k>=12?res.more:res.portraits,cols=k>=12?3:4,w=im.width/cols,h=im.height/(k>=12?2:3),n=k%12
     const left=540-(164+Math.max(people[k][0].length*59,people[k][1].length*36))/2
     ctx.save();ctx.beginPath();ctx.arc(left+66,1397,66,0,Math.PI*2);ctx.clip()
     ctx.drawImage(im,n%cols*w,Math.floor(n/cols)*h,w,h,left,1331,132,132);ctx.restore()
     write(people[k][0],left+164,1364,56,ink,'Brush')
     write(people[k][1],left+164,1430,33,'#685642')
    })
    return
   }
   const L=146-30*(1-ease(s/2.25))
   write('第'+pad(j+1)+'站    /    '+year+' 年',L,243,30,red,'Song',4)
   write(name,L-12,373,163,ink,'Brush',11)
   rect(red,L,486,74,3)
   write(event,L,553,event.length>10?35:42,ink,'Song',3)
   const k=cast[j]
   if(k!=null)ctxSave(ease((s-6)/1.5)*ease((x.len-s-1)/1.35),()=>{
    const im=k>=12?res.more:res.portraits,cols=k>=12?3:4,w=im.width/cols,h=im.height/(k>=12?2:3),n=k%12
    ctx.save();ctx.beginPath();ctx.arc(L+63,714,62,0,Math.PI*2);ctx.clip();ctx.drawImage(im,n%cols*w,Math.floor(n/cols)*h,w,h,L,651,126,126);ctx.restore()
    write(people[k][0],L+154,693,45,ink,'Brush')
    write(people[k][1],L+154,749,26,'#6a5d4b')
   })
  })
  const c=body.findLastIndex(a=>a[0]<=s-x.lead)
  if(c>=0)ctxSave(ease((s-x.lead-body[c][0])/.18)*ease((x.len-s-.53)/.4),()=>{
   if(tall)return caption(body[c][1])
   write(body[c][1],960,939,45,'#233634','Song',4,'center')
  })
 }
 function card(x,s){
  const {v}=x
  if(tall){
   rect(paper)
   const im=res.poster[v],w=2180+120*ease(s/x.len),h=w*im.height/im.width
   ctx.drawImage(im,(W-w)/2,1060-h/2,w,h)
   wash(685,1480)
   ctx.save();ctx.translate(0,449);mist(s,.35);birds(s,v);ctx.restore()
   ctxSave(ease(s/.85),()=>{
    centered('第'+('一二三四五六七八'[v])+'幕    '+periods[v][1],226,43,red)
    centered(periods[v][0],409,153,ink,'Brush',9)
    stamp('行記',889,357)
    drawMotif(ctx,v,478,509,1.2)
    centered(titles[v],591,56,ink,poemFace,10)
   })
   return
  }
  const im=res.poster[v]
  const f=1.07+.045*ease(s/x.len)
  ctx.drawImage(im,W*(1-f)*.5,H*(1-f)*.48,W*f,H*f)
  rect(gradient(0,0,1230,0,'#f4eddce8','#f6efddb5','#f7efdc00'))
  mist(s,.76);birds(s,v)
  ctxSave(ease(s/.85),()=>{
   const a=128,b=397
   write('第'+('一二三四五六七八'[v])+'幕    '+periods[v][1],a,b-140,32,red,'Song',8)
   write(periods[v][0],a-8,b,143,ink,'Brush',12)
   stamp('行記',a+630,b-61)
   drawMotif(ctx,v,a,b+105,1.12)
   write(titles[v],a,b+183,40,ink,poemFace,10)
  })
 }


 function release(){
  if(frame){frame.remove();frame=null}
  active=-1;init=null;painted=-1
 }
 function bind(v){
  if(active===v)return init
  release();active=v
  const fr=document.createElement('iframe');frame=fr
  fr.setAttribute('aria-hidden','true');fr.tabIndex=-1
  fr.style.cssText=`pointer-events:none;position:fixed;left:-10000px;top:0;width:${Math.min(canvas.width,W)}px;height:${Math.min(canvas.height,H)}px;border:none`
  // Execute one animation callback per encoded frame. No recording, autoplay or network.
  const boot='<script>window.requestAnimationFrame=fn=>{window.paintNext=fn;return 1};window.cancelAnimationFrame=()=>{};<\/script>'
  // Preserve the original scene's CSS proportions. The movie has its own pixel budget.
  const scale=Math.max(1,ratio)
  init=(async()=>{
  const page=films[v].page||await scenePage(films[v])
  if(fr!==frame)return
  const visual=online?page.replace(/<audio\b[^>]*>/,'<audio preload="none" muted>'):page
  fr.srcdoc=visual.replace('<head>','<head>'+boot).replace(
    /\.setPixelRatio\(Math\.min\([^;{}]{1,106}?\)\)(?=,[$\w]+\.setSize\()/,
    '.setPixelRatio('+scale+')')

  document.body.append(fr)
   for(let n=0;n<450;n++){
    if(fr!==frame)return
    let doc=fr.contentDocument
    const scrollState=fr.contentWindow.recital?.scrollState
    if(scrollState==='failed')throw Error('画卷载入失败 '+films[v].title)
    if(scrollState!=='loading'&&doc?.body?.classList.contains('ready')&&fr.contentWindow.paintNext){
     const track=doc.querySelector('audio'),range=doc.getElementById('range')
     range.value=0;range.dispatchEvent(new Event('input'))
     fr.time=0
     Object.defineProperties(track,{currentTime:{get:()=>fr.time},paused:{get:()=>false}})
     clock=250;painted=-1
     return
    }
    await new Promise(r=>setTimeout(r,25))
   }
   throw Error('无法渲染'+films[v].title+'，请检查 WebGL 2')
  })()
  return init
 }
 const poemFace='DongpoInk,DongpoBrush,Song'
 function vertical(str,x,y,sz,c,face=poemFace){
  for(const letter of str){write(letter,x,y,sz,c,face,0,'center');y+=sz*1.13}
 }
 const opening=createOpening({ctx,W,H,tall,ratio,ctxSave,rect,gradient,write,vertical,caption,stamp,poemFace,sceneBuffer})
 function sceneBuffer(seconds,s,river=false,tilt=0){
  const doc=frame.contentDocument
  frame.time=seconds
  frame.contentWindow.riverShot=river?s:null
  frame.contentWindow.openingTilt=tilt
  clock+=painted<0?34:Math.max(30,(s-painted)*1000)
  painted=s
  frame.contentWindow.paintNext(clock)
  const stage=doc.querySelector('canvas')
  if(stage.width!==canvas.width||stage.height!==canvas.height)throw Error('画面尺寸不符 '+stage.width+'×'+stage.height+' '+films[active].title)
  return stage
 }
 function poem(x,s,review,showTitle){
  const {v,lead,body}=x,doc=frame.contentDocument,secs=Math.max(0,s-lead)
  if(v===7)frame.contentWindow.recital.preRoll=Math.min(0,s-lead-body[0][0])
  const stage=sceneBuffer(Math.min(lengths[v]-.03,secs),s,v===3)
  ctx.drawImage(stage,0,0,W,H)
  const dark=!doc.body.classList.contains('on-paper')&&(doc.body.classList.contains('moonlight')||v===2||v===6||v===7)
  rect(gradient(0,0,v===2?365:610,0,dark?'#1020299a':'#fff4d991',dark?'#10202900':'#fff4d900'))
  const color=dark?'#fff2cc':'#192f2c'
  ctx.shadowColor=dark?'#0a2228':'#fff6da';ctx.shadowBlur=ratio*7
  ctxSave(1-ease((s-lead+.58)/.6),()=>{
   if(showTitle)return opening.title(s)
   vertical(films[v].title,tall?216:242,tall?221:155,77,color)
   vertical('宋苏轼',tall?115:151,tall?236:172,38,color)
   stamp('東坡',tall?91:127,tall?399:338)
   drawMotif(ctx,v,tall?69:100,tall?542:482,.91,dark)
  })
  const k=body.findLastIndex(([t])=>secs>=t)
  if(s>=lead&&k>=(x.firstCue??0)){
   let start=k
   while(start>0&&!/[。！？]$/.test(body[start-1][1])&&k-start<2)start--
   // Release the old inscription in the pause before the next view.
   const exit=v===7&&body[k+1]&&/[。！？]$/.test(body[k][1])?ease((body[k+1][0]-secs-.12)/.51):1
   const verse=v===7?(frame.contentWindow.recital.frame?.state?.verse??1):1
   const alpha=ease((x.len-s-.78)/1.1)*exit*verse
   // The storm portrait moves out to the left beneath the first couplet.
   const column=v===7?(k<2?(tall?945:1660):(tall?202:350))
    :v===2?(tall?229:253):v===0?(tall?242:292):v===1&&k<2?(tall?134:219):(tall?306:350)
   for(let m=start;m<=k;m++)ctxSave(alpha*(review?1:ease((secs-body[m][0]+.06)/.33)),()=>{
    const line=body[m][1].replace(/[，。！？；]/g,'')
    if(v===0){
     ctx.shadowBlur=0
     vertical(line,column-(tall?119:98)*(m-start),(tall?210:166)+42*(m-start),tall?80:66,'#302a21','DongpoInk,DongpoHand,DongpoBrush,Song')
    }else if(v===2){
     vertical(line,column-(tall?68:76)*(m-start),(tall?155:143)+35*(m-start),tall?54:57,color)
    }else vertical(line,column-92*(m-start),(tall?211:153)+45*(m-start),74,color)
   })
  }
  ctx.shadowBlur=0
 }
 function springMemory(phase){
  const recital=frame?.contentWindow.recital
  if(!recital||!frame.contentDocument.body.classList.contains('ready'))return res.poster[0]
  const time=mix(8.72,tall?10.95:11.52,phase)
  // A direct cut can enter the moving market before its first composite.
  // Prime this iframe once, at the requested pose, without advancing the score.
  const seconds=recital.seek(time)
  if(painted<0)sceneBuffer(seconds,time)
  return sceneBuffer(seconds,time)
 }
 const passage=createPassage({ctx,W,H,tall,ratio,ctxSave,rect,gradient,write,caption,springMemory})
 async function renderAt(t,review=false){
  if(!res)res=await assets()
  if(abort)return
  const idx=Math.max(0,score.list.findLastIndex(x=>t>=x.start))
  const x=score.list[idx],s=t-x.start
  const next=score.list[idx+1],previous=score.list[idx-1]
  if(next?.kind==='ending'&&x.end-t<6)changzhou.load()
  if(x.kind==='ending'){
   const art=await changzhou.load()
   if(abort)return
   ctx.setTransform(ratio,0,0,ratio,0,0)
   changzhou.paint(ctx,W,H,s,art)
   return x
  }
  if(next&&x.end-t<6)passage.load(next)
  const pending=passage.load(x)
  const plate=pending&&await pending
  if(abort)return
  if(x.kind==='poem'||x.kind==='opening')await bind(x.v)
  else if(x.kind==='place'&&x.j===25&&next?.j===26&&x.end-t<3){
   bind(0).catch(()=>null)
  }
  else if(x.kind==='place'&&x.j===26&&plate){
   const {childhood,summer}=farewellCues(x)
   const ready=bind(0).catch(()=>null)
   if(s>=childhood&&s<summer)await ready
  }
  else if(active!==-1&&score.list[idx+1]?.v!==active)release()
  if(abort)return
  ctx.setTransform(ratio,0,0,ratio,0,0)
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
  // Always start on clean paper, including when seeking across scenes.
  rect(paper)
  if(x.kind==='opening')opening.river(x,s)
  else if(x.childhood)opening.home(x,s,plate,res.city[0])
  else if(x.kind==='poem')poem(x,s,review,previous?.childhood)
  else if(!plate||!passage.shot(x,s,plate,previous,next)){
   if(x.kind==='place')place(x,s)
   else card(x,s)
  }
  // Soft veil of paper between stops, longer washes around poetry.
  const m=x.kind==='place'?.61:.86
  const enter=x.kind==='opening'||x.childhood||previous?.childhood||joinsPassage(previous,x)?1:s
  const leave=x.kind==='opening'||x.childhood||joinsPassage(x,next)?1:x.end-t
  let veil=1-ease(Math.min(enter,leave)/m)
  if(veil>0)ctxSave(veil,()=>rect(paper))
  if(x.kind!=='poem'&&score.list[idx+1]?.kind==='poem'&&x.end-t<(films[x.v].url?6:2)&&active<0)bind(score.list[idx+1].v).catch(()=>{})
  return x
 }
 return {renderAt,close(){abort=true;release()}}
}
// The prologue and ending carry diegetic sound. Chapter music is optional.
// Use the identical PCM for realtime listening and AAC export.
async function audioMix(score,notify=()=>{},cancel=()=>false,buffer=null){
 const rate=48000,len=Math.ceil(score.total*rate),channels=buffer?[buffer.getChannelData(0),buffer.getChannelData(1)]:[new Float32Array(len),new Float32Array(len)]
 const decoder=new OfflineAudioContext(2,1,rate)
 const inline=async src=>decoder.decodeAudioData((Uint8Array.fromBase64?Uint8Array.fromBase64(src.split(',')[1]):Uint8Array.from(atob(src.split(',')[1]),c=>c.charCodeAt(0))).buffer)
 // Fetch at most four ahead, including reused clips only once in this queue.
 const queue=[...new Set([...score.list.map(x=>x.source),...score.music.map(m=>themes[m.v]||media.music)].filter(s=>s&&!s.startsWith('data:')))]
 const ahead=new Map()
 const fetchAudio=async url=>{
  const r=await fetch(url)
  if(!r.ok)throw Error('音频载入失败，请稍后重试')
  return r.arrayBuffer()
 }
 const decode=async src=>{
  if(src.startsWith('data:'))return inline(src)
  while(queue.length&&ahead.size<4){
   const url=queue.shift()
   ahead.set(url,fetchAudio(url).catch(()=>null))
  }
  const bytes=await (ahead.get(src)||fetchAudio(src))
  ahead.delete(src)
  if(!bytes)throw Error('音频载入失败，请稍后重试')
  return decoder.decodeAudioData(bytes)
 }
 let idx=0
 for(const x of score.list){
  if(cancel())throw Error('已取消')
  notify(++idx/(score.list.length+score.music.length))
  if(!x.source)continue
  const clip=await decode(x.source),off=Math.round((x.start+Math.max(0,x.lead))*rate)
  const skip=Math.round(Math.max(0,-x.lead)*rate)
  for(let c=0;c<2;c++){
   let a=clip.getChannelData(Math.min(c,clip.numberOfChannels-1)),b=channels[c]
   const cut=x.kind==='opening'&&!online?7.42:0
   const size=Math.min(a.length-skip,len-off,Math.round(x.end*rate)-off,cut?Math.round(cut*rate):Infinity)
   const gain=x.kind==='place'||x.kind==='chapter'?1.08:.91
   for(let i=0;i<size;i++){
    const enter=skip?ease(i/(rate*(x.kind==='poem'?.42:.075))):1
    const exit=cut||x.trimEnd?ease((size-i)/(.17*rate)):1
    b[off+i]=a[skip+i]*gain*enter*exit
   }
  }
 }
 for(const m of score.music){
  if(cancel())throw Error('已取消')
  notify(++idx/(score.list.length+score.music.length))
  const bg=await decode(themes[m.v]||media.music)
  let local=0
  for(const x of score.list.filter(x=>x.start>=m.start&&x.start<m.end)){
   if(x.kind==='poem')continue
   const l=bg.getChannelData(0),r=bg.getChannelData(bg.numberOfChannels-1)
   const off=Math.round(x.start*rate),end=Math.round(x.end*rate)
   const following=score.list[score.list.indexOf(x)+1]
   for(let n=off;n<end;n++,local++){
    const s=(n-off)/rate,rest=(end-n)/rate
    let gain=x.kind==='place' ? .196+.13*(1-ease(s/.9)):x.source ? .19+.2*ease((s-3.28)/1.1)*(x.kind==='chapter'?1:0) : .43
    if(x.kind==='ending')gain*=ease((8-s)/2.8)
    if(following?.kind==='poem'||end===Math.round(m.end*rate))gain*=ease(rest/1.8)
    if(local<rate)gain*=ease(local/rate)
    if(x.kind!=='place'&&following?.kind==='place')gain*=.46+.54*ease(rest/1.2)
    channels[0][n]+=gain*l[local%l.length]
    channels[1][n]+=gain*r[local%l.length]
   }
  }
 }
 passageSound(score,channels,rate)
 playMotifs(score,channels,rate)
 for(const a of channels)for(let k=0;k<len;k++)if(Math.abs(a[k])>.9)a[k]=Math.sign(a[k])*(.9+.08*Math.tanh((Math.abs(a[k])-.9)*12))
 return channels
}
const room=el('Room'),canvas=el('Canvas'),select=el('Scope'),role=el('Role'),seek=el('Seek')
let plan,draw,ac,source,pcm,mixPromise,cancel=false,exporting=false,started=0,position=0,running=false,serial=0,painting=false,again=false,raf=0,waitTimer,resumeMusic=false,hasFullscreen=false
let soundPlan=s=>s,preroll=null,continuation=null
const board=el('Board'),shotsButton=el('Shots'),musicButton=el('Motifs')
let activeShot,shotRows=[]
function showShot(t){
 if(board.hidden)return
 const next=shotRows.find(b=>+b.dataset.start<=t&&t<+b.dataset.end)
 if(activeShot===next)return
 activeShot?.removeAttribute('aria-current')
 activeShot=next
 if(!next)return
 next.setAttribute('aria-current','true')
 revealShot()
}
function revealShot(){
 const next=activeShot
 if(!next||board.hidden)return
 const y=next.offsetTop-board.scrollTop
 if(y<0||y+next.offsetHeight>board.clientHeight)board.scrollTop=next.offsetTop-board.clientHeight*.35
}
new ResizeObserver(revealShot).observe(board)
function showBoard(open){
 board.hidden=!open
 room.classList.toggle('reviewing',open)
 shotsButton.setAttribute('aria-expanded',open)
 wake()
 board.replaceChildren()
 shotRows=[]
 activeShot=null
 if(!open)return
 board.scrollTop=0
 function append(parent,tag,text){
  const node=document.createElement(tag)
  node.textContent=text
  parent.append(node)
  return node
 }
 for(const x of plan.list){
  if(x.kind!=='poem')continue
  const {act,name}=motifFor(x.v)
  const heading=append(board,'section','')
  append(heading,'small',films[x.v].city+'　·　'+name)
  append(heading,'h3',titles[x.v])
  append(heading,'p',act.style)
  append(heading,'p',act.arc)
  const strip=append(heading,'div','')
  for(const [tone,color] of Object.entries(act.palette)){
   const swatch=append(strip,'span',tone)
   swatch.style.setProperty('--pigment',color)
   swatch.title=color
  }
  append(heading,'p',act.echo)
  const details=append(heading,'details','')
  append(details,'summary','导演意图 · '+act.intent.rhetoric)
  for(const note of [act.intent.meaning,act.brushwork,act.camera,act.rendering,act.review])append(details,'p',note)
  for(const [i,shot] of act.shots.entries()){
   const start=x.start+x.lead+x.body[i][0]
   if(i<(x.firstCue??0)||start>=x.end)continue
   const btn=append(board,'button','')
   shotRows.push(btn)
   btn.dataset.start=start
   btn.dataset.end=Math.min(x.end,x.start+x.lead+(x.body[i+1]?.[0]??lengths[x.v]))
   btn.style.setProperty('--pigment',act.palette[shot.tone])
   append(btn,'small',clock(start)+'　'+shot.emotion+' · '+shot.tone+(act.music.cue===i?'　♪ '+name:''))
   append(btn,'b',shot.text)
   append(btn,'span',shot.shot)
   if(i===act.performance.cue){
    const {word,at,action}=act.performance
    const accent=start+(+btn.dataset.end-start)*at
    const mark=append(board,'button','')
    mark.className='cinAccent'
    mark.style.setProperty('--pigment',act.palette[shot.tone])
    append(mark,'small','看「'+word+'」 · '+action)
    mark.onclick=()=>{if(!exporting){pause();position=accent;icon();paint()}}
   }
   btn.onclick=()=>{
    if(exporting)return
    const resume=running
    pause();position=start+.001;icon();paint()
    if(resume)play()
   }
  }
 }
 showShot(position)
}
shotsButton.onclick=()=>showBoard(board.hidden)
musicButton.onclick=()=>{
 const resume=running||!!mixPromise
 pause();serial++;pcm=null;mixPromise=null
 plan.motifs=!plan.motifs
 musicButton.setAttribute('aria-pressed',plan.motifs)
 primeOpening()
 if(resume)play()
}
function title(){
 const scope=plan.scope
 if(scope==='ending')return '东坡行记·舟已泊，水长流'
 if(scope==='brothers')return '东坡行记·兄弟一生'
 return scope==='all'?'东坡行记':scope==='intro'?'东坡行记·开头':scope==='sample'?'东坡行记·黄州试映':scope[0]==='p'?films[+scope[1]].title:'东坡行记·'+periods[+scope[1]][0]
}
function label(x){
 if(!x)return ''
 return ({opening:'序 · 大江东去',ending:'尾声 · 常州',place:periods[x.v][0]+'　·　'+stops[x.j][2],chapter:'第'+(x.v+1)+'幕　'+periods[x.v][0],poem:films[x.v].title})[x.kind]
}
function notice(text){el('Notice').textContent=text}
function wake(){
 room.classList.remove('clean')
 clearTimeout(waitTimer)
 if(running&&board.hidden)waitTimer=setTimeout(()=>{if(running)room.classList.add('clean')},2800)
}
function update(){
 const time=Math.min(position,plan.total)
 showShot(time)
 seek.value=time;seek.style.setProperty('--played',time/plan.total*100+'%')
 el('Clock').textContent=clock(time)+' / '+clock(plan.total)
 el('Label').textContent=label(plan.list.find(x=>x.end>time)||plan.list.at(-1))
}
function icon(){
 el('Play').innerHTML=glyph(!running)
 el('Play').setAttribute('aria-label',running?'暂停':'播放')
 el('Start').hidden=running||exporting||position>0&&position<plan.total
}
let waitingEnd=Infinity
function clockNow(){return running?Math.min(waitingEnd,plan.total,ac.currentTime-started):position}
function pause(){
 if(running)position=clockNow()
 running=false;cancelAnimationFrame(raf)
 if(continuation){continuation.onended=null;continuation.stop();continuation.disconnect();continuation=null}
 if(source){source.onended=null;source.stop();source.disconnect();source=null}
 icon();wake()
}
async function paint(){
 if(painting){again=true;return}
 painting=true
 try{
  do{
   again=false
   if(!room.open||!draw||exporting)break
   update()
   await draw.renderAt(position===0&&plan.list[0].kind!=='opening'?Math.min(2,plan.total):position,!running&&!board.hidden)
  }while(again)
 }catch(e){pause();notice('画面载入失败，请确认已开启 WebGL 2。'+e.message)}
 finally{painting=false}
}
function tick(){
 if(!running)return
 position=clockNow();paint();raf=requestAnimationFrame(tick)
}
function reset(){
 pause();serial++
 draw?.close();pcm=null;mixPromise=null;position=0
 const hasPoems=!['intro','ending'].includes(select.value)
 shotsButton.disabled=musicButton.disabled=!hasPoems
 plan=arrange(select.value,role.value,false,hasPoems&&musicButton.getAttribute('aria-pressed')==='true')
 draw=renderer(canvas,plan)
 showBoard(hasPoems&&!board.hidden)
 role.disabled=plan.scope.startsWith('p')
 seek.max=plan.total
 primeOpening()
 notice('正在准备画面…');icon()
 paint().then(()=>{if(el('Notice').textContent==='正在准备画面…')notice('')})
}
function primeOpening(){
 preroll=null
 if(plan.list[0].kind!=='opening')return
 const id=serial,s=soundPlan(plan)
 // Prepare the river and the childhood narration while the viewer sees the first frame.
 const excerpt={...s,list:s.list.slice(0,2),music:s.music.slice(0,1),total:s.list[1].end}
 const buffer=new AudioBuffer({numberOfChannels:2,length:Math.ceil(excerpt.total*48000),sampleRate:48000})
 preroll=audioMix(excerpt,()=>{},()=>id!==serial,buffer).then(()=>buffer).catch(()=>null)
}
async function soundData(){
 if(pcm)return pcm
 const id=serial
 if(!mixPromise)mixPromise=(async()=>{
  // Reuse a single stereo buffer for every seek, including the full-length film.
  const buffer=ac.createBuffer(2,Math.ceil(plan.total*48000),48000)
  await audioMix(soundPlan(plan),q=>{if(id===serial&&!running)notice('准备音轨　'+Math.round(q*100)+'%')},()=>id!==serial,buffer)
  return buffer
 })()
 try{
  const buffer=await mixPromise
  if(id!==serial)throw Error('已取消')
  pcm=buffer
  return pcm
 }finally{if(id===serial)mixPromise=null}
}
async function play(){
 if(exporting)return
 if(running){pause();return}
 const id=serial
 try{
  if(!ac)ac=new AudioContext({sampleRate:48000})
  await ac.resume()
  let intro
  if(!pcm&&preroll&&position<6)intro=await preroll
  if(id!==serial)return
  const buf=intro||await soundData()
  if(id!==serial||running||exporting)return
  if(position>=plan.total-.01)position=0
  source=ac.createBufferSource();source.buffer=buf;source.connect(ac.destination)
  const finish=()=>{position=plan.total;running=false;pause();update()}
  waitingEnd=intro?intro.duration:Infinity
  if(!intro)source.onended=finish
  else source.onended=()=>{if(running&&!continuation&&waitingEnd!==Infinity)notice('正在缓冲下一段…')}
  started=ac.currentTime-position;source.start(0,position)
  running=true;notice('');icon();wake();tick()
  if(intro){
   const leader=source
   const whole=await soundData()
   if(!running||source!==leader||id!==serial)return
   continuation=ac.createBufferSource()
   continuation.buffer=whole;continuation.connect(ac.destination)
   continuation.onended=finish
   const when=Math.max(started+intro.duration,ac.currentTime)
   started=when-intro.duration;waitingEnd=Infinity;notice('')
   continuation.start(when,intro.duration)
  }
 }catch(e){if(id===serial){pause();notice(e.message)}}
}
function download(blob,name){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob);a.download=name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
select.innerHTML='<option value="all">全片 · 东坡行记</option><option value="intro">只看开头 · 从赤壁到眉山</option><option value="ending">只看尾声 · 舟已泊，水长流</option><option value="sample">试映 · 汴京至庐山</option>'+
 '<option value="brothers">试映 · 兄弟一生</option>'+
 '<optgroup label="人生八幕">'+periods.map(([n],v)=>`<option value="c${v}">${pad(v+1)}　${n}</option>`).join('')+'</optgroup>'+
 '<optgroup label="单首诗画">'+films.map((x,v)=>`<option value="p${v}">${x.title}</option>`).join('')+'</optgroup>'
select.onchange=role.onchange=reset
let seeking=false
seek.oninput=()=>{
 const target=+seek.value
 if(running){seeking=true;pause()}
 position=target;notice('');icon();paint()
}
seek.onchange=()=>{if(seeking){seeking=false;play()}}
el('Play').onclick=el('Start').onclick=play
canvas.onclick=()=>room.classList.contains('clean')?wake():play()


el('Subtitle').onclick=()=>download(new Blob(['\uFEFF',srt(plan)],{type:'text/plain;charset=utf-8'}),title()+'.srt')
if(!document.fullscreenEnabled)el('Full').hidden=true
el('Full').onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else{await document.documentElement.requestFullscreen();hasFullscreen=true}
 }catch{notice('浏览器未允许全屏')}
}
el('Launch').onclick=()=>{
 if(room.open)return
 clearVoice();resumeMusic=!score.paused;score.pause()
 role.value=narrator;room.showModal();reset()
}
el('Back').onclick=()=>room.close()
room.onpointermove=room.onfocusin=wake
room.onkeydown=e=>{
 if(exporting||e.target.matches('select,input'))return
 if(e.code==='Space'){e.preventDefault();play()}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();seek.value=position+(e.key==='ArrowRight'?5:-5);seek.oninput();seek.onchange()
 }
}

room.onclose=()=>{
 showBoard(false)
 pause();serial++;draw?.close();draw=null;pcm=null;mixPromise=null;preroll=null;resources=null;seeking=false
 if(hasFullscreen&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 hasFullscreen=false
 if(ac){ac.close();ac=null}
 if(resumeMusic)score.play().catch(()=>{})
}
return {arrange,renderer,srt,audioMix}
})()
