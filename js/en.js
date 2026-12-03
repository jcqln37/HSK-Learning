// 英中版（English–Chinese）用の英訳データ。日本語のデータ（data.js / data2.js）には手を入れず、ここで中国語をキーに英訳を引く
// EN_W：単語の意味。キーは '漢字'。同じ漢字で意味が違う語だけ '漢字|日本語の意味' で分ける
const EN_W = {
  // ---- 新HSK1級 ----
  '爱':'to love','八':'eight','爸爸':'dad','吧':'(suggestion / "…, right?")','白天':'daytime','百':'hundred','半':'half; half past','包子':'steamed bun','杯子':'cup; glass','本':'(measure word for books)',
  '边':'side','病':'illness; to be ill','不':'not; no','不客气':"you're welcome",'不要':"don't",'菜':'dish; vegetables','茶':'tea','唱':'to sing','超市':'supermarket','车':'car; vehicle',
  '吃':'to eat','出租车':'taxi','穿':'to wear; to put on','打电话':'to make a phone call','大':'big','大家':'everyone','大学':'university','大学生':'university student','到':'to arrive; until','的':'(possessive particle, "\'s")',
  '弟弟':'younger brother','第':'(ordinal prefix, "No. …")','点|～時':"o'clock",'电话':'telephone','电脑':'computer','电视':'TV','电影':'movie','电影院':'cinema','店':'shop','东西':'thing; stuff',
  '都':'all; both','读':'to read','读书':'to read; to study','对':'correct; towards','对不起':'sorry','多':'many; much','多少':'how many; how much','儿子':'son','二':'two','饭':'meal; cooked rice',
  '饭店':'restaurant; hotel','房间':'room','飞机':'airplane','非常':'very; extremely','分':'minute (of the clock)','分钟':'minute(s) (duration)','高兴':'happy; glad','哥哥':'older brother','歌':'song','个':'(general measure word)',
  '给':'to give; for','工作':'work; to work','公司':'company','狗':'dog','贵':'expensive','国':'country','还':'still; also','孩子':'child','汉语':'Chinese (language)','汉字':'Chinese character',
  '好吃':'tasty','好看':'good-looking; (a film etc.) good','好听':'pleasant to hear','好玩儿':'fun','号':'day of the month','喝':'to drink','和':'and; with','很':'very','后':'back; after','回':'to return',
  '会':'can (learned skill)','火车':'train','鸡蛋':'egg','几':'how many; a few','家人':'family','见':'to see; to meet','件':'(measure word for clothes, matters)','饺子':'dumplings','叫':'to be called; to call','今天':'today',
  '九':'nine','觉得':'to think; to feel','开':'to open; to drive','开车':'to drive (a car)','看':'to look; to watch','看病':'to see a doctor','看见':'to see','可以':'may; can','课':'class; lesson','口':'mouth; (measure word for family members)',
  '块':'yuan (spoken)','来':'to come','老师':'teacher','了':'(completed action particle)','冷':'cold','里':'inside','两':'two (of something)','零':'zero','六':'six','妈妈':'mom',
  '吗':'(question particle)','买':'to buy','卖':'to sell','忙':'busy','猫':'cat','没关系':"it's OK; never mind",'没事':"it's nothing; I'm fine",'没有':"not have; there isn't",'妹妹':'younger sister','们':'(plural suffix for people)',
  '米饭':'cooked rice','面包':'bread','面条儿':'noodles','名字':'name','明年':'next year','明天':'tomorrow','哪':'which','哪个':'which one','哪里':'where','哪儿':'where',
  '哪些':'which ones','那':'that','那边':'over there','那个':'that one','那里':'there','那儿':'there','那些':'those','男':'male','男朋友':'boyfriend','呢':'(question particle, "and …?")',
  '能':'can; be able to','你':'you','你好':'hello','你们':'you (plural)','年':'year','您':'you (polite)','牛奶':'milk','女':'female','女朋友':'girlfriend','女士':'Ms.; lady',
  '朋友':'friend','便宜':'cheap','漂亮':'pretty; beautiful','苹果':'apple','七':'seven','起床':'to get up','千':'thousand','前':'front; before','钱':'money','请':'please; to treat (someone)',
  '请问':'excuse me, may I ask…','去':'to go','去年':'last year','热':'hot','人':'person','认识':'to know (someone); to meet','日':'day; date','三':'three','商店':'shop; store','上':'up; on',
  '上班':'to go to work','上课':'to attend / teach class','上午':'morning (a.m.)','上学':'to go to school','少':'few; little','什么':'what','生病':'to get sick','十':'ten','时候':'time; when','时间':'time',
  '事':'matter; thing to do','是':'to be','手机':'mobile phone','书':'book','书店':'bookstore','水':'water','水果':'fruit','睡':'to sleep','睡觉':'to sleep; to go to bed','说':'to say; to speak',
  '说话':'to talk','四':'four','岁':'years old','他':'he; him','他们':'they (male / mixed)','它':'it','它们':'they (things, animals)','她':'she; her','她们':'they (female)','太':'too; very',
  '天':'day; sky','天气':'weather','听':'to listen','听见':'to hear','同学':'classmate','外':'outside','外边':'outside','玩':'to play; to have fun','晚':'late','晚饭':'dinner',
  '晚上':'evening; night','喂':'hello (on the phone)','问':'to ask','问题':'question; problem','我':'I; me','我们':'we; us','五':'five','午饭':'lunch','喜欢':'to like','下':'down; below',
  '下班':'to get off work','下课':'class is over','下午':'afternoon','下雨':'to rain','先生':'Mr.; husband','现在':'now','想':'to want to; to think','小':'small','小朋友':'kids (form of address)','小时':'hour',
  '小学':'elementary school','小学生':'elementary school student','些':'some','写':'to write','谢谢':'thank you','新':'new','星期':'week; day of the week','星期日':'Sunday','星期天':'Sunday','休息':'to rest',
  '学':'to learn','学生':'student','学习':'to study','学校':'school','雪':'snow','要':'to want; will','也':'also; too','一':'one','一半':'half','一点儿':'a little',
  '一下':'(do) a bit; for a moment','一些':'some','衣服':'clothes','医生':'doctor','医院':'hospital','椅子':'chair','有':'to have; there is','有的':'some','有点儿':'a bit (negative)','有些':'some; somewhat',
  '雨':'rain','元':'yuan','月':'month','再':'again','再见':'goodbye','在':'to be at; at; in','早':'early','早饭':'breakfast','早上':'morning','怎么':'how',
  '怎么样':'how is it?','找':'to look for','这':'this','这边':'this side; over here','这个':'this one','这里':'here','这儿':'here','这些':'these','真':'really','正在':'(in the middle of doing)',
  '只':'(measure word for animals)','知道':'to know','中国':'China','中文':'Chinese (language)','中午':'noon','中学':'middle / high school','中学生':'middle / high school student','住':'to live (somewhere)','桌子':'table; desk','字':'character; word',
  '昨天':'yesterday','坐':'to sit; to take (a bus etc.)','做':'to do; to make','做饭':'to cook','好':'good','家':'home; family','姐姐':'older sister','今年':'this year','谁':'who',
  '北京':'Beijing','小姐':'Miss','女儿':'daughter',
  // ---- 新HSK2級 ----
  '啊':'(exclamation particle)','爱好':'hobby','白色':'white','班':'class (group)','帮':'to help','帮忙':'to help','包':'bag; to wrap','本子':'notebook','比':'than; to compare','别':"don't",
  '不错':'not bad; good','不好意思':'sorry; excuse me','长':'long','车站':'station; bus stop','出':'to go out','出国':'to go abroad','出来':'to come out','出门':'to go out','出去':'to go out','床':'bed',
  '词':'word','从':'from','从小':'since childhood','错':'wrong','打':'to play (ball games); to hit','打车':'to take a taxi','打开':'to open','但':'but','但是':'but','地':'(adverbial particle, "-ly")',
  '得':'(complement particle)','等':'to wait','地铁':'subway','点|注文する':'to order (food)','懂':'to understand','动':'to move','饭馆':'restaurant','飞':'to fly','高':'tall; high','高中':'high school',
  '告诉':'to tell','个子':'height (of a person)','跟':'with','公交车':'bus','过|guò':'to spend (time); to cross','过来':'to come over','过年':'to celebrate the New Year','过去':'to go over','过|guo':'(have done before)','还是':'or; still',
  '黑色':'black','红茶':'black tea','红色':'red','后面':'behind','花|（お金・時間を）使う':'to spend (money, time)','花|花':'flower','画':'to draw; picture','坏':'broken; bad','回来':'to come back','回去':'to go back',
  '机场':'airport','机票':'plane ticket','记得':'to remember','间':'(measure word for rooms)','教':'to teach','教室':'classroom','介绍':'to introduce','进':'to enter','进来':'to come in','进去':'to go in',
  '近':'near','经常':'often','酒店':'hotel','就':'right away; just; then','咖啡':'coffee','开始':'to begin','开学':'school starts','考':'to take an exam','考试':'exam','可能':'maybe; possible',
  '裤子':'trousers','快':'fast; quickly','快乐':'happy','快要':'about to; soon','篮球':'basketball','累':'tired','离':'from (distance)','里面':'inside','楼':'building; floor','路':'road',
  '路上':'on the way','旅游':'to travel','绿茶':'green tea','绿色':'green','慢':'slow','没意思':'boring','每':'every','门':'door; gate','门口':'entrance','门票':'admission ticket',
  '名':'(measure word for people); name','拿':'to take; to hold','那么':'so; then','那样':'like that','奶茶':'milk tea','奶奶':'grandma (father\'s mother)','男孩儿':'boy','鸟':'bird','女孩儿':'girl','旁边':'beside; next to',
  '跑':'to run','跑步':'to jog','票':'ticket','妻子':'wife','起来':'to get up','前面':'in front','晴':'sunny','球':'ball','肉':'meat','商场':'shopping mall',
  '上来':'to come up','上面':'on top; above','上去':'to go up','上网':'to go online','身体':'body; health','生日':'birthday','时':"o'clock; time",'事情':'matter; thing','手':'hand','手表':'watch',
  '书包':'school bag','舒服':'comfortable; feeling well','送':'to give (a gift); to see off','虽然':'although','所以':'so; therefore','踢':'to kick','题':'question (on a test)','条':'(measure word for long things)','跳舞':'to dance','外国':'foreign country',
  '外面':'outside','完':'to finish','万':'ten thousand','网上':'online','往':'towards','忘':'to forget','为什么':'why','位':'(polite measure word for people)','希望':'to hope','洗':'to wash',
  '洗手间':'restroom','下来':'to come down','下面':'below; under','下去':'to go down','小孩儿':'child','小时候':'in childhood','笑':'to laugh; to smile','姓':'to be surnamed','姓名':'full name','颜色':'color',
  '眼睛':'eye','药':'medicine','药店':'pharmacy','爷爷':'grandpa (father\'s father)','一会儿':'a moment; a while','一起':'together','已经':'already','意思':'meaning','因为':'because','阴':'cloudy',
  '游':'to swim','游泳':'to swim','有时':'sometimes','有意思':'interesting','右':'right','右边':'right side','鱼':'fish','远':'far','运动':'sport; to exercise','站':'station; stop',
  '丈夫':'husband','这么':'so; this way','这样':'like this','着':'(continuous aspect particle)','正':'just; right now','周':'week','准备':'to prepare','自己':'oneself','走':'to walk; to leave','走路':'to walk',
  '足球':'soccer','最':'most','左':'left','左边':'left side','笔':'pen','次':'time(s) (occurrences)','面':'side (direction)','让':'to let; to make (someone do)','疼':'to hurt; painful','头':'head',
};

// 書写の問題（漢字の部分）で使う、単語帳にない語句の英訳
const EN_PHRASE = {
  '洗手':'to wash one\'s hands','唱歌':'to sing (a song)','吃饭':'to eat (a meal)','晴天':'sunny day','多少钱':'how much (money)','送给':'to give (as a gift) to','找人':'to look for someone',
  '很好':'very good','很冷':'very cold','想家':'to be homesick','很热':'very hot','花钱':'to spend money','做菜':'to cook (a dish)','吃药':'to take medicine','头疼':'headache',
  '您好':'hello (polite)','很远':'very far','很近':'very close','送你':'(a gift) for you','写字':'to write characters','回家':'to go home','红花':'red flower','我想':'I want to…',
};

// EN_S：例文・設問の英訳。キーは中国語の文そのもの。ここにない文は英中版で訳の行を出さない
const EN_S = {};
