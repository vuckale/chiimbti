const compatibilityData = (() => {
  // Each line of copy is [English, Japanese].
  const profiles = {
    INTJ: {
      overview: ['An INTJ often starts with a picture of how things could work, then works backward to find the steps that would make it possible.', 'INTJは、理想の仕組みを思い描き、そこから逆算して実現までの手順を考えるタイプです。'],
      weakness: ['May spend so long refining a plan alone that others have little chance to shape it.', '一人で計画を練るうちに、周りが意見を出す機会を逃してしまうことがあります。'],
      motif: ['Compass', 'コンパス'],
      strength: ['Thinks a few steps ahead and makes room for what matters most.', '少し先を見通して、大事なことに時間を取ってくれます。'],
      voice: ['Usually brings a considered answer and explains the reasoning behind it.', '考えを整理してから、理由と一緒に答えを伝えることが多いタイプです。'],
      need: ['Room to think privately and a partner or friend who takes long-term intentions seriously.', '一人で考える時間と、先のことまで真剣に考えてくれる相手。'],
    },
    INTP: {
      overview: ['An INTP might take apart a perfectly good explanation just to see whether it holds up in an unusual case.', 'INTPは、納得できる説明でも、珍しい例に当てはまるか気になって一から考え直すことがあります。'],
      weakness: ['One more interesting question can keep a nearly finished project on the desk for weeks.', '次々に疑問が浮かび、あと少しで完成する作業が何週間も止まることがあります。'],
      motif: ['Puzzle Box', 'パズル箱'],
      strength: ['Finds an unexpected third option when a disagreement seems stuck.', '意見が行き詰まったとき、意外な第三の選択肢を見つけます。'],
      voice: ['Asks precise questions and may revise a thought halfway through explaining it.', '細かく質問し、説明する途中で自分の考えを組み直すこともあります。'],
      need: ['Time to untangle a thought and permission to say “I’m still figuring it out.”', '考えをほどく時間と、「まだ考え中」と言っても大丈夫な安心感。'],
    },
    ENTJ: {
      overview: ['An ENTJ tends to see a goal and quickly figure out which decisions, people and resources could bring it within reach.', 'ENTJは、目標が見えると、必要な判断や人手、道具を素早く見極めます。'],
      weakness: ['Can mistake a quiet pause for agreement and move ahead too quickly.', '沈黙を同意と受け取って、先を急ぎすぎることがあります。'],
      match: ['Rakko earns trust through skill and takes the lead when others need direction. That combination of competence and authority fits the Commander.', 'ラッコは実力で信頼を集め、仲間が迷うときには先頭に立ちます。実力と統率力を兼ね備えた姿が指揮官タイプに重なります。'],
      motif: ['Trail Map', '冒険地図'],
      strength: ['Turns a shared ambition into a first step that actually happens.', '二人で話した目標に向けて、実際に最初の一歩を踏み出せます。'],
      voice: ['Likes to name the decision, hear objections, and agree on who does what.', '決めることをはっきりさせ、反対意見を聞き、分担まで決めるのが得意です。'],
      need: ['A say in shared decisions and appreciation for the effort behind taking the lead.', '二人の決め事に意見を言えることと、率先して動いた努力に気づいてもらうこと。'],
    },
    ENTP: {
      overview: ['An ENTP enjoys testing an idea in conversation. A good objection can be the most exciting part of the discussion.', 'ENTPは会話の中でアイデアを試すのが好きです。鋭い反論が出ると、ますます話が面白くなります。'],
      weakness: ['May keep a debate going after the other person has stopped enjoying it.', '相手が疲れていても、議論を続けてしまうことがあります。'],
      match: ['Momonga can switch tactics in an instant. That knack for finding a new angle gives the Debater a mischievous face.', 'モモンガは瞬時に作戦を切り替えます。別の切り口を見つける機転に、討論者らしい遊び心が表れています。'],
      motif: ['Firecracker', '小さな花火'],
      strength: ['Uses playful questions to make a familiar routine feel fresh again.', '遊び心のある質問で、いつもの習慣に新鮮さを取り戻してくれます。'],
      voice: ['Thinks aloud in possibilities and may try on an argument just to see where it goes.', '可能性を声に出しながら考え、どう展開するか知りたくて別の立場から話すこともあります。'],
      need: ['Playful back-and-forth and an honest signal when teasing has hit a sore spot.', '冗談を交わせることと、からかいがつらかったときに率直に教えてもらえること。'],
    },
    INFJ: {
      overview: ['An INFJ often connects small changes in someone’s mood with a longer story about what matters to them.', 'INFJは、相手のちょっとした気分の変化を、その人がずっと大切にしてきたことと結びつけて考えます。'],
      weakness: ['May grow attached to an interpretation before asking whether it feels right to the other person.', '本人に確かめる前に、自分の解釈を信じ込むことがあります。'],
      match: ['Furuhonya looks past rough edges and values a deeper bond. That patient curiosity about another person fits the Advocate.', '古本屋は相手の欠点も受け止め、深いつながりを大事にします。じっくり相手を理解しようとする姿が提唱者に重なります。'],
      motif: ['Paper Lantern', '紙のランタン'],
      strength: ['Notices the worry beneath a casual comment and makes time to check in.', '何気ない一言に隠れた不安を感じ取り、そっと話を聞く時間を作ります。'],
      voice: ['Opens up in a quiet one-on-one conversation and often connects feelings to a bigger pattern.', '静かな一対一の場で本音を話しやすく、気持ちをそれまでの出来事と結びつけて考えます。'],
      need: ['Private, unhurried conversations and follow-through after something vulnerable is shared.', '二人きりでゆっくり話せることと、打ち明けたことを後からも気にかけてもらえること。'],
    },
    INFP: {
      overview: ['An INFP often weighs a choice by asking whether it feels true to a deeply held value, even when nobody else will see the decision.', 'INFPは、誰にも見られていない場面でも、自分の大切な価値観に合うかどうかで選択を考えます。'],
      weakness: ['May put off a necessary conversation for fear of hurting someone.', '相手を傷つけたくなくて、必要な話を先延ばしにすることがあります。'],
      match: ['Chiikawa can feel afraid and still step forward for a loved one. That quiet courage captures how strongly a Mediator can act on personal values.', 'ちいかわは怖くても、大事な相手のためなら一歩踏み出せます。その静かな勇気に、信念を行動に移す仲介者らしさが見えます。'],
      motif: ['Pocket Letter', 'ポケットの手紙'],
      strength: ['Remembers the small, personal details that make a gesture feel meant just for someone.', '相手の小さな好みを覚えていて、その人だけに向けた心遣いができます。'],
      voice: ['Often finds the right words in a message or story after having time to reflect.', '少し考える時間があると、メッセージやたとえ話でぴったりの言葉を見つけやすいタイプです。'],
      need: ['Gentle honesty and space to say when a choice conflicts with a personal value.', '優しく率直に話してもらい、自分が大事にしていることと合わないときにそう伝えられること。'],
    },
    ENFJ: {
      overview: ['An ENFJ often spots what someone could grow into and finds a way to give them a chance to try.', 'ENFJは人の可能性に気づき、その人が挑戦できる機会を作るのが得意です。'],
      weakness: ['May take responsibility for everyone’s mood and forget to ask for support.', 'みんなの気分を背負い込み、自分が助けを求めるのを忘れがちです。'],
      match: ['Hachiware’s encouragement helps friends find their nerve. This is the Protagonist side of Hachiware’s optimism.', 'ハチワレの励ましは、仲間が勇気を出すきっかけになります。前向きな言葉で人を動かすところが主人公タイプに似ています。'],
      motif: ['Sunbeam', 'ひだまり'],
      strength: ['Makes it easier to say something difficult by inviting both people into the conversation.', '二人とも話せるように声をかけ、言いづらいことも切り出しやすくしてくれます。'],
      voice: ['Checks how everyone is feeling and likes to talk through what would make things better.', 'お互いの気持ちを確かめ、どうすれば関係が良くなるかを話し合うのが好きです。'],
      need: ['Someone who checks in first sometimes and asks what they want before they start helping.', 'ときには先に声をかけてもらい、世話を焼く前に自分の希望を聞いてもらえること。'],
    },
    ENFP: {
      overview: ['An ENFP can hear a chance remark and imagine half a dozen places it might lead. Sharing those possibilities is part of the fun.', 'ENFPは何気ない一言からいくつもの展開を思いつきます。その可能性を誰かと語るのも楽しみの一つです。'],
      weakness: ['Can say yes to more exciting ideas than a week will hold.', '面白そうな誘いを次々に引き受け、予定がいっぱいになることがあります。'],
      match: ['Hachiware meets the unfamiliar with curiosity and brings friends along. The Campaigner match comes from that infectious sense of possibility.', 'ハチワレは初めてのことに興味を持ち、友達も誘います。可能性を感じてわくわくする気持ちが周りにも伝わるところが運動家らしさです。'],
      motif: ['Kite', '凧'],
      strength: ['Spots the spark in a passing idea and turns it into a little shared adventure.', '何気なく出たアイデアを拾い、二人で楽しめる小さな冒険に変えてくれます。'],
      voice: ['Makes connections out loud and may bounce between stories before getting to the point.', '話しながら発想をつなぎ、結論にたどり着くまでに話があちこちに飛ぶこともあります。'],
      need: ['A warm response to new ideas and clarity about which ones are real commitments.', '新しい発想を温かく受け止めてもらい、どれが実際の約束なのかも分かること。'],
    },
    ISTJ: {
      overview: ['An ISTJ looks for what worked last time and keeps track of the details that made it work.', 'ISTJは、以前うまくいった方法を振り返り、成功につながった細かな手順を覚えています。'],
      weakness: ['May stick with a familiar routine after the reason for it has changed.', '状況が変わっても、慣れた手順にこだわることがあります。'],
      match: ['Rakko’s skill reflects discipline and steady practice. The Logistician match highlights the work behind that reliability.', 'ラッコの実力を支えているのは、規律と日々の積み重ねです。頼もしさの裏にある地道な努力が管理者に重なります。'],
      motif: ['Pocket Watch', '懐中時計'],
      strength: ['Remembers what was promised and quietly makes sure it gets done.', '約束を覚えていて、きちんと果たせるように静かに動きます。'],
      voice: ['Prefers specific examples, dates and a clear account of what happened.', '具体例や日時を挙げて、起きたことを順に話すほうが伝えやすいタイプです。'],
      need: ['Reliable follow-through and recognition for the small tasks that keep things running.', '約束を守ってもらうことと、日々を支える細かな働きに気づいてもらうこと。'],
    },
    ISFJ: {
      overview: ['An ISFJ often remembers the small routines that help someone feel safe and keeps them going through a change.', 'ISFJは、相手が安心できる小さな習慣を覚えていて、環境が変わっても大切にします。'],
      weakness: ['Can quietly take on extra work until it becomes hard to say how tired they are.', '黙って仕事を引き受けるうちに、疲れたと言い出しにくくなることがあります。'],
      match: ['Shisa treats commitments with care and keeps showing up for others. That blend of consideration and persistence fits the Defender.', 'シーサーは約束を大切にし、周りのためにコツコツ動きます。思いやりと粘り強さが擁護者にぴったりです。'],
      motif: ['Teacup', 'ティーカップ'],
      strength: ['Remembers what makes someone comfortable and offers help before being asked.', '相手が安心できるものを覚えていて、頼まれる前にそっと手を貸します。'],
      voice: ['Shows care through practical offers and may bring up their own concern softly.', '具体的な手助けで思いやりを示し、自分の悩みは控えめに打ち明けることがあります。'],
      need: ['Care returned in tangible ways and reassurance that asking for help is welcome.', '行動で気遣いを返してもらい、遠慮せず助けを頼めること。'],
    },
    ESTJ: {
      overview: ['An ESTJ tends to turn a vague goal into a schedule with clear roles and a way to tell when the job is done.', 'ESTJは、曖昧な目標を、役割や完了の目安がはっきりした予定に落とし込みます。'],
      weakness: ['May insist on a proven method before hearing why a different one could work.', '別のやり方の良さを聞く前に、実績のある方法を押し通すことがあります。'],
      motif: ['Recipe Book', 'レシピ帳'],
      strength: ['Makes shared responsibilities visible before one person ends up carrying everything.', 'どちらか一人が抱え込む前に、二人でやることと分担をはっきりさせます。'],
      voice: ['Says what needs doing plainly and usually prefers to set the next step before leaving a conversation.', '必要なことを率直に伝え、話を終える前に次にやることまで決めたいタイプです。'],
      need: ['Clear expectations and a fair division of the practical work.', '互いに何を期待しているかが明確で、実際の作業も公平に分け合えること。'],
    },
    ESFJ: {
      overview: ['An ESFJ pays attention to the rhythms of a group, from who usually makes plans to who has gone a little quiet.', 'ESFJは、いつも予定を立てる人や最近少し静かな人など、グループの様子によく気づきます。'],
      weakness: ['Can take a declined invitation personally even when the timing was simply wrong.', '都合が合わなかっただけでも、誘いを断られると自分のせいだと感じることがあります。'],
      match: ['Hachiware makes friendship tangible through generosity and shared time. The Consul match focuses on how those gestures bring friends together.', 'ハチワレは気前の良さや一緒に過ごす時間で友情を示します。そうした行動で仲間をつなぐ姿が領事に重なります。'],
      motif: ['Snack Basket', 'おやつかご'],
      strength: ['Builds a sense of belonging through invitations, familiar rituals and remembered occasions.', '声をかけたり、いつもの習慣や記念日を大切にしたりして、居場所を作ります。'],
      voice: ['Uses everyday check-ins to stay close and tends to ask how a choice will affect everyone.', '日々の声かけで距離を縮め、決め事がみんなにどう影響するかをよく気にかけます。'],
      need: ['Clear signs that an invitation or act of care was noticed and valued.', '誘ってくれたことや心遣いに気づき、うれしかったと伝えてもらえること。'],
    },
    ISTP: {
      overview: ['An ISTP learns by trying a small adjustment, watching what changes and using that feedback to decide what to do next.', 'ISTPは少し手を加えて変化を観察し、その結果を次の一手に生かしながら学びます。'],
      weakness: ['May fix a problem in silence and leave others wondering what happened.', '黙々と問題を解決するため、周りには経緯が伝わらないことがあります。'],
      match: ['Kurimanju observes quietly and handles practical matters independently. That calm, hands-on approach fits the Virtuoso.', 'くりまんじゅうは静かに観察し、身近なことを自分の手でこなします。落ち着いて実践するところが巨匠らしい一面です。'],
      motif: ['Toolbox', '工具箱'],
      strength: ['Stays calm when a plan breaks down and finds a practical workaround.', '予定どおりにいかなくても落ち着いて、その場で役立つ代案を探せます。'],
      voice: ['Keeps things concrete and often talks more freely while doing something side by side.', '具体的に話すほうが得意で、隣で何かをしながらだと自然に話せることがあります。'],
      need: ['Freedom to handle things in their own way and some company without the pressure to talk.', '自分なりのやり方を任せてもらい、無理に会話を続けなくても一緒にいられること。'],
    },
    ISFP: {
      overview: ['An ISFP often expresses a personal value through a concrete choice, like making a space feel welcoming to a particular friend.', 'ISFPは、友達がくつろげる場所を作るなど、具体的な行動で自分の大切な思いを表します。'],
      weakness: ['May hope a gesture says enough and leave an important feeling unspoken.', '行動で伝わると思って、大切な気持ちを言葉にしそびれることがあります。'],
      match: ['Chiikawa’s feelings show in small, immediate reactions. The Adventurer match highlights that openness and tenderness in the moment.', 'ちいかわの気持ちはその場の小さな反応に表れます。素直な表現と優しさが冒険家に重なります。'],
      motif: ['Paintbrush', '絵筆'],
      strength: ['Creates closeness through little sensory details, like picking the right song or the best seat.', 'ぴったりの曲や心地よい席を選ぶなど、ささやかな工夫で距離を縮めます。'],
      voice: ['May show a feeling through a gesture or a song before putting it into words.', '気持ちを言葉にする前に、しぐさや選んだ曲で伝えることがあります。'],
      need: ['Time to find their own words and respect for tastes that feel personal.', '自分の言葉を見つける時間と、大切な好みを尊重してもらえること。'],
    },
    ESTP: {
      overview: ['An ESTP reads a situation quickly and often finds out what works by jumping in and adapting along the way.', 'ESTPは状況を素早く読み、まず飛び込んで、動きながらうまくいく方法を探します。'],
      weakness: ['May act before checking whether everyone is comfortable with the risk.', '周りがどこまでリスクを受け入れられるか、確かめる前に行動することがあります。'],
      match: ['Usagi dives into the unexpected and improvises with whatever is nearby. That mix of nerve and quick thinking fits the Entrepreneur.', 'うさぎは予想外のことにも飛び込み、手近なもので工夫します。度胸と機転を兼ね備えた姿が起業家にぴったりです。'],
      motif: ['Roller Skate', 'ローラースケート'],
      strength: ['Finds something fun to do right away when the day stalls.', '何をしようか迷う日でも、その場で楽しめることを見つけてくれます。'],
      voice: ['Prefers a clear, in-the-moment conversation and may demonstrate an idea instead of explaining it.', 'その場で要点を話し、説明するより実際にやって見せることがあります。'],
      need: ['Room to act on impulse sometimes and a direct heads-up when something needs more care.', 'ときには思いつきで動ける余地と、もう少し気遣いが必要なときに直接伝えてもらえること。'],
    },
    ESFP: {
      overview: ['An ESFP picks up on the energy in a room and can change it with a story, a joke or a spontaneous invitation.', 'ESFPは場の空気を感じ取り、話や冗談、ふとした誘いで雰囲気を変えることができます。'],
      weakness: ['May try to cheer someone up when they still need time to feel sad.', '相手がまだ悲しむ時間を必要としているときに、元気づけようと急ぐことがあります。'],
      match: ['Momonga loves an audience and reacts to it in real time. That expressive flair is the strongest link to the Entertainer.', 'モモンガは注目を浴びるのが好きで、相手の反応にすぐ応えます。その豊かな表現力がエンターテイナーに重なります。'],
      motif: ['Disco Ball', 'ミラーボール'],
      strength: ['Brings a celebration to ordinary moments and notices who is sitting out the fun.', '何でもない日を楽しくしつつ、輪に入れていない人にも気づきます。'],
      voice: ['Uses real stories, expression and humour, and responds best to a conversation that feels present.', '体験談や表情、ユーモアで気持ちを伝え、目の前の話に耳を傾けてもらうと話が弾みます。'],
      need: ['Shared moments that feel fully present and warmth when a joke gives way to something serious.', '目の前の時間を一緒に楽しめて、冗談から真剣な話に変わったら温かく受け止めてもらえること。'],
    },
  };

  // Keys are sorted pairs of the existing MBTI colour-group indices.
  const pairings = {
    '0-0': {
      strength: ['You can make a little world of inside jokes, thought experiments and shared projects.', '内輪の冗談や思考実験、一緒に取り組むことが、二人だけの世界を作ってくれそうです。'],
      romance: {
        dynamic: ['A conversation about how you’d design your dream home can become its own kind of flirting. Closeness may grow as you show each other how your minds work.', '理想の家をどう設計するか語り合う時間が、二人らしいときめきになることも。お互いの考え方を知るほど、距離が縮まりそうです。'],
        advice: ['When you solve a problem together, name one feeling about it before moving on to the next puzzle.', '二人で問題を解決したら、次の話題へ移る前に、そのことで感じた気持ちを一つ伝えてみて。'],
        activity: ['Invent a tiny world over dessert. Sketch your dream café on a napkin and each add one delightfully impractical feature.', 'デザートを食べながら小さな世界を作るデート。紙ナプキンに理想のカフェを描いて、実現は難しくても楽しい仕掛けを一つずつ足してみて。'],
      },
      friendship: {
        dynamic: ['You might come for the co-op game and stay for the conversation that rewrites all its rules. A shared curiosity gives you an easy way to pick up after time apart.', '協力ゲームをしに集まったはずが、ルールを全部作り直す話で盛り上がるかも。同じことへの好奇心が、久しぶりに会ったときも話のきっかけになります。'],
        advice: ['Give your catch-ups some time without a project on the agenda so either person can talk about how life is going.', '会う日は何かを作ったり攻略したりする時間に加えて、近況をゆっくり話す時間も残しておいて。'],
        activity: ['Do an escape room together, then each pitch one puzzle you would have added.', '一緒に脱出ゲームへ。終わったら、自分ならどんな謎を一つ追加するか話してみて。'],
      },
    },
    '0-1': {
      strength: ['An idea gets both a workable shape and a reason worth caring about.', 'アイデアを実行できる形にしながら、それをやる意味も二人で考えられます。'],
      romance: {
        dynamic: ['One question on a date might be “How would we make that work?” and the next “What would make it feel like us?” Those two questions can turn a big idea into something deeply personal.', 'デート中の「どうすれば実現できるかな？」に、「どうしたら二人らしくなるかな？」が続く組み合わせ。大きなアイデアが、二人だけの特別な計画になりそうです。'],
        advice: ['Before planning something for both of you, each finish “I want this to feel…” and then compare ideas.', '二人の予定を立てる前に「こんな気分で過ごしたい」をそれぞれ言葉にしてから、案を出し合ってみて。'],
        activity: ['Pick a small museum together. Each choose one object and tell the other what it reminds you of or makes you wonder.', '小さな美術館や博物館を選ぶデート。展示を一つずつ選び、何を思い出したか、どんな疑問が浮かんだか話してみて。'],
      },
      friendship: {
        dynamic: ['You can spend an evening debating an idea and the people it might help. The friendship often has room for both earnest questions and playful speculation.', '一つの案について、それで誰が助かるかまで夜通し話せそうな二人。真面目な問いも、ちょっと突飛な想像も楽しめる友情です。'],
        advice: ['When you build something together, agree on who you want it to help and one concrete way to tell if it worked.', '一緒に何かを作るときは、誰の役に立てたいかと、うまくいったと判断できる具体的な目印を一つ決めてみて。'],
        activity: ['Trade books or short films and meet for snacks to discuss one clever detail and one moment that stayed with you.', '本や短編映画を紹介し合って、おやつを食べながら工夫が光ったところと心に残った場面を一つずつ話してみて。'],
      },
    },
    '0-2': {
      strength: ['You can improve a routine while keeping the parts that already make it dependable.', '慣れたやり方の安心できるところを残しながら、もっと良くする工夫ができます。'],
      romance: {
        dynamic: ['Little rituals can become your thing. One of you may think up a fresh way to spend Friday, while the other remembers the place you both actually want to return to.', '小さな恒例行事が二人らしさになりそう。金曜の新しい過ごし方を思いつく人と、二人ともまた行きたい店を覚えている人がいる組み合わせです。'],
        advice: ['Before changing a routine you share, ask which part feels comforting and offer one small experiment.', '二人の習慣を変える前に、どこに安心感があるのかを聞き、小さな変更を一つだけ提案してみて。'],
        activity: ['Start at a favourite bakery, then try one place neither of you has visited within walking distance.', 'お気に入りのパン屋を出発点に、歩ける範囲で二人とも初めての場所を一つ訪ねるデート。'],
      },
      friendship: {
        dynamic: ['One of you may see how to upgrade the club, game night or group trip. The other can point out which parts already work for the people who show up.', '集まりやゲーム会、旅行をもっと良くする方法を考える人と、参加する人にとって今の何が良いのかに気づく人がいる組み合わせです。'],
        advice: ['For your next group hangout, each name one thing to keep and one thing to try once.', '次にみんなで遊ぶときは、残したいことと、一度だけ試したいことを一つずつ出し合ってみて。'],
        activity: ['Host a small board-game night with a familiar favourite and a new game you can teach in five minutes.', '定番の好きなゲームと、五分で説明できる新しいゲームを一つずつ用意して、小さなボードゲーム会を開いてみて。'],
      },
    },
    '0-3': {
      strength: ['Ideas get tested quickly, and a funny accident can become a better idea.', '思いつきをすぐ試せて、たまたま起きた面白いことが、さらに良い案につながります。'],
      romance: {
        dynamic: ['Your chemistry may show up most when you’re doing something: the “what if” becomes a dare to try it, and watching each other improvise is half the fun.', '「もしこうしたら？」が「やってみよう」に変わるとき、相性の良さを感じるかも。その場で工夫する相手の姿を見るのも楽しみの一つです。'],
        advice: ['When a big conversation stalls, take a short walk and each name one thing you could try this week.', '大事な話が行き詰まったら少し散歩して、今週試せそうなことを一つずつ挙げてみて。'],
        activity: ['Try a pottery painting café. Pick an odd theme together, then see what each of you makes from it.', '陶器に絵付けができるカフェへ。少し変わったテーマを二人で決めて、それぞれどんな作品になるか見てみて。'],
      },
      friendship: {
        dynamic: ['A quick plan can become a small experiment. Whether you’re fixing a bike or inventing a game, you get to see which ideas survive contact with the real thing.', 'ちょっとした計画が実験になりやすい二人。自転車の修理でも遊びのルール作りでも、実際に試して何がうまくいくか楽しめます。'],
        advice: ['Agree on the goal in one sentence, try it for ten minutes, and swap what you noticed before changing the plan.', '目標を一言でそろえ、十分試してから、気づいたことを交換して次のやり方を決めてみて。'],
        activity: ['Give yourselves an hour to make a paper arcade game, then trade roles as builder and play-tester.', '一時間で紙のアーケードゲームを作り、作り手と試遊する人を交代して遊んでみて。'],
      },
    },
    '1-1': {
      strength: ['You make room for each other’s hopes and give quiet feelings a place to land.', 'お互いの願いを大事にし、ふだんは口にしない気持ちも安心して話せそうです。'],
      romance: {
        dynamic: ['A passing story about childhood or a favourite song can turn into an intimate conversation. Small gestures may carry a lot of meaning between you.', '子どものころの話や好きな曲の話が、深い会話につながりやすい二人。何気ない仕草にも、たくさんの気持ちがこもりそうです。'],
        advice: ['Take turns saying one concrete thing that would make you feel cared for this week, even if it seems obvious.', '今週してもらえたらうれしいことを、当たり前に思えることでも、一つずつ具体的に伝えてみて。'],
        activity: ['Bring a song and a handwritten note to a café date. Share the memory or hope each one brings up.', '曲を一つと短い手紙を持ち寄るカフェデート。そこから浮かぶ思い出や願いを話してみて。'],
      },
      friendship: {
        dynamic: ['You can get from a shared recommendation to the things you rarely tell anyone. That ease can make the friendship feel like a safe place to bring a half-formed hope.', 'おすすめを語るうちに、普段は人に話さないようなことまで話せる二人。まだ形にならない夢も、安心して持ち寄れそうです。'],
        advice: ['If a friend brings a heavy topic, ask how much time and energy each of you has before settling in to talk.', '重い話題が出たら、ゆっくり話し始める前に、今どれくらい時間と気持ちの余裕があるか確かめ合って。'],
        activity: ['Visit a used bookshop and pick a line from a book that you’d like the other person to read.', '古本屋で、相手にも読んでほしい一節をそれぞれ見つけてみて。'],
      },
    },
    '1-2': {
      strength: ['Thoughtfulness takes a form you can count on, from a timely check-in to a meal on a hard day.', 'ちょうどいいときの声かけや大変な日の食事など、思いやりが頼れる行動になりそうです。'],
      romance: {
        dynamic: ['A favourite snack brought home can be the start of a conversation about feeling known. This bond may grow through routines that have a personal meaning for both of you.', '好きなおやつを買って帰ることが、「自分のことを分かってくれている」と感じるきっかけに。二人に意味のある習慣が、少しずつ絆を育てそうです。'],
        advice: ['Tell each other which small habit makes you feel loved and pick one you can return regularly.', '愛情を感じる小さな習慣を伝え合い、自分も無理なく返せそうなことを一つ選んでみて。'],
        activity: ['Make a comfort-food dinner together and tell each other where your favourite dish comes from.', 'ほっとする料理を一緒に作るおうちデート。好きな一皿にまつわる思い出を話してみて。'],
      },
      friendship: {
        dynamic: ['A friendship check-in can turn into an offer to drop off groceries or sit with someone while they make a hard call. Words and follow-through can reinforce each other here.', '「元気？」の一言が、買い物を届けたり、気が重い電話の間そばにいたりすることにつながる二人。言葉と行動の両方で支え合えそうです。'],
        advice: ['Offer one specific kind of help and check whether it would take a load off or add another decision.', '手伝えそうなことを一つ具体的に挙げて、相手の負担が減るか、それとも決めることが増えるか聞いてみて。'],
        activity: ['Pack each other a favourite snack and take a walk to a familiar spot for an unhurried catch-up.', 'お互いの好きなおやつを持ち寄り、なじみの場所まで散歩しながらゆっくり近況を話してみて。'],
      },
    },
    '1-3': {
      strength: ['An ordinary afternoon can become both a lively memory and a story you keep telling.', '何でもない午後が、楽しい思い出にも、何度も話したくなるエピソードにもなりそうです。'],
      romance: {
        dynamic: ['You might start by chasing good smells through a market and end up talking about which moments made you feel the most like yourself. The spark can move from playful to personal very naturally.', '市場でいい匂いをたどっていたら、いつの間にか一番自分らしくいられた瞬間の話に。遊び心のある時間から、自然と深い話に移れそうです。'],
        advice: ['After a fun outing, say which moment felt special while it’s still fresh. Let the other person tell their own version of it.', '楽しいお出かけの後は、記憶が新しいうちに特別だった瞬間を伝えて、相手から見たその日も聞いてみて。'],
        activity: ['Do a photo walk with a theme like “things that made us smile,” then share your favourites over a snack.', '「思わず笑顔になったもの」をテーマに写真を撮る散歩デート。おやつを食べながら、お気に入りを見せ合って。'],
      },
      friendship: {
        dynamic: ['A spontaneous outing can give you something to laugh about for weeks. You may find it easier to open up while you’re both absorbed in doing something fun.', '思いつきのお出かけで、何週間も笑える思い出ができそう。一緒に楽しいことに夢中になっていると、自然に本音も話しやすくなります。'],
        advice: ['Give a low-key option when you invite each other out. A big adventure and a quick snack can both be good ways to reconnect.', '誘うときは気軽な選択肢も添えて。大きなお出かけも、少しだけおやつを食べる時間も、仲を深めるきっかけになります。'],
        activity: ['Pick flea-market treasures for imaginary friends, then grab drinks and invent a story for each find.', '蚤の市で架空の友だちへの贈り物を選び、飲み物を片手にそれぞれの品の物語を作ってみて。'],
      },
    },
    '2-2': {
      strength: ['Shared rituals and practical care can make the relationship reliably comforting.', '二人の習慣と行動で示す気遣いが、ほっとできる関係を育てます。'],
      romance: {
        dynamic: ['Remembering the usual order or taking care of a chore can be a quiet form of affection. Over time, the things you can count on may become your favourite part of being together.', 'いつもの注文を覚えていたり、家事を引き受けたりすることが、さりげない愛情表現に。時がたつほど、そうした安心感が二人でいる楽しみになりそうです。'],
        advice: ['Put one small surprise into a familiar routine. Say what you appreciate about the ordinary version, too.', 'いつもの習慣に小さなサプライズを一つ。普段の過ごし方のどこが好きかも伝えてみて。'],
        activity: ['Revisit the place you first met or a favourite neighbourhood spot and order something new to share.', '初めて会った場所やお気に入りの近所の店を訪ね、まだ頼んだことのない一品を分け合うデート。'],
      },
      friendship: {
        dynamic: ['A regular meet-up or a seasonal trip can hold the friendship together even when life is busy. You may be the friends who remember the extra umbrella.', '忙しい時期でも、定期的なおしゃべりや季節ごとのお出かけが友情をつないでくれそう。予備の傘まで覚えているような、頼れる二人です。'],
        advice: ['Check that your usual arrangement still suits both of you, especially when one person always hosts or travels.', 'いつもの集まり方が今も二人に合うか確認して。いつも同じ人が招いたり遠くまで移動したりするなら、特に大切です。'],
        activity: ['Start a rotating snack night. Keep the date fixed and trade who brings the new thing to try.', '持ち回りのおやつ会。曜日は固定し、初めてのおやつを持ってくる係を交代してみて。'],
      },
    },
    '2-3': {
      strength: ['A solid plan gives you a place to begin, and quick improvisation leaves room for a better detour.', '安心できる出発点がありつつ、その場の工夫で楽しい寄り道もできます。'],
      romance: {
        dynamic: ['One of you may remember the train times, while the other spots the stall selling something you’ve never tried. The date can feel easy when there’s space for both.', '電車の時間を覚えている人と、食べたことのないものを売る屋台に気づく人。どちらの良さも活かせると、気楽にデートを楽しめそうです。'],
        advice: ['Give the person who usually plans a chance to relax. Pick one thing to book and one thing you’ll choose on the day.', 'いつも予定を立てる人も気楽に過ごせるように、予約することと当日決めることを一つずつ分けてみて。'],
        activity: ['Reserve lunch near a street market and give yourselves an hour afterwards to follow whatever catches your eye.', '市場の近くでランチを予約し、その後の一時間は目に留まったものを自由に見て回るデート。'],
      },
      friendship: {
        dynamic: ['Getting out the door is often easier with a plan, and a friend who spots a detour can keep a familiar hangout interesting.', '予定があれば出かけやすく、寄り道を見つける友だちがいれば、いつもの集まりも新鮮になりそうです。'],
        advice: ['Agree on the meeting point and the time you need to leave. Let either person pitch a detour in between.', '集合場所と帰り始める時刻を決めて、その間はどちらからでも寄り道を提案できるようにしてみて。'],
        activity: ['Take a short day trip with a return train in mind and an open afternoon for a local snack hunt.', '帰りの電車だけ決めて小さな日帰り旅へ。午後は自由に、地元のおやつを探してみて。'],
      },
    },
    '3-3': {
      strength: ['You are quick to notice what feels good in the moment and keen to make a memory from it.', 'その場の楽しいことに気づきやすく、思い出に変えるのも得意な二人です。'],
      romance: {
        dynamic: ['Flirting may feel easiest over a shared task, a good meal or a walk with no real destination. An ordinary day can get sweeter when you’re both paying attention to it.', '一緒に手を動かしたり、おいしいものを食べたり、行き先を決めずに散歩したりすると、ときめきが生まれやすいかも。何でもない日にも楽しみが見つかりそうです。'],
        advice: ['Before a great date ends, pick the next time you’ll see each other so the momentum has somewhere to go.', '楽しいデートの帰り際に、次に会う日を一緒に決めてみて。楽しみがその日だけで終わりにくくなります。'],
        activity: ['Pick a dessert stall by scent or sight, split something new, then choose a tiny souvenir for each other.', '香りや見た目でおやつの屋台を選び、初めての味を半分こ。最後にお互いへ小さなおみやげを選ぶデート。'],
      },
      friendship: {
        dynamic: ['A spur-of-the-moment invitation is easy to say yes to, and jokes tend to grow out of whatever is in front of you. The hangout itself may do most of the bonding.', '急なお誘いにも乗りやすく、目の前のことがそのまま冗談の種になりそう。遊びを共有するだけで、自然と仲が深まる二人です。'],
        advice: ['Keep your spontaneous invitations and add one standing window to catch up when free time gets scarce.', '思いつきで誘う楽しさはそのままに、忙しい時期も会えるよう定例の時間を一つ作ってみて。'],
        activity: ['Set a small budget for a corner-shop snack challenge, then rank the finds together at a park bench.', '予算を決めて近所のお店でおやつ探し。公園のベンチで食べ比べて、二人の順位を決めてみて。'],
      },
    },
  };

  const preferences = [
    {
      EE: {
        challenge: ['You may both think aloud and accidentally interrupt just as the other gets to the important part.', '二人とも話しながら考えると、大事なところでうっかり言葉をさえぎってしまうかも。'],
        repair: ['On a busy day, take one uninterrupted minute each before reacting to what the other said.', '慌ただしい日は、相手の話に答える前に、一分ずつさえぎらずに聞いてみて。'],
      },
      II: {
        challenge: ['Quiet time may suit you both, yet each of you can end up waiting for the other to reach out.', '静かな時間が心地いい二人でも、お互いに相手からの連絡を待ち続けてしまうかも。'],
        repair: ['Trade who sends the first message or suggests the next time together.', '最初にメッセージを送る人や、次に会う日を提案する人を交代してみて。'],
      },
      EI: {
        challenge: ['The person who wants to talk now may read a pause as distance. The person who needs quiet may hear urgency as pressure.', '今すぐ話したい人には沈黙が距離に感じられ、一人で考えたい人には急かされているように感じられるかも。'],
        repair: ['If you need space, say when you’ll come back to the conversation. If you need contact, say what kind would help in the meantime.', '一人で考えたいときは、いつ話を再開できるか伝えて。つながりがほしいときは、それまでにどんな連絡があると安心できるか話してみて。'],
      },
    },
    {
      NN: {
        challenge: ['You can get excited about the same possibility and leave with different ideas of what you actually agreed to.', '同じ可能性にわくわくしても、実際に何を決めたかは二人で違っているかも。'],
        repair: ['Close a planning conversation by naming one action and who will do it.', '計画の話を終えるときは、次の行動を一つと、それをする人を声に出して確認して。'],
      },
      SS: {
        challenge: ['Familiar details can be reassuring, but you may both overlook the bigger reason a routine has started to feel off.', '慣れたやり方に安心する一方で、その習慣がしっくりこなくなった理由を二人とも見落とすことがありそうです。'],
        repair: ['When a routine stops working, ask what you each want it to make possible before debating the details.', '習慣が合わなくなったら、細かいやり方を話す前に、それでどんな時間を過ごしたいかを聞き合って。'],
      },
      NS: {
        challenge: ['An idea offered as a possibility can sound like a plan without enough detail. Asking for an example can sound like shutting it down.', '可能性の話が具体性に欠ける計画に聞こえたり、例を聞いただけなのに案を否定されたように感じたりするかも。'],
        repair: ['Try “I’m imagining, not deciding yet,” followed by one real example you can both picture.', '「まだ決めるわけじゃなくて、想像しているところ」と伝えた後、二人で思い浮かべられる具体例を一つ添えてみて。'],
      },
    },
    {
      FF: {
        challenge: ['Each of you may soften a request to protect the other’s feelings, until neither knows what the other really wants.', '相手を傷つけたくなくて希望を控えめに伝えるうちに、二人とも本音が分からなくなることも。'],
        repair: ['Make a small request in plain words and give the other person room to decline it kindly.', '小さなお願いを分かりやすい言葉にして、相手が気兼ねなく断れる余地も残してみて。'],
      },
      TT: {
        challenge: ['You may resolve the practical issue quickly while the sting of the conversation goes unspoken.', '具体的な問題はすぐ解決しても、話し合いで傷ついた気持ちは口に出さないままになるかも。'],
        repair: ['Once you have a fix, ask how the conversation felt and listen to the answer before refining the solution.', '解決策が決まったら、さらに改善する前に、話し合いでどう感じたかを聞いてみて。'],
      },
      FT: {
        challenge: ['A quick fix may land as dismissal when one person wants acknowledgment. Starting with how it felt may leave the other unsure what should change.', '気持ちを分かってほしいときに解決策を急ぐと、軽く扱われたように感じるかも。逆に、気持ちの話から始まると何を変えればいいか分からないこともあります。'],
        repair: ['Ask “Do you want me to listen or help think of a next step?” and start with the answer.', '「まず聞いてほしい？ それとも次にどうするか一緒に考えたい？」と聞き、相手が選んだほうから始めて。'],
      },
    },
    {
      JJ: {
        challenge: ['You may both like a settled plan and get protective of different details when something changes.', '予定が決まると安心する二人でも、変更が入ると、それぞれ譲れないところが違うかもしれません。'],
        repair: ['Mark one part of the plan that matters most to each of you and leave the rest adjustable.', '予定の中で大切なところを一つずつ伝え、残りは変えてもいいことにしてみて。'],
      },
      PP: {
        challenge: ['Keeping options open can feel effortless until you both wait for someone else to pick a time.', '選択肢を残している間は気楽でも、二人とも相手が時間を決めるのを待ってしまうかも。'],
        repair: ['Choose the meeting time while you’re still talking, and let the rest of the plan stay loose.', '話しているうちに会う時間だけ決め、残りは当日の気分に任せてみて。'],
      },
      JP: {
        challenge: ['A flexible suggestion can sound like a promise. A reminder can feel like micromanaging when the plan was only tentative.', '軽い提案が約束に聞こえたり、仮のつもりだった予定を確認されて、細かく管理されるように感じたりするかも。'],
        repair: ['Say which part of the plan is firm, which is an option, and when you’ll confirm anything still open.', '何が確定で何が候補か、まだ決まっていないことはいつ確認するかを、先に言葉にしておいて。'],
      },
    },
  ];

  return { profiles, pairings, preferences };
})();
