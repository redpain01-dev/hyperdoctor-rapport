import { Specialty } from "@/lib/types";
import { SMALLTALK_PHRASES } from "@/lib/data/smalltalk";

// 10개 과 전부 문진/신체검진/진단/처방/동의서/스몰토크 6단계 + 스토리 시나리오까지 완비.
export const SPECIALTIES: Specialty[] = [
  {
    id: "internal",
    nameKo: "내과",
    nameEn: "Internal Medicine",
    blurb: "감기부터 위장 증상까지, 가장 자주 쓰는 문진과 설명",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "im-h1", en: "What brings you in today?", ko: "오늘 어떻게 오셨어요?" },
          { id: "im-h2", en: "When did the symptoms start?", ko: "증상이 언제부터 시작됐나요?" },
          { id: "im-h3", en: "Have you had this kind of pain before?", ko: "이런 통증이 예전에도 있었나요?" },
          { id: "im-h4", en: "Are you currently taking any medications?", ko: "지금 복용 중인 약이 있으신가요?" },
          { id: "im-h5", en: "Do you have any allergies to medications?", ko: "약물 알레르기가 있으신가요?" },
          {
            id: "im-h6",
            en: "Does anyone in your family have a history of diabetes or heart disease?",
            ko: "가족 중에 당뇨나 심장질환 병력이 있으신가요?",
          },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "im-e1", en: "I'm going to listen to your heart and lungs now.", ko: "지금 심장과 폐 소리를 들어볼게요." },
          { id: "im-e2", en: "Take a deep breath in, and out.", ko: "숨을 크게 들이쉬고, 내쉬세요." },
          {
            id: "im-e3",
            en: "I'm going to press on your abdomen. Let me know if it hurts.",
            ko: "배를 눌러볼게요. 아프면 말씀해주세요.",
          },
          { id: "im-e4", en: "Does it hurt more when I press, or when I let go?", ko: "누를 때 더 아프세요, 뗄 때 더 아프세요?" },
          { id: "im-e5", en: "I'll check your blood pressure now.", ko: "지금 혈압을 재볼게요." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          {
            id: "im-d1",
            en: "Based on your symptoms, it looks like you have a stomach virus.",
            ko: "증상을 보니 위장염(장 바이러스)으로 보입니다.",
          },
          { id: "im-d2", en: "The good news is, this is very treatable.", ko: "다행히 이건 충분히 치료 가능한 질환입니다." },
          { id: "im-d3", en: "We'll need to run a few more tests to confirm.", ko: "확진을 위해 검사를 몇 가지 더 진행하겠습니다." },
          { id: "im-d4", en: "This should clear up on its own within a few days.", ko: "며칠 안에 자연히 호전될 겁니다." },
          { id: "im-d5", en: "I want to keep an eye on this, so let's schedule a follow-up.", ko: "경과를 지켜봐야 하니 재진 예약을 잡을게요." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "im-p1", en: "I'm going to prescribe an antibiotic for the infection.", ko: "감염 치료를 위해 항생제를 처방해드릴게요." },
          { id: "im-p2", en: "Take this twice a day, after meals.", ko: "하루 두 번, 식후에 복용하세요." },
          {
            id: "im-p3",
            en: "Make sure to finish the full course, even if you start feeling better.",
            ko: "나아지는 느낌이 들어도 처방된 약은 끝까지 다 드세요.",
          },
          { id: "im-p4", en: "Drink plenty of fluids and get some rest.", ko: "수분을 충분히 섭취하시고 푹 쉬세요." },
          {
            id: "im-p5",
            en: "Come back if the symptoms get worse or don't improve in three days.",
            ko: "3일 안에 증상이 나아지지 않거나 악화되면 다시 오세요.",
          },
        ],
      },
      {
        stage: "consent",
        phrases: [
          {
            id: "im-c1",
            en: "There's a small chance of side effects like nausea or dizziness.",
            ko: "메스꺼움이나 어지러움 같은 부작용이 나타날 가능성이 조금 있습니다.",
          },
          {
            id: "im-c2",
            en: "Please let us know right away if you notice a rash or difficulty breathing.",
            ko: "발진이나 호흡곤란이 있으면 바로 알려주세요.",
          },
          { id: "im-c3", en: "I need you to sign this consent form before we proceed.", ko: "진행 전에 이 동의서에 서명해 주셔야 합니다." },
          { id: "im-c4", en: "Do you have any questions before we begin?", ko: "시작하기 전에 궁금한 점 있으신가요?" },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "복통으로 내원한 외국인 환자",
      description: "접수부터 처방 설명, 작별인사까지 이어지는 진료 한 세트를 끝까지 완주해보세요.",
      turns: [
        { id: "im-s1", speaker: "doctor", en: "Good morning, please come in and have a seat.", ko: "안녕하세요, 들어오셔서 앉으세요.", isTarget: true },
        { id: "im-s2", speaker: "patient", en: "Thank you, doctor.", ko: "감사합니다, 선생님.", isTarget: false },
        { id: "im-s3", speaker: "doctor", en: "What brings you in today?", ko: "오늘 어떻게 오셨어요?", isTarget: true },
        { id: "im-s4", speaker: "patient", en: "I've had a stomachache since yesterday.", ko: "어제부터 배가 아파요.", isTarget: false },
        {
          id: "im-s5",
          speaker: "doctor",
          en: "I'm sorry to hear that. When did the pain start exactly?",
          ko: "안됐네요. 통증이 정확히 언제 시작됐나요?",
          isTarget: true,
        },
        { id: "im-s6", speaker: "patient", en: "Right after dinner last night.", ko: "어제 저녁 먹고 바로요.", isTarget: false },
        {
          id: "im-s7",
          speaker: "doctor",
          en: "I'm going to press on your abdomen. Let me know if it hurts.",
          ko: "배를 눌러볼게요. 아프면 말씀해주세요.",
          isTarget: true,
        },
        { id: "im-s8", speaker: "patient", en: "Ouch, yes, right there.", ko: "아, 네, 거기 아파요.", isTarget: false },
        {
          id: "im-s9",
          speaker: "doctor",
          en: "Based on your symptoms, it looks like you have a mild stomach virus.",
          ko: "증상을 보니 가벼운 위장염으로 보입니다.",
          isTarget: true,
        },
        {
          id: "im-s10",
          speaker: "doctor",
          en: "I'll prescribe something to help with the symptoms. Take it twice a day after meals.",
          ko: "증상 완화를 위해 약을 처방해드릴게요. 하루 두 번 식후에 드세요.",
          isTarget: true,
        },
        {
          id: "im-s11",
          speaker: "doctor",
          en: "Drink plenty of fluids, and come back if it doesn't improve in a few days.",
          ko: "수분 충분히 섭취하시고, 며칠 안에 안 나으면 다시 오세요.",
          isTarget: true,
        },
        { id: "im-s12", speaker: "doctor", en: "Take care, and feel better soon.", ko: "몸조리 잘 하시고 얼른 나으세요.", isTarget: true },
      ],
    },
  },
  {
    id: "dermatology",
    nameKo: "피부과",
    nameEn: "Dermatology",
    blurb: "발진·시술 상담까지, 설명과 동의 표현이 특히 중요한 과",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "de-h1", en: "When did you first notice this rash?", ko: "이 발진을 언제 처음 발견하셨나요?" },
          { id: "de-h2", en: "Is it itchy or painful?", ko: "가렵거나 아프신가요?" },
          {
            id: "de-h3",
            en: "Have you started using any new skincare products recently?",
            ko: "최근에 새로운 스킨케어 제품을 쓰기 시작하셨나요?",
          },
          { id: "de-h4", en: "Does it get worse with sun exposure?", ko: "햇빛을 받으면 더 심해지나요?" },
          { id: "de-h5", en: "Have you had any similar skin issues in the past?", ko: "예전에도 비슷한 피부 문제가 있으셨나요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "de-e1", en: "Let me take a closer look at the affected area.", ko: "문제가 있는 부위를 좀 더 자세히 볼게요." },
          { id: "de-e2", en: "I'm going to examine this under a magnifying light.", ko: "확대경으로 자세히 살펴볼게요." },
          { id: "de-e3", en: "Does it feel warm to the touch?", ko: "만졌을 때 따뜻한 느낌이 드나요?" },
          {
            id: "de-e4",
            en: "I'd like to take a small sample for testing, if that's alright.",
            ko: "괜찮으시다면 검사를 위해 조직을 소량 채취하겠습니다.",
          },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          { id: "de-d1", en: "This looks like a case of contact dermatitis.", ko: "접촉성 피부염으로 보입니다." },
          {
            id: "de-d2",
            en: "It's likely a reaction to something you've recently been exposed to.",
            ko: "최근에 접촉하신 무언가에 대한 반응일 가능성이 높습니다.",
          },
          { id: "de-d3", en: "This is a common condition, and it's very manageable.", ko: "흔한 질환이고 충분히 관리 가능합니다." },
          { id: "de-d4", en: "I don't see any signs of infection.", ko: "감염의 징후는 보이지 않습니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "de-p1", en: "I'll prescribe a topical cream to reduce the inflammation.", ko: "염증을 줄여줄 연고를 처방해드릴게요." },
          { id: "de-p2", en: "Apply this to the affected area twice a day.", ko: "문제 부위에 하루 두 번 발라주세요." },
          { id: "de-p3", en: "Try to avoid direct sun exposure for the next week.", ko: "앞으로 일주일 정도는 직사광선을 피해주세요." },
          { id: "de-p4", en: "Use a fragrance-free moisturizer in the meantime.", ko: "그동안은 향료 없는 보습제를 사용해주세요." },
        ],
      },
      {
        stage: "consent",
        phrases: [
          {
            id: "de-c1",
            en: "This procedure may cause mild redness or swelling for a day or two.",
            ko: "이 시술 후 하루이틀 정도 가벼운 발적이나 부기가 있을 수 있습니다.",
          },
          { id: "de-c2", en: "We'll apply a numbing cream before we start.", ko: "시작 전에 마취크림을 발라드릴게요." },
          {
            id: "de-c3",
            en: "Please sign here confirming you understand the possible side effects.",
            ko: "가능한 부작용을 이해하셨다는 데 여기 서명해주세요.",
          },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "팔에 생긴 발진으로 내원한 환자",
      description: "접촉성 피부염 진료 한 세트를 접수부터 처방까지 완주해보세요.",
      turns: [
        { id: "de-s1", speaker: "doctor", en: "Hi there, what seems to be the problem today?", ko: "안녕하세요, 오늘 어떤 문제로 오셨나요?", isTarget: true },
        { id: "de-s2", speaker: "patient", en: "I've had this red rash on my arm for about a week.", ko: "일주일 정도 팔에 붉은 발진이 있어요.", isTarget: false },
        { id: "de-s3", speaker: "doctor", en: "Let me take a closer look at the affected area.", ko: "문제가 있는 부위를 좀 더 자세히 볼게요.", isTarget: true },
        { id: "de-s4", speaker: "patient", en: "It's been really itchy too.", ko: "많이 가렵기도 해요.", isTarget: false },
        {
          id: "de-s5",
          speaker: "doctor",
          en: "Have you started using any new skincare products recently?",
          ko: "최근에 새로운 스킨케어 제품을 쓰기 시작하셨나요?",
          isTarget: true,
        },
        { id: "de-s6", speaker: "patient", en: "Actually yes, a new laundry detergent.", ko: "아, 네, 새 세탁세제요.", isTarget: false },
        { id: "de-s7", speaker: "doctor", en: "This looks like a case of contact dermatitis.", ko: "접촉성 피부염으로 보입니다.", isTarget: true },
        {
          id: "de-s8",
          speaker: "doctor",
          en: "I'll prescribe a topical cream to reduce the inflammation. Apply it twice a day.",
          ko: "염증을 줄여줄 연고를 처방해드릴게요. 하루 두 번 발라주세요.",
          isTarget: true,
        },
        {
          id: "de-s9",
          speaker: "doctor",
          en: "Try switching back to your old detergent and see if it improves.",
          ko: "예전에 쓰시던 세제로 다시 바꿔보시고 경과를 지켜보세요.",
          isTarget: true,
        },
        { id: "de-s10", speaker: "doctor", en: "Come back if it doesn't clear up in a week.", ko: "일주일 안에 안 나으면 다시 오세요.", isTarget: true },
      ],
    },
  },
  {
    id: "surgery",
    nameKo: "외과",
    nameEn: "General Surgery",
    blurb: "통증 문진부터 수술 설명·동의까지",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "su-h1", en: "Where exactly does it hurt?", ko: "정확히 어디가 아프신가요?" },
          { id: "su-h2", en: "Is the pain constant, or does it come and go?", ko: "통증이 계속되나요, 아니면 왔다갔다 하나요?" },
          { id: "su-h3", en: "Have you ever had surgery before?", ko: "예전에 수술받으신 적 있으세요?" },
          { id: "su-h4", en: "Are you on any blood thinners?", ko: "혈전용해제(혈액응고 억제제) 복용 중이신가요?" },
          { id: "su-h5", en: "When did you last eat or drink anything?", ko: "마지막으로 식사나 물을 드신 게 언제인가요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          {
            id: "su-e1",
            en: "I'm going to examine your abdomen now. Please let me know if anything feels tender.",
            ko: "지금 배를 진찰해볼게요. 아픈 부분이 있으면 말씀해주세요.",
          },
          { id: "su-e2", en: "Does it hurt when I press here, or when I release?", ko: "여기를 누를 때 아프세요, 뗄 때 아프세요?" },
          { id: "su-e3", en: "I can feel some swelling in this area.", ko: "이 부위에 부기가 만져지네요." },
          { id: "su-e4", en: "Let's check your surgical scar from before.", ko: "이전 수술 흉터를 한번 확인해볼게요." },
          { id: "su-e5", en: "Try to relax your stomach muscles for me.", ko: "배에 힘을 빼주세요." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          {
            id: "su-d1",
            en: "It looks like you have appendicitis, and we'll likely need to operate.",
            ko: "충수염(맹장염)으로 보이고, 수술이 필요할 것 같습니다.",
          },
          { id: "su-d2", en: "The imaging confirms there's a hernia here.", ko: "영상 검사 결과 이 부위에 탈장이 확인됩니다." },
          {
            id: "su-d3",
            en: "This is a fairly routine procedure with a low risk of complications.",
            ko: "이건 비교적 흔한 수술이고 합병증 위험은 낮습니다.",
          },
          { id: "su-d4", en: "We caught this early, which is good news.", ko: "초기에 발견해서 다행입니다." },
          { id: "su-d5", en: "I'd like to admit you for observation overnight.", ko: "경과 관찰을 위해 하루 입원하시는 게 좋겠습니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "su-p1", en: "We'll schedule the surgery for tomorrow morning.", ko: "수술은 내일 아침으로 잡겠습니다." },
          { id: "su-p2", en: "You'll need to stop eating and drinking after midnight.", ko: "자정 이후로는 금식하셔야 합니다." },
          { id: "su-p3", en: "The procedure usually takes about an hour.", ko: "수술은 보통 한 시간 정도 걸립니다." },
          {
            id: "su-p4",
            en: "You'll stay in the recovery room until the anesthesia wears off.",
            ko: "마취가 풀릴 때까지 회복실에 계시게 됩니다.",
          },
          { id: "su-p5", en: "Most patients go home within two to three days.", ko: "대부분 이틀에서 사흘 안에 퇴원하십니다." },
        ],
      },
      {
        stage: "consent",
        phrases: [
          {
            id: "su-c1",
            en: "As with any surgery, there's a small risk of bleeding or infection.",
            ko: "모든 수술이 그렇듯 출혈이나 감염의 위험이 조금 있습니다.",
          },
          {
            id: "su-c2",
            en: "We'll go over the anesthesia risks with you before the procedure.",
            ko: "수술 전에 마취 관련 위험도 함께 설명드리겠습니다.",
          },
          { id: "su-c3", en: "Please sign here to confirm you consent to the surgery.", ko: "수술 동의서에 여기 서명해주세요." },
          {
            id: "su-c4",
            en: "Do you have any questions about the procedure before we proceed?",
            ko: "진행하기 전에 수술에 대해 궁금하신 점 있으신가요?",
          },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "충수염이 의심되는 환자",
      description: "복통을 호소하는 환자를 진찰하고 수술을 안내하는 과정을 완주해보세요.",
      turns: [
        { id: "su-s1", speaker: "doctor", en: "Good afternoon. I understand you've been having stomach pain. Let's take a look.", ko: "안녕하세요. 복통이 있으시다고 들었어요. 한번 봐볼게요.", isTarget: true },
        { id: "su-s2", speaker: "patient", en: "Yes, it started around my belly button and now it's on my right side.", ko: "네, 배꼽 주변에서 시작해서 지금은 오른쪽이 아파요.", isTarget: false },
        {
          id: "su-s3",
          speaker: "doctor",
          en: "I'm going to examine your abdomen now. Please let me know if anything feels tender.",
          ko: "지금 배를 진찰해볼게요. 아픈 부분이 있으면 말씀해주세요.",
          isTarget: true,
        },
        { id: "su-s4", speaker: "patient", en: "Ah, right there, that's really tender.", ko: "아, 거기요, 정말 아파요.", isTarget: false },
        { id: "su-s5", speaker: "doctor", en: "Does it hurt more when I press, or when I release?", ko: "누를 때 더 아프세요, 뗄 때 더 아프세요?", isTarget: true },
        { id: "su-s6", speaker: "patient", en: "Definitely when you let go.", ko: "뗄 때 확실히 더 아파요.", isTarget: false },
        {
          id: "su-s7",
          speaker: "doctor",
          en: "It looks like you have appendicitis, and we'll likely need to operate.",
          ko: "충수염(맹장염)으로 보이고, 수술이 필요할 것 같습니다.",
          isTarget: true,
        },
        {
          id: "su-s8",
          speaker: "doctor",
          en: "We'll schedule the surgery for tomorrow morning. You'll need to stop eating after midnight.",
          ko: "수술은 내일 아침으로 잡겠습니다. 자정 이후로는 금식하셔야 합니다.",
          isTarget: true,
        },
        {
          id: "su-s9",
          speaker: "doctor",
          en: "As with any surgery, there's a small risk of bleeding or infection, but this is a routine procedure.",
          ko: "모든 수술이 그렇듯 출혈이나 감염 위험이 조금 있지만, 비교적 흔한 수술입니다.",
          isTarget: true,
        },
        { id: "su-s10", speaker: "doctor", en: "Do you have any questions before we proceed?", ko: "진행하기 전에 궁금하신 점 있으신가요?", isTarget: true },
        { id: "su-s11", speaker: "patient", en: "No, I think you've explained it well. Thank you.", ko: "아니요, 설명 잘 해주셔서 괜찮아요. 감사합니다.", isTarget: false },
        { id: "su-s12", speaker: "doctor", en: "You're welcome. We'll take good care of you.", ko: "네, 잘 챙겨드리겠습니다.", isTarget: true },
      ],
    },
  },
  {
    id: "obgyn",
    nameKo: "산부인과",
    nameEn: "OB/GYN",
    blurb: "민감한 질문을 자연스럽게, 임신·검진 상담까지",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "ob-h1", en: "When was your last menstrual period?", ko: "마지막 생리는 언제였나요?" },
          {
            id: "ob-h2",
            en: "Are you currently pregnant, or is there a chance you could be?",
            ko: "현재 임신 중이거나 임신 가능성이 있으신가요?",
          },
          { id: "ob-h3", en: "Have you had any previous pregnancies?", ko: "이전에 임신하신 적이 있으세요?" },
          { id: "ob-h4", en: "Are you experiencing any unusual discharge or bleeding?", ko: "비정상적인 분비물이나 출혈이 있으신가요?" },
          {
            id: "ob-h5",
            en: "Do you have a family history of breast or ovarian cancer?",
            ko: "가족 중에 유방암이나 난소암 병력이 있으신가요?",
          },
        ],
      },
      {
        stage: "exam",
        phrases: [
          {
            id: "ob-e1",
            en: "I'm going to do a quick physical exam now. Please let me know if you feel any discomfort.",
            ko: "간단히 진찰해볼게요. 불편하시면 바로 말씀해주세요.",
          },
          { id: "ob-e2", en: "We'll do an ultrasound to get a better look.", ko: "초음파로 좀 더 자세히 살펴보겠습니다." },
          {
            id: "ob-e3",
            en: "Try to relax as much as you can — this will only take a moment.",
            ko: "최대한 편하게 계세요, 금방 끝납니다.",
          },
          { id: "ob-e4", en: "I can hear the heartbeat clearly.", ko: "심장 소리가 잘 들리네요." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          { id: "ob-d1", en: "Congratulations, you're about eight weeks pregnant.", ko: "축하드려요, 임신 8주 정도 되셨네요." },
          { id: "ob-d2", en: "Everything looks healthy so far.", ko: "지금까지는 다 건강해 보입니다." },
          { id: "ob-d3", en: "This looks like a benign cyst, nothing to worry about.", ko: "양성 낭종으로 보이고, 걱정하실 건 없습니다." },
          { id: "ob-d4", en: "We'd like to monitor this a bit more closely.", ko: "이 부분은 좀 더 지켜봐야 할 것 같습니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "ob-p1", en: "I'll prescribe some prenatal vitamins for you.", ko: "임산부 영양제를 처방해드릴게요." },
          { id: "ob-p2", en: "Let's schedule your next checkup in four weeks.", ko: "다음 검진은 4주 뒤로 잡을게요." },
          { id: "ob-p3", en: "Try to avoid heavy lifting and get plenty of rest.", ko: "무거운 물건은 피하시고 충분히 쉬세요." },
          {
            id: "ob-p4",
            en: "Come back sooner if you notice any bleeding or severe pain.",
            ko: "출혈이나 심한 통증이 있으면 더 일찍 오세요.",
          },
        ],
      },
      {
        stage: "consent",
        phrases: [
          {
            id: "ob-c1",
            en: "We'd like to do a biopsy to be sure. It's a quick procedure.",
            ko: "확실히 하기 위해 조직검사를 하려고 합니다. 짧은 시술이에요.",
          },
          {
            id: "ob-c2",
            en: "You may experience some cramping afterward, which is normal.",
            ko: "이후 약간의 생리통 같은 느낌이 있을 수 있는데 정상입니다.",
          },
          { id: "ob-c3", en: "Please sign here to confirm you understand the procedure.", ko: "시술 내용을 이해하셨다는 데 여기 서명해주세요." },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "임신 확인을 위해 내원한 환자",
      description: "임신 여부 확인부터 다음 검진 안내까지의 진료를 완주해보세요.",
      turns: [
        { id: "ob-s1", speaker: "doctor", en: "Hello, what brings you in today?", ko: "안녕하세요, 오늘 어떻게 오셨나요?", isTarget: true },
        { id: "ob-s2", speaker: "patient", en: "I think I might be pregnant. My period is two weeks late.", ko: "임신인 것 같아요. 생리가 2주 늦어졌어요.", isTarget: false },
        { id: "ob-s3", speaker: "doctor", en: "When was your last menstrual period?", ko: "마지막 생리는 언제였나요?", isTarget: true },
        { id: "ob-s4", speaker: "patient", en: "About six weeks ago.", ko: "6주 전쯤이요.", isTarget: false },
        { id: "ob-s5", speaker: "doctor", en: "Let's do an ultrasound to get a better look.", ko: "초음파로 좀 더 자세히 살펴보겠습니다.", isTarget: true },
        { id: "ob-s6", speaker: "patient", en: "Okay, sounds good.", ko: "네, 좋아요.", isTarget: false },
        { id: "ob-s7", speaker: "doctor", en: "Congratulations, you're about six weeks pregnant.", ko: "축하드려요, 임신 6주 정도 되셨네요.", isTarget: true },
        { id: "ob-s8", speaker: "patient", en: "Oh wow, thank you!", ko: "와, 감사합니다!", isTarget: false },
        {
          id: "ob-s9",
          speaker: "doctor",
          en: "I'll prescribe some prenatal vitamins, and let's schedule your next checkup in four weeks.",
          ko: "임산부 영양제를 처방해드릴게요, 다음 검진은 4주 뒤로 잡을게요.",
          isTarget: true,
        },
        {
          id: "ob-s10",
          speaker: "doctor",
          en: "Come back sooner if you notice any bleeding or severe pain.",
          ko: "출혈이나 심한 통증이 있으면 더 일찍 오세요.",
          isTarget: true,
        },
        { id: "ob-s11", speaker: "doctor", en: "Take care, and congratulations again.", ko: "몸조리 잘 하시고, 다시 한번 축하드려요.", isTarget: true },
      ],
    },
  },
  {
    id: "pediatrics",
    nameKo: "소아과",
    nameEn: "Pediatrics",
    blurb: "보호자와의 소통 중심, 발열·예방접종 상담까지",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "pe-h1", en: "How old is your child?", ko: "아이가 몇 살인가요?" },
          { id: "pe-h2", en: "When did the fever start?", ko: "열이 언제부터 시작됐나요?" },
          { id: "pe-h3", en: "Is your child eating and drinking normally?", ko: "아이가 평소처럼 먹고 마시고 있나요?" },
          { id: "pe-h4", en: "Has your child been in contact with anyone who's sick?", ko: "최근에 아픈 사람과 접촉한 적이 있나요?" },
          { id: "pe-h5", en: "Are your child's vaccinations up to date?", ko: "예방접종은 다 맞으셨나요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "pe-e1", en: "I'm going to listen to your child's chest now.", ko: "아이의 가슴 소리를 들어볼게요." },
          {
            id: "pe-e2",
            en: "Can you open your mouth wide for me? I want to check your throat.",
            ko: "입을 크게 벌려볼까요? 목을 좀 볼게요.",
          },
          { id: "pe-e3", en: "I'll just check your ears quickly, it won't hurt.", ko: "귀만 잠깐 확인할게요, 안 아파요." },
          { id: "pe-e4", en: "Your child's temperature is a bit high.", ko: "아이 체온이 조금 높네요." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          { id: "pe-d1", en: "It looks like your child has a common ear infection.", ko: "흔한 중이염으로 보입니다." },
          { id: "pe-d2", en: "This is just a viral cold, it should pass on its own.", ko: "단순 바이러스성 감기라 자연히 나을 거예요." },
          { id: "pe-d3", en: "Nothing serious — just some seasonal allergies.", ko: "심각한 건 아니고, 계절성 알레르기예요." },
          {
            id: "pe-d4",
            en: "We'll want to keep an eye on the fever for the next day or two.",
            ko: "하루 이틀 정도 열을 지켜봐야 합니다.",
          },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "pe-p1", en: "I'll prescribe a children's dose of antibiotics.", ko: "소아용 항생제를 처방해드릴게요." },
          { id: "pe-p2", en: "Give this to your child three times a day with food.", ko: "하루 세 번, 식사와 함께 먹이세요." },
          {
            id: "pe-p3",
            en: "Make sure your child drinks plenty of fluids and rests.",
            ko: "수분을 충분히 섭취하고 푹 쉬게 해주세요.",
          },
          { id: "pe-p4", en: "Bring your child back if the fever goes above 39 degrees.", ko: "열이 39도 넘으면 다시 데려오세요." },
        ],
      },
      {
        stage: "consent",
        phrases: [
          {
            id: "pe-c1",
            en: "We recommend this vaccine as part of the regular schedule.",
            ko: "정기 접종 일정에 포함된 예방접종을 권해드립니다.",
          },
          {
            id: "pe-c2",
            en: "Your child might have a mild fever after the shot, which is normal.",
            ko: "접종 후 미열이 있을 수 있는데 정상입니다.",
          },
          { id: "pe-c3", en: "Please sign here to consent to the vaccination.", ko: "예방접종 동의서에 서명해주세요." },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "열이 나는 아이와 함께 온 보호자",
      description: "아이의 발열을 문진·진찰하고 처방을 안내하는 진료를 완주해보세요.",
      turns: [
        { id: "pe-s1", speaker: "doctor", en: "Hi there, what's going on with your little one today?", ko: "안녕하세요, 오늘 아이가 어디가 안 좋아서 오셨나요?", isTarget: true },
        { id: "pe-s2", speaker: "patient", en: "She's had a fever since last night, around 38.5.", ko: "어젯밤부터 열이 나요, 38.5도 정도요.", isTarget: false },
        { id: "pe-s3", speaker: "doctor", en: "When did the fever start?", ko: "열이 언제부터 시작됐나요?", isTarget: true },
        { id: "pe-s4", speaker: "patient", en: "Around dinner time yesterday.", ko: "어제 저녁 시간쯤이요.", isTarget: false },
        { id: "pe-s5", speaker: "doctor", en: "I'm going to listen to her chest now.", ko: "아이의 가슴 소리를 들어볼게요.", isTarget: true },
        { id: "pe-s6", speaker: "patient", en: "Okay, she might cry a little.", ko: "네, 조금 울 수도 있어요.", isTarget: false },
        {
          id: "pe-s7",
          speaker: "doctor",
          en: "That's alright. It looks like she has a common ear infection.",
          ko: "괜찮아요. 흔한 중이염으로 보입니다.",
          isTarget: true,
        },
        {
          id: "pe-s8",
          speaker: "doctor",
          en: "I'll prescribe a children's dose of antibiotics. Give it three times a day with food.",
          ko: "소아용 항생제를 처방해드릴게요. 하루 세 번 식사와 함께 먹이세요.",
          isTarget: true,
        },
        { id: "pe-s9", speaker: "doctor", en: "Bring her back if the fever goes above 39 degrees.", ko: "열이 39도 넘으면 다시 데려오세요.", isTarget: true },
        { id: "pe-s10", speaker: "doctor", en: "She should be feeling better in a couple of days.", ko: "며칠 안에 나아질 거예요.", isTarget: true },
      ],
    },
  },
  {
    id: "plastic",
    nameKo: "성형외과",
    nameEn: "Plastic Surgery",
    blurb: "상담부터 시술 설명·회복 안내까지",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "pl-h1", en: "What specifically would you like to improve?", ko: "구체적으로 어떤 부분을 개선하고 싶으신가요?" },
          { id: "pl-h2", en: "Have you had any cosmetic procedures done before?", ko: "이전에 미용 시술을 받아보신 적이 있으세요?" },
          { id: "pl-h3", en: "Do you have any keloid or scarring tendency?", ko: "켈로이드 체질이거나 흉터가 잘 남는 편이신가요?" },
          {
            id: "pl-h4",
            en: "Are you currently taking aspirin or any blood thinners?",
            ko: "아스피린이나 혈액응고 억제제를 복용 중이신가요?",
          },
          { id: "pl-h5", en: "What result are you hoping for?", ko: "어떤 결과를 기대하고 계신가요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "pl-e1", en: "Let's take some photos to document the current state.", ko: "현재 상태를 기록하기 위해 사진을 좀 찍을게요." },
          { id: "pl-e2", en: "I'm going to check your skin's elasticity and thickness.", ko: "피부 탄력과 두께를 확인해볼게요." },
          {
            id: "pl-e3",
            en: "Can you make a few expressions for me? Smile, frown.",
            ko: "몇 가지 표정을 지어보시겠어요? 웃어보시고, 찡그려보세요.",
          },
          { id: "pl-e4", en: "Everything looks like a good candidate for the procedure.", ko: "시술하기에 좋은 조건으로 보입니다." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          {
            id: "pl-d1",
            en: "Based on your facial structure, I'd recommend a subtle approach.",
            ko: "얼굴 구조를 보니 자연스러운 방향을 추천드려요.",
          },
          {
            id: "pl-d2",
            en: "This is a very common request, and the results are usually excellent.",
            ko: "아주 흔히 받으시는 시술이고, 결과도 대체로 만족스럽습니다.",
          },
          { id: "pl-d3", en: "I don't see any medical reason we couldn't proceed.", ko: "진행하지 못할 의학적 이유는 없어 보입니다." },
          { id: "pl-d4", en: "Recovery time is typically about two weeks.", ko: "회복 기간은 보통 2주 정도입니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "pl-p1", en: "We'll schedule the procedure for next week.", ko: "시술은 다음 주로 잡겠습니다." },
          { id: "pl-p2", en: "You'll need to avoid strenuous exercise for about a month.", ko: "한 달 정도는 격한 운동을 피해주세요." },
          {
            id: "pl-p3",
            en: "Keep the area elevated and apply ice for the first 48 hours.",
            ko: "처음 48시간은 부위를 높이고 얼음찜질을 해주세요.",
          },
          { id: "pl-p4", en: "We'll see you for a follow-up one week after the procedure.", ko: "시술 일주일 후에 재방문해주세요." },
        ],
      },
      {
        stage: "consent",
        phrases: [
          {
            id: "pl-c1",
            en: "As with any procedure, there's a chance of swelling, bruising, or asymmetry.",
            ko: "모든 시술이 그렇듯 부기, 멍, 비대칭 가능성이 있습니다.",
          },
          { id: "pl-c2", en: "Results can take up to three months to fully settle.", ko: "최종 결과는 안정되기까지 최대 3개월 걸릴 수 있습니다." },
          {
            id: "pl-c3",
            en: "Please sign here confirming you understand the risks and expected results.",
            ko: "위험성과 예상 결과를 이해하셨다는 데 서명해주세요.",
          },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "코 상담을 위해 내원한 환자",
      description: "상담부터 일정 안내, 동의까지 이어지는 미용 상담 진료를 완주해보세요.",
      turns: [
        { id: "pl-s1", speaker: "doctor", en: "Welcome, what specifically would you like to improve?", ko: "어서 오세요, 구체적으로 어떤 부분을 개선하고 싶으신가요?", isTarget: true },
        { id: "pl-s2", speaker: "patient", en: "I'd like to make the bridge of my nose a bit straighter.", ko: "콧대를 좀 더 곧게 만들고 싶어요.", isTarget: false },
        { id: "pl-s3", speaker: "doctor", en: "Let's take some photos to document the current state.", ko: "현재 상태를 기록하기 위해 사진을 좀 찍을게요.", isTarget: true },
        { id: "pl-s4", speaker: "patient", en: "Sure, no problem.", ko: "네, 괜찮아요.", isTarget: false },
        {
          id: "pl-s5",
          speaker: "doctor",
          en: "Based on your facial structure, I'd recommend a subtle approach.",
          ko: "얼굴 구조를 보니 자연스러운 방향을 추천드려요.",
          isTarget: true,
        },
        { id: "pl-s6", speaker: "patient", en: "That sounds good. What's the recovery like?", ko: "좋네요. 회복 기간은 어떻게 되나요?", isTarget: false },
        { id: "pl-s7", speaker: "doctor", en: "Recovery time is typically about two weeks.", ko: "회복 기간은 보통 2주 정도입니다.", isTarget: true },
        {
          id: "pl-s8",
          speaker: "doctor",
          en: "As with any procedure, there's a chance of swelling or bruising, but the results are usually excellent.",
          ko: "모든 시술이 그렇듯 부기나 멍이 있을 수 있지만, 결과는 대체로 만족스럽습니다.",
          isTarget: true,
        },
        {
          id: "pl-s9",
          speaker: "doctor",
          en: "We'll schedule the procedure for next week, and see you for a follow-up a week after.",
          ko: "시술은 다음 주로 잡고, 일주일 후에 재방문해주세요.",
          isTarget: true,
        },
        { id: "pl-s10", speaker: "patient", en: "Great, thank you so much.", ko: "좋아요, 정말 감사합니다.", isTarget: false },
        { id: "pl-s11", speaker: "doctor", en: "Of course. We'll take good care of you.", ko: "네, 잘 챙겨드리겠습니다.", isTarget: true },
      ],
    },
  },
  {
    id: "orthopedics",
    nameKo: "정형외과",
    nameEn: "Orthopedics",
    blurb: "부상 문진부터 영상검사·치료 설명까지",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "or-h1", en: "How did the injury happen?", ko: "어떻게 다치셨나요?" },
          {
            id: "or-h2",
            en: "On a scale of one to ten, how would you rate the pain?",
            ko: "1부터 10까지 중에 통증이 어느 정도인가요?",
          },
          { id: "or-h3", en: "Does the pain get worse with movement?", ko: "움직이면 통증이 심해지나요?" },
          { id: "or-h4", en: "Have you noticed any swelling or bruising?", ko: "붓거나 멍든 부분이 있나요?" },
          { id: "or-h5", en: "Are you able to bear weight on it?", ko: "그 부위에 체중을 실을 수 있으신가요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "or-e1", en: "Can you bend your knee for me, as far as it's comfortable?", ko: "무릎을 편한 만큼 구부려보시겠어요?" },
          { id: "or-e2", en: "I'm going to move your shoulder gently. Tell me if it hurts.", ko: "어깨를 살살 움직여볼게요. 아프면 말씀해주세요." },
          { id: "or-e3", en: "Let's check your range of motion.", ko: "관절 가동 범위를 확인해볼게요." },
          { id: "or-e4", en: "I'd like to get an X-ray to see the bone clearly.", ko: "X-ray로 뼈 상태를 정확히 봐야 할 것 같습니다." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          { id: "or-d1", en: "The X-ray shows a small fracture here.", ko: "X-ray상 이 부위에 작은 골절이 보입니다." },
          { id: "or-d2", en: "This looks like a sprained ankle, not a fracture.", ko: "골절이 아니라 발목 염좌로 보입니다." },
          { id: "or-d3", en: "You have some early signs of arthritis in this joint.", ko: "이 관절에 초기 관절염 소견이 있습니다." },
          { id: "or-d4", en: "The good news is, it should heal well with rest.", ko: "다행히 안정을 취하면 잘 회복될 겁니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "or-p1", en: "We'll need to put this in a cast for about four weeks.", ko: "4주 정도 깁스를 해야 할 것 같습니다." },
          { id: "or-p2", en: "Try to keep weight off this leg for the next week.", ko: "다음 주까지는 이 다리에 체중을 싣지 마세요." },
          { id: "or-p3", en: "I'll refer you to physical therapy to help with recovery.", ko: "회복을 위해 물리치료를 받아보시길 권해드립니다." },
          { id: "or-p4", en: "Take this anti-inflammatory medication for the swelling.", ko: "부기를 위해 이 소염제를 복용하세요." },
        ],
      },
      {
        stage: "consent",
        phrases: [
          {
            id: "or-c1",
            en: "There's a small risk the fracture won't heal in perfect alignment.",
            ko: "골절이 완벽하게 정렬되지 않고 붙을 가능성이 조금 있습니다.",
          },
          {
            id: "or-c2",
            en: "We may need surgery if it doesn't improve with the cast.",
            ko: "깁스로 호전되지 않으면 수술이 필요할 수도 있습니다.",
          },
          { id: "or-c3", en: "Please sign here to consent to the treatment plan.", ko: "치료 계획에 대한 동의서에 서명해주세요." },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "발목을 다쳐서 내원한 환자",
      description: "부상 경위 문진부터 검사, 치료 안내까지 진료를 완주해보세요.",
      turns: [
        { id: "or-s1", speaker: "doctor", en: "Hi, I heard you hurt your ankle. How did it happen?", ko: "안녕하세요, 발목을 다치셨다고 들었어요. 어떻게 다치셨나요?", isTarget: true },
        { id: "or-s2", speaker: "patient", en: "I twisted it playing soccer yesterday.", ko: "어제 축구하다가 삐었어요.", isTarget: false },
        { id: "or-s3", speaker: "doctor", en: "On a scale of one to ten, how would you rate the pain?", ko: "1부터 10까지 중에 통증이 어느 정도인가요?", isTarget: true },
        { id: "or-s4", speaker: "patient", en: "Maybe a seven. It really hurts to walk on it.", ko: "7 정도요. 걸을 때 정말 아파요.", isTarget: false },
        { id: "or-s5", speaker: "doctor", en: "Let's check your range of motion.", ko: "관절 가동 범위를 확인해볼게요.", isTarget: true },
        { id: "or-s6", speaker: "patient", en: "Okay, that's pretty painful right there.", ko: "네, 거기 꽤 아파요.", isTarget: false },
        { id: "or-s7", speaker: "doctor", en: "I'd like to get an X-ray to see the bone clearly.", ko: "X-ray로 뼈 상태를 정확히 봐야 할 것 같습니다.", isTarget: true },
        { id: "or-s8", speaker: "patient", en: "Sure, let's do that.", ko: "네, 그렇게 해요.", isTarget: false },
        { id: "or-s9", speaker: "doctor", en: "This looks like a sprained ankle, not a fracture.", ko: "골절이 아니라 발목 염좌로 보입니다.", isTarget: true },
        {
          id: "or-s10",
          speaker: "doctor",
          en: "Try to keep weight off this leg for the next week, and take this anti-inflammatory for the swelling.",
          ko: "다음 주까지는 이 다리에 체중을 싣지 마시고, 부기를 위해 이 소염제를 복용하세요.",
          isTarget: true,
        },
        { id: "or-s11", speaker: "doctor", en: "Come back if it doesn't improve in two weeks.", ko: "2주 안에 안 나으면 다시 오세요.", isTarget: true },
      ],
    },
  },
  {
    id: "ent",
    nameKo: "이비인후과",
    nameEn: "ENT",
    blurb: "코·귀·목 증상 문진부터 시술 설명까지",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "en-h1", en: "How long have you had the sore throat?", ko: "목이 아픈 지 얼마나 되셨나요?" },
          { id: "en-h2", en: "Do you have any ringing in your ears?", ko: "귀에서 이명이 들리시나요?" },
          { id: "en-h3", en: "Is your nose running, stuffy, or both?", ko: "콧물이 나나요, 코가 막히나요, 아니면 둘 다인가요?" },
          { id: "en-h4", en: "Have you lost your sense of smell or taste?", ko: "후각이나 미각을 잃으셨나요?" },
          { id: "en-h5", en: "Do you smoke or use any tobacco products?", ko: "흡연을 하시나요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "en-e1", en: "Let me take a look inside your ear with this light.", ko: "이 조명으로 귀 안을 살펴볼게요." },
          { id: "en-e2", en: "Open wide and say 'ah' for me.", ko: "입을 크게 벌리고 '아' 해주세요." },
          {
            id: "en-e3",
            en: "I'm going to check your sinuses by pressing gently here.",
            ko: "여기를 살살 눌러서 부비동을 확인해볼게요.",
          },
          { id: "en-e4", en: "Let's take a look at your throat with this scope.", ko: "이 내시경으로 목을 살펴볼게요." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          { id: "en-d1", en: "It looks like you have a sinus infection.", ko: "부비동염으로 보입니다." },
          { id: "en-d2", en: "Your eardrum shows signs of inflammation.", ko: "고막에 염증 소견이 보입니다." },
          { id: "en-d3", en: "This is likely due to seasonal allergies.", ko: "계절성 알레르기 때문으로 보입니다." },
          { id: "en-d4", en: "I don't see any signs of a serious infection.", ko: "심각한 감염의 징후는 보이지 않습니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "en-p1", en: "I'll prescribe a nasal spray to reduce the swelling.", ko: "부기를 줄여줄 코 스프레이를 처방해드릴게요." },
          { id: "en-p2", en: "Use this spray once a day for two weeks.", ko: "이 스프레이를 하루 한 번, 2주간 사용하세요." },
          {
            id: "en-p3",
            en: "Try using a humidifier at night to ease the congestion.",
            ko: "밤에는 가습기를 사용해서 코막힘을 완화해보세요.",
          },
          { id: "en-p4", en: "Come back if your symptoms don't improve in a week.", ko: "일주일 안에 증상이 나아지지 않으면 다시 오세요." },
        ],
      },
      {
        stage: "consent",
        phrases: [
          {
            id: "en-c1",
            en: "We'd like to do a small procedure to clear the buildup.",
            ko: "쌓인 것을 제거하기 위해 간단한 시술을 해보려고 합니다.",
          },
          { id: "en-c2", en: "You might feel some pressure, but it shouldn't be painful.", ko: "압박감은 느끼실 수 있지만 아프지는 않을 겁니다." },
          { id: "en-c3", en: "Please sign here to confirm your consent.", ko: "여기 동의서에 서명해주세요." },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "코막힘으로 내원한 환자",
      description: "코막힘 문진부터 검사, 처방 안내까지 진료를 완주해보세요.",
      turns: [
        { id: "en-s1", speaker: "doctor", en: "Good morning, what brings you in today?", ko: "안녕하세요, 오늘 어떻게 오셨나요?", isTarget: true },
        { id: "en-s2", speaker: "patient", en: "My nose has been stuffy for about two weeks now.", ko: "2주 정도 코가 막혀있어요.", isTarget: false },
        { id: "en-s3", speaker: "doctor", en: "Is your nose running, stuffy, or both?", ko: "콧물이 나나요, 코가 막히나요, 아니면 둘 다인가요?", isTarget: true },
        { id: "en-s4", speaker: "patient", en: "Mostly stuffy, and I have some facial pressure too.", ko: "주로 막혀있고, 얼굴에 압박감도 있어요.", isTarget: false },
        {
          id: "en-s5",
          speaker: "doctor",
          en: "I'm going to check your sinuses by pressing gently here.",
          ko: "여기를 살살 눌러서 부비동을 확인해볼게요.",
          isTarget: true,
        },
        { id: "en-s6", speaker: "patient", en: "Ah, that's a bit tender.", ko: "아, 거기 좀 아파요.", isTarget: false },
        { id: "en-s7", speaker: "doctor", en: "It looks like you have a sinus infection.", ko: "부비동염으로 보입니다.", isTarget: true },
        {
          id: "en-s8",
          speaker: "doctor",
          en: "I'll prescribe a nasal spray. Use it once a day for two weeks.",
          ko: "코 스프레이를 처방해드릴게요. 하루 한 번, 2주간 사용하세요.",
          isTarget: true,
        },
        {
          id: "en-s9",
          speaker: "doctor",
          en: "Try using a humidifier at night to ease the congestion.",
          ko: "밤에는 가습기를 사용해서 코막힘을 완화해보세요.",
          isTarget: true,
        },
        { id: "en-s10", speaker: "doctor", en: "Come back if your symptoms don't improve in a week.", ko: "일주일 안에 안 나으면 다시 오세요.", isTarget: true },
      ],
    },
  },
  {
    id: "dental",
    nameKo: "치과",
    nameEn: "Dentistry",
    blurb: "통증 문진부터 충치 치료 설명까지",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "da-h1", en: "Which tooth is bothering you?", ko: "어느 치아가 아프신가요?" },
          { id: "da-h2", en: "Is the pain sharp, or more of a dull ache?", ko: "통증이 날카롭게 아픈가요, 아니면 둔하게 아픈가요?" },
          { id: "da-h3", en: "Does it hurt more with hot or cold?", ko: "뜨겁거나 차가운 것에 더 아프신가요?" },
          { id: "da-h4", en: "When was your last dental cleaning?", ko: "마지막 스케일링은 언제 받으셨나요?" },
          { id: "da-h5", en: "Do you grind your teeth at night?", ko: "밤에 이를 갈지는 않으세요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "da-e1", en: "Open wide for me, I'm going to take a look.", ko: "입을 크게 벌려주세요, 한번 볼게요." },
          {
            id: "da-e2",
            en: "I'm going to tap on this tooth. Let me know if it's sensitive.",
            ko: "이 치아를 톡톡 두드려볼게요. 시리면 말씀해주세요.",
          },
          {
            id: "da-e3",
            en: "Let's take an X-ray to see what's happening beneath the surface.",
            ko: "X-ray로 안쪽 상태를 확인해볼게요.",
          },
          { id: "da-e4", en: "I'll just check your gums for any inflammation.", ko: "잇몸에 염증이 있는지 확인해볼게요." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          { id: "da-d1", en: "You have a cavity that will need a filling.", ko: "충치가 있어서 충전 치료가 필요합니다." },
          { id: "da-d2", en: "The nerve is inflamed, so you may need a root canal.", ko: "신경에 염증이 있어서 신경치료가 필요할 수 있습니다." },
          { id: "da-d3", en: "This tooth is cracked, but it's still salvageable.", ko: "치아에 금이 갔지만 아직 살릴 수 있습니다." },
          { id: "da-d4", en: "Your gums show early signs of gum disease.", ko: "잇몸에 초기 치주질환 소견이 보입니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "da-p1", en: "We can fill this cavity today, it won't take long.", ko: "오늘 충치 치료를 해드릴 수 있어요, 오래 안 걸립니다." },
          { id: "da-p2", en: "I'll numb the area first, so you shouldn't feel much.", ko: "먼저 마취를 해드릴 테니 많이 안 느끼실 거예요." },
          { id: "da-p3", en: "Avoid chewing on that side for the rest of the day.", ko: "오늘 하루는 그쪽으로 씹지 마세요." },
          { id: "da-p4", en: "Let's schedule a follow-up cleaning in six months.", ko: "6개월 후에 스케일링 예약을 잡을게요." },
        ],
      },
      {
        stage: "consent",
        phrases: [
          { id: "da-c1", en: "There's a small chance of sensitivity after the procedure.", ko: "시술 후 시린 증상이 조금 있을 수 있습니다." },
          {
            id: "da-c2",
            en: "In rare cases, the nerve may still need further treatment.",
            ko: "드물게 신경 치료가 추가로 필요할 수도 있습니다.",
          },
          { id: "da-c3", en: "Please sign here to consent to the procedure.", ko: "시술 동의서에 서명해주세요." },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "치통으로 내원한 환자",
      description: "치통 문진부터 충치 치료 안내까지 진료를 완주해보세요.",
      turns: [
        { id: "da-s1", speaker: "doctor", en: "Hello, which tooth is bothering you?", ko: "안녕하세요, 어느 치아가 아프신가요?", isTarget: true },
        { id: "da-s2", speaker: "patient", en: "This one in the back, on the lower right.", ko: "오른쪽 아래 어금니쪽이요.", isTarget: false },
        { id: "da-s3", speaker: "doctor", en: "Is the pain sharp, or more of a dull ache?", ko: "통증이 날카롭게 아픈가요, 아니면 둔하게 아픈가요?", isTarget: true },
        { id: "da-s4", speaker: "patient", en: "It's sharp, especially when I eat something cold.", ko: "날카롭게 아파요, 특히 찬 걸 먹을 때요.", isTarget: false },
        {
          id: "da-s5",
          speaker: "doctor",
          en: "Let's take an X-ray to see what's happening beneath the surface.",
          ko: "X-ray로 안쪽 상태를 확인해볼게요.",
          isTarget: true,
        },
        { id: "da-s6", speaker: "patient", en: "Okay.", ko: "네.", isTarget: false },
        { id: "da-s7", speaker: "doctor", en: "You have a cavity that will need a filling.", ko: "충치가 있어서 충전 치료가 필요합니다.", isTarget: true },
        {
          id: "da-s8",
          speaker: "doctor",
          en: "We can fill this cavity today. I'll numb the area first.",
          ko: "오늘 충치 치료를 해드릴 수 있어요. 먼저 마취를 해드릴게요.",
          isTarget: true,
        },
        { id: "da-s9", speaker: "doctor", en: "Avoid chewing on that side for the rest of the day.", ko: "오늘 하루는 그쪽으로 씹지 마세요.", isTarget: true },
        { id: "da-s10", speaker: "doctor", en: "Let's schedule a follow-up cleaning in six months.", ko: "6개월 후에 스케일링 예약을 잡을게요.", isTarget: true },
      ],
    },
  },
  {
    id: "family",
    nameKo: "가정의학과·검진센터",
    nameEn: "Family Medicine / Checkup",
    blurb: "생활습관 문진부터 검진 결과 설명까지",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "fa-h1", en: "When was your last physical checkup?", ko: "마지막 건강검진은 언제 받으셨나요?" },
          {
            id: "fa-h2",
            en: "How would you describe your typical diet and exercise routine?",
            ko: "평소 식습관과 운동 습관은 어떠신가요?",
          },
          { id: "fa-h3", en: "Do you smoke, or have you ever smoked?", ko: "흡연하시나요, 아니면 과거에 흡연하신 적 있으세요?" },
          {
            id: "fa-h4",
            en: "How many alcoholic drinks do you have in a typical week?",
            ko: "일주일에 술을 몇 잔 정도 드시나요?",
          },
          { id: "fa-h5", en: "Is there anything specific you're concerned about today?", ko: "오늘 특별히 걱정되시는 부분이 있으신가요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "fa-e1", en: "Let's start with your height, weight, and blood pressure.", ko: "먼저 키, 몸무게, 혈압부터 재보겠습니다." },
          {
            id: "fa-e2",
            en: "I'm going to listen to your heart and lungs as part of the routine exam.",
            ko: "정기 검진의 일환으로 심장과 폐 소리를 들어보겠습니다.",
          },
          { id: "fa-e3", en: "We'll draw some blood for the standard lab panel.", ko: "기본 혈액검사를 위해 채혈하겠습니다." },
          { id: "fa-e4", en: "Everything on the physical exam looks normal so far.", ko: "신체 검진상 지금까지는 다 정상으로 보입니다." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          {
            id: "fa-d1",
            en: "Your cholesterol is a bit higher than we'd like to see.",
            ko: "콜레스테롤 수치가 권장 범위보다 조금 높습니다.",
          },
          { id: "fa-d2", en: "Overall, your results look quite healthy for your age.", ko: "전체적으로 연령대에 비해 건강한 결과입니다." },
          {
            id: "fa-d3",
            en: "We found something on the scan that we'd like to look into further.",
            ko: "검사에서 좀 더 살펴봐야 할 소견이 발견됐습니다.",
          },
          { id: "fa-d4", en: "Your blood pressure is a little elevated today.", ko: "오늘 혈압이 약간 높게 나왔습니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          {
            id: "fa-p1",
            en: "I'd recommend cutting back on red meat and increasing exercise.",
            ko: "붉은 고기를 줄이고 운동량을 늘리시길 권해드립니다.",
          },
          { id: "fa-p2", en: "Let's repeat this test in three months to see how things trend.", ko: "3개월 후에 이 검사를 다시 해서 추이를 볼게요." },
          { id: "fa-p3", en: "I'll refer you to a specialist for a closer look.", ko: "좀 더 정밀한 검진을 위해 전문의에게 의뢰하겠습니다." },
          {
            id: "fa-p4",
            en: "Keep up the good work — come back for your annual checkup next year.",
            ko: "잘하고 계세요 — 내년 정기검진 때 다시 뵐게요.",
          },
        ],
      },
      {
        stage: "consent",
        phrases: [
          {
            id: "fa-c1",
            en: "We'd like to do a more detailed scan to rule out anything serious.",
            ko: "심각한 문제가 없는지 확인하기 위해 좀 더 정밀한 검사를 하려고 합니다.",
          },
          {
            id: "fa-c2",
            en: "This test involves a small amount of radiation, similar to a regular X-ray.",
            ko: "이 검사는 일반 X-ray와 비슷한 정도의 방사선 노출이 있습니다.",
          },
          {
            id: "fa-c3",
            en: "Please sign here to confirm you consent to the additional testing.",
            ko: "추가 검사에 대한 동의서에 서명해주세요.",
          },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "정기 건강검진을 받으러 온 환자",
      description: "기본 검진부터 결과 설명, 생활습관 안내까지 진료를 완주해보세요.",
      turns: [
        { id: "fa-s1", speaker: "doctor", en: "Good morning, welcome in for your annual checkup.", ko: "안녕하세요, 정기 건강검진 오신 것 환영합니다.", isTarget: true },
        { id: "fa-s2", speaker: "patient", en: "Thanks, I haven't had one in a couple of years.", ko: "감사합니다, 몇 년 동안 못 받았어요.", isTarget: false },
        {
          id: "fa-s3",
          speaker: "doctor",
          en: "No problem. Let's start with your height, weight, and blood pressure.",
          ko: "괜찮습니다. 먼저 키, 몸무게, 혈압부터 재보겠습니다.",
          isTarget: true,
        },
        { id: "fa-s4", speaker: "patient", en: "Sure, go ahead.", ko: "네, 하세요.", isTarget: false },
        {
          id: "fa-s5",
          speaker: "doctor",
          en: "We'll draw some blood for the standard lab panel as well.",
          ko: "기본 혈액검사를 위해 채혈도 하겠습니다.",
          isTarget: true,
        },
        { id: "fa-s6", speaker: "patient", en: "Okay, sounds good.", ko: "네, 좋아요.", isTarget: false },
        {
          id: "fa-s7",
          speaker: "doctor",
          en: "Your cholesterol is a bit higher than we'd like to see.",
          ko: "콜레스테롤 수치가 권장 범위보다 조금 높습니다.",
          isTarget: true,
        },
        {
          id: "fa-s8",
          speaker: "doctor",
          en: "I'd recommend cutting back on red meat and increasing exercise.",
          ko: "붉은 고기를 줄이고 운동량을 늘리시길 권해드립니다.",
          isTarget: true,
        },
        {
          id: "fa-s9",
          speaker: "doctor",
          en: "Let's repeat this test in three months to see how things trend.",
          ko: "3개월 후에 이 검사를 다시 해서 추이를 볼게요.",
          isTarget: true,
        },
        { id: "fa-s10", speaker: "doctor", en: "Other than that, everything looks quite healthy.", ko: "그 외에는 다 건강해 보입니다.", isTarget: true },
        { id: "fa-s11", speaker: "doctor", en: "Keep up the good work — see you next year.", ko: "잘하고 계세요 — 내년에 뵐게요.", isTarget: true },
      ],
    },
  },
  {
    id: "psychiatry",
    nameKo: "정신건강의학과",
    nameEn: "Psychiatry",
    blurb: "마음 상태를 묻는 문진부터 약물·상담 설명까지",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "py-h1", en: "What's been bothering you lately?", ko: "요즘 어떤 게 힘드셨나요?" },
          { id: "py-h2", en: "How long have you been feeling this way?", ko: "이런 기분이 얼마나 지속됐나요?" },
          { id: "py-h3", en: "Have you been sleeping well?", ko: "잠은 잘 주무시나요?" },
          {
            id: "py-h4",
            en: "Have you had any thoughts of harming yourself?",
            ko: "스스로를 해치고 싶다는 생각이 든 적이 있으신가요?",
          },
          { id: "py-h5", en: "Is there a history of mental illness in your family?", ko: "가족 중에 정신질환 병력이 있으신가요?" },
          { id: "py-h6", en: "Are you currently under a lot of stress?", ko: "요즘 스트레스가 많으신가요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          {
            id: "py-e1",
            en: "Can you tell me today's date and where we are right now?",
            ko: "오늘 날짜와 지금 우리가 있는 곳을 말씀해주시겠어요?",
          },
          {
            id: "py-e2",
            en: "How would you describe your mood on a scale of one to ten?",
            ko: "1부터 10까지 중 지금 기분은 어느 정도인가요?",
          },
          { id: "py-e3", en: "Let's talk through how your week has been.", ko: "이번 주가 어땠는지 같이 얘기해볼까요?" },
          { id: "py-e4", en: "I'm going to ask a few routine questions, just to check in.", ko: "몇 가지 기본적인 질문을 드릴게요." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          {
            id: "py-d1",
            en: "Based on what you've described, this sounds like generalized anxiety.",
            ko: "말씀하신 내용을 들어보니 범불안장애로 보입니다.",
          },
          {
            id: "py-d2",
            en: "This is a very treatable condition, and you're not alone in this.",
            ko: "충분히 치료 가능한 질환이고, 혼자 겪는 게 아니에요.",
          },
          { id: "py-d3", en: "It sounds like you're going through a depressive episode.", ko: "우울 삽화를 겪고 계신 것으로 보입니다." },
          { id: "py-d4", en: "There's no single cause — it's usually a mix of factors.", ko: "원인은 보통 한 가지가 아니라 여러 요인이 겹쳐서입니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "py-p1", en: "I'd like to start you on a low dose of medication.", ko: "낮은 용량부터 약물치료를 시작해보려고 합니다." },
          { id: "py-p2", en: "It usually takes two to four weeks to notice the effects.", ko: "효과가 나타나기까지 보통 2~4주 정도 걸립니다." },
          {
            id: "py-p3",
            en: "I'd also recommend regular counseling alongside the medication.",
            ko: "약물치료와 함께 정기적인 상담도 권해드립니다.",
          },
          { id: "py-p4", en: "Let's check in again in two weeks to see how you're doing.", ko: "2주 후에 다시 뵙고 경과를 볼게요." },
        ],
      },
      {
        stage: "consent",
        phrases: [
          { id: "py-c1", en: "This medication can cause some drowsiness at first.", ko: "이 약은 처음에 졸림이 있을 수 있습니다." },
          {
            id: "py-c2",
            en: "Please don't stop taking it suddenly without talking to me first.",
            ko: "저와 상의 없이 갑자기 복용을 중단하지 마세요.",
          },
          { id: "py-c3", en: "Everything we discuss here stays confidential.", ko: "여기서 나눈 이야기는 모두 비밀이 보장됩니다." },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "불안 증상으로 내원한 환자",
      description: "마음 상태 문진부터 치료 계획 설명까지 진료를 완주해보세요.",
      turns: [
        {
          id: "py-s1",
          speaker: "doctor",
          en: "Hi, thanks for coming in. What's been bothering you lately?",
          ko: "안녕하세요, 와주셔서 감사해요. 요즘 어떤 게 힘드셨나요?",
          isTarget: true,
        },
        { id: "py-s2", speaker: "patient", en: "I've been feeling really anxious and I can't sleep well.", ko: "요즘 너무 불안하고 잠을 잘 못 자요.", isTarget: false },
        { id: "py-s3", speaker: "doctor", en: "How long have you been feeling this way?", ko: "이런 기분이 얼마나 지속됐나요?", isTarget: true },
        { id: "py-s4", speaker: "patient", en: "About a month now, maybe a bit longer.", ko: "한 달 정도, 어쩌면 그보다 조금 더요.", isTarget: false },
        {
          id: "py-s5",
          speaker: "doctor",
          en: "Have you had any thoughts of harming yourself?",
          ko: "스스로를 해치고 싶다는 생각이 든 적이 있으신가요?",
          isTarget: true,
        },
        { id: "py-s6", speaker: "patient", en: "No, nothing like that.", ko: "아니요, 그런 건 없어요.", isTarget: false },
        {
          id: "py-s7",
          speaker: "doctor",
          en: "That's good to hear. Based on what you've described, this sounds like generalized anxiety.",
          ko: "다행이네요. 말씀하신 내용을 들어보니 범불안장애로 보입니다.",
          isTarget: true,
        },
        {
          id: "py-s8",
          speaker: "doctor",
          en: "I'd like to start you on a low dose of medication, alongside regular counseling.",
          ko: "낮은 용량부터 약물치료를 시작하고, 정기적인 상담도 함께 권해드립니다.",
          isTarget: true,
        },
        {
          id: "py-s9",
          speaker: "doctor",
          en: "It usually takes two to four weeks to notice the effects, so let's be patient.",
          ko: "효과가 나타나기까지 보통 2~4주 정도 걸리니 조급해하지 마세요.",
          isTarget: true,
        },
        { id: "py-s10", speaker: "doctor", en: "Everything we discuss here stays confidential.", ko: "여기서 나눈 이야기는 모두 비밀이 보장됩니다.", isTarget: true },
        { id: "py-s11", speaker: "doctor", en: "Let's check in again in two weeks.", ko: "2주 후에 다시 뵐게요.", isTarget: true },
      ],
    },
  },
  {
    id: "neurology",
    nameKo: "신경과",
    nameEn: "Neurology",
    blurb: "두통·저림 문진부터 영상검사 설명까지",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "nr-h1", en: "Can you describe what the headache feels like?", ko: "두통이 어떤 느낌인지 설명해주시겠어요?" },
          { id: "nr-h2", en: "Have you experienced any numbness or tingling?", ko: "저림이나 마비 증상이 있으셨나요?" },
          { id: "nr-h3", en: "Have you had any seizures or blackouts?", ko: "발작이나 의식을 잃은 적이 있으신가요?" },
          { id: "nr-h4", en: "Does anyone in your family have a history of stroke?", ko: "가족 중에 뇌졸중 병력이 있으신가요?" },
          { id: "nr-h5", en: "Have you noticed any changes in your memory?", ko: "기억력에 변화가 있으셨나요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "nr-e1", en: "I'm going to test your reflexes now.", ko: "반사 신경을 검사해볼게요." },
          {
            id: "nr-e2",
            en: "Follow my finger with your eyes, without moving your head.",
            ko: "고개는 그대로 두고 눈으로만 제 손가락을 따라와보세요.",
          },
          { id: "nr-e3", en: "Can you squeeze my hands as hard as you can?", ko: "제 손을 최대한 세게 잡아보시겠어요?" },
          { id: "nr-e4", en: "I'll check your balance — try walking in a straight line.", ko: "균형 감각을 확인해볼게요, 일직선으로 걸어보세요." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          { id: "nr-d1", en: "The scan shows no signs of a stroke, which is reassuring.", ko: "영상에서 뇌졸중 소견은 보이지 않아 다행입니다." },
          { id: "nr-d2", en: "This looks like a classic migraine pattern.", ko: "전형적인 편두통 양상으로 보입니다." },
          {
            id: "nr-d3",
            en: "We'd like to rule out epilepsy with an additional test.",
            ko: "간질(뇌전증) 가능성을 배제하기 위해 추가 검사를 진행하겠습니다.",
          },
          { id: "nr-d4", en: "Your symptoms are consistent with a pinched nerve.", ko: "신경 압박 소견과 일치하는 증상입니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "nr-p1", en: "I'll prescribe something to help prevent the migraines.", ko: "편두통 예방을 위한 약을 처방해드릴게요." },
          { id: "nr-p2", en: "We'd like to schedule an MRI to get a clearer picture.", ko: "좀 더 정확한 확인을 위해 MRI를 예약하겠습니다." },
          { id: "nr-p3", en: "Try to keep a headache diary to track your triggers.", ko: "두통 유발 요인을 파악하기 위해 두통 일지를 써보세요." },
          {
            id: "nr-p4",
            en: "Come back immediately if you experience sudden weakness or vision changes.",
            ko: "갑작스러운 힘빠짐이나 시야 변화가 있으면 즉시 다시 오세요.",
          },
        ],
      },
      {
        stage: "consent",
        phrases: [
          {
            id: "nr-c1",
            en: "The MRI is painless, but you'll need to stay still for about thirty minutes.",
            ko: "MRI는 통증이 없지만 30분 정도 가만히 계셔야 합니다.",
          },
          {
            id: "nr-c2",
            en: "There's a small chance of side effects like dizziness with this medication.",
            ko: "이 약은 어지러움 같은 부작용이 나타날 가능성이 조금 있습니다.",
          },
          { id: "nr-c3", en: "Please sign here to consent to the procedure.", ko: "시술 동의서에 서명해주세요." },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "반복되는 두통으로 내원한 환자",
      description: "두통 문진부터 검사·예방 치료 안내까지 진료를 완주해보세요.",
      turns: [
        { id: "nr-s1", speaker: "doctor", en: "Hello, what brings you in today?", ko: "안녕하세요, 오늘 어떻게 오셨나요?", isTarget: true },
        { id: "nr-s2", speaker: "patient", en: "I've been getting really bad headaches, a few times a week.", ko: "일주일에 몇 번씩 심한 두통이 있어요.", isTarget: false },
        {
          id: "nr-s3",
          speaker: "doctor",
          en: "Can you describe what the headache feels like?",
          ko: "두통이 어떤 느낌인지 설명해주시겠어요?",
          isTarget: true,
        },
        { id: "nr-s4", speaker: "patient", en: "It's a throbbing pain, usually on one side.", ko: "욱신거리는 통증인데 주로 한쪽이에요.", isTarget: false },
        { id: "nr-s5", speaker: "doctor", en: "Have you experienced any numbness or tingling?", ko: "저림이나 마비 증상이 있으셨나요?", isTarget: true },
        { id: "nr-s6", speaker: "patient", en: "No, just some sensitivity to light.", ko: "아니요, 그냥 빛에 좀 민감해져요.", isTarget: false },
        { id: "nr-s7", speaker: "doctor", en: "This looks like a classic migraine pattern.", ko: "전형적인 편두통 양상으로 보입니다.", isTarget: true },
        {
          id: "nr-s8",
          speaker: "doctor",
          en: "I'll prescribe something to help prevent the migraines.",
          ko: "편두통 예방을 위한 약을 처방해드릴게요.",
          isTarget: true,
        },
        {
          id: "nr-s9",
          speaker: "doctor",
          en: "Try to keep a headache diary to track your triggers.",
          ko: "두통 유발 요인을 파악하기 위해 두통 일지를 써보세요.",
          isTarget: true,
        },
        {
          id: "nr-s10",
          speaker: "doctor",
          en: "Come back immediately if you experience sudden weakness or vision changes.",
          ko: "갑작스러운 힘빠짐이나 시야 변화가 있으면 즉시 다시 오세요.",
          isTarget: true,
        },
      ],
    },
  },
  {
    id: "neurosurgery",
    nameKo: "신경외과",
    nameEn: "Neurosurgery",
    blurb: "척추·신경 문진부터 수술 여부 설명까지",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "ns-h1", en: "Does the pain radiate down your arm or leg?", ko: "통증이 팔이나 다리로 뻗치나요?" },
          {
            id: "ns-h2",
            en: "Have you had any injury to your head or spine recently?",
            ko: "최근에 머리나 척추를 다치신 적이 있나요?",
          },
          { id: "ns-h3", en: "Have you noticed any weakness in your hands or feet?", ko: "손이나 발에 힘이 빠지는 느낌이 있으신가요?" },
          {
            id: "ns-h4",
            en: "Have you had trouble controlling your bladder or bowels?",
            ko: "배뇨나 배변 조절에 어려움이 있으신가요?",
          },
          { id: "ns-h5", en: "How long have you had this back pain?", ko: "이 허리 통증이 얼마나 되셨나요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "ns-e1", en: "I'm going to check the strength in your legs.", ko: "다리 근력을 확인해볼게요." },
          {
            id: "ns-e2",
            en: "Let me know if this position causes any pain to shoot down your leg.",
            ko: "이 자세에서 다리로 통증이 뻗치면 말씀해주세요.",
          },
          { id: "ns-e3", en: "I'll test the sensation in your feet with this.", ko: "이걸로 발의 감각을 확인해볼게요." },
          { id: "ns-e4", en: "Can you walk on your heels, then your toes, for me?", ko: "발뒤꿈치로, 그다음 발끝으로 걸어보시겠어요?" },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          { id: "ns-d1", en: "The MRI shows a herniated disc pressing on the nerve.", ko: "MRI상 디스크가 신경을 누르고 있는 것이 보입니다." },
          { id: "ns-d2", en: "This is likely causing the pain radiating down your leg.", ko: "이것이 다리로 뻗치는 통증의 원인으로 보입니다." },
          {
            id: "ns-d3",
            en: "Surgery isn't necessary yet — let's try conservative treatment first.",
            ko: "아직 수술이 필요한 단계는 아니고, 우선 보존적 치료를 시도해보겠습니다.",
          },
          {
            id: "ns-d4",
            en: "In more severe cases like this, surgery may be the best option.",
            ko: "이 정도로 심한 경우엔 수술이 최선의 선택일 수 있습니다.",
          },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "ns-p1", en: "We'll start with physical therapy and anti-inflammatory medication.", ko: "물리치료와 소염제 치료부터 시작하겠습니다." },
          {
            id: "ns-p2",
            en: "If there's no improvement in six weeks, we'll discuss surgical options.",
            ko: "6주 안에 호전이 없으면 수술적 치료를 논의하겠습니다.",
          },
          { id: "ns-p3", en: "Avoid heavy lifting and prolonged sitting for now.", ko: "당분간 무거운 물건을 들거나 오래 앉아있는 것을 피하세요." },
          { id: "ns-p4", en: "We'll schedule a follow-up MRI in a few months.", ko: "몇 달 후에 MRI를 다시 찍어보겠습니다." },
        ],
      },
      {
        stage: "consent",
        phrases: [
          {
            id: "ns-c1",
            en: "As with any spinal surgery, there's a risk of nerve damage or infection.",
            ko: "모든 척추 수술이 그렇듯 신경 손상이나 감염의 위험이 있습니다.",
          },
          {
            id: "ns-c2",
            en: "Most patients see significant improvement within weeks of surgery.",
            ko: "대부분의 환자는 수술 후 몇 주 안에 상당한 호전을 보입니다.",
          },
          { id: "ns-c3", en: "Please sign here to consent to the surgical procedure.", ko: "수술 동의서에 여기 서명해주세요." },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "다리로 뻗치는 허리 통증 환자",
      description: "척추 문진부터 수술 여부 설명까지 진료를 완주해보세요.",
      turns: [
        {
          id: "ns-s1",
          speaker: "doctor",
          en: "Hi, I understand you've been having back pain. How long has this been going on?",
          ko: "안녕하세요, 허리 통증이 있으시다고 들었어요. 얼마나 되셨나요?",
          isTarget: true,
        },
        { id: "ns-s2", speaker: "patient", en: "About two months now, and it's getting worse.", ko: "두 달 정도 됐는데 점점 심해져요.", isTarget: false },
        { id: "ns-s3", speaker: "doctor", en: "Does the pain radiate down your arm or leg?", ko: "통증이 팔이나 다리로 뻗치나요?", isTarget: true },
        { id: "ns-s4", speaker: "patient", en: "Yes, down my right leg, all the way to my foot.", ko: "네, 오른쪽 다리 발끝까지 뻗쳐요.", isTarget: false },
        { id: "ns-s5", speaker: "doctor", en: "I'm going to check the strength in your legs.", ko: "다리 근력을 확인해볼게요.", isTarget: true },
        { id: "ns-s6", speaker: "patient", en: "Okay, my right leg does feel a bit weaker.", ko: "네, 오른쪽 다리가 좀 힘이 없는 것 같아요.", isTarget: false },
        {
          id: "ns-s7",
          speaker: "doctor",
          en: "The MRI shows a herniated disc pressing on the nerve.",
          ko: "MRI상 디스크가 신경을 누르고 있는 것이 보입니다.",
          isTarget: true,
        },
        {
          id: "ns-s8",
          speaker: "doctor",
          en: "We'll start with physical therapy and anti-inflammatory medication.",
          ko: "물리치료와 소염제 치료부터 시작하겠습니다.",
          isTarget: true,
        },
        {
          id: "ns-s9",
          speaker: "doctor",
          en: "If there's no improvement in six weeks, we'll discuss surgical options.",
          ko: "6주 안에 호전이 없으면 수술적 치료를 논의하겠습니다.",
          isTarget: true,
        },
        {
          id: "ns-s10",
          speaker: "doctor",
          en: "Avoid heavy lifting and prolonged sitting for now.",
          ko: "당분간 무거운 물건을 들거나 오래 앉아있는 것을 피하세요.",
          isTarget: true,
        },
      ],
    },
  },
  {
    id: "urology",
    nameKo: "비뇨의학과",
    nameEn: "Urology",
    blurb: "배뇨 증상 문진부터 시술 설명까지",
    stages: [
      {
        stage: "history",
        phrases: [
          {
            id: "ur-h1",
            en: "Are you experiencing any pain or burning during urination?",
            ko: "소변 볼 때 통증이나 화끈거림이 있으신가요?",
          },
          { id: "ur-h2", en: "How often do you need to urinate during the night?", ko: "밤에 소변 때문에 몇 번 정도 깨시나요?" },
          { id: "ur-h3", en: "Have you noticed any blood in your urine?", ko: "소변에 피가 섞여 나온 적이 있나요?" },
          { id: "ur-h4", en: "Have you had kidney stones before?", ko: "예전에 신장결석이 있으셨나요?" },
          { id: "ur-h5", en: "Is there a family history of prostate issues?", ko: "가족 중에 전립선 관련 질환 병력이 있으신가요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "ur-e1", en: "We'll do a quick ultrasound to check your kidneys and bladder.", ko: "신장과 방광 상태를 확인하기 위해 초음파를 해보겠습니다." },
          {
            id: "ur-e2",
            en: "I'll need to do a brief physical exam — please let me know if anything is uncomfortable.",
            ko: "간단한 신체 검사를 할게요, 불편하시면 말씀해주세요.",
          },
          { id: "ur-e3", en: "We'll collect a urine sample to check for infection.", ko: "감염 여부 확인을 위해 소변 검사를 하겠습니다." },
          { id: "ur-e4", en: "This part of the exam should only take a moment.", ko: "이 검사는 금방 끝납니다." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          { id: "ur-d1", en: "This looks like a urinary tract infection.", ko: "요로감염으로 보입니다." },
          { id: "ur-d2", en: "The scan shows a small kidney stone.", ko: "검사상 작은 신장결석이 보입니다." },
          {
            id: "ur-d3",
            en: "Your prostate is slightly enlarged, which is common with age.",
            ko: "전립선이 약간 비대해져 있는데, 나이가 들면서 흔한 소견입니다.",
          },
          { id: "ur-d4", en: "Nothing concerning shows up on the scan.", ko: "검사상 특별히 걱정되는 소견은 없습니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "ur-p1", en: "I'll prescribe an antibiotic to clear up the infection.", ko: "감염 치료를 위해 항생제를 처방해드릴게요." },
          { id: "ur-p2", en: "Drink plenty of water to help pass the stone.", ko: "결석 배출을 돕기 위해 물을 충분히 드세요." },
          { id: "ur-p3", en: "Let's try medication first before considering other options.", ko: "다른 방법을 고려하기 전에 우선 약물치료를 시도해보겠습니다." },
          { id: "ur-p4", en: "Come back for a follow-up scan in a month.", ko: "한 달 후에 재검사를 위해 다시 오세요." },
        ],
      },
      {
        stage: "consent",
        phrases: [
          { id: "ur-c1", en: "This procedure is done under local anesthesia.", ko: "이 시술은 국소마취로 진행됩니다." },
          {
            id: "ur-c2",
            en: "You may notice some blood in your urine for a day or two afterward.",
            ko: "시술 후 하루이틀 정도 소변에 피가 비칠 수 있습니다.",
          },
          { id: "ur-c3", en: "Please sign here to confirm your consent.", ko: "여기 동의서에 서명해주세요." },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "잦은 소변으로 내원한 환자",
      description: "배뇨 증상 문진부터 처방 안내까지 진료를 완주해보세요.",
      turns: [
        { id: "ur-s1", speaker: "doctor", en: "Hello, what brings you in today?", ko: "안녕하세요, 오늘 어떻게 오셨나요?", isTarget: true },
        { id: "ur-s2", speaker: "patient", en: "I've been having pain when I urinate, for the past few days.", ko: "며칠째 소변 볼 때 통증이 있어요.", isTarget: false },
        {
          id: "ur-s3",
          speaker: "doctor",
          en: "Are you experiencing any pain or burning during urination?",
          ko: "소변 볼 때 통증이나 화끈거림이 있으신가요?",
          isTarget: true,
        },
        { id: "ur-s4", speaker: "patient", en: "Yes, definitely a burning feeling.", ko: "네, 화끈거리는 느낌이 확실히 있어요.", isTarget: false },
        { id: "ur-s5", speaker: "doctor", en: "We'll collect a urine sample to check for infection.", ko: "감염 여부 확인을 위해 소변 검사를 하겠습니다.", isTarget: true },
        { id: "ur-s6", speaker: "patient", en: "Okay, sure.", ko: "네, 알겠습니다.", isTarget: false },
        { id: "ur-s7", speaker: "doctor", en: "This looks like a urinary tract infection.", ko: "요로감염으로 보입니다.", isTarget: true },
        {
          id: "ur-s8",
          speaker: "doctor",
          en: "I'll prescribe an antibiotic to clear up the infection.",
          ko: "감염 치료를 위해 항생제를 처방해드릴게요.",
          isTarget: true,
        },
        {
          id: "ur-s9",
          speaker: "doctor",
          en: "Drink plenty of water and finish the full course of antibiotics.",
          ko: "물을 충분히 드시고 항생제는 끝까지 다 복용하세요.",
          isTarget: true,
        },
        { id: "ur-s10", speaker: "doctor", en: "Come back if the symptoms don't improve in a few days.", ko: "며칠 안에 증상이 나아지지 않으면 다시 오세요.", isTarget: true },
      ],
    },
  },
  {
    id: "ophthalmology",
    nameKo: "안과",
    nameEn: "Ophthalmology",
    blurb: "시력 변화 문진부터 검진 결과 설명까지",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "op-h1", en: "Have you noticed any changes in your vision?", ko: "시력에 변화가 있으셨나요?" },
          { id: "op-h2", en: "Do you see any floaters or flashes of light?", ko: "눈앞에 떠다니는 점이나 번쩍임이 보이시나요?" },
          { id: "op-h3", en: "Is there any pain, redness, or discharge?", ko: "통증, 충혈, 분비물이 있으신가요?" },
          { id: "op-h4", en: "Do you have a family history of glaucoma?", ko: "가족 중에 녹내장 병력이 있으신가요?" },
          { id: "op-h5", en: "When was your last eye exam?", ko: "마지막 시력 검사는 언제 받으셨나요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "op-e1", en: "I'm going to shine a light in your eyes to check your pupils.", ko: "눈에 빛을 비춰서 동공을 확인해볼게요." },
          { id: "op-e2", en: "Please read the smallest line you can see on the chart.", ko: "시력표에서 보이는 가장 작은 줄까지 읽어주세요." },
          {
            id: "op-e3",
            en: "I'll measure the pressure in your eyes now, it might feel like a small puff of air.",
            ko: "안압을 측정할게요, 살짝 바람 부는 느낌이 들 수 있어요.",
          },
          { id: "op-e4", en: "Try not to blink while I take a closer look.", ko: "자세히 볼 동안 눈을 깜빡이지 말아주세요." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          { id: "op-d1", en: "You have some early signs of cataracts.", ko: "초기 백내장 소견이 보입니다." },
          {
            id: "op-d2",
            en: "Your eye pressure is a bit higher than normal, which can be a sign of glaucoma.",
            ko: "안압이 정상보다 약간 높은데, 녹내장의 신호일 수 있습니다.",
          },
          { id: "op-d3", en: "This is just dry eye syndrome, which is very common.", ko: "흔한 안구건조증으로 보입니다." },
          { id: "op-d4", en: "Your retina looks healthy overall.", ko: "망막은 전반적으로 건강해 보입니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "op-p1", en: "I'll prescribe some eye drops to reduce the pressure.", ko: "안압을 낮춰줄 안약을 처방해드릴게요." },
          { id: "op-p2", en: "Use these drops twice a day, morning and night.", ko: "이 안약을 아침저녁으로 하루 두 번 사용하세요." },
          { id: "op-p3", en: "We'll want to monitor this with a follow-up in three months.", ko: "3개월 후에 재검진하며 지켜보겠습니다." },
          { id: "op-p4", en: "Try to give your eyes regular breaks from screens.", ko: "화면을 볼 때 눈에 규칙적으로 휴식을 주세요." },
        ],
      },
      {
        stage: "consent",
        phrases: [
          { id: "op-c1", en: "Cataract surgery has a very high success rate.", ko: "백내장 수술은 성공률이 매우 높습니다." },
          {
            id: "op-c2",
            en: "You'll need someone to drive you home after the procedure.",
            ko: "시술 후에는 다른 분이 운전해서 데려다주셔야 합니다.",
          },
          { id: "op-c3", en: "Please sign here to consent to the procedure.", ko: "시술 동의서에 여기 서명해주세요." },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "시야가 흐려져 내원한 환자",
      description: "시력 변화 문진부터 검진 결과 설명까지 진료를 완주해보세요.",
      turns: [
        { id: "op-s1", speaker: "doctor", en: "Hi, what brings you in today?", ko: "안녕하세요, 오늘 어떻게 오셨나요?", isTarget: true },
        { id: "op-s2", speaker: "patient", en: "My vision has been getting blurry, especially at night.", ko: "특히 밤에 시야가 흐려져요.", isTarget: false },
        { id: "op-s3", speaker: "doctor", en: "Have you noticed any changes in your vision?", ko: "시력에 변화가 있으셨나요?", isTarget: true },
        { id: "op-s4", speaker: "patient", en: "Yes, it's been gradual over the past year.", ko: "네, 지난 1년 동안 서서히 그래왔어요.", isTarget: false },
        {
          id: "op-s5",
          speaker: "doctor",
          en: "I'm going to shine a light in your eyes to check your pupils.",
          ko: "눈에 빛을 비춰서 동공을 확인해볼게요.",
          isTarget: true,
        },
        { id: "op-s6", speaker: "patient", en: "Okay, go ahead.", ko: "네, 하세요.", isTarget: false },
        { id: "op-s7", speaker: "doctor", en: "You have some early signs of cataracts.", ko: "초기 백내장 소견이 보입니다.", isTarget: true },
        {
          id: "op-s8",
          speaker: "doctor",
          en: "This is very common with age, and very treatable.",
          ko: "나이가 들면서 흔히 나타나고, 충분히 치료 가능합니다.",
          isTarget: true,
        },
        {
          id: "op-s9",
          speaker: "doctor",
          en: "We'll want to monitor this with a follow-up in three months.",
          ko: "3개월 후에 재검진하며 지켜보겠습니다.",
          isTarget: true,
        },
        {
          id: "op-s10",
          speaker: "doctor",
          en: "If it progresses, cataract surgery has a very high success rate.",
          ko: "진행되면, 백내장 수술은 성공률이 매우 높습니다.",
          isTarget: true,
        },
      ],
    },
  },
  {
    id: "anesthesiology",
    nameKo: "마취통증의학과",
    nameEn: "Anesthesiology & Pain Medicine",
    blurb: "마취 전 문진부터 신경차단술 설명까지",
    stages: [
      {
        stage: "history",
        phrases: [
          {
            id: "an-h1",
            en: "Have you had anesthesia before? Did you have any reactions?",
            ko: "예전에 마취를 받아보신 적 있으세요? 부작용은 없으셨나요?",
          },
          {
            id: "an-h2",
            en: "Do you have any allergies to medications, especially painkillers?",
            ko: "약물 알레르기, 특히 진통제 알레르기가 있으신가요?",
          },
          { id: "an-h3", en: "How would you rate your pain on a scale of one to ten?", ko: "1부터 10까지 중 통증이 어느 정도인가요?" },
          { id: "an-h4", en: "Does the pain radiate anywhere else?", ko: "통증이 다른 곳으로 퍼지나요?" },
          { id: "an-h5", en: "Have you tried any treatments for the pain so far?", ko: "지금까지 통증 치료를 시도해보신 게 있나요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "an-e1", en: "I'm going to check where exactly the pain is coming from.", ko: "통증이 정확히 어디서 오는지 확인해볼게요." },
          { id: "an-e2", en: "Let me know if this movement causes any pain.", ko: "이 동작에서 통증이 있으면 말씀해주세요." },
          { id: "an-e3", en: "We'll monitor your vitals closely during the procedure.", ko: "시술 중 활력징후를 계속 모니터링하겠습니다." },
          { id: "an-e4", en: "I'm going to numb the area before we begin.", ko: "시작 전에 그 부위를 마취해드릴게요." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          {
            id: "an-d1",
            en: "This looks like chronic lower back pain from nerve compression.",
            ko: "신경 압박으로 인한 만성 요통으로 보입니다.",
          },
          { id: "an-d2", en: "A nerve block could really help with this kind of pain.", ko: "이런 종류의 통증에는 신경차단술이 효과적일 수 있습니다." },
          {
            id: "an-d3",
            en: "The good news is this type of pain usually responds well to treatment.",
            ko: "다행히 이런 유형의 통증은 치료에 잘 반응하는 편입니다.",
          },
          { id: "an-d4", en: "We'll use general anesthesia for this procedure.", ko: "이 시술에는 전신마취를 사용하겠습니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "an-p1", en: "We'll start with a nerve block injection today.", ko: "오늘은 신경차단 주사부터 시작하겠습니다." },
          {
            id: "an-p2",
            en: "You'll be asleep for the entire procedure and won't feel anything.",
            ko: "시술 내내 잠들어 계셔서 아무것도 느끼지 않으실 거예요.",
          },
          { id: "an-p3", en: "The effects of the block usually last a few weeks.", ko: "신경차단 효과는 보통 몇 주간 지속됩니다." },
          { id: "an-p4", en: "We'll schedule a follow-up to see how the pain is responding.", ko: "통증 반응을 보기 위해 재진 예약을 잡을게요." },
        ],
      },
      {
        stage: "consent",
        phrases: [
          {
            id: "an-c1",
            en: "As with any injection, there's a small risk of infection or bleeding.",
            ko: "모든 주사가 그렇듯 감염이나 출혈의 위험이 조금 있습니다.",
          },
          {
            id: "an-c2",
            en: "You may feel numbness in the area for a few hours afterward.",
            ko: "시술 후 몇 시간 동안 그 부위에 감각이 없을 수 있습니다.",
          },
          { id: "an-c3", en: "Please sign here to consent to the anesthesia and procedure.", ko: "마취 및 시술 동의서에 서명해주세요." },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "만성 요통으로 신경차단술을 받으러 온 환자",
      description: "통증 문진부터 신경차단술 동의까지 진료를 완주해보세요.",
      turns: [
        {
          id: "an-s1",
          speaker: "doctor",
          en: "Hello, I understand you're here for your back pain. How would you rate it on a scale of one to ten?",
          ko: "안녕하세요, 요통 때문에 오셨다고 들었어요. 1부터 10까지 중 통증이 어느 정도인가요?",
          isTarget: true,
        },
        { id: "an-s2", speaker: "patient", en: "It's about an eight most days.", ko: "대부분 8 정도예요.", isTarget: false },
        {
          id: "an-s3",
          speaker: "doctor",
          en: "Have you tried any treatments for the pain so far?",
          ko: "지금까지 통증 치료를 시도해보신 게 있나요?",
          isTarget: true,
        },
        { id: "an-s4", speaker: "patient", en: "Just over-the-counter painkillers, but they don't help much.", ko: "일반 진통제만 먹었는데 별 효과가 없어요.", isTarget: false },
        {
          id: "an-s5",
          speaker: "doctor",
          en: "This looks like chronic lower back pain from nerve compression.",
          ko: "신경 압박으로 인한 만성 요통으로 보입니다.",
          isTarget: true,
        },
        {
          id: "an-s6",
          speaker: "doctor",
          en: "A nerve block could really help with this kind of pain.",
          ko: "이런 종류의 통증에는 신경차단술이 효과적일 수 있습니다.",
          isTarget: true,
        },
        {
          id: "an-s7",
          speaker: "doctor",
          en: "We'll start with a nerve block injection today. I'm going to numb the area first.",
          ko: "오늘은 신경차단 주사부터 시작하겠습니다. 먼저 그 부위를 마취해드릴게요.",
          isTarget: true,
        },
        {
          id: "an-s8",
          speaker: "doctor",
          en: "As with any injection, there's a small risk of infection or bleeding.",
          ko: "모든 주사가 그렇듯 감염이나 출혈의 위험이 조금 있습니다.",
          isTarget: true,
        },
        {
          id: "an-s9",
          speaker: "doctor",
          en: "The effects usually last a few weeks, and we'll follow up to see how you're doing.",
          ko: "효과는 보통 몇 주간 지속되고, 경과를 보기 위해 재진을 잡겠습니다.",
          isTarget: true,
        },
        { id: "an-s10", speaker: "patient", en: "That sounds good, thank you.", ko: "좋네요, 감사합니다.", isTarget: false },
        { id: "an-s11", speaker: "doctor", en: "You're welcome. Let's get started.", ko: "네, 시작하겠습니다.", isTarget: true },
      ],
    },
  },
  {
    id: "rehabilitation",
    nameKo: "재활의학과",
    nameEn: "Rehabilitation Medicine",
    blurb: "기능 문진부터 재활 프로그램 설명까지",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "rh-h1", en: "What activities are difficult for you right now?", ko: "지금 어떤 활동이 어려우신가요?" },
          { id: "rh-h2", en: "When did you have your stroke or injury?", ko: "뇌졸중이나 부상은 언제 있으셨나요?" },
          { id: "rh-h3", en: "Are you able to walk without assistance?", ko: "도움 없이 걸으실 수 있나요?" },
          { id: "rh-h4", en: "How is your strength on the affected side?", ko: "불편한 쪽의 근력은 어떠신가요?" },
          { id: "rh-h5", en: "What are your goals for rehabilitation?", ko: "재활을 통해 이루고 싶은 목표가 있으신가요?" },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "rh-e1", en: "Let's test the strength and range of motion in your shoulder.", ko: "어깨의 근력과 가동 범위를 확인해볼게요." },
          { id: "rh-e2", en: "Try to lift your arm as high as you comfortably can.", ko: "편한 만큼 팔을 최대한 들어보세요." },
          { id: "rh-e3", en: "I'm going to check your balance while standing.", ko: "서 있는 상태에서 균형 감각을 확인해볼게요." },
          { id: "rh-e4", en: "Can you walk a few steps for me?", ko: "몇 걸음 걸어보시겠어요?" },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          { id: "rh-d1", en: "Your muscle strength has improved noticeably since last time.", ko: "지난번보다 근력이 눈에 띄게 좋아지셨네요." },
          {
            id: "rh-d2",
            en: "You still have some weakness on your left side, which is expected at this stage.",
            ko: "왼쪽에 아직 약간의 근력 저하가 있는데, 이 단계에서는 예상되는 부분입니다.",
          },
          {
            id: "rh-d3",
            en: "Your range of motion is limited due to the stiffness in the joint.",
            ko: "관절 강직 때문에 가동 범위가 제한되어 있습니다.",
          },
          { id: "rh-d4", en: "Overall, you're progressing well with your recovery.", ko: "전반적으로 회복이 잘 진행되고 있습니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "rh-p1", en: "We'll start a structured physical therapy program, three times a week.", ko: "주 3회 체계적인 물리치료 프로그램을 시작하겠습니다." },
          { id: "rh-p2", en: "I'll also refer you to occupational therapy for daily activities.", ko: "일상 활동을 위해 작업치료도 함께 의뢰하겠습니다." },
          { id: "rh-p3", en: "Try these exercises at home every day, even on your own.", ko: "집에서도 매일 이 운동을 스스로 해보세요." },
          { id: "rh-p4", en: "We'll reassess your progress in four weeks.", ko: "4주 후에 경과를 다시 평가하겠습니다." },
        ],
      },
      {
        stage: "consent",
        phrases: [
          { id: "rh-c1", en: "Some soreness after therapy sessions is normal and expected.", ko: "치료 후 근육통은 정상적이고 예상되는 증상입니다." },
          { id: "rh-c2", en: "Progress can be slow, so please be patient with the process.", ko: "회복 속도는 느릴 수 있으니 인내심을 가져주세요." },
          {
            id: "rh-c3",
            en: "Please sign here to confirm your consent to begin the therapy program.",
            ko: "치료 프로그램 시작 동의서에 서명해주세요.",
          },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "뇌졸중 이후 재활 중인 환자",
      description: "기능 평가 문진부터 재활 프로그램 안내까지 진료를 완주해보세요.",
      turns: [
        {
          id: "rh-s1",
          speaker: "doctor",
          en: "Hello, good to see you again. What activities are difficult for you right now?",
          ko: "안녕하세요, 다시 뵙게 되어 반갑습니다. 지금 어떤 활동이 어려우신가요?",
          isTarget: true,
        },
        { id: "rh-s2", speaker: "patient", en: "Walking without help, and using my left hand.", ko: "도움 없이 걷는 거랑 왼손 쓰는 게 어려워요.", isTarget: false },
        { id: "rh-s3", speaker: "doctor", en: "Are you able to walk without assistance?", ko: "도움 없이 걸으실 수 있나요?", isTarget: true },
        { id: "rh-s4", speaker: "patient", en: "Only a few steps, and I need to hold onto something.", ko: "몇 걸음만요, 뭔가를 잡아야 해요.", isTarget: false },
        {
          id: "rh-s5",
          speaker: "doctor",
          en: "Let's test the strength and range of motion in your shoulder.",
          ko: "어깨의 근력과 가동 범위를 확인해볼게요.",
          isTarget: true,
        },
        { id: "rh-s6", speaker: "patient", en: "Okay, it feels a bit weak still.", ko: "네, 아직 좀 힘이 없는 것 같아요.", isTarget: false },
        {
          id: "rh-s7",
          speaker: "doctor",
          en: "Your muscle strength has improved noticeably since last time.",
          ko: "지난번보다 근력이 눈에 띄게 좋아지셨네요.",
          isTarget: true,
        },
        {
          id: "rh-s8",
          speaker: "doctor",
          en: "We'll start a structured physical therapy program, three times a week.",
          ko: "주 3회 체계적인 물리치료 프로그램을 시작하겠습니다.",
          isTarget: true,
        },
        {
          id: "rh-s9",
          speaker: "doctor",
          en: "Try these exercises at home every day, even on your own.",
          ko: "집에서도 매일 이 운동을 스스로 해보세요.",
          isTarget: true,
        },
        { id: "rh-s10", speaker: "doctor", en: "We'll reassess your progress in four weeks.", ko: "4주 후에 경과를 다시 평가하겠습니다.", isTarget: true },
      ],
    },
  },
  {
    id: "emergency",
    nameKo: "응급의학과",
    nameEn: "Emergency Medicine",
    blurb: "빠른 문진부터 응급 처치 설명까지",
    stages: [
      {
        stage: "history",
        phrases: [
          { id: "em-h1", en: "What happened, and when did it start?", ko: "무슨 일이 있으셨나요, 언제부터 시작됐나요?" },
          { id: "em-h2", en: "Are you having any trouble breathing?", ko: "숨쉬기 힘드신가요?" },
          { id: "em-h3", en: "Have you lost consciousness at any point?", ko: "의식을 잃으신 적이 있나요?" },
          {
            id: "em-h4",
            en: "Are you currently taking any medications or blood thinners?",
            ko: "지금 복용 중인 약이나 혈액응고 억제제가 있으신가요?",
          },
          {
            id: "em-h5",
            en: "On a scale of one to ten, how severe is the pain right now?",
            ko: "1부터 10까지 중 지금 통증이 어느 정도인가요?",
          },
        ],
      },
      {
        stage: "exam",
        phrases: [
          { id: "em-e1", en: "I'm going to check your vital signs right away.", ko: "지금 바로 활력징후를 확인하겠습니다." },
          { id: "em-e2", en: "Let's get you connected to the monitor.", ko: "모니터에 연결해드릴게요." },
          { id: "em-e3", en: "I need to examine you quickly — please try to stay still.", ko: "빠르게 진찰해볼게요, 최대한 가만히 계세요." },
          { id: "em-e4", en: "We're going to get an X-ray and some blood work right now.", ko: "지금 바로 X-ray와 혈액검사를 진행하겠습니다." },
        ],
      },
      {
        stage: "diagnosis",
        phrases: [
          { id: "em-d1", en: "Your vitals are stable, which is a good sign.", ko: "활력징후는 안정적이니 다행입니다." },
          {
            id: "em-d2",
            en: "This looks like it could be a heart attack, so we need to act quickly.",
            ko: "심근경색일 가능성이 있어 신속하게 조치가 필요합니다.",
          },
          { id: "em-d3", en: "The tests show this is not life-threatening.", ko: "검사 결과 생명에 지장 있는 상태는 아닙니다." },
          { id: "em-d4", en: "We need to admit you for further monitoring.", ko: "추가 관찰을 위해 입원이 필요합니다." },
        ],
      },
      {
        stage: "plan",
        phrases: [
          { id: "em-p1", en: "We're going to start an IV and give you fluids right now.", ko: "지금 바로 정맥주사를 놓고 수액을 투여하겠습니다." },
          { id: "em-p2", en: "We'll need to keep you here for observation for a few hours.", ko: "몇 시간 동안 경과 관찰을 위해 여기 계셔야 합니다." },
          { id: "em-p3", en: "I'm calling in a specialist to take a closer look.", ko: "전문의에게 연락해서 자세히 봐달라고 하겠습니다." },
          { id: "em-p4", en: "You should be able to go home once your results come back.", ko: "검사 결과가 나오면 귀가하실 수 있을 겁니다." },
        ],
      },
      {
        stage: "consent",
        phrases: [
          {
            id: "em-c1",
            en: "This is an emergency procedure, and we need to act quickly to help you.",
            ko: "응급 시술이라 신속하게 도와드려야 합니다.",
          },
          {
            id: "em-c2",
            en: "There are risks involved, but the risk of not treating this is greater.",
            ko: "위험이 따르지만, 치료하지 않을 때의 위험이 더 큽니다.",
          },
          { id: "em-c3", en: "Please sign here so we can proceed immediately.", ko: "즉시 진행할 수 있도록 여기 서명해주세요." },
        ],
      },
      { stage: "smalltalk", phrases: SMALLTALK_PHRASES },
    ],
    scenario: {
      title: "흉통으로 응급실에 온 환자",
      description: "긴박한 상황에서의 빠른 문진부터 응급 처치 설명까지 진료를 완주해보세요.",
      turns: [
        {
          id: "em-s1",
          speaker: "doctor",
          en: "Hi, I'm Dr. Kim. What happened, and when did it start?",
          ko: "안녕하세요, 김 선생입니다. 무슨 일이 있으셨나요, 언제부터 시작됐나요?",
          isTarget: true,
        },
        { id: "em-s2", speaker: "patient", en: "I have severe chest pain, it started about thirty minutes ago.", ko: "가슴이 심하게 아파요, 30분 전부터 시작됐어요.", isTarget: false },
        { id: "em-s3", speaker: "doctor", en: "Are you having any trouble breathing?", ko: "숨쉬기 힘드신가요?", isTarget: true },
        { id: "em-s4", speaker: "patient", en: "Yes, a little, and I feel dizzy.", ko: "네, 조금요, 어지럽기도 해요.", isTarget: false },
        { id: "em-s5", speaker: "doctor", en: "I'm going to check your vital signs right away.", ko: "지금 바로 활력징후를 확인하겠습니다.", isTarget: true },
        { id: "em-s6", speaker: "patient", en: "Okay, please hurry.", ko: "네, 서둘러주세요.", isTarget: false },
        {
          id: "em-s7",
          speaker: "doctor",
          en: "This looks like it could be a heart attack, so we need to act quickly.",
          ko: "심근경색일 가능성이 있어 신속하게 조치가 필요합니다.",
          isTarget: true,
        },
        {
          id: "em-s8",
          speaker: "doctor",
          en: "We're going to start an IV and get an EKG immediately.",
          ko: "지금 바로 정맥주사를 놓고 심전도 검사를 하겠습니다.",
          isTarget: true,
        },
        {
          id: "em-s9",
          speaker: "doctor",
          en: "I'm calling in a specialist to take a closer look.",
          ko: "전문의에게 연락해서 자세히 봐달라고 하겠습니다.",
          isTarget: true,
        },
        { id: "em-s10", speaker: "doctor", en: "Try to stay calm, we're taking good care of you.", ko: "진정하세요, 저희가 잘 돌봐드리겠습니다.", isTarget: true },
      ],
    },
  },
];

export function getSpecialty(id: string): Specialty | undefined {
  return SPECIALTIES.find((s) => s.id === id);
}
