import { pickByDayRotation } from "@/lib/dateRotation";

export type ChunkType = "phrasal-verb" | "idiom" | "collocation";

export const CHUNK_TYPE_LABEL: Record<ChunkType, string> = {
  "phrasal-verb": "구동사",
  idiom: "관용구",
  collocation: "연어",
};

export interface ChunkExample {
  id: string;
  en: string;
  ko: string;
}

export interface ChunkItem {
  id: string;
  chunk: string;
  type: ChunkType;
  meaningKo: string;
  listeningTip: string;
  examples: ChunkExample[];
}

export interface ChunkStory {
  id: string;
  title: string;
  blurb: string;
  paragraph: string;
  paragraphKo: string;
  chunks: ChunkItem[];
}

// 단어는 다 아는데 조합이 안 들리는 문제 — phrasal verb·idiom·collocation을
// 문장이 아니라 "덩어리(chunk)" 자체로 통째로 익히기 위한 코너.
// 건강·일상 의료 상황의 짧은 글 한 편마다 청크 5개씩을 자연스럽게 심어두고,
// 각 청크는 (1) 지문 속 문맥 (2) 연음이 어떻게 들리는지 팁 (3) 다른 문맥의 예문 2개로 반복 노출한다.
export const CHUNK_STORIES: ChunkStory[] = [
  {
    id: "under-the-weather",
    title: "몸살 기운이 있을 때",
    blurb: "come down with, under the weather, take it easy 등",
    paragraph:
      "I woke up yesterday feeling a bit off, and by the afternoon I could tell I was coming down with something. My throat was scratchy and I had a low fever, so I decided to take it easy instead of pushing through a full day at the clinic. Honestly, I'd been feeling under the weather for a few days already, but I kept putting off seeing anyone about it because the schedule was packed. A colleague told me to just shake it off and get some rest, so I canceled my afternoon appointments and went home early. By evening, the fever had gone down a little, and I figured a good night's sleep would help me shake off whatever this was.",
    paragraphKo:
      "어제 일어났을 때 몸이 좀 안 좋았는데, 오후가 되니 뭔가에 걸리고 있다는 걸 알 수 있었어요. 목이 칼칼하고 미열이 있어서, 진료실에서 하루 종일 버티는 대신 무리하지 않기로 했어요. 사실 며칠째 컨디션이 안 좋았는데, 일정이 꽉 차있어서 병원 가는 걸 계속 미루고 있었어요. 동료가 그냥 털어버리고 좀 쉬라고 해서, 오후 진료를 취소하고 일찍 집에 갔어요. 저녁쯤엔 열이 조금 내렸고, 좋은 밤잠이 이게 뭐든 떨쳐내는 데 도움이 될 거라고 생각했어요.",
    chunks: [
      {
        id: "ck-comedown",
        chunk: "come down with",
        type: "phrasal-verb",
        meaningKo: "(병에) 걸리기 시작하다, 증상이 나타나기 시작하다",
        listeningTip:
          "coming down with는 이어져서 '커밍다우니드위드'처럼 들려요. with 앞의 d가 뒤 단어에 묻혀 거의 안 들립니다.",
        examples: [
          { id: "ck-comedown-e1", en: "Half the office is coming down with the flu this week.", ko: "이번 주에 사무실 절반이 독감에 걸리고 있어요." },
          { id: "ck-comedown-e2", en: "I think I'm coming down with a cold — my throat's been scratchy all day.", ko: "감기 기운이 있는 것 같아요, 하루 종일 목이 칼칼해요." },
        ],
      },
      {
        id: "ck-weather",
        chunk: "under the weather",
        type: "idiom",
        meaningKo: "컨디션이 안 좋은, 몸 상태가 좋지 않은",
        listeningTip: "weather의 th 소리가 약해지면서 '언더웨더'처럼 뭉개져 들려요.",
        examples: [
          { id: "ck-weather-e1", en: "She's been under the weather since Monday, so she's working from home.", ko: "그녀는 월요일부터 컨디션이 안 좋아서 재택근무 중이에요." },
          { id: "ck-weather-e2", en: "You look a little under the weather today — are you feeling okay?", ko: "오늘 컨디션이 좀 안 좋아 보이는데, 괜찮으세요?" },
        ],
      },
      {
        id: "ck-takeiteasy",
        chunk: "take it easy",
        type: "idiom",
        meaningKo: "무리하지 않다, 쉬엄쉬엄하다",
        listeningTip: "take it이 연음되어 '테이킷'처럼 한 단어처럼 들려요.",
        examples: [
          { id: "ck-takeiteasy-e1", en: "You should take it easy for a few days after the surgery.", ko: "수술 후 며칠은 무리하지 않으셔야 해요." },
          { id: "ck-takeiteasy-e2", en: "I'm just going to take it easy this weekend and catch up on sleep.", ko: "이번 주말엔 그냥 좀 쉬면서 잠을 보충하려고요." },
        ],
      },
      {
        id: "ck-putoff",
        chunk: "put off",
        type: "phrasal-verb",
        meaningKo: "미루다, 연기하다",
        listeningTip: "put의 t가 뒤의 모음과 이어져 '푸토프'처럼 들려요.",
        examples: [
          { id: "ck-putoff-e1", en: "Don't put off your annual checkup — early detection matters.", ko: "정기검진을 미루지 마세요, 조기 발견이 중요합니다." },
          { id: "ck-putoff-e2", en: "He kept putting off the dentist appointment until the pain got unbearable.", ko: "그는 통증이 참을 수 없을 때까지 치과 예약을 계속 미뤘어요." },
        ],
      },
      {
        id: "ck-shakeoff",
        chunk: "shake off",
        type: "phrasal-verb",
        meaningKo: "(병·감정 등을) 떨쳐내다, 털어버리다",
        listeningTip: "shake off도 이어져서 '쉐이코프'처럼 들려요.",
        examples: [
          { id: "ck-shakeoff-e1", en: "It took him almost two weeks to shake off that cold.", ko: "그가 그 감기를 떨쳐내는 데 거의 2주가 걸렸어요." },
          { id: "ck-shakeoff-e2", en: "Try to shake it off and get some rest — you'll feel better tomorrow.", ko: "좀 털어버리고 쉬세요, 내일이면 나아질 거예요." },
        ],
      },
    ],
  },
  {
    id: "ran-into-a-colleague",
    title: "복도에서 마주친 동료와",
    blurb: "run into, catch up, keep up with, burn out 등",
    paragraph:
      "I ran into an old colleague from residency in the hospital cafeteria yesterday, and we ended up talking for almost an hour trying to catch up on everything that's happened over the past few years. She's working at a much bigger hospital now, and she said it's honestly hard to keep up with all the new guidelines coming out every month. We joked about how long it took each of us to get the hang of running a busy clinic — neither of us felt ready for it at first. She also mentioned that a few of her friends had burned out during their first year of practice and ended up switching specialties entirely. We promised to grab coffee again soon instead of waiting for another random hallway encounter.",
    paragraphKo:
      "어제 병원 카페테리아에서 전공의 시절 동료를 우연히 마주쳤는데, 지난 몇 년 동안 있었던 일들을 서로 따라잡느라 거의 한 시간을 얘기했어요. 그녀는 지금 훨씬 큰 병원에서 일하고 있는데, 매달 쏟아지는 새 지침들을 따라가기가 솔직히 힘들다고 했어요. 우리 둘 다 바쁜 진료실을 운영하는 요령을 익히기까지 얼마나 걸렸는지 얘기하며 웃었어요 — 둘 다 처음엔 준비가 안 됐다고 느꼈거든요. 그녀는 또 친구 몇 명이 첫 해에 번아웃을 겪어서 아예 전공을 바꾸게 됐다고도 했어요. 우리는 또 우연히 복도에서 마주치길 기다리는 대신, 곧 다시 커피 한 잔 하기로 약속했어요.",
    chunks: [
      {
        id: "ck-runinto",
        chunk: "run into",
        type: "phrasal-verb",
        meaningKo: "(사람을) 우연히 마주치다",
        listeningTip: "run 뒤에 모음이 이어져 '러니너'처럼 들려요.",
        examples: [
          { id: "ck-runinto-e1", en: "I ran into my old professor at the conference last week.", ko: "지난주 학회에서 예전 교수님을 우연히 마주쳤어요." },
          { id: "ck-runinto-e2", en: "You'll probably run into him at the pharmacy — he goes every Friday.", ko: "아마 약국에서 그를 우연히 마주칠 거예요, 매주 금요일에 가거든요." },
        ],
      },
      {
        id: "ck-catchup",
        chunk: "catch up (on something)",
        type: "phrasal-verb",
        meaningKo: "밀린 걸 따라잡다, 근황을 나누다",
        listeningTip: "catch up이 이어져서 '캐첩'처럼 들려요(케첩 ketchup과 발음이 비슷해서 헷갈리기도 해요).",
        examples: [
          { id: "ck-catchup-e1", en: "Let's grab lunch sometime and catch up.", ko: "언제 점심 먹으면서 근황 얘기해요." },
          { id: "ck-catchup-e2", en: "I need to catch up on all the emails I missed while I was on call.", ko: "당직 서는 동안 놓친 이메일들을 다 확인해야 해요." },
        ],
      },
      {
        id: "ck-keepupwith",
        chunk: "keep up with",
        type: "collocation",
        meaningKo: "(속도·변화 등을) 따라가다, 뒤처지지 않다",
        listeningTip: "세 단어가 거의 하나처럼 이어져 '키러프위드'처럼 들려요.",
        examples: [
          { id: "ck-keepupwith-e1", en: "It's hard to keep up with all the new research in this field.", ko: "이 분야의 새로운 연구들을 다 따라가기가 어려워요." },
          { id: "ck-keepupwith-e2", en: "She reads journals every week just to keep up with the guidelines.", ko: "그녀는 지침을 따라가려고 매주 저널을 읽어요." },
        ],
      },
      {
        id: "ck-hangof",
        chunk: "get the hang of",
        type: "idiom",
        meaningKo: "요령을 터득하다, 익숙해지다",
        listeningTip: "the의 h가 거의 묵음처럼 들려서 '게더앵어브'처럼 들려요.",
        examples: [
          { id: "ck-hangof-e1", en: "It takes a while to get the hang of using the new system.", ko: "새 시스템에 익숙해지는 데 시간이 좀 걸려요." },
          { id: "ck-hangof-e2", en: "Once you get the hang of it, the procedure only takes ten minutes.", ko: "요령을 터득하고 나면 그 시술은 10분밖에 안 걸려요." },
        ],
      },
      {
        id: "ck-burnout",
        chunk: "burn out",
        type: "phrasal-verb",
        meaningKo: "소진되다, 번아웃되다",
        listeningTip: "burn out이 이어져서 '버나웃'처럼 들려요.",
        examples: [
          { id: "ck-burnout-e1", en: "A lot of residents burn out during their first year.", ko: "많은 전공의들이 첫 해에 번아웃을 겪어요." },
          { id: "ck-burnout-e2", en: "Make sure to take real vacations so you don't burn out.", ko: "번아웃되지 않으려면 진짜 휴가를 챙기세요." },
        ],
      },
    ],
  },
  {
    id: "chronic-patient",
    title: "만성질환 환자 관리",
    blurb: "keep an eye on, flare up, rule out, take after 등",
    paragraph:
      "One of my long-term patients came in today for his usual follow-up, and overall he's doing well, but I want to keep an eye on his blood pressure a bit more closely over the next few months. He mentioned that his joint pain tends to flare up whenever the weather gets cold, which is fairly common with his condition. We also ran a few tests to rule out anything more serious, since his symptoms had changed slightly since last time. I advised him to cut back on salty foods and to stay consistent with his medication. Interestingly, he takes after his father, who had the exact same issue at his age — it really does seem to run in the family.",
    paragraphKo:
      "오래 봐온 환자 한 분이 오늘 정기 재진으로 왔는데, 전반적으로는 잘 지내고 계셨지만 앞으로 몇 달간 혈압을 좀 더 면밀히 지켜보고 싶어요. 날씨가 추워질 때마다 관절 통증이 심해지는 경향이 있다고 하셨는데, 그의 질환에서는 꽤 흔한 일이에요. 지난번과 증상이 약간 달라져서 더 심각한 문제일 가능성을 배제하기 위해 검사도 몇 가지 했어요. 짠 음식을 줄이고 약 복용을 꾸준히 유지하시라고 권해드렸어요. 흥미롭게도 그는 같은 나이에 똑같은 문제를 겪었던 아버지를 닮았는데, 정말 집안 내력인 것 같아요.",
    chunks: [
      {
        id: "ck-keepeyeon",
        chunk: "keep an eye on",
        type: "idiom",
        meaningKo: "계속 지켜보다, 주시하다",
        listeningTip: "an eye on이 이어져서 '어나이언'처럼 들려요.",
        examples: [
          { id: "ck-keepeyeon-e1", en: "The nurse will keep an eye on your vitals overnight.", ko: "간호사가 밤새 활력징후를 지켜볼 거예요." },
          { id: "ck-keepeyeon-e2", en: "We need to keep an eye on this mole in case it changes.", ko: "이 점이 변하는지 계속 지켜봐야 해요." },
        ],
      },
      {
        id: "ck-flareup",
        chunk: "flare up",
        type: "phrasal-verb",
        meaningKo: "(증상이) 갑자기 심해지다, 재발하다",
        listeningTip: "flare up이 이어져서 '플레어럽'처럼 들려요.",
        examples: [
          { id: "ck-flareup-e1", en: "Her eczema tends to flare up during the winter.", ko: "그녀의 습진은 겨울에 심해지는 경향이 있어요." },
          { id: "ck-flareup-e2", en: "If the pain flares up again, come back right away.", ko: "통증이 다시 심해지면 바로 다시 오세요." },
        ],
      },
      {
        id: "ck-ruleout",
        chunk: "rule out",
        type: "phrasal-verb",
        meaningKo: "(가능성을) 배제하다",
        listeningTip: "rule out이 이어져서 '룰라웃'처럼 들려요.",
        examples: [
          { id: "ck-ruleout-e1", en: "We ran an MRI to rule out a herniated disc.", ko: "디스크 가능성을 배제하기 위해 MRI를 찍었어요." },
          { id: "ck-ruleout-e2", en: "The blood test ruled out an infection.", ko: "혈액검사로 감염 가능성을 배제했어요." },
        ],
      },
      {
        id: "ck-cutbackon",
        chunk: "cut back on",
        type: "collocation",
        meaningKo: "(양·소비를) 줄이다",
        listeningTip: "cut back on이 이어져서 '커백컨'처럼 들려요.",
        examples: [
          { id: "ck-cutbackon-e1", en: "I'd recommend cutting back on caffeine before bed.", ko: "자기 전 카페인 섭취를 줄이시길 권해드려요." },
          { id: "ck-cutbackon-e2", en: "He's trying to cut back on sugar after his diagnosis.", ko: "그는 진단 이후 설탕 섭취를 줄이려고 노력 중이에요." },
        ],
      },
      {
        id: "ck-takeafter",
        chunk: "take after",
        type: "phrasal-verb",
        meaningKo: "(가족을) 닮다",
        listeningTip: "take after가 이어져서 '테이커프터'처럼 들려요.",
        examples: [
          { id: "ck-takeafter-e1", en: "She really takes after her mother when it comes to allergies.", ko: "그녀는 알레르기 쪽으로 어머니를 정말 많이 닮았어요." },
          { id: "ck-takeafter-e2", en: "He takes after his dad — same height, same build.", ko: "그는 아빠를 닮았어요, 키도 체형도 똑같아요." },
        ],
      },
    ],
  },
  {
    id: "on-call-night",
    title: "당직 근무",
    blurb: "stay up, wear off, doze off, pull an all-nighter 등",
    paragraph:
      "Last night was rough — I had to stay up until almost 4 a.m. dealing with back-to-back admissions. Around midnight, the coffee I'd had earlier completely wore off, and I could feel myself starting to doze off between charts. I've pulled a few all-nighters before, but this one felt especially long. By the early morning, I was basically running on empty, surviving on nothing but adrenaline and the vending machine downstairs. One of the nurses noticed I looked exhausted and brought me an extra cup of coffee, which honestly saved me. I finally got to lie down for an hour right before the morning shift started.",
    paragraphKo:
      "어젯밤은 힘들었어요 — 연달아 들어오는 입원 환자들을 처리하느라 새벽 4시까지 안 자고 버텨야 했어요. 자정쯤 아까 마신 커피 효과가 완전히 사라져서, 차트를 보다가 깜빡 조는 게 느껴지기 시작했어요. 전에도 몇 번 밤을 새운 적이 있지만, 이번엔 특히 길게 느껴졌어요. 이른 아침쯤엔 거의 완전히 지쳐서, 아드레날린이랑 아래층 자판기로만 버티고 있었어요. 간호사 한 분이 제가 지쳐 보이는 걸 알아채고 커피를 한 잔 더 가져다주셨는데, 정말 살았어요. 아침 근무가 시작되기 직전에야 겨우 한 시간 누울 수 있었어요.",
    chunks: [
      {
        id: "ck-stayup",
        chunk: "stay up",
        type: "phrasal-verb",
        meaningKo: "(잠 안 자고) 깨어있다",
        listeningTip: "stay up이 이어져서 '스테이럽'처럼 들려요.",
        examples: [
          { id: "ck-stayup-e1", en: "I stayed up all night studying for the boards.", ko: "시험 공부하느라 밤새 안 잤어요." },
          { id: "ck-stayup-e2", en: "Try not to stay up too late before your shift.", ko: "근무 전엔 너무 늦게까지 안 자고 있지 마세요." },
        ],
      },
      {
        id: "ck-wearoff-oncall",
        chunk: "wear off",
        type: "phrasal-verb",
        meaningKo: "(효과·감각이) 사라지다, 없어지다",
        listeningTip: "wear off가 이어져서 '웨어러프'처럼 들려요.",
        examples: [
          { id: "ck-wearoff-oncall-e1", en: "The local anesthetic should wear off in about an hour.", ko: "국소마취는 한 시간 정도면 풀릴 거예요." },
          { id: "ck-wearoff-oncall-e2", en: "Once the caffeine wears off, I always crash hard.", ko: "카페인 효과가 사라지면 항상 확 지쳐요." },
        ],
      },
      {
        id: "ck-dozeoff",
        chunk: "doze off",
        type: "phrasal-verb",
        meaningKo: "깜빡 졸다",
        listeningTip: "doze off가 이어져서 '도우저프'처럼 들려요.",
        examples: [
          { id: "ck-dozeoff-e1", en: "He kept dozing off during the lecture.", ko: "그는 강의 중에 계속 깜빡 졸았어요." },
          { id: "ck-dozeoff-e2", en: "Be careful not to doze off while driving home after a night shift.", ko: "야간 근무 후 운전할 때 깜빡 졸지 않도록 조심하세요." },
        ],
      },
      {
        id: "ck-allnighter",
        chunk: "pull an all-nighter",
        type: "idiom",
        meaningKo: "밤을 새우다",
        listeningTip: "pull an이 이어져서 '풀런'처럼 들려요.",
        examples: [
          { id: "ck-allnighter-e1", en: "I pulled an all-nighter finishing the research paper.", ko: "논문 마무리하느라 밤을 샜어요." },
          { id: "ck-allnighter-e2", en: "Pulling all-nighters too often really takes a toll on your health.", ko: "밤을 너무 자주 새우면 건강에 정말 무리가 가요." },
        ],
      },
      {
        id: "ck-runonempty",
        chunk: "run on empty",
        type: "idiom",
        meaningKo: "(에너지가 바닥나서) 간신히 버티다",
        listeningTip: "run on이 이어져서 '러넌'처럼 들려요.",
        examples: [
          { id: "ck-runonempty-e1", en: "By the third day of the conference, I was running on empty.", ko: "학회 셋째 날쯤엔 완전히 지쳐서 간신히 버티고 있었어요." },
          { id: "ck-runonempty-e2", en: "You can't keep running on empty — you need real rest.", ko: "계속 그렇게 간신히 버틸 순 없어요, 제대로 쉬셔야 해요." },
        ],
      },
    ],
  },
  {
    id: "family-conversation",
    title: "환자 보호자와의 대화",
    blurb: "break the news, come to terms with, pull through 등",
    paragraph:
      "Talking with families is often the hardest part of the job. Yesterday I had to break the news to a patient's daughter that her father's condition had gotten worse overnight. She was clearly struggling to come to terms with it, so I sat with her for a while and answered every question she had. I told her that even though the next few days would be difficult, we would be there for her every step of the way. She asked whether he was likely to pull through, and I explained honestly that it was still too early to tell. Before she left, she thanked me and said that just having someone hang in there with her made things feel a little less overwhelming.",
    paragraphKo:
      "가족들과 이야기하는 건 이 일에서 가장 힘든 부분일 때가 많아요. 어제는 한 환자의 딸에게 아버지의 상태가 밤새 나빠졌다는 소식을 전해야 했어요. 그녀가 그걸 받아들이기 힘들어하는 게 분명히 보여서, 한동안 곁에 앉아 그녀의 모든 질문에 답해드렸어요. 앞으로 며칠이 힘들겠지만 저희가 매 순간 함께할 거라고 말씀드렸어요. 그녀는 아버지가 이겨낼 가능성이 있는지 물었고, 저는 아직 판단하기엔 너무 이르다고 솔직하게 설명드렸어요. 떠나기 전 그녀는 감사 인사를 전하며, 누군가 곁에서 함께 버텨준다는 것만으로도 상황이 조금은 덜 압도적으로 느껴졌다고 말했어요.",
    chunks: [
      {
        id: "ck-breaknews",
        chunk: "break the news",
        type: "idiom",
        meaningKo: "(안 좋은) 소식을 전하다",
        listeningTip: "break the가 이어져서 '브레이커'처럼 들려요(the의 th가 거의 안 들려요).",
        examples: [
          { id: "ck-breaknews-e1", en: "It's never easy to break the news of a terminal diagnosis.", ko: "말기 진단 소식을 전하는 건 절대 쉽지 않아요." },
          { id: "ck-breaknews-e2", en: "We asked the social worker to help break the news to the family.", ko: "가족에게 소식을 전하는 데 사회복지사의 도움을 요청했어요." },
        ],
      },
      {
        id: "ck-cometoterms",
        chunk: "come to terms with",
        type: "idiom",
        meaningKo: "(어려운 상황을) 받아들이다, 감내하다",
        listeningTip: "come to terms가 이어져서 '커므터텀즈'처럼 들려요.",
        examples: [
          { id: "ck-cometoterms-e1", en: "It took her months to come to terms with the diagnosis.", ko: "그녀가 그 진단을 받아들이는 데 몇 달이 걸렸어요." },
          { id: "ck-cometoterms-e2", en: "Everyone comes to terms with grief differently.", ko: "사람마다 슬픔을 받아들이는 방식이 달라요." },
        ],
      },
      {
        id: "ck-bethere",
        chunk: "be there for",
        type: "collocation",
        meaningKo: "(곁에서) 힘이 되어주다, 함께해주다",
        listeningTip: "there for가 이어져서 '데어퍼'처럼 들려요.",
        examples: [
          { id: "ck-bethere-e1", en: "Our whole team will be there for you throughout the treatment.", ko: "저희 팀 전체가 치료 과정 내내 함께할 거예요." },
          { id: "ck-bethere-e2", en: "Just knowing someone is there for you can make a huge difference.", ko: "누군가 곁에 있어준다는 것만으로도 큰 차이가 될 수 있어요." },
        ],
      },
      {
        id: "ck-pullthrough",
        chunk: "pull through",
        type: "phrasal-verb",
        meaningKo: "(위기·병을) 이겨내다, 견뎌내다",
        listeningTip: "pull through가 이어져서 '풀쓰루'처럼 들려요.",
        examples: [
          { id: "ck-pullthrough-e1", en: "The surgeons were confident he would pull through.", ko: "외과의들은 그가 잘 이겨낼 거라고 확신했어요." },
          { id: "ck-pullthrough-e2", en: "It was a close call, but she pulled through.", ko: "정말 아슬아슬했지만, 그녀는 잘 이겨냈어요." },
        ],
      },
      {
        id: "ck-hanginthere",
        chunk: "hang in there",
        type: "idiom",
        meaningKo: "힘내다, 버티다",
        listeningTip: "hang in이 이어져서 '행인'처럼 들려요.",
        examples: [
          { id: "ck-hanginthere-e1", en: "Hang in there — the results should be back by tomorrow.", ko: "힘내세요, 결과는 내일쯤 나올 거예요." },
          { id: "ck-hanginthere-e2", en: "I know this is hard, but just hang in there a little longer.", ko: "힘든 거 알지만 조금만 더 버텨주세요." },
        ],
      },
    ],
  },
  {
    id: "weight-management",
    title: "체중 관리 상담",
    blurb: "work out, put on weight, cut down on, slim down 등",
    paragraph:
      "A patient came in today wanting some general advice on losing weight before her wedding in the spring. She mentioned that she used to work out regularly but had completely stopped over the past year, and she's put on quite a bit of weight since then. We talked through a realistic plan — nothing extreme, just cutting down on late-night snacking and getting back into a walking routine. She admitted she'd tried to give up sugar cold turkey before and it never lasted more than a week. I suggested a slower approach instead, cutting back gradually rather than all at once. She seemed relieved to hear that slimming down doesn't have to mean starving herself, and she left with a much clearer plan than when she walked in.",
    paragraphKo:
      "오늘 한 환자가 봄 결혼식 전에 살을 빼는 것에 대해 일반적인 조언을 구하러 왔어요. 그녀는 예전엔 꾸준히 운동을 했는데 지난 1년간 완전히 그만뒀고, 그 이후로 살이 꽤 쪘다고 했어요. 저희는 현실적인 계획을 함께 세웠어요 — 극단적인 건 전혀 없이, 그저 야식을 줄이고 다시 걷기 습관을 들이는 정도였어요. 그녀는 예전에 설탕을 단번에 끊어보려 했지만 일주일 넘게 간 적이 없다고 인정했어요. 저는 대신 한 번에 다 끊기보다 점진적으로 줄여나가는 더 느린 방법을 제안했어요. 그녀는 살을 빼는 게 꼭 굶는 걸 의미하지 않는다는 말에 안심하는 것 같았고, 들어올 때보다 훨씬 명확한 계획을 갖고 떠났어요.",
    chunks: [
      {
        id: "ck-workout",
        chunk: "work out",
        type: "phrasal-verb",
        meaningKo: "운동하다",
        listeningTip: "work out이 이어져서 '워커웃'처럼 들려요.",
        examples: [
          { id: "ck-workout-e1", en: "I try to work out at least three times a week.", ko: "최소 주 3회는 운동하려고 해요." },
          { id: "ck-workout-e2", en: "She works out every morning before her shift.", ko: "그녀는 근무 전 매일 아침 운동해요." },
        ],
      },
      {
        id: "ck-putonweight",
        chunk: "put on weight",
        type: "collocation",
        meaningKo: "살이 찌다, 체중이 늘다",
        listeningTip: "put on이 이어져서 '푸론'처럼 들려요.",
        examples: [
          { id: "ck-putonweight-e1", en: "He put on a few kilos over the holidays.", ko: "그는 연휴 동안 살이 좀 쪘어요." },
          { id: "ck-putonweight-e2", en: "It's common to put on weight after quitting smoking.", ko: "금연 후에 살이 찌는 건 흔한 일이에요." },
        ],
      },
      {
        id: "ck-cutdownon",
        chunk: "cut down on",
        type: "collocation",
        meaningKo: "(양을) 줄이다",
        listeningTip: "cut down on이 이어져서 '커다우넌'처럼 들려요.",
        examples: [
          { id: "ck-cutdownon-e1", en: "Try to cut down on fried food this month.", ko: "이번 달엔 튀김 음식을 줄여보세요." },
          { id: "ck-cutdownon-e2", en: "Cutting down on soda alone can make a big difference.", ko: "탄산음료만 줄여도 큰 차이가 있을 수 있어요." },
        ],
      },
      {
        id: "ck-coldturkey",
        chunk: "give up ... cold turkey",
        type: "idiom",
        meaningKo: "단번에 완전히 끊다",
        listeningTip: "give up이 이어져서 '기법'처럼 들려요.",
        examples: [
          { id: "ck-coldturkey-e1", en: "He gave up smoking cold turkey after his diagnosis.", ko: "그는 진단 이후 단번에 담배를 끊었어요." },
          { id: "ck-coldturkey-e2", en: "Going cold turkey doesn't work for everyone.", ko: "단번에 끊는 방법이 모두에게 맞는 건 아니에요." },
        ],
      },
      {
        id: "ck-slimdown",
        chunk: "slim down",
        type: "phrasal-verb",
        meaningKo: "살을 빼다, 날씬해지다",
        listeningTip: "slim down은 m과 d 사이가 거의 끊기지 않고 자연스럽게 이어져요.",
        examples: [
          { id: "ck-slimdown-e1", en: "She wants to slim down a bit before the summer.", ko: "그녀는 여름 전에 살을 좀 빼고 싶어해요." },
          { id: "ck-slimdown-e2", en: "Slimming down gradually is healthier than crash dieting.", ko: "급격한 다이어트보다 서서히 살을 빼는 게 더 건강해요." },
        ],
      },
    ],
  },
  {
    id: "medication-followup",
    title: "약 처방 후 안내",
    blurb: "kick in, wear off, react to, get used to 등",
    paragraph:
      "Before he left, I explained a few things about the new medication I was prescribing. It usually takes about thirty minutes to kick in, so he shouldn't expect immediate relief. I also mentioned that the effect tends to wear off after roughly six hours, which is why he needs to take it twice a day. Some patients react to it with mild drowsiness at first, but most people find they simply get used to it within a week or two. I told him to deal with any side effects by taking the medication with food, and to call the clinic right away if anything felt unusual. He seemed a little nervous, so I reassured him that we'd adjust the dose if needed.",
    paragraphKo:
      "그가 떠나기 전, 새로 처방하는 약에 대해 몇 가지 설명드렸어요. 보통 효과가 나타나기까지 30분 정도 걸리니, 즉각적인 완화는 기대하지 마시라고요. 또 효과가 대략 6시간 후에 사라지는 경향이 있어서 하루 두 번 복용하셔야 한다고 말씀드렸어요. 일부 환자는 처음에 가벼운 졸음으로 반응하지만, 대부분은 1~2주 안에 그냥 익숙해진다고요. 부작용이 있으면 음식과 함께 복용하는 방식으로 대처하시고, 뭔가 이상하게 느껴지면 바로 병원에 전화하시라고 말씀드렸어요. 그가 조금 불안해 보여서, 필요하면 용량을 조절할 거라고 안심시켜드렸어요.",
    chunks: [
      {
        id: "ck-kickin",
        chunk: "kick in",
        type: "phrasal-verb",
        meaningKo: "(약·효과가) 나타나기 시작하다, 작용하다",
        listeningTip: "kick in이 이어져서 '키킨'처럼 들려요.",
        examples: [
          { id: "ck-kickin-e1", en: "The painkiller should kick in within twenty minutes.", ko: "진통제는 20분 안에 효과가 나타날 거예요." },
          { id: "ck-kickin-e2", en: "Once the anesthesia kicks in, you won't feel a thing.", ko: "마취가 시작되면 아무것도 느끼지 않으실 거예요." },
        ],
      },
      {
        id: "ck-wearoff-med",
        chunk: "wear off",
        type: "phrasal-verb",
        meaningKo: "(효과가) 사라지다",
        listeningTip: "같은 wear off라도 이번엔 약효 문맥 — 반복 노출로 익숙해지는 게 포인트예요.",
        examples: [
          { id: "ck-wearoff-med-e1", en: "The numbness usually wears off within a few hours.", ko: "마취 감각은 보통 몇 시간 안에 사라져요." },
          { id: "ck-wearoff-med-e2", en: "Take another dose once the effect starts to wear off.", ko: "효과가 사라지기 시작하면 한 번 더 복용하세요." },
        ],
      },
      {
        id: "ck-reactto",
        chunk: "react to",
        type: "collocation",
        meaningKo: "(약물 등에) 반응을 보이다",
        listeningTip: "react to가 이어져서 '리액투'처럼 들려요.",
        examples: [
          { id: "ck-reactto-e1", en: "Some patients react to this drug with mild nausea.", ko: "일부 환자는 이 약에 가벼운 메스꺼움으로 반응해요." },
          { id: "ck-reactto-e2", en: "Let us know immediately if you react badly to the medication.", ko: "약에 나쁘게 반응하시면 즉시 알려주세요." },
        ],
      },
      {
        id: "ck-dealwith",
        chunk: "deal with",
        type: "phrasal-verb",
        meaningKo: "(문제·부작용 등을) 다루다, 대처하다",
        listeningTip: "deal with가 이어져서 '딜위드'처럼 들려요.",
        examples: [
          { id: "ck-dealwith-e1", en: "Here's how to deal with any nausea if it happens.", ko: "메스꺼움이 생기면 이렇게 대처하세요." },
          { id: "ck-dealwith-e2", en: "She's learning to deal with the side effects better now.", ko: "그녀는 이제 부작용에 더 잘 대처하는 법을 배우고 있어요." },
        ],
      },
      {
        id: "ck-getusedto",
        chunk: "get used to",
        type: "collocation",
        meaningKo: "(점점) 익숙해지다",
        listeningTip: "used to가 이어져서 '유스투'처럼 들려요(d가 거의 안 들려요).",
        examples: [
          { id: "ck-getusedto-e1", en: "It takes about a week to get used to the new dosage.", ko: "새 용량에 익숙해지는 데 일주일 정도 걸려요." },
          { id: "ck-getusedto-e2", en: "Most patients get used to the taste after a few doses.", ko: "대부분의 환자는 몇 번 복용 후 맛에 익숙해져요." },
        ],
      },
    ],
  },
  {
    id: "conference-trip",
    title: "해외 학회 출장",
    blurb: "look forward to, get over, get through, check in 등",
    paragraph:
      "I'm flying out to the conference in Boston next week, and I'm honestly looking forward to it more than usual this year. Last time, it took me almost three days to get over the jet lag, so this time I'm planning to arrive a day early. Getting through security with all my equipment is always a hassle, but I've learned to pack smart. Once I land, my plan is to catch up on some sleep before the opening session starts. A few colleagues from other hospitals are attending too, so I'm hoping we can check in with each other between sessions and maybe grab dinner one night.",
    paragraphKo:
      "다음 주에 보스턴 학회에 가는데, 솔직히 올해는 평소보다 더 기대가 돼요. 지난번엔 시차 적응하는 데 거의 사흘이 걸려서, 이번엔 하루 일찍 도착할 계획이에요. 장비를 다 들고 보안검색대를 통과하는 건 항상 번거롭지만, 요령 있게 짐 싸는 법을 익혔어요. 도착하면 개회 세션 시작 전에 밀린 잠을 좀 보충할 계획이에요. 다른 병원에서 온 동료 몇 명도 참석하는데, 세션 사이사이에 서로 안부도 확인하고 어느 날 밤엔 저녁도 같이 먹을 수 있으면 좋겠어요.",
    chunks: [
      {
        id: "ck-lookforwardto",
        chunk: "look forward to",
        type: "collocation",
        meaningKo: "(기대하며) 고대하다",
        listeningTip: "forward to가 이어져서 '포워투'처럼 들려요.",
        examples: [
          { id: "ck-lookforwardto-e1", en: "I'm really looking forward to seeing everyone at the reunion.", ko: "동창회에서 다들 만나는 게 정말 기대돼요." },
          { id: "ck-lookforwardto-e2", en: "She's looking forward to starting her fellowship next month.", ko: "그녀는 다음 달 펠로우십 시작을 고대하고 있어요." },
        ],
      },
      {
        id: "ck-getover",
        chunk: "get over",
        type: "phrasal-verb",
        meaningKo: "(시차·병 등을) 극복하다, 회복하다",
        listeningTip: "get over가 이어져서 '게로버'처럼 들려요.",
        examples: [
          { id: "ck-getover-e1", en: "It usually takes me a few days to get over jet lag.", ko: "저는 보통 시차 적응하는 데 며칠 걸려요." },
          { id: "ck-getover-e2", en: "He finally got over his fear of public speaking.", ko: "그는 마침내 대중 앞에서 말하는 두려움을 극복했어요." },
        ],
      },
      {
        id: "ck-getthrough",
        chunk: "get through",
        type: "phrasal-verb",
        meaningKo: "(과정을) 통과하다, 헤쳐나가다",
        listeningTip: "get through가 이어져서 '게쓰루'처럼 들려요.",
        examples: [
          { id: "ck-getthrough-e1", en: "It took forever to get through customs at the airport.", ko: "공항 세관을 통과하는 데 정말 오래 걸렸어요." },
          { id: "ck-getthrough-e2", en: "We'll get through this busy season together.", ko: "우리 이 바쁜 시기를 함께 헤쳐나갈 거예요." },
        ],
      },
      {
        id: "ck-catchupon-trip",
        chunk: "catch up on",
        type: "phrasal-verb",
        meaningKo: "밀린 것을 보충하다",
        listeningTip: "이 청크는 앞서 동료 얘기에서도 나왔죠 — 다른 문맥에서 다시 만나면 더 오래 기억에 남아요.",
        examples: [
          { id: "ck-catchupon-trip-e1", en: "I'm hoping to catch up on some reading during the flight.", ko: "비행 중에 밀린 독서를 좀 하려고 해요." },
          { id: "ck-catchupon-trip-e2", en: "He spent the weekend catching up on paperwork.", ko: "그는 주말 동안 밀린 서류 작업을 했어요." },
        ],
      },
      {
        id: "ck-checkin",
        chunk: "check in (with someone)",
        type: "phrasal-verb",
        meaningKo: "안부를 확인하다, 연락하다",
        listeningTip: "check in이 이어져서 '체키인'처럼 들려요.",
        examples: [
          { id: "ck-checkin-e1", en: "I'll check in with you once I land.", ko: "도착하면 연락드릴게요." },
          { id: "ck-checkin-e2", en: "Make sure to check in with the nursing staff before you leave.", ko: "가시기 전에 간호사들에게 확인 좀 해주세요." },
        ],
      },
    ],
  },
  {
    id: "new-practice",
    title: "신규 개원 준비",
    blurb: "set up shop, take on, get off the ground, pay off 등",
    paragraph:
      "After years of talking about it, I finally decided to set up my own practice this year. It's been both exciting and exhausting — we've taken on quite a few new patients already, more than I expected in the first month. Getting the clinic off the ground took much longer than I planned, mostly because of paperwork and licensing delays. There were a few kinks we had to iron out early on, like scheduling software that kept crashing and a phone line that wasn't working properly. My old mentor kept telling me that all the stress would pay off eventually, and honestly, seeing regular patients start to come back each month makes it feel real.",
    paragraphKo:
      "몇 년을 얘기만 하다가, 올해 드디어 제 개원을 하기로 했어요. 신나기도 하고 지치기도 했는데, 첫 달에 예상보다 훨씬 많은 신규 환자를 받았어요. 진료실을 궤도에 올리는 데는 계획보다 훨씬 오래 걸렸는데, 대부분 서류와 인허가 지연 때문이었어요. 초반엔 해결해야 할 자잘한 문제들도 있었어요, 계속 다운되는 예약 소프트웨어라든가 제대로 작동하지 않는 전화선 같은 것들이요. 예전 멘토는 계속 그 모든 스트레스가 결국엔 보상받을 거라고 말씀하셨는데, 솔직히 매달 단골 환자들이 다시 오기 시작하는 걸 보니 실감이 나요.",
    chunks: [
      {
        id: "ck-setupshop",
        chunk: "set up shop",
        type: "idiom",
        meaningKo: "사업을 시작하다, 개원하다",
        listeningTip: "set up이 이어져서 '세럽'처럼 들려요.",
        examples: [
          { id: "ck-setupshop-e1", en: "Two young dentists set up shop right next to the subway station.", ko: "젊은 치과의사 두 명이 지하철역 바로 옆에 개원했어요." },
          { id: "ck-setupshop-e2", en: "She set up shop in a small town after finishing her residency.", ko: "그녀는 전공의를 마친 후 작은 마을에서 개원했어요." },
        ],
      },
      {
        id: "ck-takeon",
        chunk: "take on",
        type: "phrasal-verb",
        meaningKo: "(일·환자 등을) 맡다, 받아들이다",
        listeningTip: "take on이 이어져서 '테이컨'처럼 들려요.",
        examples: [
          { id: "ck-takeon-e1", en: "We're not taking on new patients this month — we're fully booked.", ko: "이번 달엔 신규 환자를 받지 않아요, 예약이 꽉 찼거든요." },
          { id: "ck-takeon-e2", en: "He took on an extra shift to cover for his colleague.", ko: "그는 동료를 대신하기 위해 추가 근무를 맡았어요." },
        ],
      },
      {
        id: "ck-offground",
        chunk: "get off the ground",
        type: "idiom",
        meaningKo: "(성공적으로) 시작되다, 궤도에 오르다",
        listeningTip: "off the ground가 한 호흡처럼 이어져서 '오프더그라운드'로 들려요.",
        examples: [
          { id: "ck-offground-e1", en: "It took almost a year for the new clinic to get off the ground.", ko: "새 병원이 궤도에 오르기까지 거의 1년이 걸렸어요." },
          { id: "ck-offground-e2", en: "Once the project gets off the ground, things should move faster.", ko: "프로젝트가 궤도에 오르면 일이 더 빨리 진행될 거예요." },
        ],
      },
      {
        id: "ck-ironout",
        chunk: "iron out (the kinks)",
        type: "idiom",
        meaningKo: "(사소한 문제들을) 해결하다, 매끄럽게 정리하다",
        listeningTip: "iron out이 이어져서 '아이런아웃'처럼 들려요.",
        examples: [
          { id: "ck-ironout-e1", en: "We're still ironing out a few kinks in the new scheduling system.", ko: "새 예약 시스템의 자잘한 문제들을 아직 해결하고 있어요." },
          { id: "ck-ironout-e2", en: "Let's meet next week to iron out the details of the plan.", ko: "계획의 세부사항을 정리하기 위해 다음 주에 만나요." },
        ],
      },
      {
        id: "ck-payoff-practice",
        chunk: "pay off",
        type: "phrasal-verb",
        meaningKo: "(노력이) 보상받다, 결실을 맺다",
        listeningTip: "pay off가 이어져서 '페이오프'처럼 들려요.",
        examples: [
          { id: "ck-payoff-practice-e1", en: "All those years of studying finally paid off.", ko: "몇 년간의 공부가 마침내 결실을 맺었어요." },
          { id: "ck-payoff-practice-e2", en: "Her patience with the difficult patient eventually paid off.", ko: "까다로운 환자에 대한 그녀의 인내심이 결국 보상받았어요." },
        ],
      },
    ],
  },
  {
    id: "patient-rapport",
    title: "환자와 라포 쌓기",
    blurb: "break the ice, open up, warm up to, hit it off 등",
    paragraph:
      "A new patient came in today who seemed really nervous, so I spent the first few minutes just trying to break the ice before getting into the actual exam. I asked about her weekend, and once she realized I wasn't in a rush, she started to open up a lot more about what was actually bothering her. Small talk like that really helps put patients at ease, especially the ones who are anxious about being at a clinic in the first place. By the end of the visit, she seemed to have warmed up to me quite a bit, which made the whole conversation easier. It's funny how sometimes you just hit it off with a patient right away, and other times it takes a few visits to get there.",
    paragraphKo:
      "오늘 정말 긴장한 것 같은 신규 환자가 왔는데, 실제 진찰에 들어가기 전에 처음 몇 분은 그냥 어색함을 풀어보려고 했어요. 주말에 대해 물어봤는데, 제가 서두르지 않는다는 걸 그녀가 알아채자 실제로 뭐가 문제인지 훨씬 더 마음을 열고 얘기하기 시작했어요. 그런 스몰토크는 환자들, 특히 병원에 있는 것 자체를 불안해하는 환자들을 편안하게 해주는 데 정말 도움이 돼요. 진료가 끝날 때쯤엔 그녀가 저에게 꽤 마음을 연 것 같았고, 그래서 대화 전체가 더 편해졌어요. 어떤 환자와는 바로 잘 통하고, 어떤 환자와는 그렇게 되기까지 몇 번의 방문이 필요하다는 게 신기해요.",
    chunks: [
      {
        id: "ck-breaktheice",
        chunk: "break the ice",
        type: "idiom",
        meaningKo: "어색함을 풀다, 서먹함을 깨다",
        listeningTip: "break the가 이어져서 '브레이커'처럼 들려요.",
        examples: [
          { id: "ck-breaktheice-e1", en: "I always start with a joke to break the ice with new patients.", ko: "저는 항상 신규 환자와의 어색함을 풀려고 농담으로 시작해요." },
          { id: "ck-breaktheice-e2", en: "It took a while to break the ice, but once we did, the interview went smoothly.", ko: "어색함을 푸는 데 시간이 좀 걸렸지만, 풀리고 나니 면담이 순조롭게 진행됐어요." },
        ],
      },
      {
        id: "ck-openup",
        chunk: "open up (to someone)",
        type: "phrasal-verb",
        meaningKo: "(누군가에게) 마음을 열다, 속내를 털어놓다",
        listeningTip: "open up이 이어져서 '오프넙'처럼 들려요.",
        examples: [
          { id: "ck-openup-e1", en: "It took a few sessions before he finally opened up about his symptoms.", ko: "그가 마침내 증상에 대해 마음을 여는 데 몇 번의 진료가 걸렸어요." },
          { id: "ck-openup-e2", en: "Patients tend to open up more when they feel like they're not being rushed.", ko: "환자들은 서두르지 않는다고 느낄 때 더 마음을 여는 경향이 있어요." },
        ],
      },
      {
        id: "ck-putatease",
        chunk: "put someone at ease",
        type: "collocation",
        meaningKo: "(누군가를) 편안하게 해주다, 안심시키다",
        listeningTip: "put someone이 이어져서 '푸섬원'처럼 들려요.",
        examples: [
          { id: "ck-putatease-e1", en: "A warm smile can really put a nervous patient at ease.", ko: "따뜻한 미소 하나가 불안한 환자를 정말 편안하게 해줄 수 있어요." },
          { id: "ck-putatease-e2", en: "The nurse's calm voice put the child at ease before the shot.", ko: "간호사의 차분한 목소리가 주사 맞기 전 아이를 편안하게 해줬어요." },
        ],
      },
      {
        id: "ck-warmupto",
        chunk: "warm up to (someone)",
        type: "phrasal-verb",
        meaningKo: "(누군가에게) 점점 호감을 갖게 되다, 마음을 열게 되다",
        listeningTip: "warm up이 이어져서 '워머프'처럼 들려요.",
        examples: [
          { id: "ck-warmupto-e1", en: "It took the toddler a few minutes to warm up to the doctor.", ko: "그 아기가 의사에게 마음을 여는 데 몇 분 걸렸어요." },
          { id: "ck-warmupto-e2", en: "She was cold at first, but she warmed up to the whole team by the end of the week.", ko: "그녀는 처음엔 쌀쌀맞았지만 주말쯤엔 팀 전체에게 마음을 열었어요." },
        ],
      },
      {
        id: "ck-hititoff",
        chunk: "hit it off",
        type: "idiom",
        meaningKo: "(처음부터) 죽이 잘 맞다, 바로 친해지다",
        listeningTip: "hit it이 이어져서 '히릿'처럼 들려요.",
        examples: [
          { id: "ck-hititoff-e1", en: "We hit it off immediately during the interview.", ko: "면접 중에 우리는 바로 죽이 잘 맞았어요." },
          { id: "ck-hititoff-e2", en: "My new resident and the head nurse really hit it off.", ko: "새로 온 전공의와 수간호사가 정말 잘 맞았어요." },
        ],
      },
    ],
  },
  {
    id: "checkup-results",
    title: "검진 결과 설명",
    blurb: "come back, point to, stem from, follow up on 등",
    paragraph:
      "Your results came back this morning, and overall everything looks pretty normal. There's one number on the cholesterol panel that points to a slightly elevated risk, but nothing that requires immediate treatment. It's hard to say exactly where it stems from — it could be diet, genetics, or a combination of both. Just to be on the safe side, I'd like to repeat the test in three months and see if anything changes. In the meantime, try cutting back on fried food and getting a bit more exercise. I'll also have my nurse follow up on your blood pressure readings next week, just to make sure everything stays on track.",
    paragraphKo:
      "오늘 아침에 결과가 나왔는데, 전반적으로는 다 정상으로 보여요. 콜레스테롤 수치 중 하나가 약간 높은 위험을 나타내지만, 즉각적인 치료가 필요한 정도는 아니에요. 정확히 어디서 비롯된 건지는 말하기 어려운데, 식습관일 수도 있고 유전일 수도 있고 둘 다일 수도 있어요. 만약을 위해서, 3개월 후에 검사를 다시 해서 변화가 있는지 볼게요. 그동안 튀김 음식을 줄이고 운동을 좀 더 하려고 노력해보세요. 간호사가 다음 주에 혈압 수치도 계속 확인해서 모든 게 잘 유지되는지 챙길게요.",
    chunks: [
      {
        id: "ck-comeback-results",
        chunk: "come back (results)",
        type: "collocation",
        meaningKo: "(검사·결과가) 나오다",
        listeningTip: "결과 문맥에서 쓰이는 come back — '컴백'처럼 익숙하게 이어져 들려요.",
        examples: [
          { id: "ck-comeback-results-e1", en: "Her blood test results came back completely normal.", ko: "그녀의 혈액검사 결과는 완전히 정상으로 나왔어요." },
          { id: "ck-comeback-results-e2", en: "We should hear back once the biopsy results come back.", ko: "조직검사 결과가 나오면 바로 알려드릴게요." },
        ],
      },
      {
        id: "ck-pointto",
        chunk: "point to (something)",
        type: "collocation",
        meaningKo: "~을 시사하다, 가리키다",
        listeningTip: "point to가 이어져서 '포인투'처럼 들려요.",
        examples: [
          { id: "ck-pointto-e1", en: "These symptoms point to a possible thyroid issue.", ko: "이 증상들은 갑상선 문제 가능성을 시사해요." },
          { id: "ck-pointto-e2", en: "The scan results point to early signs of arthritis.", ko: "검사 결과는 초기 관절염 소견을 시사해요." },
        ],
      },
      {
        id: "ck-stemfrom",
        chunk: "stem from (something)",
        type: "collocation",
        meaningKo: "~에서 비롯되다, 기인하다",
        listeningTip: "stem from이 이어져서 '스템프럼'처럼 들려요.",
        examples: [
          { id: "ck-stemfrom-e1", en: "Her fatigue seems to stem from poor sleep rather than anything serious.", ko: "그녀의 피로는 심각한 문제보다는 수면 부족에서 비롯된 것 같아요." },
          { id: "ck-stemfrom-e2", en: "Many of his symptoms stem from years of untreated high blood pressure.", ko: "그의 증상 상당수는 수년간 치료받지 않은 고혈압에서 비롯됐어요." },
        ],
      },
      {
        id: "ck-safeside",
        chunk: "be on the safe side",
        type: "idiom",
        meaningKo: "만약을 위해, 안전하게 가자면",
        listeningTip: "on the가 거의 한 음절처럼 붙어서 '온더'로 들려요.",
        examples: [
          { id: "ck-safeside-e1", en: "Let's run one more test, just to be on the safe side.", ko: "만약을 위해 검사를 하나 더 해봅시다." },
          { id: "ck-safeside-e2", en: "I'd rather be on the safe side and refer you to a specialist.", ko: "안전하게 가는 게 나을 것 같아서 전문의에게 의뢰할게요." },
        ],
      },
      {
        id: "ck-followupon",
        chunk: "follow up on (something)",
        type: "phrasal-verb",
        meaningKo: "(경과를) 추적 관찰하다, 후속 확인하다",
        listeningTip: "follow up on이 이어져서 '팔로우어펀'처럼 들려요.",
        examples: [
          { id: "ck-followupon-e1", en: "I'll follow up on your lab results by phone tomorrow.", ko: "내일 전화로 검사 결과 후속 확인해드릴게요." },
          { id: "ck-followupon-e2", en: "Make sure to follow up on this in six months.", ko: "6개월 후에 꼭 다시 확인하러 오세요." },
        ],
      },
    ],
  },
  {
    id: "pre-post-op",
    title: "수술 전후 관리",
    blurb: "prep for, go under, come around, bounce back 등",
    paragraph:
      "Before the surgery, we'll need a few days to prep for the procedure, including some blood work and a final consultation with the anesthesiologist. Going under anesthesia can feel a little strange the first time, but most patients don't remember much of it at all. You'll likely come around in the recovery room about thirty minutes after the surgery ends, and a nurse will be right there with you. Most people bounce back faster than they expect, especially if they follow the recovery instructions closely. For the first week, you'll need to stay off your feet as much as possible to avoid putting stress on the area.",
    paragraphKo:
      "수술 전에 며칠간 혈액검사와 마취과 전문의와의 최종 상담을 포함해 수술을 준비할 시간이 필요해요. 마취되는 건 처음엔 좀 이상하게 느껴질 수 있지만, 대부분의 환자는 그 과정을 거의 기억하지 못해요. 수술이 끝나고 약 30분 후 회복실에서 의식이 돌아올 거고, 간호사가 바로 곁에 있을 거예요. 대부분의 사람들은 특히 회복 지침을 잘 따르면 예상보다 빨리 회복해요. 첫 주 동안은 그 부위에 무리가 가지 않도록 최대한 발을 딛지 않고 지내셔야 해요.",
    chunks: [
      {
        id: "ck-prepfor",
        chunk: "prep for (something)",
        type: "collocation",
        meaningKo: "~을 준비하다",
        listeningTip: "prep for가 이어져서 '프레퍼'처럼 들려요.",
        examples: [
          { id: "ck-prepfor-e1", en: "The team is prepping for a long surgery this afternoon.", ko: "팀은 오늘 오후의 긴 수술을 준비하고 있어요." },
          { id: "ck-prepfor-e2", en: "Make sure to prep for the colonoscopy exactly as instructed.", ko: "지시받은 대로 정확히 대장내시경을 준비하세요." },
        ],
      },
      {
        id: "ck-gounder",
        chunk: "go under",
        type: "idiom",
        meaningKo: "마취되다, (수술을 위해) 의식을 잃다",
        listeningTip: "go under가 이어져서 '고우언더'처럼 들려요.",
        examples: [
          { id: "ck-gounder-e1", en: "She was a little nervous right before she went under.", ko: "그녀는 마취되기 직전에 조금 긴장했어요." },
          { id: "ck-gounder-e2", en: "Most patients don't feel anything once they go under.", ko: "대부분의 환자는 마취되면 아무것도 느끼지 못해요." },
        ],
      },
      {
        id: "ck-comearound-op",
        chunk: "come around",
        type: "phrasal-verb",
        meaningKo: "(마취·기절에서) 의식이 돌아오다, 깨어나다",
        listeningTip: "come around가 이어져서 '커머라운드'처럼 들려요.",
        examples: [
          { id: "ck-comearound-op-e1", en: "He came around about twenty minutes after the anesthesia wore off.", ko: "마취가 풀린 지 20분쯤 후에 그는 의식이 돌아왔어요." },
          { id: "ck-comearound-op-e2", en: "It's normal to feel a bit groggy when you first come around.", ko: "처음 의식이 돌아올 땐 좀 몽롱한 게 정상이에요." },
        ],
      },
      {
        id: "ck-bounceback",
        chunk: "bounce back",
        type: "idiom",
        meaningKo: "(빠르게) 회복하다",
        listeningTip: "bounce back이 이어져서 '바운스백'처럼 자연스럽게 들려요.",
        examples: [
          { id: "ck-bounceback-e1", en: "Younger patients tend to bounce back more quickly after surgery.", ko: "젊은 환자들은 수술 후 더 빨리 회복하는 경향이 있어요." },
          { id: "ck-bounceback-e2", en: "She bounced back so fast that she was walking the next day.", ko: "그녀는 정말 빨리 회복해서 다음 날 걸어다녔어요." },
        ],
      },
      {
        id: "ck-stayoff",
        chunk: "stay off (your feet)",
        type: "collocation",
        meaningKo: "(발을 딛지 않고) 쉬다, 안정을 취하다",
        listeningTip: "stay off가 이어져서 '스테이오프'처럼 들려요.",
        examples: [
          { id: "ck-stayoff-e1", en: "Try to stay off your feet for at least a week after the procedure.", ko: "시술 후 최소 일주일은 발을 딛지 않고 지내려고 하세요." },
          { id: "ck-stayoff-e2", en: "The doctor told him to stay off his feet until the swelling went down.", ko: "의사는 부기가 가라앉을 때까지 발을 딛지 말라고 했어요." },
        ],
      },
    ],
  },
  {
    id: "work-life-balance",
    title: "워라밸과 은퇴 준비",
    blurb: "wind down, step back from, look back on, hand over 등",
    paragraph:
      "After nearly thirty years in practice, I've started to wind down a little, seeing fewer patients each week than I used to. It's strange to slowly step back from something that's been such a huge part of my identity for so long. Looking back on my career, I don't have many regrets, though I do wish I'd taken more vacations along the way. I've started training a younger doctor who will eventually take over, and I plan to hand over the clinic to her within the next two years. It's taking some time to settle into this slower pace, but I'm starting to enjoy having more time for things outside of medicine.",
    paragraphKo:
      "거의 30년간 진료를 해오다가, 예전보다 매주 환자를 조금씩 줄이며 서서히 속도를 늦추기 시작했어요. 그렇게 오랫동안 제 정체성의 큰 부분이었던 일에서 서서히 물러난다는 게 이상하게 느껴져요. 제 경력을 돌이켜보면 후회는 많지 않지만, 그 과정에서 휴가를 더 많이 갔더라면 좋았을 거라는 생각은 들어요. 언젠가 병원을 넘겨받을 젊은 의사를 훈련시키기 시작했고, 앞으로 2년 안에 그녀에게 병원을 넘겨줄 계획이에요. 이 느려진 속도에 적응하는 데 시간이 좀 걸리고 있지만, 의학 밖의 것들에 더 많은 시간을 갖는 게 점점 즐거워지고 있어요.",
    chunks: [
      {
        id: "ck-winddown",
        chunk: "wind down",
        type: "phrasal-verb",
        meaningKo: "(활동을) 서서히 줄이다, 정리하다",
        listeningTip: "wind down이 이어져서 '와인다운'처럼 들려요.",
        examples: [
          { id: "ck-winddown-e1", en: "He's planning to wind down his practice over the next few years.", ko: "그는 앞으로 몇 년에 걸쳐 진료를 서서히 줄일 계획이에요." },
          { id: "ck-winddown-e2", en: "It helps to wind down for an hour before bed.", ko: "자기 전 한 시간 정도 활동을 줄이는 게 도움이 돼요." },
        ],
      },
      {
        id: "ck-stepbackfrom",
        chunk: "step back from (something)",
        type: "collocation",
        meaningKo: "~에서 물러나다, 한 발 물러서다",
        listeningTip: "step back from이 이어져서 '스텝백프럼'처럼 들려요.",
        examples: [
          { id: "ck-stepbackfrom-e1", en: "She decided to step back from administrative duties this year.", ko: "그녀는 올해 행정 업무에서 물러나기로 했어요." },
          { id: "ck-stepbackfrom-e2", en: "Sometimes it helps to step back from a difficult case and get a second opinion.", ko: "때로는 어려운 케이스에서 한 발 물러서서 다른 의견을 구하는 게 도움이 돼요." },
        ],
      },
      {
        id: "ck-lookbackon",
        chunk: "look back on (something)",
        type: "phrasal-verb",
        meaningKo: "~을 돌이켜보다, 회고하다",
        listeningTip: "look back on이 이어져서 '룩백컨'처럼 들려요.",
        examples: [
          { id: "ck-lookbackon-e1", en: "Looking back on my residency, I learned more than I realized at the time.", ko: "전공의 시절을 돌이켜보면, 그때 깨달았던 것보다 훨씬 많이 배웠더라고요." },
          { id: "ck-lookbackon-e2", en: "She looks back on her first year in practice fondly.", ko: "그녀는 개원 첫 해를 좋은 기억으로 돌이켜봐요." },
        ],
      },
      {
        id: "ck-handover",
        chunk: "hand over (something)",
        type: "phrasal-verb",
        meaningKo: "(책임·소유권 등을) 넘겨주다, 인계하다",
        listeningTip: "hand over가 이어져서 '핸도버'처럼 들려요.",
        examples: [
          { id: "ck-handover-e1", en: "He plans to hand over the clinic to his son next year.", ko: "그는 내년에 아들에게 병원을 넘길 계획이에요." },
          { id: "ck-handover-e2", en: "Make sure to hand over all the patient files before you leave.", ko: "떠나기 전에 모든 환자 파일을 인계해주세요." },
        ],
      },
      {
        id: "ck-settleinto",
        chunk: "settle into (something)",
        type: "phrasal-verb",
        meaningKo: "(새로운 상황·환경에) 적응하다, 자리잡다",
        listeningTip: "settle into가 이어져서 '세를인투'처럼 들려요.",
        examples: [
          { id: "ck-settleinto-e1", en: "It took a few months to settle into the new routine.", ko: "새로운 일상에 적응하는 데 몇 달 걸렸어요." },
          { id: "ck-settleinto-e2", en: "New residents usually settle into the schedule within a few weeks.", ko: "새 전공의들은 보통 몇 주 안에 일정에 적응해요." },
        ],
      },
    ],
  },
  {
    id: "child-vaccination",
    title: "아이 예방접종과 육아 상담",
    blurb: "grow out of, keep track of, watch out for, act up 등",
    paragraph:
      "A mother came in today worried about her son's upcoming vaccinations, mostly because he'd had a mild fever after his last one. I explained that a low fever is common and nothing to worry about — most kids grow out of that kind of reaction as their immune system matures. I told her to keep track of his temperature for the first day or two just in case, and to watch out for any unusual rash or swelling at the injection site. She also mentioned that he'd been acting up a lot lately at daycare, which is often just a phase at this age. We talked through a few strategies, and she left looking a lot more relaxed than when she walked in.",
    paragraphKo:
      "오늘 한 어머니가 아들의 다가오는 예방접종을 걱정하며 왔는데, 지난번 접종 후에 가벼운 열이 났었기 때문이었어요. 저는 미열은 흔한 일이고 걱정할 게 아니라고 설명했어요 — 대부분의 아이들은 면역체계가 성숙해지면서 그런 반응에서 벗어나요. 혹시 모르니 첫 하루이틀은 체온을 계속 확인하시고, 접종 부위에 이상한 발진이나 부기가 있는지 주의 깊게 살펴보시라고 말씀드렸어요. 그녀는 또 아이가 요즘 어린이집에서 말썽을 많이 부린다고도 했는데, 이 나이대엔 흔히 그냥 지나가는 시기예요. 몇 가지 방법을 함께 얘기했고, 그녀는 들어올 때보다 훨씬 편안해 보이는 얼굴로 떠났어요.",
    chunks: [
      {
        id: "ck-growoutof",
        chunk: "grow out of (something)",
        type: "phrasal-verb",
        meaningKo: "(자라면서) ~에서 벗어나다, 없어지다",
        listeningTip: "grow out of가 이어져서 '그로우아우럽'처럼 들려요.",
        examples: [
          { id: "ck-growoutof-e1", en: "Most children grow out of their milk allergy by age five.", ko: "대부분의 아이들은 5세쯤이면 우유 알레르기에서 벗어나요." },
          { id: "ck-growoutof-e2", en: "He'll probably grow out of this picky eating phase soon.", ko: "그는 아마 곧 이 편식하는 시기에서 벗어날 거예요." },
        ],
      },
      {
        id: "ck-keeptrackof",
        chunk: "keep track of (something)",
        type: "collocation",
        meaningKo: "~을 계속 기록·확인하다, 파악하다",
        listeningTip: "keep track of가 이어져서 '킵트랙어브'처럼 들려요.",
        examples: [
          { id: "ck-keeptrackof-e1", en: "Try to keep track of how often the symptoms occur.", ko: "증상이 얼마나 자주 나타나는지 계속 기록해보세요." },
          { id: "ck-keeptrackof-e2", en: "It helps to keep track of her sleep schedule for a week.", ko: "일주일 동안 그녀의 수면 일정을 기록해두는 게 도움이 돼요." },
        ],
      },
      {
        id: "ck-watchoutfor",
        chunk: "watch out for (something)",
        type: "collocation",
        meaningKo: "~을 주의 깊게 살피다, 조심하다",
        listeningTip: "watch out for가 이어져서 '와치아웃퍼'처럼 들려요.",
        examples: [
          { id: "ck-watchoutfor-e1", en: "Watch out for any signs of an allergic reaction after the shot.", ko: "접종 후 알레르기 반응 징후를 주의 깊게 살펴보세요." },
          { id: "ck-watchoutfor-e2", en: "Parents should watch out for unusual lethargy in the first 24 hours.", ko: "부모님들은 첫 24시간 동안 이상한 무기력함을 주의 깊게 살펴야 해요." },
        ],
      },
      {
        id: "ck-actup",
        chunk: "act up",
        type: "phrasal-verb",
        meaningKo: "(아이가) 말썽을 부리다, (신체 부위가) 말을 안 듣다",
        listeningTip: "act up이 이어져서 '액텁'처럼 들려요.",
        examples: [
          { id: "ck-actup-e1", en: "He's been acting up at school ever since his sister was born.", ko: "여동생이 태어난 이후로 그는 학교에서 계속 말썽을 부리고 있어요." },
          { id: "ck-actup-e2", en: "My knee has been acting up again in this cold weather.", ko: "이 추운 날씨에 제 무릎이 다시 말을 안 들어요." },
        ],
      },
      {
        id: "ck-lookafter",
        chunk: "look after (someone)",
        type: "phrasal-verb",
        meaningKo: "~을 돌보다",
        listeningTip: "look after가 이어져서 '루캐프터'처럼 들려요.",
        examples: [
          { id: "ck-lookafter-e1", en: "Her grandmother looks after the kids while she's at work.", ko: "그녀가 일하는 동안 할머니가 아이들을 돌봐요." },
          { id: "ck-lookafter-e2", en: "Make sure someone is looking after him for the first night after surgery.", ko: "수술 후 첫날 밤엔 누군가 그를 돌봐야 해요." },
        ],
      },
    ],
  },
  {
    id: "treatment-cost",
    title: "치료비·보험 상담",
    blurb: "cover the cost of, set aside, add up, figure out 등",
    paragraph:
      "A patient asked me today whether his insurance would cover the cost of the procedure, and unfortunately the answer wasn't straightforward. I explained that he'd need to set aside some money for the portion insurance likely wouldn't cover. He seemed frustrated, saying the fees kept adding up faster than he expected. Together with the front desk, we figured out a payment plan that would let him spread the cost over a few months instead of paying it all at once. I could tell he was relieved once we had a clear plan in place — most patients just want to know exactly what to expect instead of worrying about hidden costs down the line.",
    paragraphKo:
      "오늘 한 환자가 보험이 시술 비용을 보장해줄지 물어봤는데, 안타깝게도 답이 간단하지 않았어요. 보험이 아마 보장하지 않을 부분을 위해 어느 정도 돈을 따로 마련해두셔야 한다고 설명드렸어요. 그는 비용이 예상보다 빠르게 늘어난다며 답답해했어요. 프런트 데스크와 함께, 한 번에 다 내는 대신 몇 달에 걸쳐 나눠 낼 수 있는 결제 계획을 마련해드렸어요. 명확한 계획이 세워지자 그가 안도하는 게 보였어요 — 대부분의 환자들은 나중에 숨겨진 비용을 걱정하는 대신 정확히 무엇을 예상해야 할지 알고 싶어할 뿐이에요.",
    chunks: [
      {
        id: "ck-coverthecostof",
        chunk: "cover the cost of (something)",
        type: "collocation",
        meaningKo: "~의 비용을 부담하다, 보장하다",
        listeningTip: "cover the가 이어져서 '커버더'처럼 들려요.",
        examples: [
          { id: "ck-coverthecostof-e1", en: "Does your insurance cover the cost of physical therapy?", ko: "보험이 물리치료 비용을 보장하나요?" },
          { id: "ck-coverthecostof-e2", en: "The hospital fund helped cover the cost of his medication.", ko: "병원 기금이 그의 약값을 부담하는 데 도움을 줬어요." },
        ],
      },
      {
        id: "ck-setaside",
        chunk: "set aside (money)",
        type: "phrasal-verb",
        meaningKo: "(돈을) 따로 마련해두다, 챙겨두다",
        listeningTip: "set aside가 이어져서 '세러사이드'처럼 들려요.",
        examples: [
          { id: "ck-setaside-e1", en: "It's a good idea to set aside some savings for unexpected medical bills.", ko: "예상치 못한 의료비를 위해 저축을 좀 따로 마련해두는 게 좋아요." },
          { id: "ck-setaside-e2", en: "We set aside extra time for patients who need longer consultations.", ko: "상담이 더 필요한 환자들을 위해 추가 시간을 따로 마련해뒀어요." },
        ],
      },
      {
        id: "ck-addup",
        chunk: "add up",
        type: "phrasal-verb",
        meaningKo: "(비용 등이) 쌓이다, 늘어나다",
        listeningTip: "add up이 이어져서 '애덥'처럼 들려요.",
        examples: [
          { id: "ck-addup-e1", en: "Small charges like these can really add up over time.", ko: "이런 소액 비용들도 시간이 지나면 정말 많이 쌓일 수 있어요." },
          { id: "ck-addup-e2", en: "The co-pays added up faster than she expected.", ko: "본인부담금이 그녀의 예상보다 빠르게 늘어났어요." },
        ],
      },
      {
        id: "ck-figureout",
        chunk: "figure out (something)",
        type: "phrasal-verb",
        meaningKo: "~을 알아내다, 방법을 찾아내다",
        listeningTip: "figure out이 이어져서 '피겨라웃'처럼 들려요.",
        examples: [
          { id: "ck-figureout-e1", en: "Let's figure out a schedule that works for both of us.", ko: "우리 둘 다에게 맞는 일정을 알아내봐요." },
          { id: "ck-figureout-e2", en: "It took a while to figure out what was causing the reaction.", ko: "무엇이 반응을 일으키는지 알아내는 데 시간이 좀 걸렸어요." },
        ],
      },
      {
        id: "ck-fallbehind",
        chunk: "fall behind (on payments)",
        type: "collocation",
        meaningKo: "(결제 등이) 밀리다, 뒤처지다",
        listeningTip: "fall behind가 이어져서 '폴비하인드'처럼 들려요.",
        examples: [
          { id: "ck-fallbehind-e1", en: "Let us know right away if you fall behind on payments — we can work something out.", ko: "결제가 밀리시면 바로 알려주세요, 방법을 함께 찾아볼 수 있어요." },
          { id: "ck-fallbehind-e2", en: "He fell behind on his follow-up visits after moving to a new city.", ko: "그는 새 도시로 이사한 후 재진 방문이 밀렸어요." },
        ],
      },
    ],
  },
  {
    id: "travel-emergency",
    title: "여행 중 응급상황",
    blurb: "pass out, come around, call for, rush to 등",
    paragraph:
      "While attending a conference abroad last year, I actually witnessed a medical emergency in the hotel lobby — an older man suddenly passed out right in front of the front desk. A few of us rushed over, and thankfully he came around within a minute or so, looking confused but breathing normally. Someone immediately called for help, and hotel staff directed the paramedics straight to us when they arrived. I stayed with him and kept talking to him calmly, telling him to just hold on until the ambulance got there. It turned out to be a simple case of dehydration and jet lag, but it was a good reminder of how quickly things can happen, even somewhere as ordinary as a hotel lobby.",
    paragraphKo:
      "작년에 해외 학회에 참석했을 때, 실제로 호텔 로비에서 응급상황을 목격한 적이 있어요 — 한 나이 든 남성이 프런트 데스크 바로 앞에서 갑자기 쓰러졌어요. 저희 몇 명이 급히 달려갔고, 다행히 그는 1분쯤 안에 의식이 돌아왔는데, 혼란스러워 보였지만 호흡은 정상이었어요. 누군가 즉시 도움을 요청했고, 구급대원들이 도착했을 때 호텔 직원이 바로 저희 쪽으로 안내했어요. 저는 그의 곁에 있으면서 계속 차분하게 말을 걸며, 구급차가 올 때까지 그냥 버텨달라고 했어요. 알고 보니 단순한 탈수와 시차 문제였지만, 호텔 로비처럼 평범한 곳에서도 일이 얼마나 빨리 일어날 수 있는지 좋은 상기가 됐어요.",
    chunks: [
      {
        id: "ck-passout",
        chunk: "pass out",
        type: "phrasal-verb",
        meaningKo: "기절하다, 의식을 잃다",
        listeningTip: "pass out이 이어져서 '패사웃'처럼 들려요.",
        examples: [
          { id: "ck-passout-e1", en: "She passed out briefly after standing up too quickly.", ko: "그녀는 너무 빨리 일어나서 잠깐 기절했어요." },
          { id: "ck-passout-e2", en: "If you feel like you're about to pass out, sit down right away.", ko: "기절할 것 같으면 바로 앉으세요." },
        ],
      },
      {
        id: "ck-comearound-travel",
        chunk: "come around",
        type: "phrasal-verb",
        meaningKo: "(기절·마취에서) 의식이 돌아오다",
        listeningTip: "이 청크는 수술 전후 관리 편에서도 나왔죠 — 다른 상황에서 다시 만나면 더 오래 기억에 남아요.",
        examples: [
          { id: "ck-comearound-travel-e1", en: "He came around quickly after we laid him flat and raised his legs.", ko: "그를 눕히고 다리를 올려주자 그는 빨리 의식이 돌아왔어요." },
          { id: "ck-comearound-travel-e2", en: "It can take a few minutes to fully come around after fainting.", ko: "기절 후 완전히 의식이 돌아오기까지 몇 분이 걸릴 수 있어요." },
        ],
      },
      {
        id: "ck-callfor",
        chunk: "call for (help)",
        type: "collocation",
        meaningKo: "(도움 등을) 요청하다, 부르다",
        listeningTip: "call for가 이어져서 '콜퍼'처럼 들려요.",
        examples: [
          { id: "ck-callfor-e1", en: "Someone call for an ambulance right away!", ko: "누가 지금 바로 구급차를 불러주세요!" },
          { id: "ck-callfor-e2", en: "If the bleeding doesn't stop, call for emergency help immediately.", ko: "출혈이 멈추지 않으면 즉시 응급 도움을 요청하세요." },
        ],
      },
      {
        id: "ck-rushto",
        chunk: "rush to (the ER)",
        type: "collocation",
        meaningKo: "(응급실 등으로) 급히 가다, 서둘러 가다",
        listeningTip: "rush to가 이어져서 '러쉬투'처럼 들려요.",
        examples: [
          { id: "ck-rushto-e1", en: "We rushed him to the ER as soon as the chest pain started.", ko: "흉통이 시작되자마자 그를 응급실로 급히 데려갔어요." },
          { id: "ck-rushto-e2", en: "There's no need to rush to the hospital for a mild fever like this.", ko: "이 정도 가벼운 열로는 병원에 급히 갈 필요는 없어요." },
        ],
      },
      {
        id: "ck-holdon",
        chunk: "hold on",
        type: "idiom",
        meaningKo: "버티다, 견디다",
        listeningTip: "hold on이 이어져서 '홀돈'처럼 들려요.",
        examples: [
          { id: "ck-holdon-e1", en: "Just hold on a little longer — help is almost here.", ko: "조금만 더 버티세요, 도움이 거의 도착했어요." },
          { id: "ck-holdon-e2", en: "He held on until the paramedics arrived, staying conscious the whole time.", ko: "그는 구급대원이 도착할 때까지 계속 의식을 유지하며 버텼어요." },
        ],
      },
    ],
  },
];

export function getChunkStory(id: string): ChunkStory | undefined {
  return CHUNK_STORIES.find((s) => s.id === id);
}

export interface DailyChunkPick {
  chunk: ChunkItem;
  storyId: string;
  storyTitle: string;
}

function buildChunkPool(): DailyChunkPick[] {
  const pool: DailyChunkPick[] = [];
  for (const story of CHUNK_STORIES) {
    for (const chunk of story.chunks) {
      pool.push({ chunk, storyId: story.id, storyTitle: story.title });
    }
  }
  return pool;
}

const CHUNK_POOL = buildChunkPool();

// "오늘의 표현"과 같은 날짜 순번 기반 순환 — 풀 크기(현재 80개)를 다 돌기 전까진 반복 없음.
export function getDailyChunk(date: Date = new Date()): DailyChunkPick {
  return pickByDayRotation(CHUNK_POOL, date);
}
