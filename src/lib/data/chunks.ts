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
];

export function getChunkStory(id: string): ChunkStory | undefined {
  return CHUNK_STORIES.find((s) => s.id === id);
}
