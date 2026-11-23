// Conversation scripts distilled from 00 女性成长导师·知识蒸馏.md
// Editorial rules per 03 UIUX Spec §7.2 and 01 PRD §4.5:
// - Every entry is sourced from the mentor archive; the source section is
//   noted per entry. No scenarios are fabricated.
// - The source material includes flirtation tactics with push-pull / hot-cold
//   framing. These are presented objectively as "expressions that exist",
//   not as platform-endorsed defaults. Cautions state the boundary and
//   expressions include honest, direct alternatives.
// - summary and problem stay neutral and descriptive.

import type { Script } from "./types";

export const SCRIPTS: Script[] = [
  {
    kind: "script",
    slug: "did-you-miss-me",
    editorialFrame: {
      original: "The archive's principle is “flirt, don't chase” (只撩不追): answer warmth with playful, light language that signals interest while staying unhurried — warmth as seasoning, never as confession under pressure.",
      appliesWhen: "Early-stage flirtation where both people are clearly enjoying ambiguity and no commitment has been asked or promised.",
      limits: "If every sincere question gets a joke, playfulness reads as a wall; and banter used to mask real interest creates the push-pull dynamic neither person enjoys being on the other side of.",
      healthierPractice: "Match the register to the moment: tease when the energy is playful, and when the other person is genuinely vulnerable, answer with the honest line — “Honestly? I did. Your name popping up always makes me smile.”",
    },

    title: "He Asks, \u201cDid You Miss Me?\u201d \u2014 Playful Replies",
    summary:
      "A set of light, flirtatious answers to \u201cdid you miss me?\u201d in the early stage of dating, from the mentor archive's ambiguity-phase playbook.",
    category: "toolkit",
    topic: "expressing-needs",
    tags: ["Conversation Script", "Practical Guide"],
    scriptCategory: "Expressing Needs",
    scenario:
      "Early-stage flirtation. He messages you \u201cdid you miss me?\u201d and you want to reply with warmth and humor without over-investing.",
    problem:
      "A flat \u201cyes\u201d can feel like too much too soon, while ignoring the question kills the mood. The source frames this as a balance between showing interest and keeping some ease.",
    objective: "Keep the conversation fun, signal interest, and stay relaxed.",
    expressions: [
      {
        label: "Playful",
        text: "Is there a prize for missing you? Then maybe.",
      },
      {
        label: "Humorous",
        text: "Today I did exactly two things: breathed, and missed you.",
      },
      {
        label: "Sweet",
        text: "You're not by my side, but you're all over my mind.",
      },
      {
        label: "Honest alternative",
        text: "Honestly? I did. Your name popping up always makes me smile.",
      },
    ],
    explanation:
      "The source's principle here is \u201cflirt, don't chase\u201d (\u53ea\u64a9\u4e0d\u8ffd): show warmth through playful language while staying unhurried. Light teasing keeps both people engaged without the pressure of an early confession.",
    cautions: [
      "Playful deflection works as seasoning, not as a whole meal \u2014 if every sincere question gets a joke, it starts to feel like a game.",
      "Match the other person's tone; if they are being genuinely vulnerable, the honest alternative serves better than banter.",
    ],
  },
  // source: 第四板块 社交话术/三、引导付出话术模板/"男人问为什么谈恋爱一定要花米"
  {
    kind: "script",
    slug: "spending-shows-love",
    editorialFrame: {
      original: "The archive holds that language shows intent while action shows truth (语言是目的，行动是态度): spoken affection is cheap to produce, so costly, concrete investment is read as the more reliable signal of serious intent.",
      appliesWhen: "Early dating, when you need to state an expectation about effort and investment so the yardstick is on the table before attachment deepens.",
      limits: "One signal is not a verdict: partners express intent through different currencies (time, care, planning), and grading anyone on a single metric turns a relationship into a transaction ledger.",
      healthierPractice: "State the expectation as a preference, not a test — “effort matters to me, and I show mine this way; how do you show yours?” — then read the whole pattern of actions over months, not one receipt.",
    },

    title: "When He Asks Why Dating Should Cost Anything",
    summary:
      "How to explain \u2014 without apologizing \u2014 why you read a partner's willingness to spend as one signal of genuine intent, from the mentor archive.",
    category: "toolkit",
    topic: "expressing-needs",
    tags: ["Conversation Script", "Practical Guide"],
    scriptCategory: "Expressing Needs",
    scenario:
      "He asks, in a skeptical or testing tone, why being in a relationship has to involve spending money.",
    problem:
      "You hold an expectation about investment and effort, and you need to state it without sounding entitled or starting a fight.",
    objective: "State your yardstick clearly and calmly, so the expectation is on the table early.",
    expressions: [
      {
        label: "Firm",
        text: "Everything else can be performed \u2014 effort can't. I'm not great at reading people, so I judge by the one thing that can't be faked. Otherwise I get played.",
      },
      {
        label: "Warm",
        text: "You work hard for your money. If a man willingly spends what he sweated for on a woman, and that doesn't count as love \u2014 then what does?",
      },
      {
        label: "Brief",
        text: "Words are free. Where someone's money goes tells me where their heart is.",
      },
    ],
    explanation:
      "The source's logic is \u201clanguage shows intent, action shows truth\u201d (\u8bed\u8a00\u662f\u76ee\u7684\uff0c\u884c\u52a8\u662f\u6001\u5ea6): spoken affection is cheap to produce, so the archive advises watching costly, concrete actions instead.",
    cautions: [
      "This is the mentor's framing, presented as her view \u2014 spending is one signal among many, not a universal law of love.",
      "Stating an expectation is legitimate; testing or grading a partner on a single metric is not. Keep it a conversation, not a transaction ledger.",
    ],
  },
  // source: 第四板块 社交话术/三、引导付出话术模板/"当男的说我可以主动给、你不能主动要"
  {
    kind: "script",
    slug: "giving-vs-asking",
    editorialFrame: {
      original: "The archive's original reply frames this exchange as a contest over 话语权 — who holds the say — and teaches winning the frame. That framing is presented here as the source's viewpoint, not as this platform's stance.",
      appliesWhen: "When a partner sets a one-sided rule — he gives only on his own initiative, and your naming a need is treated as a violation — the underlying situation is real and worth answering.",
      limits: "Adopting the power-contest frame corrodes the very thing it tries to protect: a relationship run as a say-so competition has already been reduced to position, whoever is winning it.",
      healthierPractice: "Decline the rule, not the person, in boundary language: “Generosity matters to me. The moment I have to ask for it, it stops being a gift — so no, I won't accept that rule.” A partner who cannot tolerate discussable needs is supplying compatibility data.",
    },

    title: "\u201cI Can Give, but You Can't Ask\u201d \u2014 Answering That Claim",
    summary:
      "Responses to the claim \u201cI can offer on my own, but you may not ask\u201d, reframed from the archive's power-contest version into boundary language.",
    category: "toolkit",
    topic: "boundaries",
    tags: ["Conversation Script", "Practical Guide"],
    scriptCategory: "Setting Boundaries",
    scenario:
      "He sets a rule: he will give if and when he decides, but you are not allowed to bring up your needs or wants.",
    problem:
      "The rule leaves your needs at his mercy while positioning him as the sole decision-maker. You want to reject the rule without escalating into a fight.",
    objective: "Hold your position that needs are discussable and that generosity only counts when it's freely given.",
    expressions: [
      {
        label: "Firm",
        text: "I can live without asking \u2014 but I can't build a life with someone who has to be told that giving matters. If I ever have to ask, something has already gone wrong.",
      },
      {
        label: "Honest",
        text: "Generosity is important to me in a relationship. The moment I have to ask for it, it stops feeling like a gift \u2014 so no, I won't accept that rule.",
      },
      {
        label: "Brief",
        text: "I don't beg to be cared for.",
      },
    ],
    explanation:
      "The source's original reply frames this as a power contest over \u8bdd\u8bed\u6743 (who holds the say). The usable core underneath the framing: a partner who bans you from naming your needs is setting a one-sided rule, and declining one-sided rules is a legitimate boundary.",
    cautions: [
      "The archive's original version (\u201cwhoever loves more is the lesser one; I'm the one holding the say\u201d) treats the exchange as a power game. Presented here as context, not as a recommended stance.",
      "Not recommended as a default: honest, direct communication serves most relationships better than winning the frame.",
    ],
  },
  // source: 第四板块 社交话术/三、引导付出话术模板/"男人画饼不兑现"
  {
    kind: "script",
    slug: "unkept-promises",
    editorialFrame: {
      original: "The archive offers two counter-moves for a partner whose grand plans never land: answer fantasy with fantasy so you are not the only one investing, and enthusiastically crown him as devoted in front of his friends so public image locks him in. Both are presented here as the source's tactics — face-management, not communication.",
      appliesWhen: "The observation underneath the tactics is sound and useful: a persistent gap between big words and absent follow-through is information about seriousness, whatever you decide to do with it.",
      limits: "Social-pressure tactics (public crowning, matched fantasy) bind through image and obligation rather than choice; they tend to backfire into resentment and are not communication — they foreclose it. For that reason the source tactics are deliberately not offered as usable blueprints on this page.",
      healthierPractice: "Name the gap once, directly: “I get excited when you tell me these plans, and I've noticed they rarely happen. I'd rather you promise small and deliver.” Then watch what he does next — the pattern after a direct conversation is the real answer.",
    },

    title: "When His Big Promises Never Land",
    summary:
      "How to respond when a partner repeatedly makes grand promises he doesn't deliver \u2014 with the archive's counter-moves discussed under Editorial Reading, not offered as blueprints.",
    category: "toolkit",
    topic: "difficult-conversations",
    tags: ["Conversation Script", "Practical Guide"],
    scriptCategory: "Difficult Conversations",
    scenario:
      "He talks about future plans \u2014 trips, gifts, big life moves \u2014 and none of it ever happens.",
    problem:
      "You feel strung along and don't know whether to call it out, match the fantasy, or quietly downgrade your expectations.",
    objective: "Surface the gap between words and actions and watch what he does next.",
    expressions: [
      {
        label: "Naming it (honest)",
        text: "I want to be straight with you: I get excited when you tell me these plans, and I've noticed they rarely happen. I'd rather you promise small and deliver than promise big and vanish.",
      },
      {
        label: "Brief",
        text: "I love your plans. I love your follow-through more.",
      },
    ],
    explanation:
      "The archive diagnoses the underlying problem precisely: a repeated gap between grand words and absent follow-through is information about seriousness, not a communication difficulty to be managed. Its own counter-moves are face-management tactics, discussed — and declined — under Editorial Reading below.",
    cautions: [
      "The public-image tactic (\u201ccrowning\u201d him so social pressure holds him accountable) is face-management, not communication. Not recommended as a default; honest, direct communication serves most relationships better.",
      "If promises keep evaporating after a direct conversation, that pattern itself is the information \u2014 respond to the pattern, not the next promise.",
    ],
  },
  // source: 第四板块 社交话术/四、危机处理话术/分手小作文（四段式）
  {
    kind: "script",
    slug: "breakup-note-four-parts",
    editorialFrame: {
      original: "The archive's written-breakup structure: gratitude for the good, calm facts, your own contribution, and honest reluctance — with an optional strategic line designed to hand him “an excuse to win you back.”",
      appliesWhen: "Ending a relationship in writing when you want clarity, dignity, and no room for argument about whether it is over.",
      limits: "The strategic reconciliation hook is manipulation, even at a distance; and a numbered list of grievances reads as an indictment regardless of intention. Use the structure, not the hook.",
      healthierPractice: "If you want the door open, say so plainly — “If part of you wants to fight for this, say so directly.” Directness at the end of a relationship is the last respect you owe it.",
    },

    title: "A Four-Part Breakup Message",
    summary:
      "A structured written breakup the archive recommends: gratitude, calm facts, your own contribution, and reluctance \u2014 with the optional reconciliation line handled honestly.",
    category: "toolkit",
    topic: "difficult-conversations",
    tags: ["Conversation Script", "Practical Guide"],
    scriptCategory: "Difficult Conversations",
    scenario:
      "You've decided to end the relationship and want to say it in writing, once, without a blow-up.",
    problem:
      "Breakup conversations easily collapse into blame and emotion, or end so vaguely that the other person keeps pushing.",
    objective: "End things clearly and with dignity, leaving no room for argument about whether it's over.",
    expressions: [
      {
        label: "The four-part structure",
        text: "1) Thank him sincerely for the good parts. 2) State the facts that led here, calmly and specifically. 3) Acknowledge what you yourself brought to the relationship. 4) Say honestly that part of you doesn't want this to end.",
      },
      {
        label: "Closing the loop",
        text: "I'm telling you this in one message because I respect you enough not to drag it out. I hope you can receive it the same way.",
      },
      {
        label: "If you want to leave a door open (honest)",
        text: "If part of you wants to fight for this, say so directly \u2014 I respond to honesty, not to hints.",
      },
    ],
    explanation:
      "The archive's four moves are designed to keep the sender composed: gratitude prevents the note reading as an attack, facts replace emotion, acknowledging your own investment prevents cheap blame, and expressing reluctance keeps it human.",
    cautions: [
      "The archive's optional line \u2014 saying all this mainly to hand him \u201can excuse to win you back\u201d \u2014 is a strategic hook. If you want reconciliation, the direct version is kinder and clearer.",
      "A numbered list of grievances can read like an indictment; adjust the tone to the actual relationship.",
    ],
  },
  // source: 第四板块 社交话术/四、危机处理话术/"当大佬说不会一直和你在一起"
  {
    kind: "script",
    slug: "if-you-leave-i-wont-cling",
    editorialFrame: {
      original: "The archive separates loyalty (fully committed while together) from attachment (no clinging if it ends), and its full template adds a financial “parting gift” as an exit price — that part is transactional framing, excluded from the healthy core.",
      appliesWhen: "Responding to a stated expiration date or a threat of loss, when you want to keep self-respect without pleading or retaliating.",
      limits: "If “I won't cling” is a bluff to win him back, it surfaces later at cost; and accepting a downgrade to “temporary” silently is a debt you will collect as resentment. Also note: a partner who announces an expiration date is himself supplying data.",
      healthierPractice: "Answer with calm self-possession — “I'm fully here while you want me here, and gone the day you don't. No scenes, no begging.” — and take the expiration statement seriously as information, not as a negotiating position.",
    },

    title: "When He Says He Won't Stay Forever",
    summary:
      "A steady, no-cling response to \u201cI won't be with you forever\u201d, keeping self-respect without begging or threatening.",
    category: "toolkit",
    topic: "difficult-conversations",
    tags: ["Conversation Script", "Practical Guide"],
    scriptCategory: "Difficult Conversations",
    scenario:
      "A high-status partner states plainly that the relationship has an expiration date.",
    problem:
      "You don't want to accept a downgrade to \u201ctemporary\u201d silently, but pleading or threatening would only lower your position.",
    objective: "Respond with calm certainty about your own loyalty and your own dignity, so the decision stays mutual and unforced.",
    expressions: [
      {
        label: "Steady",
        text: "As long as you don't leave me, I won't leave you. I won't be the one who betrays \u2014 that could only ever be you. And if the day comes when you want me gone, I won't cling. I'd rather walk away with my head up than stay where I'm not wanted.",
      },
      {
        label: "Brief",
        text: "I'm fully here while you want me here \u2014 and gone the day you don't. No scenes, no begging.",
      },
    ],
    explanation:
      "The source's template separates loyalty (committed while together) from attachment (no clinging if it ends). The discipline it teaches is answering a threat of loss with self-possession rather than panic.",
    cautions: [
      "The source's full version adds a financial demand (\u201cif you send me away, prepare a generous parting gift\u201d) as an exit price \u2014 that part is transactional framing and is not part of the healthy core.",
      "Saying \u201cI won't cling\u201d only works if it's true; if you're bluffing to win him back, it will surface later.",
    ],
  },
  // source: 第四板块 社交话术/四、危机处理话术/关系后退时（归位法话术）
  {
    kind: "script",
    slug: "stepping-back-with-love",
    editorialFrame: {
      original: "“Returning to position” (归位法) means matching your emotional investment to the other person's actual behavior instead of their potential — naming the good, accepting the withdrawal as information, and releasing without a war.",
      appliesWhen: "When effort has genuinely stopped and you are choosing to withdraw your own feelings rather than chase — and you intend it as real, not as a demonstration.",
      limits: "Used as a bluff to trigger a chase, this becomes exactly the push-pull game the archive also teaches; and saying “you're free” while staying entangled undoes it and reads as punishment.",
      healthierPractice: "Give yourself the actual space the words promise; let the grief be real; and treat his response after you step back — pursuit or silence — as clarifying information, not as a scoreboard.",
    },

    title: "Stepping Back Without Bitterness",
    summary:
      "The archive's \u201creturning to position\u201d line for when a partner withdraws his effort: acknowledge the good, accept the signal, and release without resentment.",
    category: "toolkit",
    topic: "boundaries",
    tags: ["Conversation Script", "Practical Guide"],
    scriptCategory: "Setting Boundaries",
    scenario:
      "He has stopped putting in effort and has effectively said so. You're choosing to pull your own feelings back rather than chase.",
    problem:
      "You still have feelings, so stepping back risks reading as passive aggression or a test \u2014 or collapsing back into chasing.",
    objective: "Acknowledge what was real, accept the withdrawal as information, and exit emotionally without a war.",
    expressions: [
      {
        label: "Full version",
        text: "Someone as remarkable as you, giving to me the way you did \u2014 of course it moved me. But the moment you said you didn't want to give anymore, I heard it. Time for me to stop falling. I love you \u2014 and you're free.",
      },
      {
        label: "Brief",
        text: "I felt it, and I accept it. No hard feelings \u2014 I'm stepping back.",
      },
    ],
    explanation:
      "\u201cReturning to position\u201d (\u5f52\u4f4d\u6cd5) in the archive means matching your emotional investment to the other person's actual behavior instead of to their potential. Naming the good keeps it honest; naming the signal keeps it clean.",
    cautions: [
      "This works as a real withdrawal, not as a bluff to trigger a chase \u2014 if it's a tactic, it becomes the push-pull game the archive also teaches.",
      "Give yourself the actual space the words promise; saying \u201cyou're free\u201d and then staying entangled undoes it.",
    ],
  },
  // source: 第四板块 社交话术/五、高段位沟通技巧/框架意识
  {
    kind: "script",
    slug: "defining-your-own-role",
    editorialFrame: {
      original: "The archive calls this “frame awareness”: instead of arguing with his stated preference (“a good wife and loving mother type”), quietly replace the frame with your own standard — it names this as winning a frame game (框架博弈).",
      appliesWhen: "When someone invites you to audition for a role — traditional, decorative, convenient — that you did not write for yourself.",
      limits: "Running every exchange as a frame contest turns intimacy into litigation; and the counter-frame, however graceful, is still an answer inside his casting session if you keep attending it.",
      healthierPractice: "Decline the casting, warmly and finally: “That's a lovely picture — for someone who wants it. I like who I'm building myself into, and I'm not auditioning for anyone's ideal.” If the re-casting persists after a clear answer, that persistence is the compatibility finding.",
    },

    title: "When He Tells You His \u201cType\u201d",
    summary:
      "A calm counter-frame for when a man defines his ideal woman (\u201ca good wife and loving mother type\u201d) and implies you should fit it.",
    category: "toolkit",
    topic: "boundaries",
    tags: ["Conversation Script", "Practical Guide"],
    scriptCategory: "Setting Boundaries",
    scenario:
      "He announces that he likes a traditional, homemaking kind of woman \u2014 clearly inviting you to audition for the role.",
    problem:
      "Accepting the role silently means abandoning your own shape; rejecting it angrily turns it into a fight. You want to decline the casting without hostility.",
    objective: "Make clear, warmly and firmly, that you define the woman you're becoming \u2014 not his preference.",
    expressions: [
      {
        label: "Warm and firm (source counter-frame)",
        text: "Funny you say that. The woman I've always admired is my own mother \u2014 she lives beautifully, has her own little career, and my father adores her. That's the woman I'd rather become.",
      },
      {
        label: "Direct alternative",
        text: "That's a lovely picture \u2014 for someone who wants it. I like who I'm building myself into, and I'm not casting myself in anyone's ideal.",
      },
    ],
    explanation:
      "The archive calls this \u201cframe awareness\u201d: instead of arguing with his preference, you quietly replace the frame with your own standard. The strength of the template is that it never attacks him \u2014 it simply declines the role.",
    cautions: [
      "The archive frames this as winning a frame game (\u6846\u67b6\u535a\u5f08). You don't need to win \u2014 holding your own definition is enough.",
      "If a partner keeps re-casting you after a clear answer, that persistence is itself data about compatibility.",
    ],
  },
  // source: 第四板块 社交话术/六、送礼与收礼物技巧/收礼物
  {
    kind: "script",
    slug: "declining-an-expensive-gift",
    editorialFrame: {
      original: "The archive's ritual is to decline a large gift first and accept only on insistence — treating the dance as “giving him a chance to give” and reading how he handles your no as information.",
      appliesWhen: "When a gift arrives early in a relationship at a scale that creates obligation or discomfort — in either direction.",
      limits: "The insistence ritual is a push-pull technique; performing refusal to be talked out of it teaches the other person that your no is a negotiating position, which damages every future no.",
      healthierPractice: "One clean sentence, meant literally: if you want it, accept with gratitude; if you don't, “I can't take this, but thank you — truly” is complete. Never accept a gift whose cost buys obligation you do not want to owe.",
    },

    title: "Declining a Gift That's Too Much",
    summary:
      "How to handle an oversized gift, from the archive's \u201cdecline first, accept when he insists\u201d ritual to a clean, honest no.",
    category: "toolkit",
    topic: "saying-no",
    tags: ["Conversation Script", "Practical Guide"],
    scriptCategory: "Saying No",
    scenario:
      "He gives (or offers) a very expensive gift early in the relationship and you feel it's too much to accept.",
    problem:
      "Accepting feels uncomfortable or creates obligation; refusing flatly may embarrass him or read as rejection of him, not the gift.",
    objective: "Handle the moment so your comfort is respected and the relationship isn't collateral damage.",
    expressions: [
      {
        label: "Gentle (source version)",
        text: "This is far too much \u2014 I really can't accept it.",
      },
      {
        label: "Honest alternative",
        text: "I love that you thought of me. A gift this big this early makes me uncomfortable \u2014 something smaller would actually mean more to me.",
      },
      {
        label: "Brief",
        text: "I can't take this, but thank you \u2014 truly.",
      },
    ],
    explanation:
      "The archive advises declining large gifts and only accepting if he insists it's meant for you, treating the ritual as \u201cgiving him a chance to give\u201d and releasing a bit of relationship progress. The underlying read is that how a man responds to your no is informative.",
    cautions: [
      "The insistence ritual is a push-pull technique. Not recommended as a default; honest, direct communication serves most relationships better \u2014 if you want the gift, accept it gratefully; if you don't, one clean no is complete.",
      "Never accept gifts whose cost creates obligation you don't want; \u201cno\u201d is a full sentence here.",
    ],
  },
  // source: 第三板块 事业成长/三、向上社交策略（并见 第五板块 金句精华库/社交话术与沟通 #7 "真诚是最低成本的社交技巧"）
  {
    kind: "script",
    slug: "working-with-benefactors",
    editorialFrame: {
      original: "The archive's rules for senior relationships: don't take first, take nothing for granted, never poach, voice concrete gratitude — and its broader claim that upward relationships compound like interest.",
      appliesWhen: "Building long-term working relationships with mentors, benefactors, or key clients where genuine contribution is possible.",
      limits: "“Give first” performed without reciprocity over time is extraction with better manners; and instrumentalizing every senior contact corrodes the trust the strategy depends on.",
      healthierPractice: "Make the contribution real and specific, aim gratitude at people actually investing in you, and let the relationship be a relationship: if the giving stays one-way past a reasonable horizon, name it or redirect your energy.",
    },

    title: "Working With Mentors and Benefactors",
    summary:
      "Workplace scripts for relationships with senior people and mentors: give before you ask, voice gratitude concretely, and lead with sincerity.",
    category: "toolkit",
    topic: "workplace-communication",
    tags: ["Conversation Script", "Practical Guide"],
    scriptCategory: "Workplace Communication",
    scenario:
      "You're building a working relationship with someone more senior \u2014 a mentor, a benefactor, or a key client \u2014 and want it to compound.",
    problem:
      "Approaching only when you need something reads as extraction and burns the relationship fast; pure flattery reads as hollow.",
    objective: "Establish a give-first pattern and make gratitude specific, so the relationship is built on exchange rather than need.",
    expressions: [
      {
        label: "Grateful (specific)",
        text: "Thank you for taking the time last week \u2014 your one suggestion saved me a month of trial and error.",
      },
      {
        label: "Give first",
        text: "Before I ask you for anything \u2014 is there something on your plate I can take off it first?",
      },
      {
        label: "Sincere (from the archive's aphorism)",
        text: "I'd rather be straight with you than impressive. Sincerity is the cheapest social skill there is \u2014 so here's exactly where I stand.",
      },
    ],
    explanation:
      "The archive's rules for dealing with benefactors: don't take first, take nothing for granted, never poach, and voice gratitude \u2014 the same table at which you eat is one you help set. Its broader claim is that upward relationships compound like interest.",
    cautions: [
      "\u201cGive first\u201d is a posture, not self-erasure \u2014 if the giving is persistently one-way, that's extraction, not a relationship.",
      "The archive is blunt that recognition from people with no stake in your growth is worthless; keep your gratitude aimed at people actually investing in you.",
    ],
  },
];
