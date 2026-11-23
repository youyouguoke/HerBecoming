// HerBecoming 2.0 — knowledge magazine articles (English editorial)
// Source: 女性成长导师·知识蒸馏全档 (00 女性成长导师·知识蒸馏.md)
// Editorial rules per 03 UIUX Spec §7.2: every article preserves the mentor's
// original viewpoint with attribution, contextualizes absolute claims, and
// separates perspective from fact. No fabricated data, research, or quotes.

import type { Article } from "./types";

const AUTHOR = { name: "HerBecoming Editorial", role: "Editorial Team" } as const;
const PUBLISHED = "2026-11-23";

export const ARTICLES: Article[] = [
  // ---------------------------------------------------------------------------
  // source: 第一板块 认知觉醒 / 二、强势文化 vs 弱势文化 + 三、思维转变路径 + 四、实操方法
  {
    kind: "article",
    slug: "strong-vs-fragile-mindset",
    title: "Strong Culture, Fragile Culture: The Mindset That Quietly Shapes a Life",
    subtitle:
      "The mentor's most foundational distinction — two operating systems for how the world responds to you, and where the edges of that lens actually lie.",
    summary:
      "A distilled reading of the strong-versus-fragile culture framework, the twelve mindset shifts it prescribes, and how to apply them without turning them into a new dogma.",
    category: "growth",
    topic: "strong-weak-mindset",
    tags: ["Perspective", "Framework"],
    cover: "art-self-awareness",
    author: AUTHOR,
    publishedAt: PUBLISHED,
    readingTime: 8,
    takeaways: [
      "The source framework divides mindsets into 'fragile culture' (waiting to be saved, emotional decisions, claiming) and 'strong culture' (exchange thinking, self-reliance, reason over mood).",
      "Twelve named shifts — from claiming to exchanging, from chasing to attracting, from external validation to inner confidence — form the mentor's core curriculum.",
      "配得感 (the felt sense of deserving) matters, but the source itself pairs it with focused skill-building; confidence without competence is bravado.",
      "Environment is treated as destiny-adjacent: the mentor prescribes changing rooms, cities, and circles as deliberately as changing habits.",
    ],
    sections: [
      {
        heading: "Two Operating Systems for One World",
        body: `The source document opens its cognition chapter with a deliberately uncomfortable binary: what it calls 弱势文化 (fragile culture) versus 强势文化 (strong culture). Fragile culture, in the mentor's account, is the water most of us swim in: dependence on the moral expectations of stronger people, hope for a savior, decisions driven by feeling, and relationships built on claiming rather than giving. It is, the document notes pointedly, easy to learn and easy to spread — which is exactly why it stays popular.

Strong culture is described as the inverse and far rarer: following the actual laws of how things work, treating exchange rather than sentiment as the basis of relationship, letting reason lead while emotion serves as a tool, and accepting that strengthening yourself is the only durable solution to your problems. The mentor goes further than most readers will be comfortable with: what decides a life, she argues, is not education or skill but 文化属性 — the cultural programming absorbed from the people around you since childhood, a kind of herd effect.

We present this as a lens, not as social science. The strong/fragile distinction is a heuristic — a sharpening tool for self-observation, not a peer-reviewed theory of class or personality. Used well, it asks a useful question: where in my life am I waiting to be chosen, and where am I doing the choosing? Used badly, it becomes a new cage, with 'strong' as a performance to maintain. The document's own remedy points elsewhere: change your inputs, and the operating system updates on its own.`,
        insight: `"顺应别人的人性，对抗自己的人性，你就能超越大部分人。" — Go along with other people's human nature; go against your own, and you will pass most people. (Source: 认知觉醒 / 底层认知 · 3)`,
      },
      {
        heading: "Twelve Shifts, One Direction",
        body: `What keeps the framework from staying abstract is the document's list of twelve concrete mindset transitions. Read them in sequence, a pattern emerges: nearly every shift moves agency inward. Claiming thinking becomes exchange thinking — before asking a higher-value person for anything, first let them benefit. Consumer thinking becomes investor thinking; the student who collects certificates becomes the person who solves real problems. Black-and-white moralizing gives way to a gray-zone, human-nature perspective. Resentment is converted into fuel. Chasing becomes attracting. Nostalgia for what no longer fits becomes the willingness to discard and update.

Two of the twelve deserve special attention because they run against the loudest self-help clichés. The first replaces frantic wanting — 用力过猛 — with devotion to something you genuinely love, on the theory that desperation reads as low value while absorption reads as magnetism. The second reframes kindness: not from doormat to cruel, but from unstrategized goodness to goodness with edges, the kind that can say no and mean it.

None of these are meant as overnight conversions. The document presents them as a path, and its own practical section assumes years, not weekends.`,
      },
      {
        heading: "The Permission Slip: 配得感",
        body: `The single most quoted line in the cognition chapter is about deserving: 你别管我行不行,我觉得自己行,我就能得到 — "Never mind whether I'm capable; if I believe I'm worthy, I can obtain it." The mentor names this 配得感, the felt sense of being entitled to good things, and frames it as the precondition for receiving anything at all. Her diagnosis is sharp: the fragile mindset waits for conditions to be met before daring to want; the strong mindset moves first and lets conditions catch up.

Here the editorial balancing matters most, because this is the claim most likely to be misread as magical thinking. The document itself supplies the corrective. In the same chapter's practical methods, the mentor prescribes years of focused depth in one skill — 选定一个技能专注深耕,变专业后降维打击 — and describes self-confidence as something built *through* focus, not before it. In other words: the felt sense of deserving and the accumulation of competence are a loop, each feeding the other. Confidence opens the door to attempts; attempts build the evidence that sustains confidence.

A useful way to hold the original claim, then: act as if you are worthy while doing the work that makes you worthy. The first without the second is performance; the second without the first often never begins.`,
      },
      {
        heading: "From Insight to Environment",
        body: `The chapter's practical methods make one thing unmistakable: this philosophy is environmental before it is motivational. Clean your surroundings — distance yourself from energy-draining people, stop being a free emotional dumping ground, discard old objects and stale relationships. Change jobs, cities, circles if they are pulling you down. The mentor treats 圈子 (your circle) as a second genome: your origins may script your first twenty years, she writes, but your circle scripts everything after.

Two of her tactical rules reward attention. The 打蚊子法则 — the mosquito-swatting rule — says: when something triggers urgency, do not move. Pause, observe, learn the pattern, and choose your timing; most 'emergencies' dissolve under watching. And the 主场 rule: identify the arena where you can be the protagonist, set the rules, and build authority there, even if you must fake it until it is true.

We close with the same caution we opened with. A line like 强者无情绪 — "the strong have no emotions" — is a memorable exaggeration, and the document elsewhere contradicts it by calling emotion a *tool*, which presupposes feeling it. Read the chapter as a set of levers to pull under pressure, not as a demand to become a machine. The goal the mentor actually names is warmer than her rhetoric: a woman who likes herself more every year, lit from within rather than reflected off other people's approval.`,
      },
    ],
    practicalApplication: `This week, run one pass of the twelve-shift audit. Pick the single transition that stings most — claiming to exchange, chasing to attracting, validation-seeking to confidence-building — and write down one concrete behavior that belongs to the strong-culture side of that shift. Then make one environmental edit, however small: leave one draining group chat, decline one obligation you accepted out of guilt, or spend one hour in the skill you have chosen to deepen. Repeat weekly; the document's own logic says the mindset follows the behavior, not the reverse.`,
    reflectionQuestions: [
      "Where in your life are you still waiting to be chosen — and what would 'choosing yourself' look like there this month?",
      "Which of the twelve shifts feels least true for you, and what evidence from your own experience supports or contradicts it?",
      "Whose voices set the culture you currently live by, and do you still consent to those voices?",
    ],
    relatedScripts: ["defining-your-own-role", "if-you-leave-i-wont-cling"],
    relatedCases: ["reframing-a-weakness"],
    relatedInsights: ["attitude-follows-perceived-strength", "anxiety-dissolves-into-specifics"],
    relatedArticles: ["emotional-stability", "career-leverage"],
  },

  // ---------------------------------------------------------------------------
  // source: 第一板块 认知觉醒 / 五、情绪管理方法 + 第五板块 金句精华库/情绪管理与心态
  {
    kind: "article",
    slug: "emotional-stability",
    title: "Emotional Stability Is a Practice, Not a Personality",
    subtitle:
      "On 情绪稳定, 反内耗, and the mentor's most practical idea: the antidote to anxiety is specificity.",
    summary:
      "The source's emotion-management chapter treats calm not as a temperament you inherit but as a discipline you train — through focus, concrete thinking, and deliberate desensitization.",
    category: "growth",
    topic: "emotional-wellbeing",
    tags: ["Practical Guide", "Perspective"],
    cover: "art-emotional-wellbeing",
    author: AUTHOR,
    publishedAt: PUBLISHED,
    readingTime: 7,
    takeaways: [
      "The source frames emotional stability (情绪稳定) as a top-tier discipline: able to hold things inside, hold words back, and stay level at both highs and lows.",
      "反内耗 (anti-internal-friction) has a precise definition: focus on your own affairs, stop trying to change anyone else, and redirect rumination into goals.",
      "焦虑的反义词是具体 — the antidote to anxiety is specificity: sort every worry into 'doesn't matter,' 'no solution,' or 'can act.'",
      "The mentor's 钝感 (deliberate thick skin) is a trainable skill, not a trait — and it pairs, in her own text, with treating hardship as practice rather than verdict.",
    ],
    sections: [
      {
        heading: "Calm as Craft, Not Temperament",
        body: `The document states its standard plainly: 情绪稳定是顶级修养 — emotional stability is a top-tier form of self-cultivation. The phrasing matters. The mentor does not say emotional stability is a gift or a temperament; she ranks it among cultivated arts, alongside any other discipline that takes repetition. Her working definition is bracingly concrete: 心里藏得住事,嘴上忍得住话 — able to keep things inside the heart and hold words back on the tongue; unmoved at the high points, uncrushed at the low ones.

This is worth pausing on, because much contemporary culture sells the opposite: that authenticity means saying everything, immediately, at full volume. The mentor's counter-claim is that untransmitted emotion is not suppression but storage — material that can be spent later, at a chosen moment, toward a chosen end. Elsewhere she sharpens this into a power analysis: people are easiest to use when they are emotional; therefore, the more emotional the other party becomes, the calmer you should become.

We would soften one implied edge: stability practiced as armor can curdle into distance, and a life with no expressed feeling is not the goal the rest of her system points toward — her relationship chapters, after all, prize the skillful *use* of warmth. The discipline is about timing and sovereignty, not about becoming unreadable to the people you love.`,
        insight: `"人只有在情绪化时才更容易被利用。对方越情绪化,我们就应该越淡定。" — People are easiest to take advantage of precisely when they are emotional; the more emotional the other side becomes, the steadier we should be. (Source: 认知觉醒 / 情绪管理 · 金句)`,
      },
      {
        heading: "Ending the Internal Tug-of-War",
        body: `The chapter's anti-rumination prescription, 反内耗, is almost suspiciously simple: focus on your own affairs and stop managing other people's. Its most quoted line gives the mechanism: 内耗的本质是你没有在思考目标,你在思考爱 — the essence of internal friction is that you are not thinking about your goal, you are thinking about love (or approval, or belonging). Rumination, in this framing, is misdirected computation — the mind chewing on relationships when it was built for problems.

Two corollaries follow. The first: do not try to change anyone. The document is absolute here, and while "never influence anyone" would be an overreading — her own relationship work is full of skillful influence — the intended boundary is about *emotional dependency*: stop spending your inner budget on minds you do not control. The second corollary is about energy hygiene: people are contagious. Distance yourself from those who drain you, and when a frequency feels wrong, disengage quickly — the document calls this the 烂苹果 effect, one rotten apple softening the whole drawer.

As an editorial note: if rumination is chronic and heavy, the mentor's reframe is a genuine tool but not a substitute for support — friendship, community, or professional care. Her own system elsewhere treats suffering as a training ground; no training ground requires going it alone.`,
      },
      {
        heading: "Concrete Over Anxious",
        body: `The most practically original idea in the chapter is a single aphorism: 焦虑的反义词是具体 — the antonym of anxiety is the concrete. The mentor's method follows directly. Take any diffuse anxiety and force it through a three-way sort: 没关系 (it doesn't actually matter), 没办法 (there is genuinely nothing to be done), or 能解决 (there is something to do — in which case the only remaining question is what, today, and for how long). Most anxieties, she observes, dissolve on contact with the first two bins, and the third converts the remainder into a task list.

She pairs this with a training regimen for the sensitivity itself: 钝感与厚脸皮 — cultivated dullness and thick skin. Do not fear embarrassment; stop auditing yourself through other people's imagined evaluations; stop the internal self-PUA. The document treats fear of disapproval as a muscle that atrophies with deliberate exposure: take the small social risk, survive the small awkwardness, and the next one costs less. The same chapter adds a body-level anchor that modern readers will recognize as broadly sound: 精神内守 — attention turned inward, watching the breath and the body until the nervous system settles, borrowing the old phrase 恬淡虚无,真气从之.

Anxiety, in this system, is not an enemy to be crushed but a signal to be translated — and translation is a skill.`,
      },
      {
        heading: "Hardship as Practice, Not Verdict",
        body: `The chapter's closing move is its most philosophical: 苦难即道场 — hardship is the training ground. Money trouble, marriage trouble, friction with people: each is a pass-fail course. Passing, the document says, is called awakening; failing is called calamity. The same spirit appears in the quotes library: 一切发生必有利于我 — everything that happens works in my favor, a line the mentor wields not as optimism but as a reframe command: find the usable angle in whatever arrived.

A balanced reading matters here, because this is the section where the source's absolutism is most costly if swallowed whole. Reframing works for setbacks that are real but survivable; it becomes toxic positivity when applied to genuine harm that deserves anger, protection, or exit. The mentor's own crisis-handling chapters assume that women will, at times, walk away from things — which requires first acknowledging that something was wrong. Suffering-as-practice is the second move, not the first. Name the thing accurately, decide what it costs you, act — and only then ask what it taught you.

The full arc of the chapter, then: stability is trained, rumination is redirected, anxiety is specified, hardship is metabolized. None of it requires a serene disposition — only repetition.`,
      },
    ],
    practicalApplication: `Try the three-bin sort tonight. Write down every worry currently looping in your head, then force each into one of three columns: "doesn't matter," "nothing to be done," or "can act." For every item in the third column, write the single smallest physical action and a time tomorrow when you will do it. For one week, close each day by moving one worry out of column three through action. The mentor's claim — that most anxiety is unstructured, not unsolvable — is cheap to test.`,
    reflectionQuestions: [
      "Which of your recurring worries have you never actually sorted into 'matters / unfixable / actionable' — and which bin would they land in?",
      "Where are you spending inner budget trying to change someone who has shown no sign of wanting to change?",
      "What is your current relationship with embarrassment — and what small, survivable awkwardness could you deliberately choose this week to train the muscle?",
    ],
    relatedScripts: ["stepping-back-with-love", "unkept-promises"],
    relatedCases: ["no-contact-and-position"],
    relatedInsights: ["emotional-stability-as-discipline", "anxiety-dissolves-into-specifics"],
    relatedArticles: ["strong-vs-fragile-mindset", "healthy-boundaries-in-love"],
  },

  // ---------------------------------------------------------------------------
  // source: 第二板块 关系智慧 / 一、关系核心认知(18条铁律) + 五、关系经营核心理论
  {
    kind: "article",
    slug: "relationships-as-exchange",
    title: "Relationships Run on Exchange: Reading the Mentor's Hardest Truth",
    subtitle:
      "Eighteen 'iron rules' and seven governing theories — a clear-eyed anatomy of what sustains relationships, and what that lens can and cannot see.",
    summary:
      "The relationship chapter's central claim is that all relationships are, at bottom, exchange. This article presents that framework faithfully, then maps its boundaries — where exchange explains everything, and where it explains too little.",
    category: "relationships",
    topic: "relationship-fundamentals",
    tags: ["Perspective", "Framework"],
    cover: "art-relationship-basics",
    author: AUTHOR,
    publishedAt: PUBLISHED,
    readingTime: 9,
    takeaways: [
      "The source's first iron rule: the essence of every relationship is exchange — there are no eternal relationships, only eternal interests.",
      "Longevity tracks perceived value matching, not depth of feeling; the document treats 价值匹配度 as the load-bearing variable.",
      "Rules (立规则) protect both parties; the document attributes most relationship collapse to substituting sentiment for structure.",
      "Loyalty is treated as conditional — adults hold their bottom line after weighing cost, not because of moral pressure.",
      "The balanced use of this lens: as inoculation against manipulation and over-investment, not as a license for coldness.",
    ],
    sections: [
      {
        heading: "Exchange Is the Undercurrent",
        body: `The relationship chapter does not ease you in. Its first iron rule states: 一切感情的本质都是为了利益 — the essence of all affection is interest. No eternal relationships, only eternal interests. Rule four adds the mechanism: how far a relationship travels depends not on how deep the feeling is but on 价值匹配度 — the degree of value match between the two people. Any relationship whose long-term value falls out of balance, the document says flatly, ends in rupture.

Before dismissing this as cynicism, it is worth noticing what the framework is *for*. The mentor's archive was distilled from thousands of live consultation cases, many involving women who had over-invested, over-given, and been discarded. For that audience, the exchange lens is corrective medicine: a way to see that unilateral devotion does not purchase devotion back, that 对一个人越好越容易换来背叛 — the better you treat someone one-sidedly, the more likely gratitude curdles into entitlement.

We keep the original claim and its attribution, per our editorial standard, while noting its boundary: exchange describes the floor of most relationships remarkably well — who shows up, who stays, who leaves — but it under-describes the ceiling. The moments people cite as the best of their lives often involve exactly the non-transactional: loyalty that cost something, generosity with no ledger. The mentor's own text smuggles this back in through the back door — her ideal relationship is one where both people 彼此成就, build each other up.`,
        insight: `"关系的本质是交换。" — The essence of relationship is exchange. "没有永恒的关系,只有永恒的利益。" — There are no eternal relationships, only eternal interests. (Source: 关系智慧 / 关系核心认知 · 铁律 1)`,
      },
      {
        heading: "Rules Protect Everyone",
        body: `Iron rule nine is the chapter's most quietly radical: 立规则是保护双方利益 — establishing rules protects both parties' interests. The document's diagnosis of most relationship collapse is structural, not emotional: people use talk about feelings (谈感情) as a substitute for agreed rules, and then act shocked when ambiguity is exploited. Its 会员制逻辑 — membership logic — follows: a relationship at stage one gets stage-one benefits; commitment, access, and sacrifice scale with verified investment, not with hope.

This principle generalizes far beyond romance, which is why we place it near the center of the framework. Any recurring relationship — business partners, family, close friendships — benefits from the question the document implies: what are the actual rules here, and did we ever agree on them, or have we been running on assumptions and resentment? Rules, in this framing, are not the death of warmth but its container; the mentor notes that relationships without reciprocal exchange slowly drain, 有互换就是补,没有互换就是耗 — with mutual exchange the account is replenished, without it the account is drawn down.

A fair boundary on the boundary-setting: rules work where both parties can negotiate them. Where power is wildly unequal — a junior employee, a dependent partner — "just set rules" understates the risk. The document elsewhere handles this with its positioning theory, to which we turn next.`,
      },
      {
        heading: "Position, Perception, and Reciprocity",
        body: `Rules six and seventeen form the framework's spine. Rule six: how others treat you depends on your strength and perceived value — people admire the strong and test the weak; when you are strong, even offhand remarks land as wisdom, and when you are weak, even correct ones get picked apart. The seven theories at the chapter's end supply the dynamics: 高低位理论 (high-low position) says early-stage relationships follow objective position — who supports whom — while deeper ones follow emotional position, where the one who has invested more sits lower.

Two further laws complete the machinery. 沉没成本定律 — the sunk-cost law — argues that investment binds: someone who has committed time, effort, and money becomes harder to walk away from. 预期管理定律 — expectation management — warns that wrong expectations produce wrong emotions produce distorted actions; set expectations from present facts, not from hoped-for futures.

The editorial caution is the same one we attached to 配得感 in the mindset article: perceived value is real in its consequences but is not the same as human worth. A person at a low point in life is not worth less; they are *read* as worth less, by a reading that the document both describes and teaches its readers to exploit. Use the reading to protect yourself; be careful about becoming the reader.`,
      },
      {
        heading: "Loyalty Without Fairy Tales",
        body: `The chapter's most quoted rule is its bleakest: 没有绝对忠诚 — there is no absolute loyalty. Whether a partner stays faithful, the document argues, depends on four resources: time, space, money, and energy — and on whether the cost of betrayal exceeds its price. The accompanying line is pure mentor: 成年人不会因为道德压迫而不出轨,他只会在衡量了成本之后觉得划不来而守住自己的底线 — adults do not abstain because of moral pressure; they abstain after weighing the cost and finding it not worth it.

Weigh this claim carefully, because it is the one most likely to be either swallowed whole or rejected whole — and both errors cost. As a description of *risk management*, it is shrewd: people are more faithful in environments where betrayal is expensive, attention is present, and the relationship keeps delivering value. As a *complete theory of human beings*, it fails; plenty of people stay from identity, faith, attachment, or plain decency, not arithmetic. The document itself holds both: its prescription for the woman reading is 过情关 — passing the emotional gate: knowing clearly that no one can mentally manipulate you or create lasting physical dependence in you.

That final idea is, we would argue, the real payload. Whether or not the cynicism about others is accurate, the freedom from *needing* it to be false is worth having. A relationship chosen without desperation is the only kind in which the exchange framework ever stops being load-bearing.`,
      },
    ],
    practicalApplication: `Audit one important relationship this week against three questions from the framework: (1) What is actually being exchanged here — time, money, care, access, energy — and is the flow reciprocal or one-directional? (2) What rules exist, and were they ever explicitly agreed, or merely assumed? Name one rule you want and raise it. (3) What expectations am I holding that current facts do not support? Downgrade one expectation to match reality, and notice whether your emotional state stabilizes. The goal is not to ledger-ize love; it is to find the one leak you have been pretending not to see.`,
    reflectionQuestions: [
      "In your closest relationship, what is exchanged — and when did you last check whether the exchange is mutual?",
      "Which of the eighteen iron rules do you instinctively resist, and what does that resistance protect?",
      "Where are you holding expectations that present facts stopped supporting months ago?",
    ],
    relatedScripts: ["giving-vs-asking", "spending-shows-love"],
    relatedCases: ["asking-for-investment-early", "exiting-low-cost-holding"],
    relatedInsights: ["relationships-run-on-exchange", "value-is-signaled-not-self-declared"],
    relatedArticles: ["healthy-boundaries-in-love"],
  },

  // ---------------------------------------------------------------------------
  // source: 第二板块 关系智慧 / 四、关系危机处理 + 第一板块 认知觉醒 / 四、实操方法(建立边界)
  {
    kind: "article",
    slug: "healthy-boundaries-in-love",
    title: "Boundaries, Exit Signs, and the Dignity of Not Explaining",
    subtitle:
      "The mentor's crisis-handling chapter: how to set rules before warmth, read the signals that say leave, and exit without self-destruction.",
    summary:
      "From 先小人后君子 to the stop-loss signals of a dying relationship — a practical guide to boundaries that protect both people, and to leaving without losing yourself.",
    category: "relationships",
    topic: "boundaries",
    tags: ["Practical Guide", "Framework"],
    cover: "art-boundaries",
    author: AUTHOR,
    publishedAt: PUBLISHED,
    readingTime: 8,
    takeaways: [
      "The source's boundary method is 先小人后君子 — be the 'villain' first: establish cool, clear rules before offering warmth, so warmth lands as generosity rather than default.",
      "Stop-loss signals are concrete: rising irritability and anxiety, worsening state, falling self-worth, lost trust, mutual suspicion and internal friction.",
      "The document treats adult dignity as brevity: non-reply is refusal, answering beside the point is reluctance to tell the truth, and over-explaining weakens your position.",
      "Accepting departure is framed as clarity, not failure: someone leaving usually means they no longer need you — which says nothing about your worth.",
    ],
    sections: [
      {
        heading: "Rules Before Warmth",
        body: `The document's boundary formula has a deliberately provocative name: 先小人后君子 — be the petty person first, the gentleman second. The sequence is the substance. When entering any consequential relationship, the mentor prescribes establishing the rules while you are still cool-headed and slightly distant: what you will and will not accept, what costs what, what behavior ends things. Only after the rules are standing do you add warmth. The psychology is sound for the framework's own logic: generosity that was always going to be there is read as the baseline and exploited; generosity that follows structure is read as a gift.

Rule-setting, in her system, is not hostile. Iron rule nine in the relationship chapter states the protective function plainly: 立规则是保护双方利益 — rules protect both parties. Ambiguity is not kindness; it is a loan both sides will eventually call in. A partner who knows exactly where the lines are spends no energy testing them, and a partner who tests them anyway has given you information cheaply.

The editorial boundary: 先小人后君子 works in relationships where both parties have real exit options and roughly comparable leverage. Where there is a large power gap, rules set coldly can simply be overridden. The document's own remedy is the wider framework — build your value and alternatives until your rules have weight — which is a slower answer but a more honest one than any script.`,
        insight: `"先小人后君子。" — Be the petty person first, the gentleman second: establish the rules while you are still cool, then add warmth on top of structure. (Source: 认知觉醒 / 实操方法 · 3)`,
      },
      {
        heading: "The Signals That Say Leave",
        body: `The crisis-handling chapter opens not with tactics but with a checklist of stop-loss signals: 脾气越来越暴躁焦虑 — temper growing more irritable and anxious; 状态越来越糟 — your overall condition worsening; 价值越来越低 — your sense of your own value falling; 失去信任,没有安全感 — trust gone, security gone; 互相猜疑内耗 — mutual suspicion and internal friction. The document's summary sentence is worth quoting exactly: 好的感情一定彼此成就,一起堕落就止损 — a good relationship necessarily builds both people up; if you are decaying together, cut the loss.

Notice what the list measures: not the other person's crimes, but your own trajectory. The mentor does not ask "did they cheat" as the primary question; she asks what the relationship is doing to your nervous system, your self-regard, your direction. This is a more robust diagnostic than the dramatic-event test, because decay usually arrives quietly — a slow drop in sleep quality, a slow rise in self-doubt, a slow narrowing of your world — long before any single provable offense.

As a balance: every long relationship contains rough stretches, and the checklist cannot tell you which stretch is weather and which is climate. The distinguishing question the document implies is directional — is this rough patch moving us toward mutual building or mutual decline? Trends, not snapshots.`,
      },
      {
        heading: "The Dignity of Not Explaining",
        body: `Few sections of the source are as quoted as its rules of adult dignity. 不回复就是拒绝 — no reply is a refusal. 答非所问就是不想说真话 — answering beside the question means not wanting to tell the truth. 沉默就是拒绝 — silence is a refusal. 忽冷忽热就是你偶尔有点用但又不是很有用 — hot-and-cold means you are occasionally somewhat useful, but not very. And the command that follows: 别解释 — do not explain. The more you explain, the document says, the weaker your presence becomes, and the more openings you hand others to pick at.

There is real craft here, and it deserves fair statement. Explanation, in the mentor's analysis, is rarely information transfer; it is usually a bid for approval or a bid to reverse a decision the other party has already made. Neither bid works. The person who has decided to leave does not stay for your closing argument, and the person testing your boundaries reads your justification as negotiability. Brevity — a closed door, a short sentence, a change of subject — is the only register that cannot be argued with.

The balanced view, which the document's own relationship-maintenance sections support: inside a healthy, ongoing relationship, silence is not a tool but a toxin, and explanation is not weakness but maintenance. These rules are for exits, tests, and boundary violations — the moments when words have stopped being currency. Used inside a good relationship, they will corrode it. Know which room you are in.`,
      },
      {
        heading: "Walking Away Whole",
        body: `The chapter's philosophy of departure rests on one reframe: 别人离开不是你做错什么,是他不再需要你了 — someone leaving is not evidence you did something wrong; it is evidence they no longer need you. Need, the document insists, is the engine of most attachment; when the need moves, the attachment moves. Internalizing this is presented as liberation — from the audit, from the apology tour, from the reconstruction of every mistake you might have made.

Its most famous line handles betrayal with the same unsentimental register: 男人就像一张钞票,掉到地上沾到了狗屎,捡不捡,取决于他是美元,还是索马里币 — a man is like a banknote that fell on dog excrement; whether you pick it up depends on whether it is a dollar or Somali shillings. The point, beneath the shock phrasing, is a genuine decision principle: betrayal does not automatically end a relationship; value does. Rebuild where the underlying relationship is worth rebuilding; discard where it is not — and make the call on worth, not on pride or on sunk time.

We add the editorial note this framing earns: a relationship's "denomination" is not only its financial value, and a reader who prices only money will reproduce the same error in reverse. Count also what the relationship does to your health, your growth, your other bonds. The mentor's wider system — 彼此成就 as the test — already contains that fuller ledger.`,
      },
    ],
    practicalApplication: `Run the stop-loss checklist against your current closest relationship this week, scoring each signal from zero (absent) to three (severe): rising irritability, worsening overall state, falling self-worth, lost trust, lost security, mutual suspicion. If the total surprises you upward, do not act on the surprise — act on the highest-scoring item. Name it to yourself precisely, then decide whether it is weather (a phase with a cause and an end) or climate (a trend with a direction). If it is climate, apply the document's next rule: quiet, brief, no over-explanation.`,
    reflectionQuestions: [
      "Which of your rules have you never actually stated out loud — and what do you predict would happen if you did?",
      "Looking at your last relationship's end: which of the six stop-loss signals were visible six months before the ending?",
      "Where in your life are you still explaining to someone who has already decided? What would brevity cost you, and what might it buy?",
    ],
    relatedScripts: ["declining-an-expensive-gift", "if-you-leave-i-wont-cling"],
    relatedCases: ["exiting-low-cost-holding", "not-locking-onto-one-option"],
    relatedInsights: ["know-when-to-cut-losses", "value-is-signaled-not-self-declared"],
    relatedArticles: ["relationships-as-exchange", "emotional-stability"],
  },

  // ---------------------------------------------------------------------------
  // source: 第三板块 事业成长 / 一、搞钱思维的核心认知 + 二、财富积累的具体方法
  {
    kind: "article",
    slug: "wealth-mindset",
    title: "Money Follows Value: The Career Chapter's Core Economics",
    subtitle:
      "On exchange, position, and leverage — why the mentor says the person staring at money never makes any.",
    summary:
      "The wealth chapter distilled: earning is exchange, position decides price, poverty is an outcome of systems rather than a verdict on character, and the long game beats the fast one.",
    category: "career",
    topic: "wealth-mindset",
    tags: ["Perspective", "Framework", "Practical Guide"],
    cover: "art-wealth-mindset",
    author: AUTHOR,
    publishedAt: PUBLISHED,
    readingTime: 8,
    takeaways: [
      "赚钱的本质是交换和买卖 — earning is exchange: you are paid for solving problems, and the person staring at money rarely makes it while the person doing the work does.",
      "位置决定价值 — position decides value: the same stone sells for twenty at a market and two thousand outside an antique shop.",
      "The highest-leverage move is converting single-sale time into multiply-sale assets — having your own 生产资料 (means of production).",
      "穷 is framed as a 果 — an outcome of thinking, habits, and disposition — which makes it changeable, not a life sentence.",
      "Wealth compounds through systems and relationships long before it shows up as income; 钱不是慢慢赚出来的.",
    ],
    sections: [
      {
        heading: "Earning Is Exchange",
        body: `The career chapter opens by refusing the most common framing of money. 赚钱的本质是交换和买卖 — the essence of earning is exchange, buying and selling; you are paid because you solve a problem or provide value for someone. From this follows the chapter's most quoted inversion: the person who stares at money does not earn it, and the person who concentrates on doing the thing well finds money arriving as a byproduct. 钱不是你追来的,而是被你吸引来的 — money is not chased down; it is attracted.

For readers raised on salary thinking, the sharper version of the same point is rule three: convert single-sale time into multiply-sale time. A job sells the same eight hours once, every day, forever. A film, a course, a product, a system — each is built once and sold without end. The document names the underlying asset with Marxist vocabulary worn smooth by use: 生产资料, the means of production. The advice is not to quit and make content; it is to notice which of your hours are being sold once and to begin, however slowly, building something that sells twice.

The balanced frame: exchange-thinking explains earned income well and inherited or rent-extracted wealth poorly, and "just build assets" underestimates the risk-bearing it requires. But as a daily lens — what problem did I solve today, for whom, and did anyone pay for it — it is bracingly clarifying.`,
        insight: `"盯着钱的人赚不到钱,把事做好的人钱自然来。" — The person who stares at money cannot earn it; the person who does the work well finds money arriving on its own. (Source: 事业成长 / 搞钱思维 · 1)`,
      },
      {
        heading: "Position Decides Price",
        body: `The chapter's most teachable image is a stone. The same rock sells for twenty at a street market and two thousand outside an antique shop: 位置决定价值 — position determines value. The corollary stings: 最辛苦的人赚钱最少 — the hardest-working people earn the least, because effort is priced where it is performed, and most effort is performed in low-priced positions. Sweat is abundant; positioned sweat is not.

This principle extends in every direction the document cares about. Geography is position — the same skills command different prices in different cities, which is why the mentor lists 换城市 among her legitimate life edits. Niche is position. Platform is position. Even social positioning is position: a later section of the same chapter notes that recognition from people without purchasing power is worth nothing, while a single introduction from the right room can redirect a career. None of this negates skill; it says skill is multiplied or divided by where it stands.

We note the boundary carefully, because this lens can curdle into contempt for honest low-position work. Position is partly choice and partly inheritance; not everyone can or should relocate, and a society where only positioned effort is valued is a worse society. The practical takeaway stands anyway: audit your position before you double your effort. Effort in the wrong market is a treadmill.`,
      },
      {
        heading: "Poverty as Outcome, Not Verdict",
        body: `The chapter's most absolute claim — and the one requiring the most careful editorial handling — is rule four: 穷是一种果. Poverty, in the mentor's framing, is a fruit: the result of thinking, cognition, mindset, character, and habits compounded over years. 想脱贫,必须和以往的认知、习惯、天性对着干 — to escape it, you must actively fight your former cognition, habits, and nature. She adds a first principle for the doing: 信息差是搞钱的第一性原理 — information asymmetry is the first principle of making money; treat the search for information gaps as daily as breathing and eating.

Stated as the mentor states it, this is a psychology of total self-responsibility. Its power is real: it returns agency to the person in the mirror and forbids the comfort of a fixed verdict. Its danger is equally real: it slides easily into blame — of oneself, and worse, of the poor — and it underweights structure, luck, health, and starting conditions, which the mentor elsewhere acknowledges when she treats 出身 as scripting a life's first twenty years. We keep both. The frame is medicine for a specific patient: the able, healthy, connected reader who has quietly concluded that her situation is permanent. It is not a theory of why poverty exists.

The practical half of the chapter reinforces the agency reading: 不要等万事俱备,先做了再说 — do not wait for perfect conditions; successful people are forced onto the stage with the ducks still unherded. 先卖出去再说 — sell it first, learn as you deliver. Imperfect motion beats perfect waiting, because only motion generates the feedback that improvement requires.`,
      },
      {
        heading: "The Long Game and the Lever",
        body: `The chapter closes by correcting the timeline most people imagine. 钱不是慢慢赚出来的 — money is not earned slowly, year by year; it is what happens after years of relationship-building, cognition-building, and skill-building converge at a point, and one opportunity is seized for a large result. 赚长远的钱 — earn long-money, not fast money: build the system and the customer base early; the explosion comes at a node, not along a slope. The mentor's metaphor is agricultural: 农耕逻辑 — farming logic — over 游牧思维 — nomad logic; plant, tend, harvest, in that order, resisting the游牧 urge to wander to the next patch whenever this one looks slow.

Two instruments complete the kit. The first is 敢于做取舍 — the courage to choose: every decision asks only two questions — what do I actually want, and what can I give up for it? 纠结等于慢性自杀 — endless deliberation is slow suicide; the document's action rule (treated fully in the companion method on decision-making) is to decide by moving. The second is 杠杆 — leverage: external levers of trend and city, internal levers of network, repeat-purchase products, team, and technology. Find the lever rather than the extra shift.

None of this is fast, and the document does not pretend otherwise. Its promise is directional: the person who stops selling hours once, starts standing in better positions, and builds things that sell twice is playing a different game — one whose scoreboard becomes visible only after years.`,
      },
    ],
    practicalApplication: `This week, do three audits the chapter implies. First, the position audit: list where your current income comes from and honestly name the market that prices it — would the same skill earn more in a different niche, platform, or city? Second, the single-sale audit: count your weekly hours and mark which are sold once; pick the smallest viable piece of work that could be sold twice and give it two hours this week. Third, the two-question audit on your largest current indecision: write what you actually want, write what you are willing to give up for it, and if both answers are real, act within seven days.`,
    reflectionQuestions: [
      "Where are you working twice as hard to avoid the risk of changing position?",
      "Which of your hours are sold once, and what would the smallest 'sold-twice' version of your work look like?",
      "What are you currently 'waiting until ready' on — and what would selling it first actually cost you?",
    ],
    relatedScripts: ["working-with-benefactors"],
    relatedCases: ["selling-what-you-know", "asking-for-investment-early"],
    relatedInsights: ["earn-by-solving-sell-time-once", "give-first-in-upward-relationships"],
    relatedArticles: ["career-leverage"],
  },

  // ---------------------------------------------------------------------------
  // source: 第三板块 事业成长 / 三、向上社交策略 + 四、个人品牌与价值提升 + 五、精力管理与效率 + 六、事业经营原则
  {
    kind: "article",
    slug: "career-leverage",
    title: "Beyond Hard Work: Upward Circles, Personal Brand, and Energy Economics",
    subtitle:
      "The career chapter's second movement — where growth actually comes from when effort stops being the bottleneck.",
    summary:
      "Once effort is table stakes, the source says, careers are built through the rooms you enter, the brand you broadcast, the energy you protect, and decisions made by moving.",
    category: "career",
    topic: "career-growth",
    tags: ["Practical Guide", "Framework"],
    cover: "art-career-growth",
    author: AUTHOR,
    publishedAt: PUBLISHED,
    readingTime: 8,
    takeaways: [
      "向上社交而非向下炫耀 — socialize upward, not downward: the same dinner compounds differently depending on the table.",
      "With people of higher position: give first, never poach, carry gratitude in your language — and let uniqueness, not flattery, deepen the bond.",
      "Speaking well is the lowest-cost marketing; a personal brand is built on content with value, emotional texture, and shareability.",
      "精力管理比时间管理更重要 — energy management beats time management; focus over frequency, and sleep as the base layer.",
      "行动推动决策 — decisions are made by moving: set the action standard, and make the choice correct rather than waiting to find the correct choice.",
    ],
    sections: [
      {
        heading: "Climb Sideways First: Upward Socializing",
        body: `The career chapter's social section opens with a rule of direction: 向上社交而非向下炫耀 — socialize upward, not downward. Do not take the homecoming-tour mindset to your old circle to display how far you have come; the same evening, spent at a better table, compounds. The section's most quoted line states the return with unusual honesty: 向上社交不一定能让你马上挣到钱,但它可以让你知道钱在哪儿 — upward socializing may not earn you money immediately, but it shows you where the money is. Information about opportunity, in this framing, flows through rooms before it flows through job boards.

The etiquette the document prescribes runs against the grain of anxious ambition. With people of higher position: do not take first — give first; do not poach their clients; never treat access as owed; and keep gratitude explicit in your language. The underlying principle is 去功利化的无痕社交 — de-mercantilized, traceless socializing: be of service to everyone as a baseline disposition, so that no single relationship carries the visible weight of an ask. Entry is by common ground — a shared origin, industry, interest — but depth is by individuality: 以共性入圈,以个性深交. You enter the room on what you share; you stay in it on what only you bring.

The editorial caveat, given the framework's own exchange theory: giving-first works as a long game only if you protect yourself from becoming a utility. The document assumes a reader building her own base in parallel — which its brand and value sections supply.`,
      },
      {
        heading: "A Brand, Not a Billboard",
        body: `The personal-brand section begins with the cheapest asset in the kit: 把话说好是营销自己最低成本的方式 — speaking well is the lowest-cost form of marketing yourself. Its formula: content with genuine value, emotional texture, and social transmissibility. The mentor's blunt corollary — 会造梦的人就能赚到钱 — those who can build dreams for others can earn, names the emotional function of all branding: not information but aspiration, a picture of a life the audience wants to enter.

Her most concrete advice concerns the modern shop window, the social feed: roughly thirty percent presence, fifty percent substance — accumulated experience and forward-looking thinking — and twenty percent daily life; more soft presence than hard selling. Around this she builds the differentiation strategy: compete on multiple dimensions — appearance, horizon, cognition, craft — but ultimately 聚焦最长板, focus the longest board. A brand is not a well-rounded person; it is one unmistakable strength, visible from a distance.

Two notes of context per our editorial standard. First, the document's famous Fake it until you make it is presented here as aesthetic — when the shell becomes beautiful, vitality follows — which is at best half true; shells without substance collapse on contact, and the same chapter's insistence on real skill and kept promises is the necessary counterweight. Second, 被没有购买力的人认可毫无意义 — recognition from people without purchasing power means nothing — is a market statement, not a human one. A brand has a market; a person has a life. Confusing the two is the section's principal risk.`,
        insight: `"不是找到正确的选项,而是让选择变正确。" — It is not about finding the correct option; it is about making your choice correct. (Source: 事业成长 / 事业经营原则 · 6)`,
      },
      {
        heading: "Energy Is the Real Currency",
        body: `The efficiency section re-prices the resource most planning systems treat as scarce. 精力管理比时间管理更重要 — managing energy matters more than managing time; the hours exist, but only some of them are spendable, and the spender must be funded. Its base layer is almost comically unfashionable: 睡足觉是能量来源 — adequate sleep is the energy source. Life is a marathon, the document notes, and the under-slept run at low frequency and underperform everywhere at once.

Above the base sit three disciplines. 聚焦而非高频 — focus, not frequency: outcomes are set by intensity and depth, not by repetition; one profound hour outperforms five shallow ones. 延迟满足 — delay gratification: high-value, high-return work requires sediment and accumulation, and the appetite for instant results is precisely what the farming-logic section of the wealth article warns against. And 破除焦虑,拥抱松弛 — dissolve anxiety, embrace slack — with the now-familiar tool: anxiety's antonym is the concrete; a vague dread becomes a task list the moment it is specified.

We flag the cultural context for balance: the document was distilled from a creator-economy mentor whose clientele skews toward self-employed women, for whom energy genuinely is the production input. A salaried parent of small children may find "protect your energy" read as one more demand. The portable core is smaller and sturdier: name your two or three highest-value hours, defend them for your highest-value work, and treat sleep as infrastructure rather than indulgence.`,
      },
      {
        heading: "Decide by Moving",
        body: `The career chapter's closing principle resolves the analysis-paralysis its own abundance of strategy could induce. 行动推动决策 — action drives decision. The document's formulation: do not search for the right option; set an action standard or metric for the other party or for the situation — if the results meet the standard, advance; if not, withdraw. 不是找到正确的选项,而是让选择变正确 — the task is not to find the correct choice but to make the choice correct. Waiting for certainty, in this logic, is itself a decision — usually the most expensive one, since it spends the only non-renewable input: the time in which compounding could have happened.

The principle appears everywhere once seen. Selling before you feel ready is action-driven decision; so is the two-question choice rule from the wealth article (what do I want, what will I give up); so is the mentor's pricing doctrine that price filters the customer base — you do not find your market by thinking, you find it by quoting and watching. Even the social section assumes it: access to better rooms begins with showing up in them imperfectly.

As the career block's summary, then: effort buys admission; position multiplies it; rooms redirect it; brands broadcast it; energy funds it; and decisions about all of the above are made by moving, not by waiting to see the whole board. The document's final career advice is also its first — 强大自己是解决问题的唯一出路 — with the word "strong" now carrying its full, unsentimental, practical weight.`,
      },
    ],
    practicalApplication: `Choose one room, one broadcast, one energy rule, and one decision. Room: identify the single gathering, community, or person one tier above your current circle and engineer one genuine contribution into it this month — help first, ask nothing. Broadcast: publish one piece of substantive thinking in your field, weighted toward value rather than promotion. Energy: name your two best hours and defend them for your highest-value work, plus a fixed sleep floor. Decision: take the stalled choice, write the action standard that would settle it, and act on whatever the next seven days reveal.`,
    reflectionQuestions: [
      "Which room is one tier above yours right now, and what could you genuinely contribute there before asking for anything?",
      "What is your single longest board — and are your daily hours actually stacked behind it?",
      "Which decision are you currently treating as a search for the right option when it could be treated as an experiment to make one option right?",
    ],
    relatedScripts: ["working-with-benefactors"],
    relatedCases: ["upward-networking-without-begging", "selling-what-you-know"],
    relatedInsights: ["earn-by-solving-sell-time-once", "value-is-signaled-not-self-declared"],
    relatedArticles: ["wealth-mindset", "strong-vs-fragile-mindset"],
  },

  // ---------------------------------------------------------------------------
  // source: 编辑部原创专题（editorial original） — 主题: 女性职业中断后重返职场。
  // 方法论嫁接自源文档：认知篇「把短板重新造句」(reframing)、财富篇「离钱最近/先卖出去」、
  // 事业篇「Z字形/先付出」。无虚构数据；结构性论述为编辑观点，均明示。
  {
    kind: "article",
    slug: "returning-after-a-pause",
    title: "Returning After a Pause: Re-Entry Without Apology",
    subtitle:
      "Career breaks are a common reality of women's working lives and a strangely unwritten topic. What actually helps when you go back — narrative, evidence, and the discipline of not apologizing.",
    summary:
      "An editorial essay on going back to work after a break: why the gap is a fact rather than a verdict, how to tell the story as continuity, and how to treat re-entry as a market problem instead of an identity problem.",
    category: "career",
    topic: "career-reentry",
    tags: ["Perspective", "Practical Guide"],
    cover: "art-career-reentry",
    author: AUTHOR,
    publishedAt: PUBLISHED,
    readingTime: 7,
    takeaways: [
      "The gap is a fact of your timeline, not a verdict on your capability; the apology habit costs more than the gap itself.",
      "Re-entry storytelling works as continuity — the pause reframed as part of the arc, not a hole in it.",
      "Under the archive's exchange logic, re-entry is a market problem: prove value in small, visible loops rather than pleading for a fresh chance.",
      "Protecting earning capacity during the break — even in miniature — changes the negotiating position later.",
    ],
    sections: [
      {
        heading: "The Gap Is a Fact, Not a Verdict",
        body: `Career pauses arrive uninvited and almost never announce themselves as temporary. Care for children or parents, a relocation, illness, a burned-out resignation that was necessary at the time — the reasons differ, but the shape is familiar: one day you are a professional, and then, for a season, you are something else. The first thing to name honestly is the asymmetry this pause creates. The world of work keeps moving while you are away: tools update, networks cool, the version of you that colleagues remember quietly expires.

What makes re-entry harder than it needs to be is rarely the gap itself. It is the story told about the gap — most of all by the person returning. The instinct to apologize, to minimize, to say "I was just home with the kids" in a tone that asks forgiveness, concedes the frame before anyone else has imposed it. The archive's cognition chapter has a useful idea here, borrowed from its treatment of perceived weaknesses: 把短板重新造句 — re-sentence the shortcoming. The pause is not a hole in the résumé. It is a documented stretch of your life in which you ran something harder than most projects: a household, a recovery, a transition, often with no staff and no budget.

We state this as editorial position, not as research: we know of no honest dataset that settles what employers "really" think of career breaks, and anyone who quotes one confidently should be asked for it. What is observable is simpler — candidates who narrate the pause as continuity get to keep the pen. Candidates who apologize hand it over.`,
      },
      {
        heading: "Tell the Story as Continuity",
        body: `The re-sentence idea deserves practical use, because it changes what you say. The apology version of a pause sounds like: "I took some time off to be with my family, but I'm ready to get back to it now." The continuity version sounds like: "I spent three years running the hardest operations role of my life; here is what it taught me about logistics, negotiation under constraint, and finishing things. Now I'm returning to paid work, and I've kept my skills current in these specific ways." Both describe the same life. Only one of them lets the listener see a professional.

The archive's own case material supports the mechanics, if not the setting. In the documented reframing case, a reader with an undistinguished profile stopped repeating the deficit and started narrating the capability — the same facts, re-ordered around what she could do — and then verified the new story with small, checkable actions. Re-entry follows the same sequence. First the narrative: the pause as part of the arc, with skills named rather than implied. Then the evidence: the narrative is worthless if it is only prettier, which is why the next step matters more.`,
        insight: `"把短板重新造句" — Re-sentence the shortcoming: the same facts, re-ordered around capability rather than deficit, then verified with small actions. (Source: 认知觉醒 / 实操方法 · reframing case)`,
      },
      {
        heading: "Re-Entry Is a Market Problem, Not an Identity Problem",
        body: `Here the archive's exchange logic earns its keep. In its framing, income follows reliably delivered value; doors open for demonstrated capability, not for deservingness. Translated to re-entry, this is actually good news, because it means the task is concrete: build small, visible proofs of value, priced low enough to be hired quickly and scoped tightly enough to finish well.

The archive's business chapter prescribes the same move for beginners: do the thing closest to money first, and sell it before you feel ready — 先卖出去再说. A returning professional has a faster version available: one freelance project, one advisory call, one volunteer rebuild of a broken process at a school or nonprofit, one visible artifact with a name and a date on it. Each loop converts the abstract question "am I still employable?" into a smaller, answerable one. And because the exchange lens cuts both ways, it also justifies protecting your position during the pause itself: keeping a foot in the market — part-time work, maintenance of a license, a standing relationship with former colleagues — is not ambition leaked away from the family. It is insurance, and it changes the negotiating position on the day you return.

A final editorial note on scope: this essay describes a strategy for one common situation. It does not pretend that structural obstacles — discrimination, thin childcare options, credential regimes — disappear with better narrative. They do not. The frame offered here is only about what remains yours to control, which, after honest accounting, is still quite a lot.`,
      },
    ],
    practicalApplication:
      "Write both versions of your pause story — the apology and the continuity — in three sentences each, aloud. Then list the smallest paid or unpaid loop you could complete in the next thirty days that would give the continuity version a piece of verifiable evidence. Schedule it before editing the résumé; the story is easy once the proof exists.",
    reflectionQuestions: [
      "Where in your current narrative about your working life are you still apologizing — and who taught you that tone?",
      "What is the smallest visible artifact you could ship in the next month that would make your continuity story checkable?",
      "During your last or next pause, what is the one thread of market contact you will deliberately keep alive?",
    ],
    relatedScripts: ["working-with-benefactors"],
    relatedCases: ["reframing-a-weakness"],
    relatedInsights: ["earn-by-solving-sell-time-once"],
    relatedArticles: ["career-leverage", "financial-autonomy-first-freedom"],
  },
  // ---------------------------------------------------------------------------
  // source: 认知觉醒/三、道德与人性是两套规则 + 事业成长/贵人相处之道(先付出) +
  // 关系智慧/价值是被信号出来的 — 职场语境下的编辑迁移，各出处已在 insight 块标注
  {
    kind: "article",
    slug: "the-unwritten-rules",
    title: "The Unwritten Rules: Reading How Workplaces Actually Work",
    subtitle:
      "Every organization runs on two rulebooks — the published one and the practiced one. The archive's unsentimental lens on the second, and where to draw the line at becoming it.",
    summary:
      "How to read the informal layer of workplaces — visibility, reciprocity, and quiet power — through the archive's exchange lens, with the editorial boundary that reading a game is not the same as playing it cynically.",
    category: "career",
    topic: "value-exchange",
    tags: ["Perspective", "Practical Guide"],
    cover: "art-hidden-rules",
    author: AUTHOR,
    publishedAt: PUBLISHED,
    readingTime: 7,
    takeaways: [
      "The mentor's premise: moral rules and human-nature rules are two different rulebooks (道德与人性是两套规则); careers run on both, and confusing them causes most early-career pain.",
      "Value is signaled before it is believed — the archive's claim that worth is read from environment and behavior, not self-description.",
      "Reciprocity opens doors: the documented rule for dealing with benefactors is to give first, concretely, without accounting.",
      "The editorial boundary: learn the unwritten rules to stop being blindsided — not to become someone you would not respect.",
    ],
    sections: [
      {
        heading: "Two Rulebooks",
        body: `The source document states its premise about organizations in one flat line: 道德与人性是两套规则 — moral rules and human-nature rules are two separate rulebooks. The published rulebook says work is evaluated on merit, promotions follow effort, and loyalty is rewarded. The practiced rulebook says something more tangled: visibility matters as much as output, alliances carry information, and people are read constantly through signals they did not know they were sending. The mentor's unsentimental claim is that most early-career pain comes from studying rulebook one while the organization runs on rulebook two.

The claim is a lens, and it should be worn with care. Organizations genuinely do run partly on merit; the unwritten layer is a supplement to the formal one, not a replacement for it, and workplaces vary enormously in how dark their informal layer runs. What survives translation across most of them is the narrower observation underneath: effort that is never observed is indistinguishable, at decision time, from effort that never happened. That single fact justifies learning to read the second rulebook — without requiring you to believe that everything is politics.`,
        insight: `"道德与人性是两套规则" — Moral rules and human-nature rules are two separate rulebooks. (Source: 认知觉醒 · 3)`,
      },
      {
        heading: "Value Is Signaled, Not Announced",
        body: `From the archive's relationship chapter comes a claim the career chapter quietly depends on: value is 被信号出来的 — signaled, not self-declared. People read your worth from your environment, your posture, and the company you keep long before they read it from your self-description. In the workplace this shows up everywhere. The person who narrates their wins in every meeting is not believed; the person whose work arrives finished, early, and legible acquires a reputation that precedes them into the room.

The practical consequence is a discipline, not a performance: make value legible in the artifact, not in the commentary. Write the one-page summary that lets a busy person forward your work. Finish the thing that was only asked at eighty percent. Let your commitments be slightly smaller than your capability, so the delivery is never in doubt. These are signals in the archive's sense — evidence arranged so that it can be read by someone who has thirty seconds. None of them require self-promotion in the corrosive sense, and none of them work, for long, without the substance underneath.`,
      },
      {
        heading: "Give First, Without Becoming Invisible",
        body: `The archive's documented rule for dealing with benefactors — 贵人相处之道 — is disarmingly simple: 不要先索取，要先付出. Do not take first; give first. Do not poach, do not presume, and keep the gratitude specific and spoken. In workplace terms: before asking a senior person for sponsorship, give them something real — a cleaned-up analysis, a solved annoyance, a favor done without invoice. Reciprocity, in this frame, is not flattery; it is the currency of the second rulebook.

Two boundaries keep this from curdling. The first is the archive's own: giving is not performing, and it does not license exploitation — the moment generosity becomes an expectation with no return, the account is closed, politely and finally. The second is editorial. The unwritten rules are best used as a map of hazards, not a manual for manipulation. Reading the room so you stop being blindsided is a skill. Engineering the room so that others are blindsided is a choice — and it is the choice this publication will never endorse.`,
        insight: `"不要先索取，要先付出" — Do not take first; give first, with specific and spoken gratitude. (Source: 事业成长 · 贵人相处之道)`,
      },
    ],
    practicalApplication:
      "Pick one project you are inside right now and write the thirty-second version of its value — the version a busy sponsor could forward without editing. Then identify one senior person whose problem you could solve in under two hours this month, and solve it without mentioning it again. Those two acts are rulebook-two literacy in practice.",
    reflectionQuestions: [
      "Where have you been studying rulebook one while your organization visibly runs on rulebook two?",
      "What does your current work signal to someone who has thirty seconds — and is that the signal you intend?",
      "Whose generosity have you received without ever making the gratitude specific?",
    ],
    relatedScripts: ["working-with-benefactors"],
    relatedCases: ["upward-networking-without-begging"],
    relatedInsights: ["value-is-signaled-not-self-declared", "give-first-in-upward-relationships"],
    relatedArticles: ["career-leverage", "returning-after-a-pause"],
  },
  // ---------------------------------------------------------------------------
  // source: 财富篇金句 —「经济独立是人格独立的第一步」「财富代表话语权……金钱是给了你
  // 说不的权利」「钱不是你追来的，而是被你吸引来的」+ 搞钱篇「做离钱最近的事」
  {
    kind: "article",
    slug: "financial-autonomy-first-freedom",
    title: "Financial Autonomy Is the First Freedom",
    subtitle:
      "The archive's most repeated career claim is blunt: economic independence is the first step of personal independence. What that line gets right, where it overreaches, and how to build the autonomy it points at.",
    summary:
      "A grounded reading of the archive's financial-independence doctrine — the right to say no, money as attracted rather than chased, and the practical arithmetic of autonomy without worship of money itself.",
    category: "career",
    topic: "wealth-mindset",
    tags: ["Perspective", "Practical Guide"],
    cover: "art-financial-autonomy",
    author: AUTHOR,
    publishedAt: PUBLISHED,
    readingTime: 7,
    takeaways: [
      "The archive's founding claim: 经济独立是人格独立的第一步 — economic independence is the first step of personal independence.",
      "Its sharpest corollary: money is the thing that buys you the right to say no.",
      "Money, in this system, is not chased but attracted — earned through value delivered, positioned close to where money moves.",
      "The editorial boundary: autonomy is an instrument of dignity, not a scoreboard; a life reduced to its balance sheet is its own dependency.",
    ],
    sections: [
      {
        heading: "Why Money Comes First in This Archive",
        body: `Among the hundred-plus distilled aphorisms of the source, two about money recur most often, and they are placed deliberately early in the curriculum. The first: 财富代表话语权 — wealth represents the right to speak — and, in the fuller line, money is the thing that buys you the right to refuse. 金钱是给了你说不的权利. The second is the ordering claim: 经济独立是人格独立的第一步. Economic independence is the first step of personal independence.

Read in context, these are not materialism; they are a sequencing argument. The archive's reasoning runs: every other freedom a woman reaches for — to leave a bad relationship, to decline a degrading offer, to disagree with a room more powerful than she is — has a hidden prerequisite, which is the ability to absorb the cost of the refusal. A dependent position quietly vetoes options before they are ever spoken aloud. Hence the ordering: put your economic floor in first, because every other floor rests on it.

The editorial balance belongs in the same paragraph. Money is an instrument of autonomy, not a measure of worth; the archive itself says as much elsewhere, and any reading that turns these lines into "wealth is character" should be rejected on the source's own terms. The claim worth keeping is narrower and sturdier: a person who can say no without catastrophe is structurally freer than one who cannot. Everything else in this essay is footnotes to that.`,
        insight: `"经济独立是人格独立的第一步。" — Economic independence is the first step of personal independence. (Source: 金句库 · 财富认知)`,
      },
      {
        heading: "Earned Through Value, Not Chased",
        body: `The archive's second financial aphorism changes the earning strategy itself: 钱不是你追来的，而是被你吸引来的. Money is not chased; it is attracted. Behind the aphorism sits the exchange logic that runs through the whole business chapter — income follows reliably delivered value, and value compounds when it is positioned where money already moves.

The practical translation, from the same chapter, is the instruction to do the thing closest to money (做离钱最近的事): choose work that touches revenue, margin, or cost — the places where value is already priced — rather than work one step removed and forever explaining its worth. The claim is the archive's opinionated lens, not an economic law; plenty of legitimate careers sit far from the cash register. But as a bias-correction for people socialized to undersell, it points in a useful direction: toward the direct question — what do I do that someone would pay for, this month? — and away from the deferral rituals of endless preparation.`,
        insight: `"钱不是你追来的，而是被你吸引来的。" — Money is not chased; it is attracted. (Source: 金句库 · 搞钱与事业成长)`,
      },
      {
        heading: "Autonomy in Practice",
        body: `Strip the doctrine down to arithmetic and the actionable core is small enough to write on an index card. Know your real monthly number — the floor, not the aspiration. Know your runway — how many months the floor is covered without any income at all. Separate the account from which a refusal can be funded. And notice, without drama, which refusals you currently cannot afford: that list is the honest map of where your autonomy ends today.

Two cautions keep the practice clean. First, nothing in this essay is investment or financial advice, and the archive's bolder financial claims — including the more speculative ones in its later chapters — should be tested against ordinary skepticism before any money moves. Second, autonomy built as hoarding has a known failure mode: the person who cannot spend, cannot give, and cannot rest is not free either; the dependency has simply changed objects. The freedom the archive points at is the ability to choose — which requires both a floor and a life above it.`,
      },
    ],
    practicalApplication:
      "This week, write down your real monthly floor and your current runway in months, on one page. Then list the three refusals you would make immediately if the runway doubled — and mark which of them could be rehearsed now, at a fraction of the imagined cost. Autonomy usually starts smaller than the fantasy of it.",
    reflectionQuestions: [
      "Which no in your life is currently being vetoed by arithmetic — and by whom, historically, was the dependence arranged?",
      "Where does your work sit relative to where money actually moves — and is that distance chosen or inherited?",
      "If your runway were twelve months, what would you do differently next week? What stops you from beginning one tenth of that now?",
    ],
    relatedScripts: [],
    relatedCases: [],
    relatedInsights: ["earn-by-solving-sell-time-once"],
    relatedArticles: ["wealth-mindset", "career-leverage", "choosing-under-real-constraints"],
  },
  // ---------------------------------------------------------------------------
  // source: 社交话术/反框架(354行「我倒喜欢像我妈妈那样的女人…」)+ 认知篇全面祛魅(489行)
  // + 方法论「行动推动决策」 — 家庭责任与职业选择的编辑原创论述
  {
    kind: "article",
    slug: "choosing-under-real-constraints",
    title: "Choosing Under Real Constraints: Family, Ambition, and the Math of a Life",
    subtitle:
      "The family-versus-career question is usually asked as a contest between love and ambition. It is better asked as an allocation problem under real constraints — with the script inspected first.",
    summary:
      "An editorial essay on the hardest allocation question in a working woman's life: whose script you are reading, how to make the trade-off visible as math, and why deciding by moving beats deciding in the abstract.",
    category: "career",
    topic: "career-growth",
    tags: ["Perspective", "Reflection"],
    cover: "art-family-career",
    author: AUTHOR,
    publishedAt: PUBLISHED,
    readingTime: 8,
    takeaways: [
      "The family-versus-career question is an allocation problem under constraints, not a contest between love and ambition — asking it as a contest produces only guilt.",
      "The archive's anti-script instinct applies at home too: the documented reframe against prescribed roles (贤妻良母) works because it answers the frame, not because it wins an argument.",
      "Make the trade-off visible as math — money floor, time ledger, custody of the resume — because invisible constraints make silent decisions.",
      "Decide by moving: small reversible trials beat abstract agonizing, per the archive's own decision method.",
    ],
    sections: [
      {
        heading: "The Question Behind the Question",
        body: `"Family or career?" is almost never the question being asked. The real questions are older and more specific: Whose income can this household absorb losing, and for how long? Whose hours are treated as flexible by default, and who decided that? What happens to the career that pauses — does it wait, or does it quietly expire? Asked honestly, these are engineering questions about a shared life, and they deserve engineering answers: numbers, ledgers, explicit assumptions, and a review date.

The archive's cognition chapter contributes one load-bearing idea to this inspection: 祛魅 — disenchantment. In its fuller form, the prescription is to strip the halo from love, marriage, and ready-made scripts all at once, and to hold what remains with clear eyes. Applied here, disenchantment means refusing the two stock fairy tales in one motion: neither "a good marriage makes the career question moot" nor "a career makes the family question moot." Both are ways of not doing the math. What survives disenchantment is neither cynicism nor romance; it is the actual life, which is workable precisely because it is no longer being asked to be a story.`,
        insight: `全面祛魅与独立 — Disenchant, then choose: strip the halo from love, marriage, and inherited scripts; economic independence is named the first step of the independent life that remains. (Source: 认知觉醒 / 核心规律 · 3)`,
      },
      {
        heading: "Whose Script Are You Reading?",
        body: `Before the allocation can be made honestly, the script underneath it has to be inspected — because most households are running one they never wrote. The archive keeps a small, sharp piece of dialogue for exactly this inspection. When a man says he prefers the 贤妻良母 type — the virtuous wife-and-mother model — the documented reframe does not argue; it answers the frame with a person: "I happen to admire women like my mother — she lives well, keeps her own small career, and is deeply loved. I'd want to be that kind of woman." The move is worth noticing. It declines the role without contempt, it names a concrete alternative, and it relocates the standard from a man's preference to a woman's self-respect.

The same inspection applies inward, and more uncomfortably. Many women are not running a husband's script but their own mother's — or its exact inversion, which is still the mother's script with a minus sign. The test the archive would apply is its oldest one: is this expectation mine to carry, or was it imported without consent? Careers have been abandoned and families postponed on scripts no living person remembered authoring. Finding the actual author is not a reason to reverse any decision; it is the precondition for owning it.`,
      },
      {
        heading: "Design the Trade-Off Deliberately",
        body: `With the script inspected, the allocation can be designed rather than drifted into. Three instruments do most of the work. The money floor from the financial-independence chapter: know the household's real monthly number and each partner's contribution to it, so that any pause is a modeled event rather than a surprise. The time ledger: one honest week of logging, split by person, so that "flexible" stops meaning "hers by default." And custody of the resume: whatever the arrangement, the career that pauses needs a maintenance plan — a kept license, a standing professional relationship, a dated re-entry point — because the resume, unlike the marriage, does not wait.

Then the archive's decision method closes the loop: 行动推动决策 — let action drive the decision. Large life choices made in the abstract tend to stall precisely because the mind cannot simulate them. The alternative is to decide by moving: take the reduced-hours month and observe what it actually costs; trial the return to full-time for a quarter and watch the household absorb it. The archive's framing is transactional in vocabulary and pragmatic in substance — choices become real only when they have been lived at small scale. A trade-off examined this way stops being a verdict on a woman's priorities. It becomes what it always was: a budget, a plan, and a review date.`,
      },
    ],
    practicalApplication:
      "Hold one honest household meeting this month with three documents on the table: the real monthly floor, one logged week of time, and a written maintenance plan for whichever career is currently pausing or at risk of pausing. End the meeting by scheduling the review date before leaving the room.",
    reflectionQuestions: [
      "Which decision in your household was actually made by default — and when did anyone last check it against the current reality?",
      "Whose script are you running on the question of whose career yields — and what would you choose if the author were finally you?",
      "What small, reversible trial of your next arrangement could begin within sixty days?",
    ],
    relatedScripts: ["defining-your-own-role"],
    relatedCases: [],
    relatedInsights: ["anxiety-dissolves-into-specifics"],
    relatedArticles: ["financial-autonomy-first-freedom", "career-leverage", "returning-after-a-pause"],
  },
  // ---------------------------------------------------------------------------
  // source: 知识蒸馏认知篇祛魅纲领(§认知核心纲领「全面祛魅与独立」) + 编辑部原创展开。
  // 金句引用已核对原文(00 文档 L437/L489)。
  {
    kind: "article",
    slug: "a-grand-demystification",
    title: "A Grand Demystification: Taking the Aura Off People, Titles, and Marriage",
    subtitle:
      "The archive calls it 祛魅 — demystification. Not cynicism: clear eyes. What changes when you stop kneeling to what merely shines.",
    summary:
      "Aura is borrowed light. Demystification — seeing love, prestige, titles, and marriage as they actually are — is the first quiet move of an independent self.",
    topic: "self-worth",
    category: "growth",
    cover: "art-demystify",
    tags: ["demystification", "self-worth", "independence", "clear-eyes"],
    author: AUTHOR,
    publishedAt: "2026-11-23",
    readingTime: 7,
    sections: [
      {
        heading: "What Aura Actually Is",
        body: "Some people, institutions, and ideas carry an aura — a glow that makes us smaller in their presence. A prestigious employer. A partner who seems effortlessly certain. The idea of marriage itself, lit up by decades of film and family expectation. The archive's observation is that this glow is mostly **borrowed light**: it is made of our own attention, our own wish, and other people's confidence projected back at us. The person still goes to the bathroom in the morning. The title still describes a job someone has to actually do. Demystification is not contempt. It is simply refusing to kneel to what merely shines. The editorial board's version of this is blunter: you cannot make a clear-eyed decision about anything you have placed on a pedestal. Pedestals are bad vantage points.",
      },
      {
        heading: "祛魅: See the Mechanism, Keep the Warmth",
        body: "The archive names the practice 祛魅 — demystification — and assigns it a specific scope: love, halo, men, marriage, seen plainly, followed by the sentence it always pairs with: economic independence as the first step of personal independence. The order matters. Demystification without independence is just disillusionment, and disillusionment curdles into either bitterness or a new pedestal. Independence without demystification is fragile, because an aura you still believe in can purchase your compliance at any moment. The practice itself is mundane. When you feel the glow, name the mechanism: what does this person, title, or institution actually *do*? Who benefits from my awe? What would I decide if I were unimpressed? You do not have to stop loving what you see clearly.",
        insight: "\"人生是一场盛大的祛魅。\" — Life is one long demystification. (Source: 认知核心纲领; the editorial reading treats it as a practice, not a single disillusionment)",
      },
      {
        heading: "The Pedestal Tax",
        body: "Every pedestal you maintain costs something specific: a decision you would not otherwise make, a standard you stop applying, a question you do not ask. Women are often trained to pay this tax early — to treat certain people and certain life stages as automatically above examination. The alternative is not a cold, auditing temperament. It is the difference between admiration and submission. Admire skill, keep warmth, and still check the bill. The archive's sharpest formulation of the payoff is that you should hold the power to say no in every domain of your life — and awe is precisely what makes saying no feel impossible. A clear eye is not a weapon. It is the price of an unbought yes.",
      },
    ],
    takeaways: [
      "Aura is mostly borrowed light — attention and expectation, not substance.",
      "Demystification and independence are a pair; one without the other becomes disillusionment or fragility.",
      "Awe is what makes saying no feel impossible; a clear eye is the price of an unbought yes.",
    ],
    practicalApplication:
      "Pick one thing that currently glows for you — a person, a title, a life stage. Write down what it concretely does, who maintains its image, and what you have decided *because* it glows. Decide one thing again, unimpressed.",
    reflectionQuestions: [
      "What in my life currently sits on a pedestal — and what is the pedestal costing me?",
      "When I remove the glow, what is left that I genuinely admire?",
      "Which of my yeses were bought by awe rather than chosen?",
    ],
    relatedScripts: ["defining-your-own-role"],
    relatedCases: [],
    relatedArticles: ["strong-vs-fragile-mindset", "financial-autonomy-first-freedom"],
    relatedInsights: ["anxiety-dissolves-into-specifics"],
  },
  // ---------------------------------------------------------------------------
  // source: 知识蒸馏职场沟通章(L189「别解释」) + 编辑部原创展开。
  {
    kind: "article",
    slug: "the-over-explanation-habit",
    title: "The Over-Explanation Habit: Why You Keep Justifying Yourself",
    subtitle:
      "Some of us narrate our every move, as if a tribunal were perpetually in session. It is not. Put the defense brief down.",
    summary:
      "Constant explaining is not thoroughness — it is a bid for preemptive approval. The archive's rule (越解释气场越弱) is blunt; the editorial version keeps the useful part and drops the theater.",
    topic: "emotional-wellbeing",
    category: "growth",
    cover: "art-over-explanation",
    tags: ["over-explaining", "communication", "self-trust", "anxiety"],
    author: AUTHOR,
    publishedAt: "2026-11-23",
    readingTime: 7,
    sections: [
      {
        heading: "The Tribunal That Isn't There",
        body: "Some of us announce our reasoning in advance, justify every choice out loud, and add a closing argument to every email. Watch the habit closely and it confesses: it is not a communication style, it is a **bid for preemptive approval** — an attempt to be exonerated before any accusation has been made. The tribunal is usually empty. The people who genuinely hold power over your life are few, and most of them are not taking testimony. The habit is also expensive: it spends your attention on imaginary cross-examinations, and it trains listeners to expect that your positions are negotiable. If you must explain everything, you have implicitly told everyone that anything might be unjustifiable.",
      },
      {
        heading: "The Archive's Rule, and the Half We Keep",
        body: "The mentor archive states the rule in one line: the more you explain, the weaker your presence — every explanation is an invitation to find fault. As a universal law this is overclaimed presence-theater; some explanations are obligations of respect, and refusing all of them is not strength but rudeness dressed as confidence. The editorial board keeps the half that survives scrutiny: explanations are for people who genuinely need them, in proportion, after the decision — not as a nervous preface to every move. The test is simple. Are you explaining so the other person can *act*, or so that you can *feel acquitted*? The first is communication. The second is the habit, and the habit can be retired without becoming cold.",
        insight: "\"别解释：越解释气场越弱，越给别人挑你毛病的机会。\" — Do not over-explain: the more you explain, the weaker your presence, and the more openings you hand others to find fault. (Source: 职场沟通; an experience-based claim — HerBecoming keeps the useful half: explain for action, not for acquittal)",
      },
      {
        heading: "Replacing the Reflex",
        body: "The habit retreats when the underlying bid is answered elsewhere. Three replacements, in order of depth. First, shorten mechanically: cut every justification to one sentence, then to zero where no one needs it. Second, redirect: notice in the moment whom you are actually addressing — usually an internalized critic, not the person in front of you. Third, and the real work: make a few decisions whose only justification is *I chose this*, and let them stand unaccompanied. Some will draw questions. Answer the real ones plainly. The rest are weather. Presence is not the absence of explanation; it is the absence of the apology underneath it.",
      },
    ],
    takeaways: [
      "Over-explaining is a bid for preemptive approval, not thoroughness.",
      "Explain so others can act — not so you can feel acquitted.",
      "Presence is not the absence of explanation, but of the apology beneath it.",
    ],
    practicalApplication:
      "For one week, audit your written messages: delete every justification that answers a question nobody asked. Count how many disappear. Then try the same aloud, once a day.",
    reflectionQuestions: [
      "Whom am I addressing when I over-explain — this person, or an internalized critic?",
      "Which of my recent decisions would stand on 'I chose this' alone?",
      "What do I fear will happen if I simply stop after the sentence that states the fact?",
    ],
    relatedScripts: [],
    relatedCases: [],
    relatedArticles: ["emotional-stability", "healthy-boundaries-in-love"],
    relatedInsights: ["anxiety-dissolves-into-specifics", "value-is-signaled-not-self-declared"],
  },
  // ---------------------------------------------------------------------------
  // source: 知识蒸馏精力管理章(L253/L259) + 反内耗章(L426) + 编辑部原创展开。
  // 引句已核对原文。
  {
    kind: "article",
    slug: "energy-is-the-real-budget",
    title: "Energy Is the Real Budget: Spending What You Actually Have",
    subtitle:
      "Time management assumes you arrive at every hour equally alive. You do not. The scarcer currency is energy, and most of us have never audited it.",
    summary:
      "The archive ranks energy above time as the resource that decides outcomes. A practical audit: where your hours go is visible; where your aliveness goes usually is not.",
    topic: "emotional-wellbeing",
    category: "growth",
    cover: "art-energy-budget",
    tags: ["energy", "rest", "priorities", "sustainable-ambition"],
    author: AUTHOR,
    publishedAt: "2026-11-23",
    readingTime: 7,
    sections: [
      {
        heading: "The Currency Nobody Audits",
        body: "Most planning tools assume time is the constraint, and that you arrive at every hour with the same amount of yourself available. Neither is true. An hour at the start of your day and an hour after three draining interactions are not the same asset, yet we schedule them identically and then blame our discipline when the second hour yields a tenth of the first. The archive ranks the resources accordingly: energy management matters more than time management, because time is uniform and energy is not. The practical implication is uncomfortable: you can look busy for years while quietly bankrupting the currency that actually decides outcomes.",
      },
      {
        heading: "The Leak Is Usually Not Work",
        body: "Most energy loss is not expenditure — it is **leakage**. The archive's diagnosis of inner friction is precise: you are not drained by the tasks themselves but by the running commentary about them, the imagined audiences, the replays, the arguments you are conducting in your head with people who are not in the room. The mentor's line on this is almost aphoristic, and it is the most useful energy audit available: friction means you are processing love and approval, not goals. You cannot schedule your way out of that leak. You can only notice it and redirect the processing toward the actual target.",
        insight: "\"内耗的本质是你没有在思考目标，你在思考爱。\" — The essence of inner friction is that you are not thinking about your goals; you are thinking about love. (Source: 反内耗; an interpretive claim — a diagnostic lens, not a measurement)",
      },
      {
        heading: "Spending Deliberately",
        body: "Once you see energy as the real budget, management becomes almost financial. Identify your high-yield hours — most people have two to four a day — and defend them the way you would defend money. Assign your most consequential work there, and let low-yield hours absorb the administrative residue. Audit the three largest leaks weekly: which obligations, conversations, or mental loops consumed aliveness without returning anything? Some obligations cannot be dropped; they can be *time-boxed*, which at least converts an open leak into a closed expense. The archive's closing principle is blunt: put energy into the most valuable things, because whatever you do not deliberately fund will be quietly funded by your reserve — and the reserve is what your health, your patience, and your judgment are made of.",
      },
    ],
    takeaways: [
      "Time is uniform; energy is not. Schedule the second with the first in mind.",
      "Most energy loss is leakage — processing approval instead of goals — not expenditure.",
      "Defend high-yield hours, time-box the obligatory leaks, and audit the budget weekly.",
    ],
    practicalApplication:
      "For five workdays, note your two best hours and your three biggest energy leaks. Next week, move one consequential task into a best hour and time-box one leak. Compare the weeks.",
    reflectionQuestions: [
      "Where does my aliveness actually go — as opposed to where my calendar says it goes?",
      "Which recurring drain am I treating as a fixed cost that is actually a choice?",
      "What am I funding out of my reserve that should be funded by a decision instead?",
    ],
    relatedScripts: [],
    relatedCases: [],
    relatedArticles: ["emotional-stability", "strong-vs-fragile-mindset"],
    relatedInsights: ["anxiety-dissolves-into-specifics"],
  },
  // ---------------------------------------------------------------------------
  // source: 知识蒸馏自我认知章(L85) + 财商入门(L222) + 恋爱脑纲领(L21/L501) + 编辑部原创展开。
  {
    kind: "article",
    slug: "want-what-you-actually-want",
    title: "Do You Want It — or Were You Told to Want It?",
    subtitle:
      "An overheated wanting, aimed at whatever glitters, is the archive's definition of 恋爱脑 in civilian clothes. The remedy is not wanting less. It is wanting your own things.",
    summary:
      "The archive distinguishes wanting results from wanting processes, and other people's scripts from your own desires. Desire audited is not desire diminished.",
    topic: "strong-weak-mindset",
    category: "growth",
    cover: "art-own-desire",
    tags: ["desire", "agency", "self-knowledge", "focus"],
    author: AUTHOR,
    publishedAt: "2026-11-23",
    readingTime: 7,
    sections: [
      {
        heading: "The Difference Between a Hunger and a Script",
        body: "Some wanting is native: you have done the thing in question, or its nearest neighbor, and you want more of it. Some wanting is **scripted**: you have been shown the object so often — the role, the milestone, the kind of partner, the kind of life — that desire formed around the image rather than the experience. Telling them apart is harder than it sounds, because scripts borrow the intensity of real hunger. The archive's category for the overheated version is 恋爱脑 — the brain-on-romance state — defined not as loving too much but as wanting **results without processes**: the relationship without the dailiness, the wealth without the work, the admiration without the skill. The civilian version of the same state is a life built entirely of trophies you were told to polish.",
      },
      {
        heading: "Results vs. Processes",
        body: "The archive's sharpest diagnostic tool for desire is embarrassingly simple: separate what you want from what you want to *do*. Wanting money, the archive observes, is not the same as wanting to earn — many people want the result and, confronted with the process, quietly retreat. The same structure hides everywhere. Wanting a career is not wanting the Tuesday of it. Wanting a partnership is not wanting the negotiation of it. When you audit a want, ask what its ordinary Wednesday looks like, and whether you want that too. If the honest answer is no, you have found a result-want. Result-wants are not shameful — they are simply poor foundations. Processes you love are load-bearing; results you merely covet are decoration.",
      },
      {
        heading: "What You Actually Want Is Allowed",
        body: "The end of the audit is not diminished wanting. It is **permission**. The archive's advice for the overheated state is, beneath the phrasing, an instruction to redirect rather than suppress: be clear-eyed, weigh your interests, and pour the wanting into what you genuinely love to do — because focus on a loved process is the only version of wanting that does not need an audience. Much of the exhaustion women report is not desire but *counterfeit* desire: chasing approved objects with unapproved fatigue. The editorial board adds the sentence this topic most needs: what you actually want is allowed, including when it is small, unfashionable, or legible to no one but you. A modest want that is yours will carry you further than a magnificent one that was issued to you.",
      },
    ],
    takeaways: [
      "Scripts borrow the intensity of real hunger; audit by asking what the ordinary Wednesday of a want looks like.",
      "Result-wants (wanting wealth, titles, relationships) are not foundations; processes you love are.",
      "What you actually want is allowed — even when it is small or legible to no one but you.",
    ],
    practicalApplication:
      "List your three loudest current wants. For each, write the ordinary Wednesday of having it. Mark which ones survive the Wednesday test, and redirect one unit of weekly time toward a process you love.",
    reflectionQuestions: [
      "Which of my loudest wants is a result I covet rather than a process I love?",
      "Whose approval is this want answering to?",
      "What do I want that I have never admitted, because it seemed too small?",
    ],
    relatedScripts: ["defining-your-own-role"],
    relatedCases: [],
    relatedArticles: ["a-grand-demystification", "wealth-mindset"],
    relatedInsights: ["earn-by-solving-sell-time-once"],
  },
  // ---------------------------------------------------------------------------
  // source: 知识蒸馏心态章金句(L424) + 焦虑章(L256/L409) + 关系危机章止损信号(L180-181) + 编辑部原创展开。
  // 引句已核对原文。
  {
    kind: "article",
    slug: "reading-between-the-lines",
    title: "Reading Between the Lines Will Not Keep You Safe",
    subtitle:
      "The third reading of his last message will not produce new information. The archive has a stricter rule: do not litigate what cannot be verified.",
    summary:
      "Interpretive anxiety feels like diligence but yields nothing testable. Two archive rules — don't litigate the unverifiable, convert anxiety into specifics — applied to the modern message-decoding habit.",
    topic: "reading-behavior",
    category: "relationships",
    cover: "art-reading-lines",
    tags: ["Relationship", "Framework", "anxiety", "reading-behavior"],
    author: AUTHOR,
    publishedAt: "2026-11-23",
    readingTime: 7,
    sections: [
      {
        heading: "The Tribunal in Your Pocket",
        body: "A message arrives. It is eleven words. By midnight it has been read eleven times, parsed for tone, compared against previous messages, submitted to a panel of imaginary analysts. This feels like diligence — like reading the situation carefully enough to stay safe. The archive names what it actually is: **litigating the unverifiable**. Whether a short reply means indifference or a dead battery is not decidable from the evidence you hold, and your twelfth reading produces exactly as much information as your first. The habit is not harmless entertainment. It trains you to treat your own anxiety as data and the other person's ambiguity as a verdict.",
      },
      {
        heading: "Two Rules That Survive Scrutiny",
        body: "The mentor archive states two rules that the editorial board finds sound on their own terms, without any power vocabulary attached. First: do not argue about what cannot be verified. A motive you cannot test is not a case you can win; set it down. Second: the opposite of anxiety is specificity. Convert the fog into answerable questions — not “does he still care” but “did he confirm Saturday, yes or no” — and act only on what answers. The claim that this reduces danger is an experiential one, not a measured fact; but it is falsifiable in your own week, and it passes. Anxiety is a search engine that returns only your own query, phrased as his reply.",
        insight: "\"不为无法验证的事情辩驳，不为无法改变的事情焦虑。\" — Do not argue over what cannot be verified, and do not agonize over what cannot be changed. (Source: 金句精华库; paired with \"焦虑的反义词是具体\" — the opposite of anxiety is specificity)",
      },
      {
        heading: "What Verification Actually Looks Like",
        body: "Notice what the two rules leave intact: real evidence. Words are cheap, and the archive's behavior-reading case studies repeat a single instruction — watch what people do over a long window, not what they say in a charged one. Verification in a relationship is not decoding; it is **accumulation**. Does the pattern of actions, across ordinary months, match the pattern of words? That comparison is decidable, and no midnight rereading is required to conduct it. The editorial board adds one caution in the other direction: verification has a floor. If you find yourself needing constant verification, the accumulating evidence has already answered you, and the question is no longer interpretive — it is about what you will do with the answer.",
      },
    ],
    takeaways: [
      "Twelve readings of an ambiguous message yield no more information than one.",
      "Convert fog into answerable questions; act only on what actually answers.",
      "Verification is accumulation of actions over time — not decoding words in a charged moment.",
    ],
    practicalApplication:
      "Next time the rereading loop starts, write one answerable yes/no question the situation actually poses. Gather its answer from observable behavior within a week. Decide one thing based only on that.",
    reflectionQuestions: [
      "What am I trying to verify, and is it verifiable at all from what I hold?",
      "Which of my recurring anxieties would dissolve if converted into one specific question?",
      "If the accumulating evidence already answered me, what am I waiting for?",
    ],
    relatedScripts: [],
    relatedCases: ["no-contact-and-position"],
    relatedArticles: ["relationships-as-exchange", "emotional-stability"],
    relatedInsights: ["anxiety-dissolves-into-specifics"],
  },
  // ---------------------------------------------------------------------------
  // source: 知识蒸馏金句库(L438) + 危机止损信号(L180-181)；沉没成本定律(L209/L452) 仅作被讨论观点 + 编辑平衡。
  {
    kind: "article",
    slug: "the-sunk-cost-of-staying",
    title: "The Sunk Cost of Staying",
    subtitle:
      "The years are the argument your fear makes for the relationship. The archive's sharpest line about loss cuts both ways — read it slowly.",
    summary:
      "Staying because of what you have already spent is arithmetic done on the wrong column. What the archive's stop-loss signals look like when translated out of strategy language.",
    topic: "crisis-stop-loss",
    category: "relationships",
    cover: "art-leaving",
    tags: ["Relationship", "Framework", "decision", "loss"],
    author: AUTHOR,
    publishedAt: "2026-11-23",
    readingTime: 7,
    sections: [
      {
        heading: "The Wrong Column",
        body: "Every faltering relationship contains a silent ledger, and the heaviest entries are always the years: the time invested, the moves made, the families introduced, the person you were when you chose this and have been ever since. The arithmetic feels responsible — walking away now would waste everything spent. But the years are not an asset of the relationship; they are a cost already borne, and costs already borne belong to no column of any future decision. The only question the future answers is what the coming years will be like **in** or **out**. That your fear dresses itself as bookkeeping does not make the books real.",
      },
      {
        heading: "What the Archive Actually Says About Staying",
        body: "The mentor archive contains one line on this subject worth keeping verbatim, because it cuts in both directions: the wise know when to stop loss; the very wise know when to stop winning. The first half is the familiar one — the archive lists concrete deterioration signals: rising irritability and anxiety, worsening state, eroding trust, mutual suspicion and inner friction; a good relationship lifts both people, and one that drags both downward is a candidate for ending. The second half is the discipline people skip: a relationship can also be left too late *in the good years*, out of nothing but appetite for more. Both errors are the same error — letting the past's arithmetic vote on the future.",
        insight: "\"有智慧的人懂得人生要止损；有大智慧的人懂得人生要止盈。\" — The wise know when to cut their losses; the very wise know when to stop while ahead. (Source: 金句精华库)",
      },
      {
        heading: "A Claim We Discuss, Not Endorse",
        body: "The archive also frames investment strategically — that sunk cost in a partner creates binding, so increasing it secures the relationship. HerBecoming discusses this as the archive's viewpoint, not as guidance. As a description it has a partial truth: people do weigh what they have spent. As a method it fails its own test, because a bond maintained by accumulated cost is a debt collection, not a relationship, and it collapses the moment either party does the same arithmetic. The editorial position is simpler and applies symmetrically: invest where the present is good, not to make leaving expensive. And for the person on the other side of the ledger — if you are staying because the years were expensive, you are not in a relationship; you are servicing a loan.",
      },
    ],
    takeaways: [
      "Years already spent are costs borne, not assets; they belong to no column of a forward decision.",
      "The same arithmetic error produces both staying too long and leaving too late.",
      "Sunk cost as a bonding method is debt collection, not relationship — discuss it, don't use it.",
    ],
    practicalApplication:
      "Write the ledger honestly: what the coming three years look like in, and out. Then write the sentence: “I am staying because the present is good” — or correct it. Decide from the corrected sentence.",
    reflectionQuestions: [
      "Whose voice does the “waste of years” argument actually belong to?",
      "If the next three years looked exactly like the last three, would I choose them freely?",
      "Am I maintaining this bond, or servicing a loan?",
    ],
    relatedScripts: ["if-you-leave-i-wont-cling"],
    relatedCases: ["exiting-low-cost-holding"],
    relatedArticles: ["healthy-boundaries-in-love", "reading-between-the-lines"],
    relatedInsights: ["know-when-to-cut-losses"],
  },
  // ---------------------------------------------------------------------------
  // source: 编辑部原创专题 — 主题: 催婚脚本与自主选择；祛魅纲领(L489) 提供「婚姻祛魅」支点。
  {
    kind: "article",
    slug: "when-settling-down-is-an-instruction",
    title: "When \"Settle Down\" Is an Instruction, Not a Question",
    subtitle:
      "The timetable was written by people who will not live your marriage. Demystifying the deadline without demeaning the choice.",
    summary:
      "For many women, partnering is issued as a deadline with a penalty. The pressure is real and external; the decision, when it is yours, is still allowed to take its time.",
    topic: "dating",
    category: "relationships",
    cover: "art-own-timeline",
    tags: ["Relationship", "Perspective", "choice", "timeline"],
    author: AUTHOR,
    publishedAt: "2026-11-23",
    readingTime: 7,
    sections: [
      {
        heading: "A Deadline With a Hidden Author",
        body: "Somewhere between twenty-five and thirty-five, many women notice that a timetable has been installed in their lives without their signature. It arrives in questions at dinner tables, in the tone of congratulations that has a question mark underneath, in the way a person's achievements are filed under *meanwhile*. The first honest step is to name the document: a deadline with a hidden author. The people who issue it will not live your marriage, fund it, or dissolve it; they will, at most, attend the wedding and depart before the first hard winter. This is not an argument against partnership. It is an argument against signing contracts written by people who bear none of the terms.",
      },
      {
        heading: "Demystify the Deadline, Not the Marriage",
        body: "The archive's demystification program extends explicitly to marriage itself, and the editorial board applies it here with one careful distinction. Demystify the **deadline**: the idea that a life stage expires, that a year of being unpartnered is a year deducted rather than a year lived, that the question is ever *why aren't you* rather than *do you want to*. These are inherited images, and inherited images are precisely what demystification is for. Do not demystify the marriage. A good partnership remains one of the substantial goods a life can hold, and treating it as scenery is the same pedestal error in reverse. The archive pairs its demystification with a second clause — independence as the precondition — and this essay pairs the deadline's dissolution with the choice's seriousness: take your time, and take the question seriously. Both clauses, or neither.",
      },
      {
        heading: "Choosing Under Real Pressure, Honestly",
        body: "Editorial honesty requires the third paragraph this topic is usually denied. The pressure is not imaginary, and it is not evenly distributed: women absorb penalties for timing that men do not, from family sanction to fertility windows to economies built for couples. A person who chooses a partner partly to relieve real pressure is not weak; she is answering real constraints, and this publication does not score her freedom for purity. What can still be protected under pressure is the difference between **defaulting** and **deciding**. Even a constrained choice can be made with eyes open — criteria named, terms examined, the difference between wanting this person and wanting the pressure to stop written down plainly. That sentence, written once and kept, is worth more than any timetable. It is the difference between a marriage and a compliance.",
      },
    ],
    takeaways: [
      "The timetable is a document with a hidden author — name who wrote it and who bears its terms.",
      "Demystify the deadline, not the marriage; both clauses or neither.",
      "Under real pressure, protect the difference between defaulting and deciding.",
    ],
    practicalApplication:
      "Write the compliance test: complete \"I am pursuing partnership because…\" three times honestly. If the third sentence contains the pressure rather than the person, name that in writing before the next step.",
    reflectionQuestions: [
      "Whose deadline am I answering to, and who bears its costs and its benefits?",
      "Can I tell the difference between wanting the person and wanting the pressure to stop?",
      "What would my own timetable say if I were its only author?",
    ],
    relatedScripts: ["defining-your-own-role"],
    relatedCases: [],
    relatedArticles: ["a-grand-demystification", "healthy-boundaries-in-love"],
    relatedInsights: ["emotional-stability-as-discipline"],
  },
  // ---------------------------------------------------------------------------
  // source: 知识蒸馏关系智慧章(L126 情人/老婆心态命题，仅作被讨论观点) + 交换定律 + 编辑部原创展开（大半为编辑立场）。
  {
    kind: "article",
    slug: "the-care-nobody-asked-for",
    title: "The Care Nobody Asked For",
    subtitle:
      "Unrequested care looks like love and often is. But it keeps a ledger, and the ledger always presents its bill as resentment.",
    summary:
      "The unrequested-care loop: giving what was never asked, then invoicing the relationship for it. The archive's blunt framing, discussed and corrected.",
    topic: "value-reciprocity",
    category: "relationships",
    cover: "art-unasked-care",
    tags: ["Relationship", "Practical Guide", "giving", "resentment"],
    author: AUTHOR,
    publishedAt: "2026-11-23",
    readingTime: 7,
    sections: [
      {
        heading: "The Generosity With a Hidden Invoice",
        body: "Some of the most exhausting women to be in a relationship with are also the most giving. The giving is real: the remembered preferences, the handled logistics, the smoothed days. But much of it was never requested, and unrequested care keeps a ledger. The entries accumulate invisibly until, one ordinary Tuesday, the bill is presented — as hurt, as “after everything I do,” as evidence in a trial the other person never knew they were attending. The receiver feels ambushed because from where they stood, the gifts were gifts. The giver feels unseen because from where she stood, the gifts were installments. Both are standing in the same kitchen, holding different contracts.",
      },
      {
        heading: "The Archive's Frame, Discussed",
        body: "The mentor archive names this pattern from the inside and states it with characteristic bluntness: a \"wife-mindset\" of unrequested, managing care reads as a tiresome governess, while the alternative it praises is lighter and less servile. As a frame, it explains something real — care offered as management does not feel like love to receive. As guidance it overcorrects: it risks teaching women that any domestic care is debasing, which is the same error inverted. The editorial correction keeps the kernel: the problem was never care itself but **care deployed without consent, then charged with interest**. The archive's exchange lens sees a transaction that failed to price itself. The kinder, more accurate lens sees a gift that was never allowed to be only a gift.",
        insight: "The archive's claim, paraphrased: unrequested managing care recites as \"for your own good\" and lands as control; what reads as warmth is presence, not administration. (Source: 关系智慧; discussed as the mentor's framing — HerBecoming rejects the ranking of wives and lovers, keeps the diagnosis of the invoice.)",
      },
      {
        heading: "Giving Without the Ledger",
        body: "Three practices retire the ledger. First, **ask before solving**: offer the care as a question — want me to handle it, or just hear about it? — and accept no without injury. The no is information about the relationship's shape, not a rejection of you. Second, **give what you would give freely**: if a form of care would make you resentful if never noticed, that is not a gift, it is a loan — decline to make it, or renegotiate its terms out loud. Third, **invoice in daylight or not at all**: if something matters enough to be acknowledged, say so as a request, at the time, in words — not as compound interest collected in a quarrel six months later. Care that survives these three filters is smaller in volume and unrecognizably larger in weight.",
      },
    ],
    takeaways: [
      "Unrequested care keeps a hidden ledger; the bill always arrives as resentment.",
      "The problem is care deployed without consent and then charged — never care itself.",
      "Ask before solving; give only what you would give freely; invoice in daylight or not at all.",
    ],
    practicalApplication:
      "For one week, label every care act before performing it: gift or loan? Perform only the gifts. For one loan you catch mid-formation, convert it into a spoken request instead.",
    reflectionQuestions: [
      "Which of my acts of care would I stop performing if no one ever noticed?",
      "Where is my ledger, and when did I last present its bill?",
      "What do I actually want — the care to be received, or the care to be priced?",
    ],
    relatedScripts: ["giving-vs-asking"],
    relatedCases: ["exiting-low-cost-holding"],
    relatedArticles: ["healthy-boundaries-in-love", "relationships-as-exchange"],
    relatedInsights: ["relationships-run-on-exchange"],
  },
];
