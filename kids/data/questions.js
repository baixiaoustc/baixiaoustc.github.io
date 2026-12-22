/**
 * 小问号博物馆 · 数据源（自动生成，别手改）
 *
 * 事实源是 data/questions.json。改数据请用：
 *   node tools/capture.mjs "玉米今天问：…"     # 秒级入库
 *   node tools/publish.mjs < draft.json        # 补内容并合入
 *   node tools/build.mjs                       # 重新生成这个文件
 */
window.KQ = {
  "kids": [
    {
      "id": "yumi",
      "name": "玉米",
      "nameEn": "Yumi",
      "emoji": "🌽",
      "note": "大女儿 · 2017 年生",
      "noteEn": "Older daughter · born 2017"
    },
    {
      "id": "taozi",
      "name": "桃子",
      "nameEn": "Taozi",
      "emoji": "🍑",
      "note": "小女儿 · 2022 年生",
      "noteEn": "Younger daughter · born 2022"
    }
  ],
  "subjects": [
    {
      "id": "nature",
      "name": "自然科学",
      "nameEn": "Nature",
      "emoji": "🌱",
      "color": "#06D6A0",
      "about": "动物、植物、天气、身体外面的大世界",
      "aboutEn": "Animals, plants, weather — the big world outside our bodies"
    },
    {
      "id": "math",
      "name": "数学逻辑",
      "nameEn": "Math & Logic",
      "emoji": "🔢",
      "color": "#4EC5F1",
      "about": "数、比较、因果、如果……会怎样",
      "aboutEn": "Numbers, comparisons, cause and effect, what if…"
    },
    {
      "id": "society",
      "name": "社会经济",
      "nameEn": "Society & Money",
      "emoji": "🏙️",
      "color": "#A78BFA",
      "about": "钱、规则、公平、大家一起怎么过日子",
      "aboutEn": "Money, rules, fairness — how people live together"
    },
    {
      "id": "tech",
      "name": "技术工具",
      "nameEn": "Tech & Tools",
      "emoji": "🔧",
      "color": "#FFB347",
      "about": "电脑、手机、插件、怎么把一件事做成",
      "aboutEn": "Computers, phones, plugins — how to get a thing done"
    },
    {
      "id": "life",
      "name": "生命健康",
      "nameEn": "Body & Health",
      "emoji": "❤️",
      "color": "#FF7A7A",
      "about": "身体、吃进去的东西、生病和保护自己",
      "aboutEn": "Your body, what goes into it, staying safe"
    },
    {
      "id": "daily",
      "name": "生活常识",
      "nameEn": "Everyday Life",
      "emoji": "🍚",
      "color": "#FFD166",
      "about": "吃穿住行、时间、爸爸妈妈的小时候",
      "aboutEn": "Food, clothes, home, time, and when Mum and Dad were little"
    },
    {
      "id": "story",
      "name": "故事想象",
      "nameEn": "Stories & Imagination",
      "emoji": "🎬",
      "color": "#FF9BC0",
      "about": "电影、故事、角色，还有那些还没发生的事",
      "aboutEn": "Films, stories, characters, and things not yet happened"
    }
  ],
  "questions": [
    {
      "id": "what-does-premier-do",
      "date": "2026-12-21",
      "kid": "yumi",
      "age": 9,
      "question": "政府总理是做什么的？",
      "subject": "society",
      "secondary": "daily",
      "depth": 2,
      "figure": "assets/figures/what-does-premier-do.svg",
      "figureEn": "assets/figures/en/what-does-premier-do.svg",
      "figureAlt": "三层示意图：最上层是全国人民代表大会，代表人民定法律、定预算方向、决定总理人选；中间层是国务院总理，把法律和决定变成每天真发生的事——管钱、管部委和地方、签行政法规、每周开常务会议、每年三月作政府工作报告；最下层是副总理、部长、省长市长，分头去办修路、开学、救灾、发补贴这些具体的事。底部两句：总理不是国家最大的那个人，上面有人大定规矩、主席代表国家；他要向人大报告工作、受监督，任期五年、最多两届",
      "oneLine": "总理是「政府」这一块的总管：全国人民代表大会定法律、定预算方向、决定谁来当总理，总理就带着国务院把这些决定变成每天真发生的事——钱怎么花、学校怎么办、路怎么修、灾了怎么救。他不是国家最大的那个人：上面有人大定规矩、国家主席代表国家，他每年还要向人大交一次「作业」（政府工作报告）。",
      "points": [
        "先把位置摆清楚：总理是「政府的头」，不是「国家的头」。宪法规定，国务院就是中央人民政府，是最高国家权力机关的执行机关，是最高国家行政机关——它是「干活的那一层」。国家元首是国家主席，代表国家；最高国家权力机关是全国人民代表大会，它定法律、批预算、决定谁当总理。所以新闻里的「国家主席」和「国务院总理」是两种职务：主席代表国家出访、签署主席令公布法律；总理主持国务院工作，管每天的行政事务。",
        "怎么当上、干多久：先由国家主席提名，再由全国人民代表大会决定人选，最后由国家主席签署主席令任命。任期五年，和全国人民代表大会同一届；连续任职不得超过两届。每年三月开两会时，总理要向全国人民代表大会作《政府工作报告》——讲去年的成绩、今年的目标和要办的事，代表们要审议。这就是他「交作业、被检查」的时刻。",
        "具体干什么：执行宪法、法律和人大的决定；编制和执行国家预算、五年规划；统一领导各部委和地方各级政府；制定行政法规（新闻里「总理签署国务院令公布《××条例》」就是这一类）、发布决定和命令；管经济、教育、医疗、粮食、救灾、生态、民族事务和对外事务；主持国务院常务会议（一般每周一次）和国务院全体会议。国务院实行总理负责制，最后一锤由总理拍。边界也清楚：批钱、定法律、决定战争与和平这类大事要人大或人大常委会点头，预算要人大批准，他要向人大报告工作、接受监督——不是想干什么就干什么。在中国，国务院是在中共中央领导下开展工作的。"
      ],
      "followUp": "如果总理要花的钱，人大不批准，会怎么样？",
      "source": "2026-12-21 玉米",
      "en": {
        "question": "What does a government premier do?",
        "oneLine": "The premier is the head of the government: the National People's Congress makes the laws, sets the budget direction and decides who becomes premier, and the premier then leads the State Council in turning those decisions into things that happen every day — how the money is spent, schools, roads, disaster relief. He is not the most powerful person in the country: the NPC sets the rules, the president represents the nation, and every year he has to hand in his 'homework', the Government Work Report.",
        "points": [
          "First, get the position right: the premier is the head of the government, not the head of the state. The Constitution says the State Council is the Central People's Government, the executive organ of the highest organ of state power and the highest administrative organ — the layer that actually does the work. The head of state is the president, who represents the nation; the highest organ of state power is the National People's Congress, which makes laws, approves the budget and decides who becomes premier. So 'president' and 'premier' are two different offices in the news: the president represents the country abroad and signs the orders that publish laws; the premier leads the State Council and runs the day-to-day administration.",
          "How he gets the job and how long he keeps it: the president nominates, the National People's Congress decides, and the president appoints him by signing an order. The term is five years, the same as each NPC; no more than two consecutive terms. Every March, during the 'two sessions', the premier delivers the Government Work Report to the NPC — last year's results, this year's targets and the things to be done — and the deputies review it. That is his 'handing in homework and being checked' moment.",
          "What he actually does: carries out the Constitution, the laws and NPC decisions; prepares and executes the state budget and the five-year plan; leads the ministries and all levels of local government; makes administrative regulations (the news phrase 'the premier signed a State Council order promulgating the Regulations on …' refers to exactly this) and issues decisions and orders; handles the economy, education, health care, food, disaster relief, the environment, ethnic affairs and foreign affairs; chairs the State Council's executive meetings (usually weekly) and its plenary meetings. Under the premier-responsibility system, the final call is his. The limits are clear too: approving money, making laws, deciding on war and peace — big matters like these need the NPC or its Standing Committee, the budget needs NPC approval, and he must report to the NPC and accept supervision. He cannot simply do whatever he wants. In China, the State Council carries out its work under the leadership of the Communist Party of China."
        ],
        "followUp": "What happens if the NPC refuses to approve the money the premier wants to spend?",
        "figureAlt": "Three stacked layers: (1) the National People's Congress, where deputies make laws, set the budget direction and decide who becomes premier; (2) the premier of the State Council, who turns laws and decisions into things that happen daily — money, ministries, local governments, administrative regulations, a weekly executive meeting and the annual Government Work Report in March; (3) vice premiers, ministers, governors and mayors, who carry out the concrete work: roads, schools, disaster relief and subsidies. Bottom note: the premier is not the most powerful person in the country — the NPC sets the rules and the president represents the nation; he reports to the NPC and is supervised, with a five-year term and at most two consecutive terms."
      }
    },
    {
      "id": "marmot-vs-mole",
      "date": "2026-12-18",
      "kid": "yumi",
      "age": 9,
      "question": "土拨鼠和鼹鼠有什么区别？",
      "subject": "nature",
      "secondary": "life",
      "depth": 1,
      "figure": "assets/figures/marmot-vs-mole.svg",
      "figureEn": "assets/figures/en/marmot-vs-mole.svg",
      "figureAlt": "左右两栏对比图。左栏「土拨鼠（旱獭）」：草地上站着一只胖胖的土拨鼠，眼睛大、露出橙黄色门牙，旁边是洞口和一只探头的小土拨鼠，标注「大眼睛」「大门牙」；下方三行说明：住在地面上草地上的洞全家一起住、吃草和根茎门牙像凿子终生长、大眼睛胖身子站直放哨冬天冬眠。右栏「鼹鼠」：地面下的隧道里一只深灰色鼹鼠，标注「小眼睛」「铲子手」，地面上有鼹丘，隧道里有一条蚯蚓；下方三行说明：住在地下隧道既是路也是渔网、吃蚯蚓和虫子用尖牙、小眼睛铲子手掌外翻好挖土。底部两行：土拨鼠是松鼠的亲戚（啮齿目），鼹鼠的亲戚是刺猬和鼩鼱；野生旱獭可能带鼠疫，不摸、不喂、不吃",
      "oneLine": "土拨鼠（正式名字叫旱獭）是松鼠的亲戚：住在地面上、吃草、眼睛大、站直放哨、冬天冬眠。鼹鼠的亲戚是刺猬和鼩鼱：住在地下、吃蚯蚓、眼睛小到几乎看不见、前掌像两把铲子。两者都会挖洞，但土拨鼠挖的是「家」，鼹鼠挖的是「路和渔网」。",
      "points": [
        "先把名字对上号，因为「土拨鼠」和「鼹鼠」都不是正式学名。① 土拨鼠：中国野外正式叫「旱獭」（最常见的是喜马拉雅旱獭），属于啮齿目松鼠科——它是松鼠的亲戚，而且是松鼠科里体型最大的一类，成年 3–7 千克。宠物店和短视频里的「土拨鼠」常常是草原犬鼠（prairie dog），也是松鼠科；美国每年 2 月 2 日「土拨鼠日」出洞看影子预测春天的那只叫美洲旱獭（groundhog）。② 鼹鼠：属于鼹科，是「吃虫的那一支」（现在叫真盲缺目），它的亲戚是刺猬和鼩鼱，不是老鼠——所以严格说它不算「鼠」。体型差三五十倍：鼹鼠只有 60–120 克，一只手就能托住。",
        "① 住：土拨鼠在地上打洞，草原或高山草甸上的洞里有卧室、有厕所，还有好几个逃生口，一个家族一起住；鼹鼠几乎不上地面，它挖的是一整套隧道——隧道既是它的路，也是它的「渔网」：它来回巡逻，蚯蚓和虫子掉进隧道就被吃掉；挖出来的土推到地面上，就是草坪上一个个小土包（鼹丘）。② 吃：土拨鼠吃草和根茎，门牙像凿子、终生都在长，要靠啃东西磨短；鼹鼠吃荤，尖牙咬蚯蚓和幼虫，一天能吃掉和自己差不多重的蚯蚓。③ 长相：土拨鼠眼睛大、耳朵看得见，胖到要冬眠半年；鼹鼠眼睛小到几乎看不见（有的种类眼睛被毛盖住），耳朵也藏起来了，但鼻子极灵；前掌又宽又大、手掌外翻，像两把铲子，腕部还多一块「镰状骨」当第六根手指，把手掌撑得更宽；毛是「天鹅绒」质地，没有固定方向，倒着钻也不会卡住。",
        "① 行为：土拨鼠家族群居、白天活动，会有一只站直当「哨兵」，发现天敌就发出短促的口哨声报警；夏天拼命吃胖，冬天把洞口封上，缩在洞里冬眠五到六个月（体温降到接近 0℃，心跳从每分钟一百多次降到几次）。鼹鼠基本独来独往，全年无休不冬眠，冬天跟着蚯蚓往深土里走。② 一条要记住的安全常识：野生旱獭是鼠疫的主要宿主，身上还带蜱虫——看到它不摸、不喂、不吃。1910—1911 年东北那场鼠疫，就是有人捕旱獭取皮、吃肉、贩运皮毛，把鼠疫沿着铁路一路带开的，最后死了六万多人。③ 顺手纠一个常见的错：中国野外看到的「瞎老鼠」「地羊」，其实是鼢鼠——它长得像鼹鼠，却是啮齿目、吃植物根茎，和鼹鼠不是一家。"
      ],
      "followUp": "如果把鼹鼠放到草地上、把土拨鼠放到地下隧道里，它们会怎样？",
      "source": "2026-12-18 玉米",
      "en": {
        "question": "What is the difference between a marmot and a mole?",
        "oneLine": "A marmot is a squirrel relative: it lives above ground, eats grass, has big eyes, stands up as a lookout and hibernates in winter. A mole's relatives are hedgehogs and shrews: it lives underground, eats earthworms, has eyes so tiny it can barely see, and its front paws are like two shovels. Both dig, but the marmot digs a home while the mole digs roads and a fishing net.",
        "points": [
          "Start by sorting out the names, because neither \"土拨鼠\" nor \"鼹鼠\" is a proper scientific name. (1) The marmot: in China the proper name is 旱獭 (the Himalayan marmot is the commonest), and it belongs to the squirrel family, Sciuridae, in the rodent order — so it is a cousin of squirrels, and in fact one of the largest squirrels, weighing 3 to 7 kilograms as an adult. The \"土拨鼠\" sold in pet shops and shown in short videos is often a prairie dog, which is also a squirrel; and the animal that comes out of its burrow to look for its shadow on 2 February, Groundhog Day in the United States, is the American groundhog. (2) The mole: it belongs to the mole family, Talpidae, in the insect-eating branch of the mammals (now called Eulipotyphla), so its relatives are hedgehogs and shrews, not rats — strictly speaking it is not a \"mouse\" at all. The size gap is thirty- to fifty-fold: a mole weighs only 60 to 120 grams, small enough to sit in one hand.",
          "(1) Where they live: the marmot digs into the ground — its burrow in a meadow or alpine grassland has a bedroom, a latrine and several escape holes, and a whole family lives together. The mole hardly ever comes to the surface. It digs a whole network of tunnels, and those tunnels are both its roads and its fishing net: it patrols them, and earthworms and grubs that fall in get eaten. The soil it pushes out becomes the little mounds you see on a lawn — molehills. (2) What they eat: the marmot eats grass and roots, and its incisors are like chisels that never stop growing, so it has to gnaw to keep them short. The mole eats meat: sharp teeth for biting earthworms and larvae, and it can eat close to its own body weight in worms in a day. (3) What they look like: the marmot has big eyes and visible ears, and gets fat enough to hibernate for half a year. The mole's eyes are so small it can barely see (in some species they are covered by fur), and its ears are hidden too, but its nose is extremely sensitive. Its front paws are broad and wide with the palms turned outward, like two shovels, and it has an extra wrist bone — the falciform bone — acting as a sixth finger that widens the palm. Its fur is velvety, with no fixed direction, so it never snags when the mole backs up through a tunnel.",
          "(1) Behaviour: marmots live in family groups and are active by day. One stands upright as a sentinel and gives a sharp whistle when a predator shows up. In summer they eat themselves fat, and in winter they plug the burrow entrance and hibernate for five to six months, with body temperature dropping to near 0 °C and the heart rate falling from over a hundred beats a minute to just a few. Moles are mostly solitary, do not hibernate, and keep working all year, following the earthworms deeper into the soil in winter. (2) One safety rule worth remembering: wild marmots are the main reservoir of plague and they carry ticks as well — so do not touch, feed or eat them. The plague outbreak in north-east China in 1910–1911 started because people hunted marmots for their fur, ate the meat and shipped the pelts, spreading the disease along the railways; more than sixty thousand people died. (3) A common mix-up to fix: the \"blind mouse\" or \"ground sheep\" you see in the Chinese countryside is actually a zokor — it looks like a mole, but it is a rodent that eats plant roots, so it is not in the mole's family at all."
        ],
        "followUp": "What would happen if you put a mole on a meadow and a marmot down in a tunnel?",
        "figureAlt": "Two panels side by side. Left, the marmot: a plump marmot stands upright on a meadow with big eyes and orange-yellow incisors showing, next to a burrow opening with a small marmot peeking out; labelled big eyes and big incisors. Three lines below: it lives above ground in family burrows in the meadow; it eats grass and roots and its chisel teeth never stop growing; big eyes and a fat body let it stand up as a lookout and hibernate in winter. Right, the mole: a dark grey mole in a tunnel under the ground, labelled tiny eyes and shovel hands, with a molehill on the surface and an earthworm in the tunnel. Three lines below: it lives underground and its tunnels are both its roads and its fishing net; it eats worms and grubs with sharp teeth rather than roots; tiny eyes and shovel hands with palms turned outward for digging. Bottom: a marmot is a rodent (squirrel family) while a mole is a cousin of hedgehogs and shrews; wild marmots can carry plague, so do not touch, feed or eat them."
      },
      "time": "08:10:09"
    },
    {
      "id": "crocodile-death-roll",
      "date": "2026-12-15",
      "kid": "yumi",
      "age": 9,
      "question": "鳄鱼的死亡翻滚是什么？",
      "subject": "nature",
      "secondary": "life",
      "depth": 1,
      "figure": "assets/figures/crocodile-death-roll.svg",
      "figureEn": "assets/figures/en/crocodile-death-roll.svg",
      "figureAlt": "三段图解：① 鳄鱼的圆锥形牙只能上下开合，夹住猎物却嚼不碎；② 它把四条腿收起来贴身，尾巴和躯干的肌肉一起发力，绕身体长轴快速打转；③ 鳄鱼咬着的那头在转、猎物的另一头不转，肉就像拧毛巾一样被拧断。底部说明：水里浮力托着身体更省力；现生鳄类几乎都会死亡翻滚，只有居维叶矮凯门鳄例外",
      "oneLine": "「死亡翻滚」是鳄鱼咬住猎物后，把四条腿收起来、绕着自己身体的长轴快速打转，靠「拧」把猎物的肉撕下来，或者把猎物拖进水里。因为鳄鱼的牙只会夹住、不会嚼。",
      "points": [
        "先说前提：鳄鱼不能嚼。它的牙全是圆锥形，上下颌只能上下开合、不能左右磨，所以只会「咬住」，不会「嚼碎」——小猎物整只吞下去，大猎物就得想办法撕开。死亡翻滚就是它的「撕」法：咬住一块肉，四条腿收起来贴身，尾巴和躯干的肌肉一起发力，整个身体绕着长轴打转，像拧毛巾一样。猎物的身体跟不上转，就在牙咬住的地方被拧断、撕下来。在水里更省力，因为浮力托住了身体、摩擦小，所以鳄鱼多半在水里翻滚。",
        "为什么要「拧」而不是「拉」？牙死死夹住一头，猎物的另一头因为惯性跟不上，两边一相对转动，力就集中在被咬住的那一小块上；单纯往外拉，力会分散到整块肉上，反而拉不动。所以咬合力只负责「不松口」（湾鳄实测咬合力约 1.6 万牛顿，相当于三千七百多磅），真正把肉撕开的，是翻滚产生的扭转力。",
        "死亡翻滚不只用来吃饭，还是鳄鱼的「逃生术」：被绳子套住、被别的动物咬住尾巴时，它会猛打转挣脱；它也会咬着猎物翻滚，把猎物拖进水里呛水。科学家在佛罗里达州的一家鳄鱼农场里，用带阻力的诱饵和捕鳄杆引它们翻，测了 25 种现生鳄类，结果除了居维叶矮凯门鳄，其余全都会死亡翻滚——连以前被认为「嘴太细、不会翻」的种类也会。"
      ],
      "followUp": "如果猎物跟着鳄鱼一起转，还会被撕开吗？",
      "source": "2026-12-15 玉米",
      "en": {
        "question": "What is a crocodile's death roll?",
        "oneLine": "A death roll is when a crocodile bites its prey, tucks its legs in and spins fast around its body's long axis, twisting the meat off or dragging the prey underwater. Its teeth can only grip — they cannot chew.",
        "points": [
          "Start with the premise: a crocodile cannot chew. All of its teeth are cone-shaped, and its jaws only open and close — they cannot grind side to side. So it can grip but not chew: small prey is swallowed whole, and big prey has to be torn apart somehow. The death roll is how it tears: it bites a chunk, tucks its four legs in against its body, and its tail and trunk muscles fire together to spin the whole body around its long axis, like wringing a towel. The prey's body cannot keep up with the spin, so the meat is twisted off right where the teeth hold it. It is easier in water, because buoyancy carries the body and friction is lower — which is why crocodiles mostly roll in water.",
          "Why twist instead of pull? The teeth clamp one end, and the other end of the prey cannot follow because of inertia, so the force concentrates on the small piece being bitten. Pulling straight out spreads the force over the whole chunk and it will not budge. So bite force only has to keep the jaws shut (a saltwater crocodile's measured bite force is about 16,000 newtons, roughly 3,700 pounds), while the tearing is done by the twisting force of the roll.",
          "The death roll is not only for eating — it is also the crocodile's escape trick: when it is caught in a rope or another animal grabs its tail, it spins hard to break free; and it rolls with prey in its jaws to drag it underwater. Scientists at an alligator farm in Florida prompted the behaviour with bait that resisted and with a catch pole, testing 25 living crocodylian species. All of them death-rolled except Cuvier's dwarf caiman — including the slender-snouted species that were once thought unable to do it."
        ],
        "followUp": "If the prey spun along with the crocodile, would it still get torn apart?",
        "figureAlt": "Three panels: (1) the crocodile's cone-shaped teeth only open and close, so it can grip prey but cannot chew; (2) it tucks its legs in and its tail and trunk muscles fire together, rolling fast around its body's long axis; (3) the end the crocodile holds spins while the other end of the prey does not, so the meat is torn off like a twisted towel. Bottom note: buoyancy makes it easier in water, and nearly all living crocodylians death-roll — all except Cuvier's dwarf caiman."
      },
      "time": "08:11:50"
    },
    {
      "id": "sneeze-eyes-closed",
      "date": "2026-12-11",
      "kid": "taozi",
      "age": 4,
      "question": "打喷嚏的时候为什么一定要闭上眼睛？",
      "subject": "daily",
      "secondary": "life",
      "depth": 2,
      "figure": "assets/figures/sneeze-eyes-closed.svg",
      "figureEn": "assets/figures/en/sneeze-eyes-closed.svg",
      "figureAlt": "三段图解：① 灰尘、花粉钻进鼻子，挠出小痒痒；② 信号传到大脑，大脑按下喷嚏开关；③ 同一条命令分两路：鼻子和胸口用力喷气，眼睛旁边的小肌肉一缩、眼睛闭上。底部说明：不闭眼眼球不会掉出来，闭眼只是身体的自动反射",
      "oneLine": "打喷嚏闭眼不是规矩，是反射：鼻子里的痒 → 大脑的喷嚏开关 → 喷气和闭眼由同一条线路一起触发，眼睛旁的小肌肉自动一缩。不是怕眼球飞出来——睁着眼打喷嚏也不会伤眼睛。",
      "points": [
        "喷嚏是身体的一条「反射」：鼻腔黏膜被灰尘、花粉、辣椒粉之类的小东西一挠，三叉神经把信号送到脑干里的「喷嚏中枢」，大脑随即命令膈肌和胸腹部肌肉猛地一收缩，把气从鼻子和嘴巴高速推出去。就在同一套程序里，管闭眼的面部肌肉（眼轮匝肌）也收到了「收缩」的信号——所以眼睛是跟着喷嚏一起被关上的，不是眼睛自己决定要闭。",
        "「打喷嚏不闭眼，眼球会飞出来」是流传很广的假说法。喷嚏的气流虽然快，但向外的压力并不足以把眼球顶出来；眼球被眼外肌、视神经和眼眶里的脂肪、骨头牢牢固定着。确实有人能睁着眼打喷嚏，眼睛不会受伤，最多觉得有点别扭、费劲。所以闭眼不是「必须」，而是身体自动做的。",
        "那为什么会有这个自动动作？一种合理的解释是保护：喷嚏是鼻子在往外赶刺激物，闭眼加上面部肌肉收紧，像顺手把脸上的「门窗」都关一下，免得飞沫和灰尘落到眼睛上。科学家对这条反射最初的确切用途还没有定论，但可以肯定的是：它是无害的自动程序，不需要刻意去练「睁眼打喷嚏」。"
      ],
      "followUp": "那能不能故意练成「睁着眼打喷嚏」呢？",
      "source": "2026-12-11 桃子",
      "en": {
        "question": "Why do we have to close our eyes when we sneeze?",
        "oneLine": "Closing your eyes during a sneeze is not a rule — it is a reflex. A tickle in the nose sends a signal to the brain's sneeze switch, and one command fires both the blast of air and the squeeze of the tiny muscles around the eyes. It is not that the eyeballs would pop out — you can sneeze with your eyes open and they are fine.",
        "points": [
          "A sneeze is a reflex: when dust, pollen or pepper irritates the lining of the nose, the trigeminal nerve sends a signal to the 'sneeze centre' in the brainstem. The brain then tells the diaphragm and the muscles of the chest and abdomen to contract sharply, pushing air out through the nose and mouth at high speed. In the very same programme, the facial muscle that closes the eyelids (the orbicularis oculi) also gets a 'contract' signal — so the eyes are shut together with the sneeze, not by any decision of their own.",
          "'If you sneeze with your eyes open, your eyeballs will pop out' is a widely repeated myth. The air from a sneeze is fast, but the outward pressure is nowhere near enough to push an eyeball out; the eye is firmly held by the extraocular muscles, the optic nerve, and the fat and bone of the eye socket. Some people really can sneeze with their eyes open, and nothing happens to their eyes — at most it feels awkward or strained. So closing the eyes is not 'required'; it is something the body does automatically.",
          "Then why does the body do it? One reasonable explanation is protection: a sneeze is the nose driving irritants out, and closing the eyes plus tightening the facial muscles is like shutting the 'doors and windows' of the face for a moment, so droplets and dust do not land on the eyes. Scientists have not settled the exact original purpose of this reflex, but one thing is clear: it is a harmless automatic programme, and there is no need to train yourself to sneeze with your eyes open."
        ],
        "followUp": "Could you train yourself to sneeze with your eyes open?",
        "figureAlt": "Three panels: (1) dust and pollen enter the nose and create a tickle; (2) the signal reaches the brain, which presses the sneeze switch; (3) one command goes two ways — the nose and chest blow out air hard, while the tiny muscles beside the eyes squeeze them shut. Bottom note: keeping the eyes open does not make the eyeballs pop out; closing them is just an automatic reflex."
      },
      "time": "07:29:53"
    },
    {
      "id": "seedless-grape-propagation",
      "date": "2026-12-06",
      "kid": "yumi",
      "age": 9,
      "question": "无籽葡萄怎么继续生长？怎么流传下来呢？",
      "subject": "nature",
      "secondary": "daily",
      "depth": 3,
      "figure": "assets/figures/seedless-grape-propagation.svg",
      "figureEn": "assets/figures/en/seedless-grape-propagation.svg",
      "figureAlt": "左图：一串葡萄，其中一颗剖开——果肉（子房壁）照样长大，种子停在半路、胚败育只剩小白点；右图：从母株剪下一段枝条，扦插或嫁接后长成一棵和母株一模一样的新藤（克隆）。底部：野外的无籽葡萄没有种子会断代，是人年年剪枝把它留了下来",
      "oneLine": "无籽葡萄不是「不会长」，是种子在半路停住了；它传代不靠种子，靠人剪下一段枝条去扦插或嫁接——新藤和母株一模一样，等于克隆。野外的无籽葡萄没有种子会断代，是人年年剪枝，把它留了下来。",
      "points": [
        "先把两件事分开：结果和繁殖。葡萄的果肉是子房壁膨大成的，不需要种子先发芽；花开了，子房照样长成一粒葡萄。无籽品种的种子走到一半就停住——里面的胚（未来的小苗）败育，有的只留一点软软的小白点，所以吃起来没有硬籽。无籽是品种的基因决定的：有的品种不用授粉就能结果（单性结实），有的是授粉后种子败育（无核白、很多鲜食葡萄），还有的是三倍体（染色体套数是奇数，长不成正常的花粉和卵，像无籽西瓜一样）。",
        "传代不靠种子，靠枝条。葡萄的枝条上有很多芽，每个芽都藏着一整棵新藤的「图纸」。冬天剪下一段一年生的枝条（叫插条），插进土里，节上长根、芽发新梢——这叫扦插；也可以把枝条接到另一个抗病的根上（砧木），这叫嫁接。新藤的基因和母株一模一样，是复制品、是克隆，不是「孩子」。吐鲁番的无核白、加州的 Thompson Seedless，一百多年都是靠剪枝传下来的同一份无性系：一个品种，很多园子。",
        "那新的无籽品种怎么来？无籽葡萄自己结不出能发芽的种子，所以育种家不能拿它的籽去种。他们让无籽品种和有籽品种杂交，等结出很小的种子，把里面还没死的胚取出来，放在实验室的培养基上「救」活（叫胚挽救），再长成小苗；或者用秋水仙素等办法做出三倍体，让种子长不成——夏黑就是这样育出来的。风险也要知道：因为所有藤都是克隆，基因几乎一样，遇到一种新病害可能整片葡萄园一起中招（爱尔兰土豆饥荒就是单一品种的教训）；所以果园要留不同的种质、育种要多样化。野外的无籽葡萄没有种子，下一代就断了——它其实是「人替它传代」的。"
      ],
      "followUp": "那把无籽葡萄的枝条插进土里，长出来的葡萄还会有籽吗？",
      "source": "2026-12-06 玉米",
      "en": {
        "question": "How do seedless grapes keep growing? How do they get passed down?",
        "oneLine": "Seedless grapes are not 'unable to grow' — their seeds stop halfway. They are passed on not by seed but by cuttings or grafting: a shoot cut from the mother vine grows into an identical new vine, a clone. In the wild a seedless grape would die out; people keep it alive by pruning and planting shoots year after year.",
        "points": [
          "First, separate two things: growing fruit and making the next generation. A grape does not need a seed to sprout before the fruit grows: after flowering, the ovary — the little 'house' around the ovules — swells into flesh. In a seedless variety the seed stops halfway: the embryo (the future seedling) aborts, sometimes leaving only a soft white trace, which is why there is no hard seed to crunch. Seedlessness is written in the variety's genes: some varieties set fruit without pollination (parthenocarpy); others are pollinated but the seed abort (Thompson Seedless and many table grapes); still others are triploid — an odd number of chromosome sets, so they cannot make normal pollen or eggs, like seedless watermelon.",
          "Passing it on uses shoots, not seeds. A grape shoot carries many buds, and each bud holds a complete blueprint for a new vine. In winter, growers cut a one-year-old shoot (called a cutting), push it into soil, and roots grow at the nodes while buds sprout into new stems — that is cutting propagation. Or they graft the shoot onto a disease-resistant rootstock — that is grafting. The new vine's genes are identical to the mother's: it is a copy, a clone, not a 'child'. The Turpan variety Seedless White and California's Thompson Seedless have been carried on by cuttings for over a century — one clone, many vineyards.",
          "So where do new seedless varieties come from? A seedless grape cannot produce a seed that will sprout, so breeders cannot simply plant its seeds. They cross a seedless variety with a seeded one, then take the tiny embryo from the developing seed and 'rescue' it on a laboratory medium (embryo rescue), growing it into a seedling; or they create triploids with colchicine and other tools so the seed fails — that is how varieties such as Summer Black were bred. The risk: because every vine is a clone, their genes are almost identical, so a new disease can sweep through a whole vineyard (the Irish potato famine was a lesson in growing one single variety). That is why growers keep diverse genetic resources. And in the wild, a seedless grape leaves no seed and the line would end — humans are the ones who carry it on, year after year."
        ],
        "followUp": "If I planted a shoot from a seedless grape, would the grapes on the new vine have seeds?",
        "figureAlt": "Left: a bunch of grapes, and one grape cut open — the flesh (the ovary wall) grows anyway, while the seed stops halfway and the embryo aborts, leaving only a soft white trace. Right: from the mother vine, cut a shoot, plant it or graft it, and it grows into a new vine identical to the mother — a clone. Bottom: wild seedless grapes have no seeds and would die out; people keep them alive by cutting shoots year after year."
      },
      "time": "22:11:28"
    },
    {
      "id": "earth-has-no-edge",
      "date": "2026-12-05",
      "kid": "yumi",
      "age": 9,
      "question": "地球有没有尽头？",
      "subject": "nature",
      "depth": 3,
      "figure": "assets/figures/earth-has-no-edge.svg",
      "figureEn": "assets/figures/en/earth-has-no-edge.svg",
      "figureAlt": "左图：一个地球，赤道上有一条虚线小路和一个小人，箭头表示一直走会绕回起点，说明球面没有边；右图：地球剖面，四面八方的箭头都指向地心，说明「下」就是指向地心，所以地球另一边的人不会掉下去。底部：时间上的尽头，约 50 亿年后太阳变成红巨星，可能吞掉地球",
      "oneLine": "地球表面没有「尽头」：它是一个球，一直走会绕回起点；「下」也不是固定方向，而是指向地心，所以地球另一边的人不会掉下去。但它有「时间上的尽头」：约 50 亿年后太阳变成红巨星，可能吞掉地球。",
      "points": [
        "空间上没有边。地球是一个球（严格说是一个两极稍扁的椭球），球面是「有限但没有边界」的：面积有大小，但你找不到一条「走到这里就没了」的边。你一直朝一个方向走（比如一直向东），会绕地球一圈回到起点；坐飞机绕赤道一圈约 4 万公里，两天左右；光一秒能绕地球 7 圈半。地图上有边，是因为把球面摊平了；地球本身没有。",
        "为什么不会「走到边上掉下去」？因为「下」不是宇宙里固定的方向，而是「指向地心」。地球的引力把一切往地心拉，所以站在地球任何地方，脚底都是「下」；地球另一边的人，他们的「下」在我们看来是「上」，但他们自己感觉不到——大家都站在球的表面上，头朝外、脚朝里。南极是经线汇合的地方，不是地球的边；越过南极点继续走，方向会变成向北。",
        "时间上，地球有尽头。太阳现在靠燃烧氢发光；约 50 亿年后，太阳核心的氢用完，会膨胀成一颗红巨星，可能把水星、金星和地球都吞进去；即使没吞掉，地球也会被烤成一颗没有海洋的焦球。更早一些（约 10 亿年后），太阳会慢慢变亮，地球可能先失去海洋。但这些都是几十亿年后的事，和人类现在的生活没有关系。"
      ],
      "followUp": "如果一直往地下挖，会挖到地球的「底」吗？",
      "source": "2026-12-05 玉米（12-06 转述）",
      "en": {
        "question": "Does the Earth have an end?",
        "oneLine": "The Earth's surface has no edge: it is a sphere, so if you keep walking you come back to where you started; 'down' is not a fixed direction but points to the centre, so people on the other side do not fall off. But it does have an end in time: in about 5 billion years the Sun will become a red giant and may swallow the Earth.",
        "points": [
          "There is no edge in space. The Earth is a sphere (strictly, an oblate spheroid slightly flattened at the poles). A sphere's surface is finite but has no boundary: it has a definite area, but no line where you can walk to the end and fall off. If you keep going in one direction — say, always east — you go all the way around and come back to your starting point. The equator is about 40,000 km around; a plane takes about two days; light goes around the Earth 7.5 times in one second. Maps have edges because we flatten the sphere onto paper; the Earth itself does not.",
          "Why don't you fall off at the edge? Because 'down' is not a fixed direction in the universe — it means 'toward the Earth's centre'. Earth's gravity pulls everything toward the centre, so wherever you stand, your feet point 'down'. For people on the other side of the Earth, their 'down' looks like 'up' to us, but they don't feel it: everyone stands on the surface, head outward and feet inward. The South Pole is where the lines of longitude meet, not the edge of the Earth; if you cross it and keep going, your direction becomes north.",
          "In time, the Earth does have an end. The Sun now shines by burning hydrogen; in about 5 billion years, when the hydrogen in its core runs out, it will swell into a red giant and may swallow Mercury, Venus and the Earth; even if it does not swallow Earth, it will scorch it into a barren ball without oceans. Earlier still — in about 1 billion years — the Sun will slowly brighten, and Earth may lose its oceans first. But all of this is billions of years away, and has nothing to do with our lives now."
        ],
        "followUp": "If you kept digging down, would you reach the 'bottom' of the Earth?",
        "figureAlt": "Left: a globe with a dashed path around the equator and a small person; an arrow shows that if you keep walking you come back to the start, so the surface has no edge. Right: a cross-section of the Earth with arrows from every side pointing to the centre — 'down' means toward the centre, so people on the other side do not fall off. Bottom: an ending in time — in about 5 billion years the Sun becomes a red giant and may swallow the Earth."
      }
    },
    {
      "id": "seashell-ocean-sound",
      "date": "2026-11-28",
      "kid": "yumi",
      "age": 9,
      "question": "为什么大海螺靠在耳朵能听到海浪的声音？",
      "subject": "nature",
      "secondary": "daily",
      "depth": 2,
      "figure": "assets/figures/seashell-ocean-sound.svg",
      "figureEn": "assets/figures/en/seashell-ocean-sound.svg",
      "figureAlt": "左边画出风、车、说话和风扇这些周围的声音，用箭头送进中间的海螺；海螺剖开，标出空腔里的空气在来回振动、低音被放大；右边声音进入耳朵，听到「哗——」像海浪。底部：越安静的地方「海浪」越小，它本来就是你身边的声音",
      "oneLine": "海螺里没有存着海水的声音：它是一只空腔，把周围本来就有的细碎噪声（风、车、说话、风扇，还有你自己的心跳和呼吸）收进去，让低音在里面共鸣、放大——听起来就像海浪。越安静的地方，这个「海浪」越小。",
      "points": [
        "先拆掉一个误会：海螺不是录音机，壳里没有「存着」海的声音。它真正做的事，是把现场的声音收进来——开口像一个漏斗；壳壁会挡住、吸收掉一部分高音，而某一小段低音正好跟空腔「合拍」，在空腔里来回振动、被放大——这就叫共鸣。就像对着空瓶口吹气能吹出呜呜的低音；瓶子越大，音越低。",
        "为什么偏偏像海浪：海浪声不是某一个音，而是一团「什么频率都有一点、还忽大忽小」的噪声。海螺把周围的噪声染成低频、起伏的「嘶——哗——」，耳朵和脑子一听，就把它认成海。海螺的螺旋内壁一段大一段小，各段有各段的共鸣，所以声音比纸杯更厚、更像真的浪。",
        "还有一半声音来自你自己：海螺扣在耳朵上，等于给耳道加了一个小房间，心跳、血流、呼吸、手指摩擦壳壁的沙沙声都被关在里面、放大。边界也要记住：换地方声音就变——安静的房间里「海浪」明显变小，风扇旁、马路边更大更沉；换成空纸杯、空水瓶、两只手合起来的空心掌，也一样能听到「海」，只是空腔越小、声音越尖。所以那不是海螺记住的海，是你身边的声音被它「调了音」。"
      ],
      "followUp": "如果把海螺带到完全安静的房间里，还能听到海浪声吗？",
      "source": "2026-11-28 玉米",
      "en": {
        "question": "Why can you hear the sound of waves when you hold a big seashell to your ear?",
        "oneLine": "A seashell does not store the sound of the sea: it is a hollow cavity that collects the faint noise already around you — wind, traffic, voices, a fan, even your own heartbeat and breathing — and lets the low notes resonate and grow louder, so it sounds like surf. The quieter the place, the fainter the 'waves'.",
        "points": [
          "First, drop one misunderstanding: a seashell is not a tape recorder, and there is no 'sea sound' stored inside it. What it does is collect the sound that is there right now: the opening works like a funnel; the shell wall blocks and absorbs some of the high notes, while a narrow band of low notes happens to match the cavity's natural frequency, so they bounce back and forth inside and get louder — that is resonance. It works like blowing across the top of an empty bottle to make a low hum: the bigger the bottle, the lower the note.",
          "Why does it sound like surf in particular? Surf is not one single note. It is a mess of noise with a little of every frequency, rising and falling. The shell tints the surrounding noise into a low, rolling 'shhh — wha', and your ears and brain recognise that pattern as the sea. The spiral inner wall of a conch is wide in some places and narrow in others, and each part has its own resonance, so it sounds fuller than a paper cup — more like real waves.",
          "Half the sound also comes from you: holding the shell against your ear adds a small room around your ear canal, trapping and amplifying the rustle of your heartbeat, blood flow, breathing and fingers rubbing the shell. Remember the limit, too: the sound changes with the place — in a quiet bedroom the 'waves' shrink; near a fan or a road they get louder and deeper. Swap the shell for an empty paper cup, a plastic bottle or two cupped hands and you still hear 'the sea' — the smaller the cavity, the higher the sound. So it is not the sea that the shell remembers: it is the sound around you, re-tuned by the shell."
        ],
        "followUp": "If you took the seashell into a completely silent room, would you still hear the waves?",
        "figureAlt": "Left: wind, traffic, voices and a fan send arrows of sound toward the seashell in the middle. The shell is cut open: inside the hollow cavity the air vibrates back and forth and low notes are amplified. On the right the sound enters an ear and is heard as 'shhh — wha', like surf. Bottom line: the quieter the place, the fainter the 'waves' — it is the sound around you."
      },
      "time": "16:07:25"
    },
    {
      "id": "why-igloo-not-cold",
      "date": "2026-11-26",
      "kid": "yumi",
      "age": 9,
      "question": "爱斯基摩冰屋里面为什么不冷？",
      "subject": "nature",
      "secondary": "daily",
      "depth": 2,
      "figure": "assets/figures/why-igloo-not-cold.svg",
      "figureEn": "assets/figures/en/why-igloo-not-cold.svg",
      "figureAlt": "冰屋剖面：外面零下40度，里面零度上下；雪砖里关着很多空气，空气不导热，像一件厚棉被；人和油灯散热，暖空气留在圆顶里，冷空气沉在低矮的门洞里",
      "oneLine": "雪砖里大部分是空气，空气不导热，墙就像一件厚棉被，把人体散出的热捂住；圆顶散热面小，门洞又比屋里地面低，冷空气沉在门口——冰屋不发热，只是让热漏得慢，所以比外面暖三十多度。",
      "points": [
        "先纠正一个直觉：冰屋的砖不是冰块，是压实的雪。新雪九成以上是空气，压实成砖后也还留着一半左右的空间——无数小气孔把空气关在里面。空气是差的导热体，所以这圈雪墙等于一件很厚的羽绒服：人散出的热要很慢才能漏到外面。冰反而不好——冰里空气少、导热快，又重。",
        "形状也在帮忙：① 圆顶：同样体积，球的表面积最小，热量从墙面跑掉的地方最少；风也顺着弧面滑过去，不直吹墙。② 低门洞：门洞比屋里睡觉的台面低，冷空气重、会往下沉，就积在门口那段「坑」里；暖空气轻、留在圆顶上部。等于在门口放了一个冷气槽，开门时外面的冷风也不容易灌进来。",
        "热从哪来：人自己就是暖炉——一个大人安静坐着，散的热约 100 瓦，相当于一只灯泡；再加一盏海豹油灯（qulliq），屋里能维持在 0℃ 上下，而外面可能是 −40℃，里外差三四十度，又没有风，所以「不冷」。边界要记住：冰屋不发热，只是漏得慢；屋里不能生大火，屋顶会融。内壁微微融化再冻上，会结成一层薄冰壳，把砖缝封得更严。（他们自己叫自己「因纽特人」，Inuit 意思是「人」；「爱斯基摩」是外人起的名字，现在书里多写「因纽特人」；iglu 在他们的语言里就是「房子」。）"
      ],
      "followUp": "为什么冰屋不用冰块，而要用雪砖？",
      "source": "2026-11-26 玉米",
      "en": {
        "question": "Why isn't it cold inside an Inuit igloo?",
        "oneLine": "Snow blocks are mostly trapped air, and air does not conduct heat — so the walls act like a thick quilt that holds in the heat your body gives off. A dome has less surface to lose heat from, and the entrance is lower than the floor, so cold air sinks and stays at the door. An igloo does not make heat; it just lets heat escape slowly, which is why it can be 30–40℃ warmer inside than out.",
        "points": [
          "First, correct the intuition: igloo blocks are not ice — they are packed snow. Fresh snow is more than 90% air, and even after being packed into blocks it is still about half air: countless tiny pockets trap the air inside. Air is a poor conductor of heat, so this ring of snow works like a very thick down jacket — the heat your body gives off escapes only slowly. Ice would be worse: it holds little air, conducts heat quickly, and is heavy.",
          "The shape helps too: ① A dome: for the same volume, a sphere has the smallest surface area, so there is less wall area for heat to escape through, and wind slides over the curve instead of hitting a flat wall. ② A low entrance: the doorway is lower than the sleeping platform inside. Cold air is denser and sinks, so it collects in the 'pit' at the entrance, while warm air stays in the upper dome. It works like a cold-air trap at the door, so opening the entrance does not let the outside wind pour in.",
          "Where does the heat come from? People are the heater — an adult sitting still gives off about 100 watts, like a light bulb; add a seal-oil lamp (qulliq), and the inside can stay around 0℃ while it may be −40℃ outside. That is a 30–40℃ difference, with no wind, so it feels 'not cold'. But remember the limit: an igloo does not make heat, it only leaks it slowly; you cannot build a big fire inside or the roof will melt. The inner wall melts a little and refreezes into a thin ice glaze that seals the cracks. (The people call themselves Inuit — the word means 'people'; 'Eskimo' is a name outsiders gave them, and modern books usually say Inuit. In their language, iglu simply means 'house'.)"
        ],
        "followUp": "Why do igloos use snow blocks instead of ice blocks?",
        "figureAlt": "Cross-section of an igloo: outside −40℃, inside about 0℃. Snow blocks are full of trapped air, which does not conduct heat, so the walls work like a thick quilt. A person and an oil lamp give off heat; warm air stays in the dome, while cold air pools in the low entrance tunnel."
      },
      "time": "08:27:52"
    },
    {
      "id": "diaper-absorb",
      "date": "2026-11-25",
      "kid": "taozi",
      "age": 4,
      "question": "为什么小婴儿要穿尿不湿？",
      "subject": "daily",
      "secondary": "life",
      "depth": 2,
      "figure": "assets/figures/diaper-absorb.svg",
      "figureEn": "assets/figures/en/diaper-absorb.svg",
      "figureAlt": "剖面图解：尿从上面滴下来，穿过尿不湿的表面层，被中间的高吸水性小颗粒喝成软果冻；最下面的防水膜兜住不让漏。底部一句：小婴儿想尿就尿、说不了，尿不湿就是一条「会喝水的裤子」",
      "oneLine": "小婴儿的膀胱和神经还没长好：想尿就尿，自己感觉不到，也不会提前说，所以只能先「接住」。尿不湿不只是塑料袋——贴着皮肤的一层让尿迅速穿过去、保持干爽；中间的吸水小颗粒（高吸水性树脂）把尿喝进去，变成软果冻锁住；最外面的防水膜再兜一道。所以衣服床单不漏，小屁股也不会被尿泡红。",
      "points": [
        "不是「不听话」，是身体还没准备好：控制尿尿，要膀胱长到足够大、神经能感觉到「满了」，还要括约肌能关住。这套本领一般要到 2–3 岁才慢慢成熟。1 岁以内的小婴儿想尿就尿，自己察觉不到，也不会提前告诉大人——所以尿不湿的任务是「接住」，不是教他忍。",
        "尿不湿的核心是三样东西：① 贴着皮肤的表面层，用无纺布做成，尿一沾就迅速穿过去，所以皮肤这一面摸着还是干的；② 中间的吸水芯层，里面有高吸水性树脂（SAP）小颗粒，能吸掉自身重量几十倍的水，尿一进去就变成凝胶状的软果冻，不容易挤回来；③ 最外面的防水膜，像一层透气的雨衣，把水挡在里面。",
        "为什么要这么麻烦？因为尿和便便留在皮肤上久了，尿里的尿素会被细菌分解出氨，便便里的酶也会刺激皮肤，一起把皮肤弄得发红、起疹子（红屁股／尿布疹）。尿不湿及时把它们吸走、保持干爽，再勤换，就能护住小屁股。等孩子能感觉到「我要尿」、能自己走到马桶（大约 2–3 岁），白天就可以换成小内裤了。"
      ],
      "followUp": "那为什么小婴儿自己不知道「我要尿尿」呢？",
      "source": "2026-11-25 桃子",
      "en": {
        "question": "Why do babies wear diapers?",
        "oneLine": "A baby's bladder and nerves are not ready yet: they pee whenever it happens, cannot feel it coming, and cannot say it in time — so a diaper has to catch it. And it is not just a plastic bag: a top layer lets pee pass through fast so the skin side stays dry, absorbent beads (a super-absorbent polymer) drink it into a soft jelly, and a waterproof film backs it up — so clothes and sheets stay dry and the skin is not soaked in pee.",
        "points": [
          "It is not disobedience — the body is not ready. Holding pee needs a bladder big enough, nerves that can feel 'it is full', and muscles that can hold the gate shut. That set of skills usually matures between about 2 and 3 years old. A baby under one pees whenever it happens, does not notice it, and cannot tell a grown-up in advance — so the diaper's job is to catch it, not to teach the baby to wait.",
          "A diaper has three key parts: (1) a top sheet of non-woven fabric that lets pee pass through at once, so the side touching the skin still feels dry; (2) an absorbent core with super-absorbent polymer (SAP) beads that can take dozens of times their own weight in water — pee turns into a gel-like jelly that does not easily squeeze back out; (3) a waterproof backing film, like a breathable raincoat, that keeps the water inside.",
          "Why bother? Because pee and poop left on the skin cause trouble: bacteria break the urea in pee into ammonia, and enzymes in poop irritate the skin too — together they make it red and rashy (nappy rash). A diaper takes them away quickly and keeps the skin dry; changing it often protects the baby's bottom. When a child can feel 'I need to pee' and can walk to the potty (usually around 2–3), daytime underwear can take over."
        ],
        "followUp": "Then why can't a baby tell that a pee is coming?",
        "figureAlt": "Cross-section: pee drips from above through the top layer of a diaper, absorbent beads in the middle drink it into a soft jelly, and a waterproof film at the bottom keeps it from leaking. Bottom note: babies pee whenever it happens and cannot say — a diaper is 'pants that drink'"
      },
      "time": "08:12:04"
    },
    {
      "id": "hanging-gardens-babylon",
      "date": "2026-11-23",
      "kid": "yumi",
      "age": 9,
      "question": "世界八大奇迹中的巴比伦空中花园是什么？",
      "subject": "daily",
      "secondary": "story",
      "depth": 2,
      "figure": "assets/figures/hanging-gardens-babylon.svg",
      "figureEn": "assets/figures/en/hanging-gardens-babylon.svg",
      "figureAlt": "三格图解：第一格，国王为想念家乡山地的王后建花园；第二格，花园是一层层台地，下面有拱顶撑住，河水被提到最高层再往下浇；第三格，植物从台地边缘垂下来，远看像悬在空中，但遗址至今没有找到确切位置。底部说明：标准说法是古代世界七大奇迹，空中花园是其中之一，第八大奇迹只是后人的说法",
      "oneLine": "它不是真的悬在天上，而是一座一层层升高的「梯田楼」：传说国王为了安慰想家的王后，在每层台地上种满花木，再让人把河水提到最高层，让水一层层往下浇。植物从高台边缘垂下来，远看像浮在空中。先纠正一个小地方：标准说法是「古代世界七大奇迹」，空中花园是其中之一；「第八大奇迹」只是后人形容了不起工程的说法，并不是正式名单。",
      "points": [
        "先把名单摆正：古代世界七大奇迹是吉萨大金字塔、巴比伦空中花园、奥林匹亚宙斯神像、以弗所阿尔忒弥斯神庙、哈利卡纳苏斯摩索拉斯陵墓、罗德岛太阳神巨像、亚历山大灯塔。空中花园是其中之一，不是「八大」。「第八大奇迹」是后来人们夸一项工程了不起时的说法，比如长城、兵马俑都被人这么叫过，但它不是古代那张正式名单。",
        "它长什么样：传说新巴比伦国王尼布甲尼撒二世，为来自米底、想念家乡绿色山地的王后阿米蒂斯建了这座花园。它不是一盆盆花吊在空中，而是一层层升高的台地：下面用拱顶撑住，上面铺土、种树和灌木，再从幼发拉底河把水提到最高层，让水顺着渠道一层层往下浇。植物从台地边缘垂下来，远看就像悬在空中，所以叫「空中花园」。",
        "它真的存在吗：这是七大奇迹里唯一连位置都没确认的一个。古希腊罗马作家（如贝罗苏斯、狄奥多罗斯、斯特拉波）描述过它，但在巴比伦城（今天伊拉克希拉附近）没有找到能对得上的遗址。有学者（如斯蒂芬妮·达利）认为，古代记录可能把亚述国王辛那赫里布在尼尼微修的花园记到了巴比伦头上。它可能毁于地震、战争或河床变化，也可能一半是真、一半是传说——所以最稳妥的说法是「传说中」。"
      ],
      "followUp": "为什么现在连它的遗址都找不到？",
      "source": "2026-11-23 玉米",
      "en": {
        "question": "What are the Hanging Gardens of Babylon — said to be one of the 'Eight Wonders of the World'?",
        "oneLine": "It was not a garden floating in mid-air, but a stepped terraced building: legend says a king built it to comfort his homesick queen, planted trees on every terrace, and had river water lifted to the top so it could flow down and water each level. Plants spilled over the edges, so from a distance it looked as if it were floating. One correction first: the standard list is the Seven Wonders of the Ancient World — the Hanging Gardens is one of them. 'Eighth wonder' is just a later phrase for an impressive feat, not an official list.",
        "points": [
          "First, get the list right: the Seven Wonders of the Ancient World are the Great Pyramid of Giza, the Hanging Gardens of Babylon, the Statue of Zeus at Olympia, the Temple of Artemis at Ephesus, the Mausoleum at Halicarnassus, the Colossus of Rhodes, and the Lighthouse of Alexandria. The Hanging Gardens is one of the seven, not an 'eighth'. People later call an impressive project an 'eighth wonder' — the Great Wall and the Terracotta Army have both been described that way — but that is not the ancient official list.",
          "What it looked like: legend says King Nebuchadnezzar II of the Neo-Babylonian Empire built it for his queen, Amytis of Media, who missed the green mountains of her homeland. It was not flowerpots hung in the air but a stack of rising terraces: vaulted arches held them up, soil and trees and shrubs were planted on top, and water was lifted from the Euphrates to the highest level, then flowed down through channels to water each terrace. Plants hung over the edges, so from a distance it seemed to float — hence the name.",
          "Did it really exist? It is the only one of the seven whose location has never been confirmed. Greek and Roman writers such as Berossus, Diodorus and Strabo described it, but no matching ruins have been found at Babylon, near modern Hillah in Iraq. Some scholars, such as Stephanie Dalley, argue that ancient records may have credited the Assyrian king Sennacherib's gardens at Nineveh to Babylon instead. It may have been destroyed by earthquakes, war or a shifting river, or it may be half real and half legend — so the safest wording is 'according to legend'."
        ],
        "followUp": "Why has no one ever found its ruins?",
        "figureAlt": "Three panels: a king builds a garden for a queen who misses the mountains of home; the garden is a stack of terraces held up by arches, with river water lifted to the top and poured down; plants hang over the edges so it looks suspended in the air, but its ruins have never been found. Bottom note: the standard list is the Seven Wonders of the Ancient World — the Hanging Gardens is one of them; 'eighth wonder' is only a later phrase"
      },
      "time": "22:13:51"
    },
    {
      "id": "bird-flock-shapes",
      "date": "2026-11-21",
      "kid": "taozi",
      "age": 4,
      "question": "为什么很多鸟在一起可以组成很多形状？不同的形状",
      "subject": "nature",
      "secondary": "math",
      "depth": 2,
      "figure": "assets/figures/bird-flock-shapes.svg",
      "figureEn": "assets/figures/en/bird-flock-shapes.svg",
      "figureAlt": "左边一只鸟周围画两个虚线圈：太近要往外让、太远要往里靠；右边同一群鸟一会儿聚成圆圆的云、一会儿拉成长长的飘带。底部：没有谁喊口令，每只鸟跟着旁边几只，整群就像一块会动的布",
      "oneLine": "没有哪只鸟在喊口令：每只鸟只盯着身边几只——太近就让开、太远就靠近、往哪拐就跟着拐。几千只都这么做，整群就变成一块会变形的布（一会儿像云、一会儿像飘带）；这样还能躲老鹰，让它眼睛看花、不知道抓哪只。",
      "points": [
        "规矩只有三条，而且每只鸟只看身边的几只：离得太近，就往外让一点；离得太远，就往里靠一点；大家往哪边拐，就跟着往哪边拐。没有队长，也没有谁画好队形让大家照着飞。",
        "为什么能这么顺：一只鸟从看到邻居到拐弯，只要不到半秒；变化一波一波往外传，整群就像水一样转弯、拉长、收拢。这种一大团飞来飞去的鸟群，中文常说「鸟浪」，英文叫 murmuration（椋鸟群飞）；水里的鱼群也一样（school），羊群、人群往前走其实也差不多。",
        "为什么要这样飞：主要是躲老鹰。几千双眼睛一起看着，鹰一冲进来，鸟群会「哗」地让出一个洞，鹰反而不知道该抓哪一只；排成队飞还能省力气，借前面那只鸟翅膀留下的气流，落单的鸟最容易被抓住。"
      ],
      "followUp": "那它们飞得那么挤，会不会撞到一起？",
      "source": "2026-11-21 桃子",
      "en": {
        "question": "Why can many birds together make so many shapes — and different shapes?",
        "oneLine": "No bird is giving orders: each bird only watches a few neighbours — move away if too close, move in if too far, and turn the same way they turn. When thousands do this, the whole flock becomes a piece of cloth that keeps changing shape (a cloud, then a ribbon). It also helps against hawks: a hawk gets confused and cannot tell which bird to grab.",
        "points": [
          "There are only three rules, and each bird only looks at a few neighbours: too close, move out a little; too far, move in a little; when the others turn, turn with them. There is no leader and no diagram of the formation to follow.",
          "Why it looks so smooth: a bird takes less than half a second to see a neighbour and turn; the change ripples outward, so the flock bends, stretches and closes up like water. A huge swirling flock like this is often called a murmuration (starlings do it); schools of fish behave the same way, and so do sheep and crowds of people walking.",
          "Why fly like this: mostly to escape hawks. Thousands of eyes are watching at once, and when a hawk dives in, the flock opens a hole in a flash, so the hawk cannot tell which bird to catch. Flying in a group also saves energy — each bird rides the air left by the wings ahead of it; a bird on its own is the easiest target."
        ],
        "followUp": "But they fly so close together — do they ever crash into each other?",
        "figureAlt": "Left: one bird with two dashed rings around it — too close means move out, too far means move in. Right: the same flock, now gathered into a round cloud, now stretched into a long ribbon. Bottom line: no one gives orders; each bird follows a few neighbours, and the flock moves like a piece of cloth."
      },
      "time": "17:05:03"
    },
    {
      "id": "why-parking-fee",
      "date": "2026-11-21",
      "kid": "yumi",
      "age": 9,
      "question": "为什么停车场要收费？",
      "subject": "society",
      "secondary": "math",
      "depth": 3,
      "figure": "assets/figures/why-parking-fee.svg",
      "figureEn": "assets/figures/en/why-parking-fee.svg",
      "figureAlt": "同一个车位一天的两段对比：不收费时一辆车从早停到晚，别的车只能绕圈找位；收费后三辆车各停一段，车位转起来；下面列出钱花在哪——抬杆监控、照明保洁、维修保险、地价税。底部：免费的地方不是零成本，商场免 3 小时是想让你进去买东西",
      "oneLine": "收费不是为「停一下」这个动作，是为「占住一块稀缺的地」那么久。土地、抬杆摄像头、照明保洁、维修保险、税，每天都在花钱；更要紧的是：不收费的话一辆车能停一整天，只停十分钟的人反而没位，价格让车位一辆接一辆地转起来。免费的地方不是没成本，是商场或政府替你付了。",
      "points": [
        "先看成本：能停车的地不是天生的。城市里的地要花钱买或租，坡道、消防、照明、抬杆、摄像头、划线、保洁、保安、保险、税，每天都在花钱。不收钱就没有人维护，最后不是破掉，就是被围起来、改成别的用途。",
        "再看稀缺：车位少，想停的人多。免费等于「谁先来谁占、不心疼」——一辆车停一整天，真正只停十分钟的人反而没位，只能绕圈，路也更堵。收费按「你占多久」来付，像一个筛子：想停一整天的人自己算算值不值，车位就一辆接一辆地转起来，这叫「周转」。",
        "价格还是个信号：市中心、医院贵，郊区、夜里便宜——贵说明那块地更紧张，也把人往不挤的时段引；收来的钱除了维护，还能修新的车位（地下车库、立体车库、充电桩）。顺带说两个容易误会的：商场「消费满额免 3 小时」不是慷慨，是把停车费换成了拉你进店的营销费；小区地面车位收的钱，按民法典第 282 条原则上归全体业主，扣掉合理成本后用在小区的公共维修上。"
      ],
      "followUp": "那为什么商场停车不收费，路边停车却要收费？",
      "source": "2026-11-21 玉米",
      "en": {
        "question": "Why does a parking lot charge a fee?",
        "oneLine": "The fee is not for the act of parking — it is for holding a scarce piece of land for that long. The land, the barrier and cameras, the lighting, cleaning, repairs, insurance and taxes all cost money every day. And if parking were free, one car could sit there all day while the person who needs ten minutes finds nothing — a price keeps the spaces turning over. Where parking is free, somebody else is paying.",
        "points": [
          "Start with the cost. A place to park is not a natural thing: city land must be bought or rented, and ramps, fire safety, lighting, barriers, cameras, painted lines, cleaning, guards, insurance and taxes all cost money every day. With no income nobody maintains it, and it ends up broken, fenced off, or turned into something else.",
          "Then look at scarcity. There are few spaces and many people who want them. Free means whoever comes first takes it and feels no cost — one car stays all day, while the person who needs ten minutes finds nothing and circles the block, making the road busier too. A fee charges you by how long you occupy the space: it works like a sieve, so someone planning to stay all day weighs whether it is worth it, and the space passes from one car to the next. That is what turnover means.",
          "A price is also a signal. Downtown and hospitals cost more, suburbs and nights cost less — a high price says that piece of land is scarcer, and it pushes people toward less crowded times; the money not only maintains the lot but builds new spaces (underground garages, stacked garages, charging piles). Two things people often misread: a mall's 'spend enough, park free for 3 hours' is not generosity but a marketing cost to get you inside to shop; and money collected for shared ground-level spaces in a housing estate belongs, in principle, to all the owners under Article 282 of China's Civil Code — after reasonable costs, it goes to common repairs."
        ],
        "followUp": "Then why is parking free at a mall but paid on the street?",
        "figureAlt": "One parking space across a day, two versions: when it is free, a single car stays from morning to evening while other cars circle looking for a space; when it is paid, three cars each stay for a stretch and the space turns over; below, where the money goes — barrier and cameras, lighting and cleaning, repairs and insurance, land and taxes. Bottom line: free parking is never zero-cost; a mall gives 3 free hours to get you inside to shop."
      },
      "time": "15:49:53"
    },
    {
      "id": "corn-hang-outside-dry",
      "date": "2026-11-19",
      "kid": "yumi",
      "age": 9,
      "question": "为什么东北的冬天要把玉米挂在房子外面？",
      "subject": "daily",
      "secondary": "nature",
      "depth": 2,
      "figure": "assets/figures/corn-hang-dry.svg",
      "figureEn": "assets/figures/en/corn-hang-dry.svg",
      "figureAlt": "三格图解：一根根玉米棒子挂在院子里的木架（苞米楼子）上，干冷的风从玉米之间穿过，水汽被带走；温度标签 −20℃、干冷风大；玉米离地挂高，老鼠爬上不来。底部一句：挂出去不是装饰，是让通风把水分带走",
      "oneLine": "挂出去不是装饰，是给玉米「晾干」。刚掰下来的玉米含水两到三成，堆在一起不通风就会发热发霉；东北冬天又冷又干、风大，把玉米棒子挂在架上，每根都能吹到风，水汽慢慢被带走，虫卵也被冻死，还离地防了老鼠。开春干透了才脱粒卖粮。",
      "points": [
        "刚掰下来的玉米是「湿」的：穗子里含水大约 20%–30%，堆成一垛里面不透气，自己会发热、长霉（霉玉米里的黄曲霉毒素有毒，牲口吃了会病）。要把水分降到 14% 以下才敢长期存放，所以第一件事是脱水。挂在架子上，一根一根分开，风能从每根玉米中间穿过去，比堆在院子里干得快得多。",
        "东北的冬天本身就是一台免费的烘干机：气温零下、空气干、风又大。白天太阳一晒、夜里一冻，玉米里的水被反复「冻—化」，往外跑得更快；同时低温把藏在穗心里的玉米螟幼虫和虫卵冻死，比打药还省事。这就是为什么偏偏要在冬天挂出去，而不是收进屋里捂着。",
        "挂起来还有两个好处：一是离地。苞米楼子（玉米栈子）是架高的，老鼠爬不上、猪和鸡也够不着，玉米棒子悬空不沾地就不受潮；二是省地方，竖着挂一层层码在架子上，院子里能挂很多，开春干透了再取下来脱粒。金黄的玉米挂满屋檐确实好看、像丰收的年画，但那只是顺带——主要目的还是把水弄干、把粮存住。"
      ],
      "followUp": "那为什么不干脆让玉米在地里多站几天，等它自己干？",
      "source": "2026-11-19 玉米",
      "en": {
        "question": "Why do people in northeast China hang corn outside in winter?",
        "oneLine": "It is not decoration — it is drying. Freshly picked corn is 20–30% water, and piled up without airflow it heats and molds. Northeast winters are cold, dry and windy, so cobs are hung on racks where wind passes every one of them: moisture is carried away, pest eggs freeze, and being off the ground keeps mice out. Only when it is dry in spring is it shelled and sold.",
        "points": [
          "Fresh corn is wet: the cob holds about 20–30% water, and a heap of them traps moisture and heat, so mold grows (moldy corn carries aflatoxin, which is poisonous to livestock). Grain must drop below 14% moisture to keep, so the first job is drying. Hung on a rack with each cob separate, wind passes between them and they dry far faster than a pile on the ground.",
          "A northeast winter is a free dryer: below zero, dry air, strong wind. Sun by day and frost by night make the water freeze and thaw again and again, so it leaves the cob faster; at the same time the cold kills the corn-borer larvae and eggs hidden in the cobs, which saves spraying. That is why it is hung out in winter rather than shut indoors.",
          "Two more reasons: height and space. The rack (called a corn tower or corn crib) is raised on posts, so mice cannot climb it and pigs and chickens cannot reach; hanging above the ground also keeps the cobs from getting damp. And hanging in layers saves yard space — in spring, when it is fully dry, the cobs are taken down and shelled. Rows of golden corn along the eaves do look like a harvest painting, but that is a bonus: the real purpose is to dry the grain and keep it safe."
        ],
        "followUp": "Then why not just leave the corn standing in the field a few more days to dry by itself?",
        "figureAlt": "Three panels: cobs hang on a wooden rack in the yard with dry cold wind passing between them and moisture blown away; labels −20℃ and dry wind; the rack is raised so mice cannot climb up. Bottom line: hanging it out is not decoration, it lets the wind carry the water away"
      }
    },
    {
      "id": "what-is-jazz-dance",
      "date": "2026-11-18",
      "kid": "yumi",
      "age": 9,
      "question": "什么是爵士舞？",
      "subject": "story",
      "secondary": "society",
      "depth": 1,
      "time": "19:27:12",
      "figure": "assets/figures/what-is-jazz-dance.svg",
      "figureEn": "assets/figures/en/what-is-jazz-dance.svg",
      "figureAlt": "三格图解：爵士舞是跟着爵士乐跳出来的舞——1920 年代美国先有即兴、切分节奏的爵士乐，人们跟着它跳就有了爵士舞；它不是一套固定动作，而是在重拍上发力、身体能分节动、还能自己加花；后来分成社交摇摆舞、舞台百老汇、街头爵士放克三支，现在舞蹈班教的多是街头这支。底部一句：爵士舞不是一首曲子，是「跟着曲子怎么动」",
      "oneLine": "爵士舞是「跟着爵士乐跳出来的舞」，不是一套固定动作。它 1920 年代在美国从爵士乐里长出来，特点是踩着切分节奏在重拍上发力、身体能分节动、还能自己加花；后来分成社交摇摆、舞台百老汇、街头爵士放克三支。",
      "points": [
        "先有曲子，后有舞。20 世纪初的美国，爵士乐（黑人音乐家带来的即兴演奏、切分节奏）先在酒吧和舞厅流行起来，人们跟着这种曲子跳，跳法就被叫作 jazz dance。所以爵士乐和爵士舞是「一家人」，但不是同一件事——一个是曲子，一个是跟着曲子怎么动的办法。",
        "它不是一套固定动作，而是一种「跳法」。芭蕾有考级固定的组合，爵士舞没有：它踩着音乐的重拍「砸」下去发力（这叫 down beat），身体能分节动（头动、肩动、胯动，各管各的，叫 isolation），会做 wave，结尾常常摆一个定格 pose，而且允许舞者自己加花、即兴。所以同一首歌，两个人能跳出两个样子。",
        "它后来分成三支：①社交/摇摆舞（Charleston、Lindy Hop，双人牵手转圈，1920–40 年代舞厅里跳的）；②舞台/剧场爵士（百老汇音乐剧和好莱坞电影里的，动作干脆、手腕肩膀都是戏，Bob Fosse 那种）；③街头/爵士放克（street jazz、jazz funk，1980 年代起和街舞混在一起）。现在中国舞蹈班教的「爵士舞」，多数是第三支。"
      ],
      "followUp": "那为什么跳爵士舞要「用力砸下去」，跳芭蕾却要轻轻地？",
      "source": "2026-11-18 玉米",
      "en": {
        "question": "What is jazz dance?",
        "oneLine": "Jazz dance is dancing that grew out of jazz music — not a fixed set of steps. Born in America in the 1920s, it lands on the heavy beats, lets the body move in separate parts, and leaves room to improvise; later it split into social swing, Broadway stage jazz and street jazz funk.",
        "points": [
          "First the music, then the dance. In early-20th-century America, jazz music — improvised, with syncopated rhythm, brought by Black musicians — became popular in bars and dance halls. People danced to it, and that way of dancing was called jazz dance. Jazz music and jazz dance belong to the same family, but they are not the same thing: one is the tune, the other is how you move to it.",
          "It is not a fixed set of steps, but a way of moving. Ballet has fixed graded combinations; jazz dance does not. It hits the accent on the heavy beat (the down beat), can move the body in separate parts (head, shoulders, hips each doing their own thing — called isolation), uses waves, often ends on a held pose, and lets the dancer add their own flourishes. That is why two people can dance the same song and look different.",
          "It later split into three branches: (1) social/swing — Charleston and Lindy Hop, partners holding hands and spinning, in 1920s–40s dance halls; (2) stage/theatrical jazz — Broadway musicals and Hollywood films, crisp and expressive from fingertips to shoulders, the Bob Fosse style; (3) street jazz / jazz funk — from the 1980s, mixed with hip-hop. Most jazz dance classes in China today teach the third branch."
        ],
        "followUp": "So why does jazz dance slam down hard, while ballet floats?",
        "figureAlt": "Three panels: jazz dance grew out of jazz music — in 1920s America jazz was improvised and off-beat, and people danced to it; it is not a fixed set of steps but slamming on the heavy beats, moving the body in parts and adding your own flair; later it split into social swing, Broadway stage jazz and street jazz funk, which is what most classes teach today. Bottom line: jazz dance is not a tune, it is how you move to the tune."
      }
    },
    {
      "id": "what-is-cafa",
      "date": "2026-11-15",
      "kid": "yumi",
      "age": 9,
      "question": "央美是什么？",
      "subject": "society",
      "depth": 1,
      "figure": "assets/figures/what-is-cafa.svg",
      "figureEn": "assets/figures/en/what-is-cafa.svg",
      "figureAlt": "三格图解：名字拆成「中央 + 美术 + 学院」，就是一所美术大学，在北京、1918 年创办；里面学造型、设计、建筑和美术史；要从小练画，再过艺考、央美校考和高考。底部一句：央美是学校，不是一幅画，也不是博物馆，不过它自己有一座美术馆",
      "oneLine": "「央美」是中央美术学院的简称——北京的一所教人画画、做设计的美术大学，不是一幅画的名字，也不是博物馆。它是一个要读四年、拿本科文凭的学校，1918 年就有前身，被叫作「八大美院」里的头一个。",
      "points": [
        "先把名字拆开看：中央（国家层面办的）+ 美术（画画、雕塑、设计这些用手做出来的东西）+ 学院（高等学校）。所以央美＝专门教美术的大学，不是周末培训班，也不是画廊。全称「中央美术学院」，校址在北京望京花家地；前身是 1918 年的国立北京美术学校，是中国最早的美术学校之一，常被排在「八大美院」的第一个。",
        "里面学的不只是画画。造型类有油画、国画、版画、雕塑；设计类有视觉传达、产品、服装、数码媒体；还有建筑、实验艺术、美术史与策展。毕业的人去做画家、设计师、建筑师、动画和游戏美术、老师、策展人——画画只是其中一条路，不是全部。",
        "怎么进去？不是交钱报名就能上。先要过美术考试（艺考，考素描、色彩、速写或创作），再要过央美自己的校考（有的专业要现场连画好几天），最后高考文化课也得过线。所以「考上央美」＝从小学画、练很多年、两场考试都过，缺一环都进不去；它的录取非常难，很多美术生把它当第一目标。"
      ],
      "followUp": "那为什么画画还要考语文数学？",
      "source": "2026-11-15 玉米",
      "en": {
        "question": "What is 'CAFA'?",
        "oneLine": "'CAFA' is short for the Central Academy of Fine Arts — an art university in Beijing that teaches people to paint, sculpt and design. It is not the name of a painting and not a museum; it is a school you attend for four years to earn a degree. Founded in 1918, it is often listed first among China's 'eight great art academies'.",
        "points": [
          "Break the name apart: Central (run at the national level) + Fine Arts (painting, sculpture, design — things made by hand) + Academy (a place of higher education). So CAFA is a university that teaches art, not a weekend class and not a gallery. Its full name is 中央美术学院, it sits in Wangjing, Beijing, and its forerunner was the National Beijing School of Fine Arts founded in 1918 — one of China's earliest art schools.",
          "You do not only paint there. Fine-art studios cover oil painting, Chinese painting, printmaking and sculpture; design covers visual communication, product, fashion and digital media; there is also architecture, experimental art, and art history with curating. Graduates become painters, designers, architects, animation and game artists, teachers or curators — painting is one path among many.",
          "How do you get in? You cannot simply pay and enrol. First the art exam (drawing, colour, sketching or composition), then CAFA's own school exam — some majors require several days of drawing on site — and finally your gaokao academic scores must pass the line. So 'getting into CAFA' means years of drawing since childhood plus passing both exams; miss one link and you are out, and admission is extremely competitive."
        ],
        "followUp": "Then why does drawing also require Chinese and maths exams?",
        "figureAlt": "Three panels: the name breaks into Central + Fine Arts + Academy, meaning an art university in Beijing founded in 1918; inside you study fine art, design, architecture and art history; to get in you draw for years, then pass the art exam, CAFA's own exam and the gaokao. Bottom line: CAFA is a school, not a painting and not a museum, though it has its own art museum"
      },
      "time": "11:32:05"
    },
    {
      "id": "why-trees",
      "date": "2026-11-13",
      "kid": "taozi",
      "age": 4,
      "question": "世界上为什么有树？",
      "subject": "nature",
      "secondary": "life",
      "depth": 3,
      "figure": "assets/figures/why-trees.svg",
      "figureEn": "assets/figures/en/why-trees.svg",
      "figureAlt": "三格图解：太阳在头顶，草、灌木和树高矮不同，谁长得高谁晒到更多光；树叶用阳光、水、空气做出糖（自己的饭），同时放出氧气；树根抓住泥土让雨冲不走，树洞成了鸟的家。底部一句：树不是谁安排出来的，是植物抢着晒太阳一路往上长出来的",
      "oneLine": "树其实是「长得很高的植物」，不是单独一类怪物。所有植物都得靠叶子把阳光、水、空气做成自己的饭；太阳在头顶，谁矮谁被邻居的叶子挡住，于是植物一代代往上长，长成了树。树还顺手替世界做了几件大事：放出我们呼吸的氧气、用根抓住泥土不让雨冲走、给鸟和虫子当家和饭。",
      "points": [
        "「有树」的第一层原因朴素得有点意外：阳光、水、空气都不要钱。叶子里的叶绿素拿阳光当力气，把空气里的二氧化碳和水合成糖——这就是树的饭；顺手把氧气放出来。只要地球上有这三样，这套「自己做饭」的本事就能一直用下去，所以植物活得满世界都是。",
        "第二层原因是抢：太阳在头顶，站得矮就被邻居的叶子盖住。同一片林子里，高一寸多晒一分光、多攒一分饭、多结几颗种子；一代代筛下来，能往上长的留下来。树就是这场「比高」比赛里长得最高的那一类——树干又硬又直，是为了把叶子举到别人上面去。不是谁规定的，是矮的那些慢慢被淘汰了。",
        "树还改写了整个世界，所以它才这么多：根抓住泥土，山坡上的雨就冲不走土；树冠挡太阳、挡风，底下凉；落叶和果子养活土里的虫和菌；树洞、树杈成了鸟和松鼠的家。远古的大森林还把大量碳埋进地下，成了今天挖出来的煤——所以说煤是「很久很久以前的树」。"
      ],
      "followUp": "那沙漠和高山顶上为什么没有树？",
      "source": "2026-11-13 桃子",
      "en": {
        "question": "Why are there trees in the world?",
        "oneLine": "A tree is not some separate kind of creature — it is simply a plant that grows very tall. Every plant makes its own food from sunlight, water and air, and since light comes from above, the shorter one gets shaded by its neighbours; so plants kept growing upward, and some of them became trees. And trees happen to do big jobs for the world: they release the oxygen we breathe, their roots hold the soil so rain cannot wash it away, and their holes and branches are home and food for birds and insects.",
        "points": [
          "The first reason there are trees is surprisingly plain: sunlight, water and air are free. Chlorophyll in the leaves uses sunlight as power to turn carbon dioxide and water into sugar — that is the tree's food — and oxygen comes out along the way. As long as Earth has those three things, this 'cook your own meal' trick keeps working, which is why plants live everywhere.",
          "The second reason is competition: the sun is overhead, so whoever stands lower is covered by a neighbour's leaves. In one patch of forest, a little taller means a little more light, a little more food, a few more seeds; generation after generation, the ones that could grow upward stayed. Trees are the tallest entrants in that 'who is taller' contest — a hard, straight trunk exists to lift leaves above everyone else. Nobody decreed it; the short ones were simply filtered out.",
          "Trees also rewrote the whole world, which is why there are so many: roots grip the soil so rain cannot wash a hillside away; canopies block sun and wind, so it is cooler underneath; fallen leaves and fruit feed the worms and fungi in the soil; holes and forks in trunks become homes for birds and squirrels. Ancient forests also buried enormous amounts of carbon underground, which became the coal we dig up today — so coal is 'trees from very, very long ago'."
        ],
        "followUp": "Then why are there no trees in deserts or on high mountain tops?",
        "figureAlt": "Three panels: the sun overhead, with grass, a shrub and a tree at different heights — whoever grows taller gets more light; leaves cook their own food from sunlight, water and air, making sugar and releasing oxygen; roots hold the soil so rain cannot wash it away, and a hole in the trunk becomes a bird's home. Bottom line: nobody arranged for trees — plants just raced for the sun and grew upward"
      },
      "time": "20:44:42"
    },
    {
      "id": "what-is-revolution",
      "date": "2026-11-10",
      "kid": "yumi",
      "age": 9,
      "question": "什么是革命？",
      "subject": "society",
      "secondary": "tech",
      "depth": 2,
      "figure": "assets/figures/what-is-revolution.svg",
      "figureEn": "assets/figures/en/what-is-revolution.svg",
      "figureAlt": "三行示意图：政治革命换掉的是「谁说了算」，从国王一个人定变成大家投票定；工业革命换掉的是「怎么做」，从手工一天一双鞋变成机器一天几百双；科学革命换掉的是「怎么想」，从书上说的算变成自己做实验算；底部一句：改革是在同一本书里改条款，革命是把整本书换掉",
      "oneLine": "革命不是换一个人，是换一整套规矩：很多人觉得老办法不对 → 提出新办法 → 老规矩不肯让路 → 用很大的力量把整本规矩换掉。有的换「谁说了算」，有的换「怎么做东西」，有的换「怎么想」。",
      "points": [
        "先分清「换人」和「换规矩」。一个皇帝下台、另一个上台，如果规矩还是那套（谁听话谁吃亏、谁有地谁说了算），那只是换人，历史上叫改朝换代。革命要动的是规矩本身：谁来决定、地和钱归谁、女孩能不能上学、干活的人能不能休息。所以革命过后，普通人的日常做法会真的变——不只是台上的人换了名字。",
        "为什么它常常不和平？因为规矩后面站着利益：老规矩让一部分人拿得多、一部分人拿得少；要改，拿得多的人不肯松手，想改的人只能攒很大的力量去推——投票、游行、罢工、打仗都是这股力量的几种形式。代价太大，所以人类社会更常用的是「改革」：还在同一本规矩里，一页一页改条款；革命是把整本换掉。区别不在「改得多少」，而在「改条款」还是「换书」。",
        "而且「革命」不只发生在打仗上。工业革命没有人喊口号，是蒸汽机、电和流水线把「怎么做东西」换掉了：手工一天做一双鞋，机器一天做几百双；于是农民进城、工厂出现、钟表开始管人的一天。科学革命换的是「怎么想」——从前是书上写的、老人说的算，后来变成做实验、量数据的人算。所以听到一个「XX 革命」，就问一句：它换掉的到底是「谁说了算」，还是「怎么做」，还是「怎么想」？"
      ],
      "followUp": "那为什么有的规矩，不用打仗也能换掉？",
      "source": "2026-11-10 玉米",
      "en": {
        "question": "What is a revolution?",
        "oneLine": "A revolution does not swap one person — it swaps a whole set of rules: many people think the old way is wrong, someone proposes a new way, the old rules refuse to give way, and it takes a huge force to replace the entire rulebook. Some change who decides, some change how things are made, and some change how we think.",
        "points": [
          "First tell 'changing the person' from 'changing the rules'. If one emperor falls and another takes the throne while the rules stay the same — those who obey lose out, those who own land decide — then only the person changed; historians call that a change of dynasty. A revolution goes after the rules themselves: who decides, who owns land and money, whether girls may go to school, whether workers may rest. That is why, after a revolution, ordinary daily life really changes — it is not just a new name on the throne.",
          "Why is it so often not peaceful? Because interests stand behind the rules: the old rules let some people take more and others less. To change them, the ones taking more will not let go, so the ones wanting change must gather a huge force to push — voting, marches, strikes and war are a few forms that force takes. The cost is enormous, which is why societies more often use reform: amending clauses page by page inside the same rulebook, whereas a revolution replaces the whole book. The difference is not 'big change versus small change', but 'amend clauses' versus 'replace the book'.",
          "And revolutions do not happen only in wartime. The Industrial Revolution had no slogans: steam engines, electricity and the assembly line changed how things are made — one pair of shoes a day by hand became hundreds a day by machine, so farmers moved to cities, factories appeared, and clocks began to rule the day. The Scientific Revolution changed how we think: what counted used to be what the book said and what the elders said; now what counts is what experiments and measurements show. So whenever you hear 'the X revolution', ask one question: does it change who decides, how things are made, or how we think?"
        ],
        "followUp": "Then why can some rules be replaced without going to war?",
        "figureAlt": "Three rows: a political revolution changes who decides — from a king deciding alone to everyone voting; an industrial revolution changes how things are made — from one pair of shoes a day by hand to hundreds a day by machine; a scientific revolution changes how we decide what is true — from what the book says to what your own experiment shows. Bottom line: reform edits clauses in the same book; revolution replaces the whole book"
      },
      "time": "07:54:17"
    },
    {
      "id": "why-east",
      "date": "2026-11-08",
      "kid": "yumi",
      "age": 9,
      "question": "为什么我们是东方？",
      "subject": "society",
      "secondary": "nature",
      "depth": 2,
      "figure": "assets/figures/why-east.svg",
      "figureAlt": "两格对比图：从欧洲看，太阳升起的东边是中国，所以叫东方；从美国看，中国隔着太平洋在它的西边——地方没动，方向反了",
      "oneLine": "「东方」不是地球自带的标签，是站在欧洲往东看划出来的：太阳升起的那边叫东。换个地方站，比如从美国看，中国就在西边了。",
      "points": [
        "最早是欧洲人这么叫的：太阳升起的方向叫「东」，太阳落下的方向叫「西」。所以「东方」＝欧洲东边的那些地方——中国、日本、印度都在里头。",
        "我们也接着用这个词：中国在亚洲的东部、太平洋的西岸，太阳从东边升起来，天亮得早。后来「东方」还多了一层意思：筷子、汉字、茶这样的文化圈。",
        "关键是它「相对」：同一个中国，从美国隔着太平洋看，就变成它的西边。地方一步没动，变的是看的人站在哪儿——所以先问「从哪儿看」，再谈东南西北。"
      ],
      "followUp": "那为什么地图上中国总画在右边？",
      "source": "2026-11-08 玉米",
      "time": "16:09:47",
      "en": {
        "question": "Why are we 'the East'?",
        "oneLine": "'The East' is not a label the Earth carries — it was drawn by looking east from Europe: the side where the sun rises. Stand somewhere else, say in the US, and China is to the west.",
        "points": [
          "Europeans coined it first: the direction of sunrise was called East, sunset West. So 'the East' meant the lands east of Europe — China, Japan and India included.",
          "We picked the term up too: China sits in the east of Asia, on the west shore of the Pacific, and the sun reaches us early. Later 'the East' also came to mean a cultural circle — chopsticks, characters, tea.",
          "The key is that it is relative: the same China, seen from the US across the Pacific, becomes its west. Nothing moved — only who is looking, and from where. So ask 'from where?' before saying east or west."
        ],
        "followUp": "Then why is China always drawn on the right of the map?",
        "figureAlt": "Two panels: seen from Europe, China lies to the east where the sun rises, so it is called the East; seen from the US across the Pacific, the same China is to the west — the place did not move, the direction flipped"
      },
      "figureEn": "assets/figures/en/why-east.svg"
    },
    {
      "id": "skewer-sticks",
      "date": "2026-11-07",
      "kid": "yumi",
      "question": "吃烧烤的时候为什么有些是一根签，有的有几根签？",
      "subject": "daily",
      "secondary": "society",
      "depth": 3,
      "figure": "assets/figures/skewer-sticks.svg",
      "figureAlt": "三格对比图：紧实成块的羊肉串用一根签就够；软而薄的韭菜、金针菇要两根签夹住才不会卷着打转；整根玉米、整只鸡翅又大又重，要两三根签分担重量才翻得动",
      "oneLine": "签子数不决定价钱——一根竹签才一两分钱；但它和价钱常常同向：越难串、越费人工的东西，既要多几根签，也往往卖得更贵。签数是「这串有多费事」的影子。",
      "points": [
        "先算签子自己的账：一根竹签批发也就一两分钱，一串插五根也才一毛。一串差十块钱，绝不会是签子贵出来的——签子只是把东西固定住的那根「轴」。",
        "一串卖多少钱，看的是食材本身多少钱、处理起来费不费人工、损耗多少、炭火调料多少。难串的东西（韭菜要理顺、金针菇要分朵、鸡翅要穿定型）人工贵、损耗也大；这几样恰好就是常要多根签的那些。",
        "所以两者确实有关系，但方向是「同一个原因推着两边走」，不是「签多所以贵」。反例就在同一张桌上：两签的烤韭菜两三块，比一签的羊肉串还便宜；一签的烤肠两块，比两签的鸡翅十块便宜得多。唯一签数直接等于价钱的情况，是按根计价的店——那时签数是尺子，不是成本。"
      ],
      "followUp": "那为什么费人工的东西，有时候反而卖得更便宜，比如韭菜？",
      "source": "2026-11-07 玉米",
      "en": {
        "question": "At a barbecue, why do some things need one stick and some need a few?",
        "oneLine": "The number of sticks does not set the price — a bamboo stick costs a cent or two. But the two usually move together: the harder a food is to skewer and the more labour it takes, the more sticks it gets and the more it tends to cost. Stick count is a shadow of how much work that skewer is.",
        "points": [
          "Do the stick maths first: a bamboo skewer costs one or two cents wholesale, so even five sticks is about ten cents. A ten-yuan gap between two skewers cannot come from sticks — a stick is only the axis that holds the food.",
          "What sets a skewer's price is the ingredient cost, how much labour the prep takes, how much is wasted, plus charcoal and seasoning. Hard-to-skewer items — chives to straighten, enoki to split into strands, wings to shape — cost more labour and lose more, and those are exactly the ones that get extra sticks.",
          "So the two really are related, but the arrow runs from one shared cause to both, not from sticks to price. Counter-examples sit on the same table: two-stick chives at two or three yuan are cheaper than a one-stick lamb skewer; a one-stick sausage at two yuan is far cheaper than a two-stick chicken wing at ten. The only case where stick count equals price is a shop that charges per stick — there the stick is the ruler, not the cost."
        ],
        "followUp": "Then why do some labour-heavy things still sell cheap, like chives?",
        "figureAlt": "Three panels: firm cubed lamb skewers need just one stick; soft, thin chives and enoki mushrooms need two sticks to clamp them so they do not curl and spin; a whole corn cob or whole chicken wing is big and heavy, needing two or three sticks to share the weight so it can be turned"
      },
      "figureEn": "assets/figures/en/skewer-sticks.svg",
      "age": 9,
      "time": "12:11:51"
    },
    {
      "id": "recycler",
      "date": "2026-11-07",
      "kid": "yumi",
      "question": "收废品的他怎么可以赚钱？",
      "subject": "society",
      "secondary": "math",
      "depth": 3,
      "figure": "assets/figures/recycler.svg",
      "figureAlt": "流程图：家里和小区里要扔的旧纸箱、空瓶子、旧家电，收废品的人按很低的价按斤收走，再按纸、塑料、金属分开，压成一大包，按吨卖给造纸厂、塑料厂、铝厂和钢厂；他赚的是收进价和卖出价之间的差价，靠的是把很多家的一点点攒成一大车",
      "oneLine": "他赚的是「收进来的价」和「卖出去的价」之间的差价：你嫌麻烦要扔的东西，到他手里就是工厂要的原料。",
      "points": [
        "纸箱、空瓶子、旧家电在你手里是要扔的垃圾，在收废品的人手里是原料。他按斤、用很低的价收走——这么便宜，是因为你只想把它们清出去。",
        "最值钱的一步是分开：纸归纸、塑料归塑料、铝归铝、铁归铁。混成一堆谁也不收；分开了，每一种都有工厂抢着要，价钱能差好几倍。这就是他的「加工」。",
        "攒够了他就压成一大包，按吨卖给造纸厂、塑料厂、铝厂和钢厂：废纸打成浆做新纸箱，废塑料熔成颗粒做桶和衣架，废铝回炉变铝锭。卖出的钱减去收进的钱，就是他的收入；一车越大、分得越干净，赚得越多。"
      ],
      "followUp": "那我们把旧纸箱直接扔了，为什么就不值钱了？",
      "source": "2026-11-07 玉米",
      "en": {
        "question": "How does the scrap collector make money?",
        "oneLine": "He earns the difference between the low price he pays and the price the factories pay him: what you want to throw away is raw material to him.",
        "points": [
          "To you, cardboard boxes, empty bottles and old appliances are rubbish to get rid of; to the scrap collector they are raw material. He buys them by weight at a very low price — so cheap because all you want is to clear them out.",
          "The valuable step is sorting: paper with paper, plastic with plastic, aluminium with aluminium, iron with iron. Piled together nobody wants them; sorted, each kind has a factory eager to buy, at prices several times higher. That sorting is his real 'processing'.",
          "When he has enough he bales it and sells it by the tonne to paper mills, plastics plants, aluminium smelters and steel works: waste paper is pulped into new boxes, waste plastic melted into pellets for buckets and coat hangers, aluminium remelted into ingots. What he sells for minus what he paid is his income — a bigger load and cleaner sorting means more money."
        ],
        "followUp": "Then why is the cardboard we throw away worth nothing?",
        "figureAlt": "A flow diagram: cardboard boxes, empty bottles and old appliances that a household or neighbourhood wants to throw away are bought by weight at a very low price by the scrap collector, who then sorts them into paper, plastic and metal, bales them into one big pack and sells them by the tonne to paper mills, plastics plants, aluminium smelters and steel works; he earns the gap between the buying price and the selling price by collecting many households' small piles into one big truckload"
      },
      "figureEn": "assets/figures/en/recycler.svg",
      "age": 9,
      "time": "11:05:16"
    },
    {
      "id": "human-origin",
      "date": "2026-11-06",
      "kid": "taozi",
      "age": 4,
      "question": "为什么以前没有人，现在有人了？",
      "subject": "nature",
      "secondary": "story",
      "depth": 3,
      "figure": "assets/figures/human-origin.svg",
      "figureAlt": "三段图解：很久以前地球上有植物、鱼和恐龙，还没有人；我们的祖先长得像猴子，慢慢学会站着走、用石头；现在的人会说话、用火、写字",
      "oneLine": "以前真的没有人。我们不是一下子冒出来的，是一代一代慢慢变来的，变了几百万年。",
      "points": [
        "地球先有植物、鱼和恐龙。很久很久以后，才出现我们的祖先——它们长得像猴子，会用手抓东西、会用石头。",
        "它们的孩子、孩子的孩子……每一代都变那么一点点：站得更直一点、脑袋更大一点、会用火、会说话。",
        "这么多「一点点」攒了几百万年，才变成现在的人。所以不是某一天突然冒出一个人，是慢慢来的。"
      ],
      "followUp": "那现在的猴子，为什么没有变成人？",
      "source": "2026-11-06 桃子",
      "time": "08:58:55",
      "en": {
        "question": "Why were there no people before, but now there are?",
        "oneLine": "There really were no people before. We did not pop up all at once — we changed bit by bit, over millions of years.",
        "points": [
          "First there were plants, fish and dinosaurs. Only much, much later came our ancestors: they looked like apes and could grip things with their hands and use stones.",
          "Their children, and their children's children… each generation changed a tiny bit: standing a little straighter, a bigger brain, using fire, talking.",
          "All those tiny changes piled up over millions of years and became the people we are now. So nobody appeared on some single day — it happened slowly."
        ],
        "followUp": "Then why don't today's apes turn into people?",
        "figureAlt": "Three panels: long ago the Earth had plants, fish and dinosaurs but no people; our ancestors looked like apes and slowly learned to stand up and use stones; people today talk, use fire and write"
      },
      "figureEn": "assets/figures/en/human-origin.svg"
    },
    {
      "id": "securities-firm",
      "date": "2026-11-05",
      "kid": "yumi",
      "age": 9,
      "question": "证券公司是做什么的？",
      "subject": "society",
      "secondary": "math",
      "depth": 3,
      "figure": "assets/figures/securities-firm.svg",
      "figureEn": "assets/figures/en/securities-firm.svg",
      "figureAlt": "流程图：投资者到证券公司开户下单，证券公司把单子送进交易所撮合，再把成交回报给投资者；上市公司通过交易所发股票换钱；证券公司赚的是佣金和各类服务费，不是投资者赚亏的钱",
      "oneLine": "证券公司是市场里的「中间柜台」：你不能直接进交易所买卖，得通过它开户、下单、把钱和股票托管好；另一边它还帮公司上市、发债。它赚的是服务费，不替你赌涨跌。",
      "points": [
        "第一件事是当你的柜台。交易所不是谁都能进的大卖场，只对会员开放——证券公司就是那个会员。你在它那儿开户，它替你验明身份、把钱转进来；你按一下「买入」，它把你的委托单送进交易所排队，跟别人的卖单对上，成交后再帮你把钱和股票各自记好账。这一整套叫「经纪业务」，它抽的费叫佣金。",
        "第二件事是当公司那边的帮手。一家公司想上市，得有人帮它把账整理清楚、写招股说明书、找投资人、定发行价，这些活儿也是证券公司干的（叫投行或承销）。公司发股票、发债拿到的钱进了公司口袋，证券公司收一笔服务费。所以同一家券商，左边柜台对着散户，右边会议室对着老板。",
        "它靠什么赚钱？佣金、代销基金和理财的手续费、融资融券的利息（借钱给你买、借股票给你卖），还有给公司做上市和发债的服务费，外加自己拿钱投资的自营业务。关键在于：它不保证你赚钱，也不从你的亏损里抽成——它赚的是「把事办成」的服务费，涨跌的风险是投资者自己承担的。这也是它和银行最大的不同：银行给你存款利息、替你把钱借出去，证券公司只帮你参与投资。"
      ],
      "followUp": "那为什么买股票的钱亏了，证券公司不用赔？",
      "source": "2026-11-05 玉米",
      "en": {
        "question": "What does a securities firm do?",
        "oneLine": "A securities firm — a broker — is the counter between you and the market: you cannot trade on the exchange directly, so you open an account with it, place orders through it, and it keeps your cash and shares straight. On the other side it helps companies list and issue bonds. It earns service fees; it does not gamble on prices for you.",
        "points": [
          "The first job is being your counter. The exchange is not a market anyone can walk into — it only admits members, and a securities firm is one of those members. You open an account there, it verifies who you are and takes in your money; when you tap “buy”, it sends your order to the exchange, where it queues up and gets matched against someone’s sell order, and afterwards it records the cash and the shares on both sides. This whole service is called brokerage, and the cut it takes is the commission.",
          "The second job is helping companies. A company that wants to list needs someone to tidy up its books, write the prospectus, find investors and set an issue price — that is also the securities firm’s work, called investment banking or underwriting. The money from shares and bonds goes into the company’s pocket, and the firm charges a service fee. So the same firm has a counter facing ordinary savers and a meeting room facing bosses.",
          "Where does the money come from? Commissions, fees for selling funds and wealth products, interest on margin lending (lending you cash to buy or shares to sell short), fees for taking companies public or issuing bonds, plus proprietary trading with its own capital. The key point: it does not promise you a profit and does not take a cut of your losses — it earns fees for getting things done, while the risk of prices going up or down stays with the investor. That is the biggest difference from a bank: a bank pays you deposit interest and lends your money out, while a broker only helps you take part in investing."
        ],
        "followUp": "Then why doesn't the securities firm have to pay me back when my shares lose money?",
        "figureAlt": "A flow diagram: an investor opens an account and places orders with a securities firm, which sends the order to the exchange to be matched and reports the fill back; a listed company issues shares for cash through the exchange; the firm earns commissions and service fees, not a share of the investor's gains or losses"
      },
      "time": "08:15:26"
    },
    {
      "id": "traffic-lines",
      "date": "2026-11-05",
      "kid": "yumi",
      "age": 9,
      "question": "地上的交通线，白的和黄的有什么区别？",
      "subject": "society",
      "secondary": "daily",
      "depth": 3,
      "figure": "assets/figures/traffic-lines.svg",
      "figureEn": "assets/figures/en/traffic-lines.svg",
      "figureAlt": "俯视一条双向道路：白虚线分开同方向的车道、可以变道，白实线不能变；中间的双黄实线隔开对向车道，两边都不许跨；黄虚线才准借道超车，路边黄实线表示不能停车",
      "oneLine": "两种线是两套命令：白线管同一个方向的车怎么排——虚线可以变道、实线不行；黄线管对面来的车别越界——中间的黄线、路边的黄线都是在说「不许」。",
      "points": [
        "白线的任务只有一件：让朝同一个方向走的车排好队。车道中间画成白虚线，意思是「我可以让开，你可以借我的位置换道」；画成白实线，意思是「现在谁都别动，不能换道」。斑马线、路口前的停止线、路口中间那块斜纹的导流区，也都是白色的——它们管的是「这个方向的车该走哪儿、该停在哪儿」。",
        "黄线的任务正相反：它不是排队，是把人分开。两条车道相对着开，中间那道黄线就是一堵画在地上的墙。双黄实线谁都不能跨；一条实一条虚，只有靠虚线那一边的车可以借道超车；路边的黄实线表示「这一段不许停车」。所以看到一条线，可以先问一句：它是在安排同一队人排队（白），还是在拦住对面来的人（黄）？",
        "为什么偏偏选白色和黄色？因为这是给夜里看的问题：车灯一照，湿路面上白线和黄线反光最亮、对比最清楚，有色觉障碍的人也能分开。而且只要两种颜色就够用——一种是「同一方向内部的事」，一种是「两个方向之间的事」，规则不需要第三种颜色。顺带一句：各国规矩有差别，美国的中线也是黄色、边线白色，欧洲则大量用白色，去别的地方开车得先看当地怎么定。"
      ],
      "followUp": "那为什么路口的斑马线要画成一条一条横的，而不是刷一整块白？",
      "source": "2026-11-05 玉米",
      "en": {
        "question": "What is the difference between the white and yellow lines on the road?",
        "oneLine": "Two colours, two sets of orders: white lines organise cars going the same way — dashed means you may change lanes, solid means you may not. Yellow lines keep traffic coming the other way out — the yellow line down the middle and the yellow line by the kerb both mean “do not”.",
        "points": [
          "White lines do exactly one job: they keep cars heading the same direction in order. Painted dashed, it means “I will make room, you may borrow my spot to change lanes”; painted solid, it means “nobody moves now — no lane change”. Zebra crossings, the stop line before a junction, and the hatched chevron area in the middle of an intersection are all white too — they say where cars going that way may drive and where they must stop.",
          "Yellow lines do the opposite job: they do not queue people, they separate them. Where two lanes face each other, the yellow line between them is a wall painted on the ground. Nobody may cross a double solid yellow; where one is solid and one dashed, only the side facing the dashed line may cross to overtake; a solid yellow line along the kerb means “no parking on this stretch”. So whenever you see a line, ask first: is it queueing one direction (white), or blocking the traffic coming the other way (yellow)?",
          "Why white and yellow in particular? Because this is a problem for the eyes at night: under headlights on wet asphalt, white and yellow reflect brightest and contrast most clearly, and people with colour-vision deficiency can still tell them apart. Two colours are also enough — one for “things inside a single direction”, one for “things between two directions” — the rules need no third colour. One aside: countries differ. In the United States the centre line is yellow and edge lines are white; in Europe white is used almost everywhere, so before driving abroad, check the local rules."
        ],
        "followUp": "Then why is a zebra crossing painted as separate stripes instead of one solid white block?",
        "figureAlt": "A top-down view of a two-way road: a dashed white line separates lanes going the same way and may be crossed, a solid white line may not; a double solid yellow line down the middle separates opposite directions and neither side may cross it; only a dashed yellow line allows overtaking, and a solid yellow line by the kerb means no parking"
      },
      "time": "07:59:31"
    },
    {
      "id": "lightning",
      "date": "2026-11-03",
      "kid": "yumi",
      "age": 9,
      "question": "闪电是怎么来的？云里面的水有关系吗？",
      "subject": "nature",
      "secondary": "tech",
      "depth": 3,
      "figure": "assets/figures/lightning.svg",
      "figureEn": "assets/figures/en/lightning.svg",
      "figureAlt": "三段图解：云里的小冰晶和小水珠互相碰撞，把电荷撞开，正电飘到云顶、负电留在云底；电荷越攒越多，中间隔着的空气像一堵墙，撑不住被一下子打穿；电顺着这条路冲到地面，通道被烧得极亮就是闪电，被烤热的空气猛地膨胀炸开就是雷",
      "oneLine": "有关系，但不是水变成电：云里的小冰晶和小水珠撞来撞去，把电荷撞开——正电上了云顶、负电留在云底，整块云就成了电池；电攒够了，把空气打穿、一路冲到地面，那就是闪电。",
      "points": [
        "云里的水有关系，但它不是「变成电」，是「帮忙把电分开」。云里全是小水珠和小冰晶，被上升的气流托着不停乱撞，撞的时候像摩擦毛衣一样，把电子从一个撞到另一个身上。轻的正电被气流带到云顶，重的负电留在云底，整块云就变成一节充好电的电池。",
        "分开的电荷越攒越多，云底和地面之间的电压差就越大。中间隔着的东西是空气，空气平时不导电，像一堵墙。墙撑到某个程度就守不住了，被一下子打穿，中间裂开一条能通电的路——这个过程叫「击穿」，一条细细的先导从云里朝地面探下来。",
        "路一通，云和地面之间的巨大电压差就把电荷一股脑送过去，通道被烧到两三万度，亮得晃眼，那就是闪电。通道里的空气被瞬间烤热，猛地膨胀，把周围的空气推开——那声炸响就是雷。所以先看到亮、后听到响：光一秒跑三十万公里，声音一秒才三公里多。下次打雷可以自己数：看见闪电就开始数秒，听到雷声停下，每 3 秒大约就是 1 公里远。"
      ],
      "followUp": "那为什么雷声总是「轰隆隆」拖很久，而不是短短一声？",
      "en": {
        "question": "How does lightning happen? Does the water in the cloud have anything to do with it?",
        "oneLine": "Yes, but the water does not turn into electricity — it helps split it. Tiny ice crystals and droplets bumping into each other inside a cloud knock electric charge apart, positive up to the top and negative down to the base, so the cloud becomes a charged battery; when enough charge builds up it punches through the air and races to the ground, and that is lightning.",
        "points": [
          "The water in the cloud matters, but it is not turned into electricity — it helps separate it. A cloud is full of tiny droplets and ice crystals, held up by rising air and constantly colliding. Each collision works like rubbing a sweater: electrons get knocked from one particle onto another. The light positive charge is carried up to the cloud top, the heavy negative charge stays near the base, and the whole cloud becomes a charged battery.",
          "The more charge that piles up, the bigger the voltage difference between the cloud base and the ground. What sits in between is air, and air does not normally conduct — it is like a wall. Past a certain point the wall gives way and gets punched through, cracking open a path that current can flow along. That is called breakdown, and a thin leader reaches down from the cloud toward the ground.",
          "Once the path is open, the huge voltage difference drives the charge down in one go. The channel is heated to tens of thousands of degrees and blazes — that is the flash we see. The air inside it is suddenly roasted and expands violently, shoving the surrounding air outward — that bang is thunder. That is why you see the flash first and hear the bang later: light covers 300,000 km in a second, sound only about 3 km. Next time it thunders, count the seconds from flash to bang — every 3 seconds is roughly 1 km of distance."
        ],
        "followUp": "Then why does thunder roll on and on instead of giving one short crack?",
        "figureAlt": "Three panels: tiny ice crystals and droplets bumping in a cloud prise charge apart, positive rising to the cloud top and negative staying at the bottom; when the charge piles up, the air between acts like a wall and gets punched through; the current races to the ground and the burned channel is the flash, while the suddenly heated air exploding outward is the thunder"
      },
      "source": "2026-11-03 玉米",
      "time": "21:51:00"
    },
    {
      "id": "photo-pink",
      "date": "2026-11-02",
      "kid": "yumi",
      "age": 9,
      "question": "照片久了之后，照射阳光为什么会转成粉色？",
      "subject": "nature",
      "secondary": "tech",
      "depth": 3,
      "figure": "assets/figures/photo-pink.svg",
      "figureEn": "assets/figures/en/photo-pink.svg",
      "figureAlt": "三段图解：老照片是青、品红、黄三种染料叠出来的；青色最怕太阳的紫外光和热，被一点点打散；青色退场后蓝少了，红显得多，照片就泛粉",
      "en": {
        "question": "Why do photos turn pink after a long time in the sun?",
        "oneLine": "Colour photos are printed with three dyes — cyan, magenta and yellow — and cyan is the one that fears sunlight most. When the sun breaks the cyan apart, the blue goes away, red stands out, and the photo drifts pink.",
        "points": [
          "An old colour photo is not a painting. It is made of three dyes laid on the paper: cyan (blue-green), magenta and yellow. Only all three together look like the right colour.",
          "The three dyes do not age at the same speed. Cyan is the most fragile: ultraviolet light and heat slowly break its molecules apart. Each sunny day takes away a little more, and after decades the cyan simply leaves. That is the whole trick — nothing was added, something was lost.",
          "With less blue the same red and yellow look much stronger, and the picture slides toward pink. The proof is easy: leave one photo in a drawer and hang another by the window for a few months, and the two will no longer match. Old photos want dark, dry, and away from glass that lets the sun in."
        ],
        "followUp": "Then why do old black-and-white photos go yellow-brown instead of pink?",
        "figureAlt": "Three panels: old photos are built from cyan, magenta and yellow dyes; cyan fears sunlight and heat most, and is slowly broken apart; once the cyan is gone there is too little blue, red looks strong, and the photo turns pink"
      },
      "oneLine": "彩色照片是用青、品红、黄三种染料印出来的，其中「青色」最怕太阳——紫外光和热把它一点点打散；蓝色没了，红就显得多，照片就泛粉。",
      "points": [
        "老彩色照片不是画上去的，是三种染料摊在纸上：青（蓝绿）、品红、黄。三种叠在一起，颜色才正常；少一种，颜色就偏。",
        "三种染料老得不一样快。青色最脆，阳光里的紫外线和热会一点点把它的分子打散。晒一天少一点，几十年下来青色干脆退场——不是多了什么，是少了一样。",
        "蓝色少了，剩下的红和黄就显得特别多，整张照片慢慢滑向粉色。这个能验证：同一张照片，一张放抽屉、一张贴窗边几个月，颜色就对不上了。所以老照片要避光、干燥、别贴着玻璃晒。"
      ],
      "followUp": "那黑白老照片为什么是发黄变褐色，不是发粉？",
      "source": "2026-11-02 玉米",
      "time": "07:38:07"
    },
    {
      "id": "mirror-flip",
      "date": "2026-10-31",
      "kid": "yumi",
      "age": 9,
      "question": "为什么镜子里面是反起来的？",
      "subject": "nature",
      "secondary": "math",
      "depth": 3,
      "figure": "assets/figures/mirror-flip.svg",
      "figureEn": "assets/figures/en/mirror-flip.svg",
      "figureAlt": "三段图解：光撞到镜子像球撞墙一样原路弹回；左右两个手的光直去直回，左手还在左边；把镜子平放在地上，左右没变、上下却反了",
      "en": {
        "question": "Why is everything in a mirror backwards?",
        "oneLine": "A mirror flips front and back, not left and right: it sends back exactly the side that faces it. It feels like left and right are swapped because your brain reads the person in the mirror as someone who turned around to face you — and someone facing you has their right hand on your left.",
        "points": [
          "Behind the glass there is a coat of metal. Light does not pass through the way it does through a window; it bounces straight back like a ball off a wall. So what you see in a mirror is always the side facing the mirror — the direction that gets swapped is front and back.",
          "Left and right are not swapped at all. Light from your left hand goes straight there and straight back and lands on the left again; raise your right hand and the mirror's hand is on your right too. The mirror is like a sheet of clear paper that only turns facing the mirror into lit by the mirror.",
          "So why does it feel wrong? Because your brain has a default translation: a face looking straight at you is read as a person who turned round, and a person facing you has their right hand on your left, so the brain translates the whole picture into swapped left and right. The proof is blunt: lay the mirror flat on the floor and left and right stay put while up and down flip — a mirror only flips the direction it faces."
        ],
        "followUp": "Then why do clocks in a mirror run backwards, and letters look reversed?",
        "figureAlt": "Three panels: light bounces off a mirror like a ball off a wall; light from both hands goes straight there and back, so the left hand stays on the left; laid flat on the floor the mirror keeps left and right but flips up and down"
      },
      "oneLine": "镜子只翻「前后」，不翻「左右」：它把正对着它的那一面原样送回来。你觉得左右反了，是因为大脑把镜子里的人当成「转过身来的人」——而转过身的人，右手正好在你左边。",
      "points": [
        "镜子背面涂了一层金属，光照上去不像照进窗户那样穿过去，而是像球撞墙一样直线弹回来。所以你在镜子里看到的，永远是「正对着镜子的那一面」——被换掉的是「前和后」这一个方向。",
        "左右其实一点没换。你的左手的光直着过去、直着回来，落点还在左边；举右手，镜子里那只手也确实在你右手这边。镜面就像一张透明的纸，只把「朝着镜子」变成「被镜子照着」。",
        "那为什么看着别扭？因为大脑有一套默认翻译：看到一张脸正对着自己，就当成「一个人转过身来了」；转过身的人右手在你左边，于是整个画面就被大脑「翻译」成左右反了。证据很硬：把镜子平放在地上照，左右照旧，上下反而颠倒了——镜子只会翻它正对着的那一个方向。"
      ],
      "followUp": "那为什么镜子里的钟表是逆着走的，字也是反的？",
      "source": "2026-10-31 玉米",
      "time": "13:07:04"
    },
    {
      "id": "why-money",
      "date": "2026-10-30",
      "kid": "taozi",
      "age": 4,
      "question": "为什么出去买东西要给钱？",
      "subject": "society",
      "secondary": "daily",
      "depth": 2,
      "figure": "assets/figures/money-why.svg",
      "figureEn": "assets/figures/en/money-why.svg",
      "figureAlt": "三段图解：最早是拿东西换东西，谁都麻烦；后来大家约定一张票，谁拿着都能用；你拿走东西留一张票，老板再拿票去换他要的东西",
      "en": {
        "question": "Why do we have to pay money when we buy things?",
        "oneLine": "Money is a ticket everyone agrees on: you take someone's thing and leave a ticket behind, and the shopkeeper takes the ticket and trades it for what he needs.",
        "points": [
          "Long ago there was no money: people swapped things, one chicken for a bag of rice. The trouble was that the person who wanted rice did not always happen to have a chicken.",
          "So people agreed on a kind of ticket that anyone would accept — for rice, for vegetables, for toys. That ticket everyone trusts is money.",
          "Paying is not handing in homework, and it is not a present for the shopkeeper. It is leaving a mark: I took this, and I left something of the same value. Money cannot be eaten or played with; it is just the ticket that holds your place in the queue for things."
        ],
        "followUp": "So who makes money? And who decides how much a ticket can buy?",
        "figureAlt": "Three panels: at first people swapped things and it was awkward for everyone; then everyone agreed on a ticket anybody would accept; you take the goods and leave a ticket, and the shopkeeper trades the ticket for what he needs"
      },
      "oneLine": "钱是一张大家都认的「票」：你拿走别人的东西，就留一张票；老板拿着票，再去换他自己需要的东西。",
      "points": [
        "很早以前没有钱，是拿东西换东西：一只鸡换一袋米。麻烦的是——想要米的人，不一定正好有一只鸡。",
        "所以大家约定了一种「票」，谁拿着都能用，可以换米、换菜、换玩具。这张大家都肯认的票，就是钱。",
        "买东西付钱，不是「交作业」，也不是给老板的礼物，是留下一个记号：我拿走了这个，留下了等价的东西。钱自己不能吃也不能玩，它只是替东西排队的那张票。"
      ],
      "followUp": "那钱是谁做的？谁说了算，一张票能换多少？",
      "source": "2026-10-30 桃子",
      "time": "18:29:59",
      "timeSource": "capture"
    },
    {
      "id": "why-cloud-float",
      "date": "2026-10-30",
      "kid": "yumi",
      "age": 9,
      "question": "为什么云可以飘起来，人却不行？",
      "subject": "nature",
      "secondary": "math",
      "depth": 3,
      "figure": "assets/figures/cloud-float.svg",
      "figureEn": "assets/figures/en/cloud-float.svg",
      "figureAlt": "三段图解：云是无数极小的水珠，一点点上升的风就托得住；人是一整块大东西，风托不动；人想飞要靠机翼推空气或靠比空气轻的热气球",
      "en": {
        "question": "Why can clouds float but people can't?",
        "oneLine": "A cloud is not a ball of cotton; it is countless tiny water droplets. When something tiny falls, the air resistance is huge compared with its weight, so even a gentle updraught pushes it back — a person is too big and heavy, and the same breeze cannot hold them.",
        "points": [
          "A droplet in a cloud is a fraction of a hair's width. Falling on its own it drops only a few millimetres a second, slower than a speck of dust. A little rising warm air nudges it back where it was — so the cloud we see floating is really falling extremely slowly.",
          "Swap in a person of a few dozen kilos and the same breeze is basically nothing. To fly, a person has two options: push air down with wings and the air pushes you up (birds and planes), or get inside something lighter than air (a hot-air balloon). You do not get lighter — you change how you use the air.",
          "The real trick is spreading out: the same weight broken into tiny pieces with a wide face to the wind can be held up, while one lump cannot. That is why flour drifts in the sunshine for ages, but a lump of dough dropped straight down lands at once."
        ],
        "followUp": "So when it rains, is that the cloud finally unable to hold on, falling down?",
        "figureAlt": "Three panels: a cloud is countless tiny droplets a gentle updraught can hold; a person is one big lump the wind cannot lift; to fly you need wings that push air, or a balloon lighter than air"
      },
      "oneLine": "云不是一块棉花，是无数极小的水珠——小东西往下掉时，空气的阻力相对它的重量特别大，一点点上升的风就把它托回去了；人太大太重，同样的风托不动。",
      "points": [
        "一朵云里的水珠只有头发丝的几分之一宽，单独一颗往下掉，每秒才落几毫米，比一片灰尘还慢。上升的暖空气轻轻一顶，它就回到原处——所以我们看到的是「飘着」的云，其实是掉得极慢。",
        "换成几十公斤的人，同样这阵风基本等于没有。人想飞只有两条路：用翅膀或机翼把空气往下推，空气就反过来把你往上顶（鸟和飞机）；或者钻到比空气轻的东西里（热气球）。不是人变轻了，是换了种用法。",
        "真正的关键是「摊得开」：同样重量，分成很小的份、迎风的面积却很大，风就托得住；团成一大块，风就托不住。所以面粉在阳光里能飘很久，一块面团扔下去直接就落地。"
      ],
      "followUp": "那下雨的时候，是不是云终于托不住、掉下来了？",
      "source": "2026-10-30 玉米",
      "time": "08:01:12",
      "timeSource": "capture"
    },
    {
      "id": "why-sleep",
      "date": "2026-10-29",
      "kid": "yumi",
      "age": 9,
      "question": "人为什么会困，要睡觉？",
      "subject": "life",
      "secondary": "nature",
      "depth": 3,
      "figure": "assets/figures/sleep.svg",
      "figureEn": "assets/figures/en/sleep.svg",
      "figureAlt": "三段图解：醒着的时候腺苷越攒越多；睡着后脑脊液把它冲走；同时把白天的记忆从临时本抄进长期本",
      "en": {
        "question": "Why do people get sleepy and need to sleep?",
        "oneLine": "Sleepiness is a used-too-long signal: while you are awake your brain cells keep making a waste called adenosine, and the more it builds up the sleepier you get. Once you are asleep the brain washes it away with cerebrospinal fluid and copies what you learned into long-term memory.",
        "points": [
          "Every waking minute, working brain cells leave a little adenosine behind, like dust in a room — the more you use it, the more there is. When enough has piled up, the brain sends a time-to-rest signal: that is sleepiness.",
          "Once you are asleep, cerebrospinal fluid flows through the brain like water and carries the waste away; at the same time the brain copies what you learned today from a scratch pad into a long-term book — that step is called memory consolidation.",
          "Coffee and tea do not clear the waste, they only block the sleepy signal while the debt stays. So the time you borrow by staying up late comes back the next day as forgetting things and reacting slowly."
        ],
        "followUp": "Why is it sometimes harder to fall asleep when you are really tired?",
        "figureAlt": "Three panels: adenosine builds up while you are awake; while you sleep, fluid washes it away; and the day's memories are copied from the scratch pad into the long-term book"
      },
      "oneLine": "困是「用了太久的信号」：醒着的时候脑细胞一直在产生一种叫腺苷的废物，攒得越多你越困；睡着后大脑一边用脑脊液把它冲走，一边把白天学到的东西抄进长期记忆。",
      "points": [
        "你醒着的每一分钟，脑细胞干活都会留下一点「腺苷」，它像房间里的灰，越用越多；攒到一定量，大脑就发出「该休息了」的信号——这就是困。",
        "睡着以后，脑脊液会像水一样冲过脑子，把攒下的废物带走；同时大脑把白天学到的东西从「临时本」抄到「长期本」，这一步叫记忆固化。",
        "咖啡和茶不是把废物清掉了，只是把「困」的信号挡住，账还欠着；所以熬夜省下的时间，第二天会以「记不住、反应慢」的形式还回来。"
      ],
      "followUp": "为什么有时候越累反而越睡不着？",
      "source": "2026-10-29 玉米",
      "time": "22:16:40",
      "timeSource": "capture"
    },
    {
      "id": "why-scold",
      "date": "2026-10-29",
      "kid": "taozi",
      "age": 4,
      "question": "为什么小朋友做错事，大人要批评？",
      "subject": "society",
      "depth": 2,
      "figure": "assets/figures/why-scold.svg",
      "figureEn": "assets/figures/en/why-scold.svg",
      "figureAlt": "三段图解：打翻水是做错的那件事；大人着急是因为怕你受伤；批评的是这件事，喜欢你这件事没变",
      "en": {
        "question": "Why do grown-ups tell kids off when they do something wrong?",
        "oneLine": "Grown-ups are telling off the thing that went wrong, not you as a person — they are afraid you will get hurt, or someone else will, and when they are worried their voice gets a bit loud.",
        "points": [
          "Some mistakes can hurt you (touching boiling water, running down the stairs), and some can hurt others (pushing, grabbing toys). Grown-ups get worried because they care and they are scared, not because they do not like you.",
          "When grown-ups are worried they often only say 'no' and forget to say why. You can ask: Why can't I? Once you know, you know what to do next time.",
          "It is a telling-off about one thing, not about a person. Fix it and that thing is over; being told off never means I am a naughty kid."
        ],
        "followUp": "Then when grown-ups do something wrong, who tells them off?",
        "figureAlt": "Three panels: spilling the water is the thing that went wrong; grown-ups get worried because they are afraid you will be hurt; the telling-off is about the thing, and liking you has not changed"
      },
      "oneLine": "大人批评的是「做错的那件事」，不是你这个人——他们怕你受伤、怕别人受伤，一着急声音就大了一点。",
      "points": [
        "有些错会伤到你自己（摸开水、跑下楼），有些会伤到别人（推人、抢玩具）。大人着急，是因为心疼和害怕，不是不喜欢你。",
        "大人着急的时候常常只说「不行」，忘了说为什么。你可以问一句：「为什么不可以？」问清楚了，才知道下次怎么做。",
        "批评的是一件事，不是一个人。改了，这件事就过去了；「被批评」从来不等于「我不乖」。"
      ],
      "followUp": "那大人做错事的时候，谁来批评大人呢？",
      "source": "2026-10-29 桃子",
      "time": "21:27:16",
      "timeSource": "capture"
    },
    {
      "id": "moon-follow",
      "date": "2026-10-28",
      "kid": "taozi",
      "age": 4,
      "question": "为什么我们走，月亮也跟着我们走？",
      "subject": "nature",
      "secondary": "math",
      "depth": 2,
      "figure": "assets/figures/moon-follow.svg",
      "figureEn": "assets/figures/en/moon-follow.svg",
      "figureAlt": "三段图解：你往前走几步，近处的树很快退到身后；月亮离得太远，方向几乎不变，所以看上去像在跟着你",
      "en": {
        "question": "Why does the moon follow us when we walk?",
        "oneLine": "The moon is not following you; it is just very far away. Your few steps are too small for it to notice, while everything around you slides backwards — put side by side, it looks as if the moon is chasing you.",
        "points": [
          "Nearby trees, houses and streetlights are close: after a few steps they jump from in front of you to behind you, which is very obvious.",
          "The moon is very far away; the few dozen metres you walk around the block are almost too small to measure up there, so its direction barely changes.",
          "The things beside you keep sliding backwards while the moon stays in the same direction, so it feels as if it is walking along with you."
        ],
        "followUp": "If you ride a fast train, does the moon still follow? Why is that?",
        "figureAlt": "Three panels: walk a few steps and nearby trees slide behind you; the moon is so far that its direction hardly changes, so it looks like it is following"
      },
      "oneLine": "月亮没有跟着你走，它只是离得太远：你走的几步对它来说小得看不见，而你身边的东西一路往后退，一对比就成了「它在追我」。",
      "points": [
        "近处的树、房子、路灯离你近，你走几步，它们就从前面跑到身后，变化特别明显。",
        "月亮离我们非常远，你在小区里走的那几十米，在它那儿小得几乎量不出来，方向基本没变。",
        "身边的东西一直在往后跑，只有月亮一直待在同一个方向，看上去就像它在陪着你走。"
      ],
      "followUp": "坐火车飞快地往前跑，月亮还会跟着吗？为什么会这样？",
      "source": "2026-10-28 桃子",
      "time": "09:17:20",
      "timeSource": "capture"
    },
    {
      "id": "calculator-how",
      "date": "2026-10-28",
      "kid": "yumi",
      "age": 9,
      "question": "小学生用的计算器是怎么工作的？",
      "subject": "tech",
      "secondary": "math",
      "depth": 3,
      "figure": "assets/figures/calculator.svg",
      "figureEn": "assets/figures/en/calculator.svg",
      "figureAlt": "按下一个键就接通一根线，芯片照程序算，屏幕用七根小横条显示结果",
      "en": {
        "question": "How does the calculator pupils use actually work?",
        "oneLine": "A calculator does not think: pressing a key just connects one wire, a chip runs a program written in advance, and the answer lights up on the screen.",
        "points": [
          "Under the keys is a grid of lines. Pressing a key connects one row to one column, and the chip knows which key it was.",
          "The chip holds a set of programs written long ago; 'add two numbers' is just one of them. It also has to remember the numbers you typed.",
          "Each digit on the screen is made of seven little bars; whichever bars light up make that digit — so when a calculator breaks, it is often one bar that stopped lighting."
        ],
        "followUp": "Is the calculator in a phone the same? What extra step does it do?",
        "figureAlt": "Press a key and a wire connects; a chip runs its program; the screen shows the answer with seven small bars"
      },
      "oneLine": "计算器不会思考：你按的每个键只是接通了一根线，芯片照提前写好的程序算完，再把结果亮在屏幕上。",
      "points": [
        "键盘底下像一张格子网，按下一个键，就是让那一行和那一列接通一下，芯片就知道你按的是谁。",
        "芯片里存着一套早就写好的程序，「两个数相加」只是其中一条；它还负责记住你输进去的数。",
        "屏幕上的每个数字由七根小横条拼成，亮哪几根就是哪个数——所以计算器坏了，常常是其中一段不亮了。"
      ],
      "followUp": "手机里的计算器也是这样吗？它还要多做哪一步？",
      "source": "2026-10-28 玉米"
    },
    {
      "id": "pangu-axe",
      "date": "2026-10-27",
      "kid": "yumi",
      "age": 9,
      "question": "盘古开天辟地时候有一把斧子，这个斧子是从哪来的？",
      "subject": "story",
      "secondary": "nature",
      "depth": 2,
      "figure": "assets/figures/pangu-axe.svg",
      "figureEn": "assets/figures/en/pangu-axe.svg",
      "figureAlt": "三层时间线：三国的盘古只用身体撑开天地，明代的书写他执斧执凿，今天的动画照着画",
      "en": {
        "question": "When Pangu split heaven and earth, he had an axe. Where did that axe come from?",
        "oneLine": "That axe was not Pangu's — a Ming-dynasty storyteller gave it to him. In the oldest myth he only used his body to hold heaven and earth apart.",
        "points": [
          "The earliest record is Xu Zheng's third-century account: the world was like an egg with Pangu inside, and he grew ten feet a day while heaven rose ten feet and earth thickened ten feet — he was holding them apart.",
          "Only in a Ming-dynasty retelling does he first hold a chisel in one hand and an axe in the other, to chop or chisel it open: a story needs a chopping motion you can see.",
          "Later cartoons and picture books copied that, and the axe became Pangu's fixed prop while the chisel was forgotten — so the axe comes from a Ming storyteller's hands."
        ],
        "followUp": "Then who gave him the chisel? And where did Nuwa's five-coloured stone come from? (Myths love explaining where the world came from, and rarely explain where their own props came from.)",
        "figureAlt": "A timeline in three layers: Pangu in the third-century story only holds the sky with his body; the Ming book gives him an axe and a chisel; today's cartoons copy that"
      },
      "oneLine": "那把斧子不是盘古的，是明朝说书人给他配的——最早的神话里他只靠身体把天地撑开。",
      "points": [
        "最早的记载是三国吴人徐整的《三五历纪》：天地混沌如鸡子，盘古生在其中，每天长一丈，天日高一丈、地日厚一丈——天地是被他「撑」开的。",
        "到明代的《开辟衍绎》，才第一次写他「左手执凿，右手持斧」，或斧劈或以凿开：故事需要一个看得见的「劈」的动作。",
        "后来动画、绘本照着画，斧子成了盘古的「标配」，凿子反倒被忘掉——所以斧子的出处在明代说书人手里。"
      ],
      "followUp": "那凿子又是谁给的？再往下问：女娲补天的五色石哪来的？（神话很会解释世界怎么来，却很少解释自己的道具哪来。）",
      "source": "2026-10-27 玉米"
    },
    {
      "id": "candy-tooth",
      "date": "2026-10-26",
      "kid": "yumi",
      "age": 9,
      "question": "为什么吃糖牙齿要烂？",
      "subject": "life",
      "secondary": "nature",
      "depth": 2,
      "figure": "assets/figures/candy-tooth.svg",
      "figureEn": "assets/figures/en/candy-tooth.svg",
      "figureAlt": "牙齿的盔甲被酸泡出小洞，洞深了碰到牙神经",
      "en": {
        "question": "Why does eating sweets rot your teeth?",
        "oneLine": "What rots teeth is not the sugar itself but the acid that sugar feeds: the bacteria in your mouth eat sugar and spit out acid, and the acid soaks little holes into the tooth's armour, deeper and deeper.",
        "points": [
          "A tooth wears a very hard coat called enamel, like armour — hard enough to grind bone, but afraid of acid.",
          "Sugar sticks to the teeth, and the mouth bacteria eat it and give off acid. Sugar is not the villain directly; it is delivering dinner to the bacteria.",
          "The acid pulls calcium out little by little (that is called demineralisation): first a chalky spot, then a small hole; when the hole reaches the nerve, it hurts."
        ],
        "followUp": "Why is eating several sweets slowly through the day worse than eating them all at once? (The bacteria are served a meal every time and the acid baths add up; brushing with fluoride can rebuild the armour.)",
        "figureAlt": "Acid soaks a hole into the tooth's armour; deep enough, it reaches the nerve"
      },
      "oneLine": "真正烂牙的不是糖，是糖养出来的「酸」：嘴里的细菌吃糖、吐酸，酸把牙齿的盔甲泡出小洞，洞越来越深。",
      "points": [
        "牙齿外面包着一层很硬的牙釉质，像盔甲；硬到能磨碎骨头，但它怕酸。",
        "糖分黏在牙上，嘴里的细菌吃了就吐酸。糖不是直接坏事，它相当于给细菌送饭。",
        "酸把钙一点一点抽走（脱矿），先出一个白黄斑，再变成小洞；洞深到牙神经，就会疼。"
      ],
      "followUp": "为什么「一天慢慢吃好几颗」比「一次吃完」更糟？（细菌每隔一阵就开一次饭，酸泡的时间是累出来的；刷牙 + 含氟能把盔甲补回来。）",
      "source": "2026-10-26 玉米"
    },
    {
      "id": "laputa-robot",
      "date": "2026-10-25",
      "kid": "taozi",
      "age": 4,
      "question": "天空之城里的机器人为什么死了？",
      "subject": "story",
      "secondary": "life",
      "depth": 2,
      "figure": "assets/figures/laputa-robot.svg",
      "figureEn": "assets/figures/en/laputa-robot.svg",
      "figureAlt": "花园机器人、它的鸟窝，和拉普达城里的发光石头",
      "en": {
        "question": "Why did the robot in Castle in the Sky die?",
        "oneLine": "It did not die from bleeding — it ran out of power. Its strength came from Laputa itself, and when the city fell and the army shot it apart, it could not move any more.",
        "points": [
          "The robots of Laputa were built by an ancient people to do work. This one looked after the garden and guarded a bird's nest, and it was very gentle.",
          "It did not eat or sleep. Its power came from the whole city — the glowing stone and the roots of the great tree.",
          "In the film the army breaks it with cannon fire; then the city falls, it has no power left, and it stops there, still."
        ],
        "followUp": "So did it die? (It will not grow or eat — it is more like it stopped. But the chicks in the nest it guarded are still there.)",
        "figureAlt": "The garden robot, the nest it guarded, and the glowing stone under Laputa"
      },
      "oneLine": "它不是流血死的，是「没劲了」：它的力气来自拉普达城，城塌了、它又被军队打坏，就再也不动了。",
      "points": [
        "拉普达的机器人是古代人做来干活的，这一个在花园里照顾花草、护着鸟窝，特别温柔。",
        "它不吃饭、不睡觉，力气来自整座城（那颗会发光的石头和巨树的根）。",
        "电影里军队用大炮把它打坏；最后城塌了，它就没有力气了，停在那里不动。"
      ],
      "followUp": "那它算不算「死」？（它不会长大、不会吃饭，更像是「停下来了」——但它护过的鸟窝里，小鸟还在。）",
      "source": "2026-10-25 桃子（看《天空之城》）"
    },
    {
      "id": "mosquito-itch",
      "date": "2026-10-12",
      "kid": "yumi",
      "age": 9,
      "question": "蚊子咬了之后，为什么会痒？",
      "subject": "life",
      "secondary": "nature",
      "depth": 2,
      "figure": "assets/figures/mosquito.svg",
      "figureEn": "assets/figures/en/mosquito.svg",
      "figureAlt": "蚊子在皮肤上吸血吐口水，身体的卫士释放组胺，让皮肤起包、让神经觉得痒",
      "en": {
        "question": "Why does a mosquito bite itch?",
        "oneLine": "It is not the bite that itches — your own little guards are fighting: they release something called histamine, which puffs up the skin and makes nerves feel itchy.",
        "points": [
          "Before a mosquito drinks, it spits a little saliva so the blood will not clot and block its straw.",
          "Your body treats that saliva as an enemy, sends immune cells to deal with it, and those release histamine on the way.",
          "Histamine widens the blood vessels there (so it swells into a bump) and tickles the nerves (so it itches). The more you scratch, the more it releases — which is why scratching makes it worse."
        ],
        "followUp": "Why do some kids swell up more after a bite? And why does something cold feel good? (Chill it and the nerves are harder to trigger.)",
        "figureAlt": "A mosquito drinks and spits saliva; the body's guards release histamine; the skin puffs up and the nerves feel itchy"
      },
      "oneLine": "不是蚊子咬得痒，是你自己的「小卫士」在打架：它们放出一种叫组胺的东西，让皮肤起包、让神经觉得痒。",
      "points": [
        "蚊子吸血前会先吐一点口水，防止血凝固堵住它的吸管。",
        "身体把这个口水当成敌人，派免疫细胞来处理，顺手放出「组胺」。",
        "组胺让那里的血管变宽（鼓成包），又刺激神经（发痒）。你越抓，它放得越多，所以越抓越痒。"
      ],
      "followUp": "为什么有的小朋友被咬后肿得更大？涂点凉凉的为什么舒服些？（冰一冰，神经就不那么容易被「点着」。）",
      "source": "2026-10-12 玉米"
    },
    {
      "id": "orange-pill",
      "date": "2026-10-12",
      "kid": "taozi",
      "age": 4,
      "question": "早上吃的那个橘红色的是什么？",
      "subject": "life",
      "secondary": "daily",
      "depth": 1,
      "figure": "assets/figures/fishoil.svg",
      "figureEn": "assets/figures/en/fishoil.svg",
      "figureAlt": "一颗橘红色的小胶囊，里面是给大脑和眼睛用的 DHA",
      "en": {
        "question": "What was that orange thing I ate this morning?",
        "oneLine": "That was a little orange-red fish-oil capsule. The DHA inside is a building block for the brain and the eyes.",
        "points": [
          "It is not a sweet, it is a supplement — one capsule a day is enough.",
          "DHA comes from deep-sea fish; the capsule feels soft and looks shiny.",
          "A growing brain and eyes need a little of that material, but eating well matters more than taking capsules."
        ],
        "followUp": "Why is it orange-red? (One, so it is easy to recognise. Two, fish oil is sensitive to light, so the colour and the shell both protect it.)",
        "figureAlt": "A little orange-red capsule holding DHA for the brain and eyes"
      },
      "oneLine": "那是鱼油 DHA 的小胶囊，橙红色的；里面的 DHA 是大脑和眼睛的「建筑材料」。",
      "points": [
        "它不是糖，是营养补充，一次吃一颗就够。",
        "DHA 来自深海鱼，摸起来软软的、亮亮的。",
        "大脑和眼睛要长好，需要一点这样的材料；但好好吃饭比吃胶囊更重要。"
      ],
      "followUp": "为什么它是橙红色的？（一是好认，二是鱼油怕光怕坏，颜色和外壳都在保护它。）",
      "source": "2026-10-12 桃子"
    },
    {
      "id": "what-is-plugin",
      "date": "2026-10-11",
      "kid": "yumi",
      "age": 9,
      "question": "什么是插件？是不是像电脑的 U 盘一样？",
      "subject": "tech",
      "depth": 1,
      "figure": "assets/figures/plugin.svg",
      "figureEn": "assets/figures/en/plugin.svg",
      "figureAlt": "U 盘装的是东西，插件像插头，插上就多一种本领",
      "en": {
        "question": "What is a plugin? Is it like a USB stick?",
        "oneLine": "A plugin is like an extra skill socket you plug into a program: plug it in and the program learns a new skill, without replacing the whole program.",
        "points": [
          "A USB stick carries things — photos, files. A plugin carries a skill.",
          "It plugs into a program that already exists. Add an ad blocker to a browser and the browser gains the skill of blocking ads.",
          "When you no longer need it, unplug it. The original program is still there — it just loses that one skill."
        ],
        "followUp": "Can plugins make a computer slow? (They use a bit of memory, and too many will drag it down — like stuffing too much into a school bag.)",
        "figureAlt": "A USB stick carries stuff; a plugin is a socket that adds a skill"
      },
      "oneLine": "插件像给软件多插一个「本领插头」：插上去就多会一样本事，不用换掉整个软件。",
      "points": [
        "U 盘装的是「东西」（照片、文件）；插件装的是「本领」。",
        "它插在一个已经有的软件身上。比如浏览器装了挡广告插件，就多了挡广告的本领。",
        "不用了拔掉就行，原来的软件还在，只是少了那一样本领。"
      ],
      "followUp": "那插件会不会让电脑变慢？（会占一点内存，装太多会拖慢——和书包塞太多东西一个道理。）",
      "source": "2026-10-11 玉米"
    },
    {
      "id": "copy-image-wps",
      "date": "2026-10-10",
      "kid": "yumi",
      "age": 9,
      "question": "电脑上怎么把图片复制到 WPS 里面？",
      "subject": "tech",
      "depth": 3,
      "figure": "assets/figures/copy-paste.svg",
      "figureEn": "assets/figures/en/copy-paste.svg",
      "figureAlt": "三步：找到图片、按 Ctrl+C 复制、到 WPS 按 Ctrl+V 粘贴",
      "en": {
        "question": "How do I copy a picture into WPS on the computer?",
        "oneLine": "Three steps: find the picture, press Ctrl+C to copy, then press Ctrl+V in WPS to paste.",
        "points": [
          "If the picture is in a folder: click it once to select it, then press Ctrl+C.",
          "If the picture is on a web page: right-click on it and choose Copy Image.",
          "Click where you want it in WPS and press Ctrl+V. On a phone it is long-press to copy and long-press to paste."
        ],
        "followUp": "Ctrl+X is cut: it moves the thing, and the original spot is empty. You can also drag a picture file straight onto the WPS window.",
        "figureAlt": "Three steps: find the picture, press Ctrl+C, then press Ctrl+V in WPS"
      },
      "oneLine": "三步：找到图片 → 按 Ctrl+C 复制 → 在 WPS 里按 Ctrl+V 粘贴。",
      "points": [
        "图片在文件夹里：点一下选中它，按 Ctrl+C。",
        "图片在网页上：在图片上点右键，选「复制图片」。",
        "到 WPS 里点一下要放的位置，按 Ctrl+V。手机上对应的是长按「复制」和长按「粘贴」。"
      ],
      "followUp": "Ctrl+X 是「剪切」：搬走，原来那份没了。另外，把图片文件直接拖进 WPS 窗口也行。",
      "source": "2026-10-10 玉米"
    },
    {
      "id": "canteen-dumpling",
      "date": "2026-10-07",
      "kid": "yumi",
      "age": 9,
      "question": "为什么学校食堂不做圆子和水饺？",
      "subject": "society",
      "secondary": "daily",
      "depth": 2,
      "figure": "assets/figures/canteen.svg",
      "figureEn": "assets/figures/en/canteen.svg",
      "figureAlt": "左边一个个包饺子很慢，右边一大锅菜很快",
      "en": {
        "question": "Why doesn't the school canteen make rice balls and dumplings?",
        "oneLine": "Because it has to feed hundreds of pupils at once: rice balls and dumplings have to be wrapped one by one, which is far too slow, while a big pot of food can be made all at once.",
        "points": [
          "Little time: the lunch break is only a few dozen minutes, and hundreds of kids are in line.",
          "Few hands: wrapping a whole meal of dumplings takes several people half a morning, and then you have to boil pot after pot.",
          "Safety and cost: one big pot is easier to cook through and keep hot, and the same money buys more nutrition."
        ],
        "followUp": "Then why does the family wrap dumplings at New Year? (Fewer people, more time — and everyone likes sitting round together to make them.)",
        "figureAlt": "Left: wrapping dumplings one by one is slow. Right: one big pot is quick."
      },
      "oneLine": "因为要一次喂饱几百个人：圆子和水饺只能一个一个包，太慢；大锅菜能一次做很多。",
      "points": [
        "时间短：午饭只有几十分钟，几百人排队。",
        "人手少：包一顿水饺要好几个人忙一上午，包完还得煮好几锅。",
        "安全和成本：一大锅菜更容易保证熟透、够热，同样的钱也能买到更多营养。"
      ],
      "followUp": "那为什么过年家里就要包饺子？（人少、有闲、还图个一家人围在一起的热闹。）",
      "source": "2026-10-07 玉米"
    },
    {
      "id": "crab-gender",
      "date": "2026-10-06",
      "kid": "yumi",
      "age": 9,
      "question": "螃蟹怎么分公母？",
      "subject": "nature",
      "secondary": "life",
      "depth": 1,
      "figure": "assets/figures/crab.svg",
      "figureEn": "assets/figures/en/crab.svg",
      "figureAlt": "两只螃蟹翻过来的肚子：母蟹是圆脐，公蟹是尖脐",
      "en": {
        "question": "How can you tell a boy crab from a girl crab?",
        "oneLine": "Turn the crab over and look at its belly: a round flap means a female, a pointed one means a male.",
        "points": [
          "Under a crab's belly there is a flap that can open — it is called the apron, and it is where the crab tucks its tail away.",
          "A mother crab has to carry a whole bellyful of eggs, so her apron is wide and round, like a little apron.",
          "A male crab's apron is narrow and pointed, like a small triangle."
        ],
        "followUp": "Then why are mother crabs often more expensive at the market? (Because of the orange roe — those are her eggs before she lays them, and they are only full for one season.)",
        "figureAlt": "Two crabs flipped over: a round apron for the female, a pointed apron for the male"
      },
      "oneLine": "把螃蟹翻过来看肚子：圆肚子（圆脐）是母蟹，尖肚子（尖脐）是公蟹。",
      "points": [
        "螃蟹肚子下面有一片能翻开的「盖子」，叫蟹脐，那是它藏尾巴的地方。",
        "母蟹要抱着一肚子卵宝宝，所以脐又圆又宽，像个小围裙。",
        "公蟹的脐是尖的、窄的，像个小三角。"
      ],
      "followUp": "那为什么菜市场的母蟹常常更贵？（因为有蟹黄——那是它抱卵前的卵巢，一年里只有一阵子最满。）",
      "source": "2026-10-06 玉米"
    },
    {
      "id": "insurance-profit",
      "date": "2026-10-06",
      "kid": "yumi",
      "age": 9,
      "question": "保险公司赔保险，怎么还能赚钱？",
      "subject": "society",
      "secondary": "math",
      "depth": 3,
      "figure": "assets/figures/insurance.svg",
      "figureEn": "assets/figures/en/insurance.svg",
      "figureAlt": "很多人往一个大池子里投硬币，少数人从池子里领钱",
      "en": {
        "question": "If an insurance company has to pay out, how does it still make money?",
        "oneLine": "Many people each pay a little, and together it becomes one big pool. Only a few people ever need a payout; what is left pays the costs, and the rest is profit.",
        "points": [
          "Ten thousand people pay 100 yuan each, and the pool holds a million.",
          "In one year, maybe only a few dozen of them ever come to claim.",
          "The rest has to pay salaries, rent and taxes, and a big chunk is kept for next year's payouts. If payouts cost more than the money coming in, the company loses — that is why they measure so carefully."
        ],
        "followUp": "Then why does each person pay a different price for car insurance? (Different drivers, different cars, different chances of a crash — that is what they call different risk.)",
        "figureAlt": "Many people dropping coins into one big pool, and a few people taking money out"
      },
      "oneLine": "很多人各交一点点钱，攒成一个大池子；真正出事要赔的只是少数人，剩下的钱付成本，剩下才是赚的。",
      "points": [
        "一万个人各交 100 元，池子里就有 100 万元。",
        "这一年真正出事来领钱的，也许只有几十个人。",
        "剩下的钱要付工资、房租、税，还要留一大笔准备着下一年赔；赔得比收得多，保险公司就会亏。所以他们要算得很准。"
      ],
      "followUp": "为什么每个人的车险价钱不一样？（开车的人不一样、车不一样，出事的可能就不一样，这叫「风险不同」。）",
      "source": "2026-10-06 玉米"
    },
    {
      "id": "eighty-toys",
      "date": "2026-10-06",
      "kid": "yumi",
      "age": 9,
      "question": "你们小时候有什么玩的？",
      "subject": "daily",
      "secondary": "society",
      "depth": 1,
      "figure": "assets/figures/toys.svg",
      "figureEn": "assets/figures/en/toys.svg",
      "figureAlt": "铁环、毽子、沙包三样老玩具，和一块平板电脑",
      "en": {
        "question": "What did you play with when you were little?",
        "oneLine": "No phones, no tablets — everything was hands-on and outdoors: iron hoops, shuttlecocks, beanbags, skipping ropes, marbles and picture cards.",
        "points": [
          "Toys were cheap, and many we made ourselves: Mum sewed the beanbag out of cloth, and the shuttlecock was a coin with a few chicken feathers.",
          "Our playmates were every kid on the street — one shout and a whole team showed up.",
          "We came home only when it got dark, and grown-ups called you in from the balcony by shouting."
        ],
        "followUp": "So why are there so few photos from back then? (One roll of film took only 36 pictures, and you still had to pay to get them developed.)",
        "figureAlt": "Three old toys — an iron hoop, a shuttlecock, a beanbag — next to a tablet"
      },
      "oneLine": "没有手机和平板，玩的东西都是「动手做 + 出门跑」：铁环、毽子、沙包、跳皮筋、弹珠、拍画片。",
      "points": [
        "玩具多半很便宜，有的是自己做的：沙包是妈妈用布缝的，毽子用铜钱和鸡毛扎。",
        "玩伴就是整条街的小孩，喊一嗓子就凑齐一队。",
        "天黑才回家，大人靠嗓门在楼下喊吃饭。"
      ],
      "followUp": "那为什么那时候拍的照片特别少？（一卷胶卷只能拍 36 张，还要花钱洗出来。）",
      "source": "2026-10-06 玉米"
    }
  ]
};
