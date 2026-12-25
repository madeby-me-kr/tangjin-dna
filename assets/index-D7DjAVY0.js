(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const o of l.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();const _=[{key:"impulse",label:"충동력",color:"#F04452"},{key:"delivery",label:"배달력",color:"#3182F6"},{key:"discount",label:"할인집착",color:"#FF8A00"},{key:"defense",label:"방어력",color:"#00B493"}],g={"midnight-ninja":{id:"midnight-ninja",code:"NJ92K4",name:"새벽 쿠팡 닌자",shortName:"쿠팡 닌자",badgeTag:"새벽결제형",accent:"#3182F6",softBg:"#EBF3FE",oneLiner:"밤 12시 넘으면 이성이 퇴근하고 로켓배송이 출근합니다.",detailDesc:"낮에는 멀쩡한 직장인·학생이지만 불 끄고 침대에 눕는 순간 손가락이 원클릭 결제까지 0.8초 컷을 찍습니다. 아침 문 앞 택배를 보고서야 어제의 나를 마주합니다.",baseStats:{impulse:92,delivery:66,discount:78,defense:22},bestMatch:"coupon-hunter",worstMatch:"mood-flexer",mission:"밤 11시 이후 쇼핑앱 알림 끄고 내일 아침에 다시 열어보기",traits:["#새벽2시결제","#문앞로켓배송","#내일나에게선물"]},"delivery-king":{id:"delivery-king",code:"DK88P2",name:"배달팁 계산왕",shortName:"배달 계산왕",badgeTag:"최소주문형",accent:"#00B493",softBg:"#E8F8F4",oneLiner:"배달팁 3,000원 아끼려고 사이드 메뉴 12,000원을 추가합니다.",detailDesc:"무료배달 최소주문 금액을 맞추는 암산 속도는 계산기보다 빠릅니다. 배달팁 1원도 아까워하지만 결국 치즈볼과 음료를 얹어 3만 원을 넘기는 모순의 달인입니다.",baseStats:{impulse:60,delivery:96,discount:88,defense:50},bestMatch:"cart-philosopher",worstMatch:"payday-magician",mission:"배달앱 켜기 전에 냉장고 문 먼저 딱 3초만 열어보기",traits:["#최소주문맞춤","#치즈볼자동추가","#야식프로"]},"sub-zombie":{id:"sub-zombie",code:"SZ74M9",name:"구독료 좀비",shortName:"구독 좀비",badgeTag:"자동결제형",accent:"#6B5CE7",softBg:"#F1EEFE",oneLiner:"무료체험 3일 쓰고 1년째 매달 자동결제로 영혼을 바칩니다.",detailDesc:'OTT·음악·클라우드·멤버십까지 한 번 구독하면 해지 버튼을 찾지 못합니다. 결제 문자를 볼 때마다 "다음 달엔 꼭 끊어야지"를 12개월째 외치고 있습니다.',baseStats:{impulse:64,delivery:72,discount:44,defense:28},bestMatch:"frugal-sage",worstMatch:"midnight-ninja",mission:"이번 달 한 번도 안 켠 구독 앱 딱 1개 지금 바로 해지하기",traits:["#무료체험함정","#해지내일할게","#자동결제러"]},"frugal-sage":{id:"frugal-sage",code:"FS96T1",name:"짠테크 현자",shortName:"짠테크 현자",badgeTag:"철벽방어형",accent:"#00B493",softBg:"#E8F8F4",oneLiner:"장바구니에서 2주 묵히면 90%는 안 사도 된다는 진리를 깨달았습니다.",detailDesc:"충동구매 유혹이 몰려와도 냉정하게 예산을 먼저 떠올립니다. 주변 친구들이 지름신에 흔들릴 때 팩트 한 방으로 카드를 막아주는 지갑 수호자입니다.",baseStats:{impulse:18,delivery:28,discount:74,defense:96},bestMatch:"sub-zombie",worstMatch:"mood-flexer",mission:"오늘 참아낸 소소한 지출만큼 나에게 작은 칭찬 한마디 남기기",traits:["#지갑철벽수비","#예산완벽통제","#소비해탈"]},"mood-flexer":{id:"mood-flexer",code:"MF95R7",name:"기분파 플렉서",shortName:"기분 플렉서",badgeTag:"감정결제형",accent:"#F04452",softBg:"#FFECEE",oneLiner:"기분 좋으면 기념으로, 기분 나쁘면 위로로 카드를 긁습니다.",detailDesc:'오늘 하루 고생한 나에게 보상을 주는 데 망설임이 없습니다. 지인들과 함께 있으면 "오늘은 내가 쏜다"를 외치며 분위기를 살리는 대신 다음 달 명세서에 놀랍니다.',baseStats:{impulse:95,delivery:82,discount:30,defense:18},bestMatch:"frugal-sage",worstMatch:"payday-magician",mission:'3만 원 넘는 결제 전 "내일 아침에도 사고 싶을까?" 10초 멈추기',traits:["#오늘의행복","#시발비용장인","#분위기메이커"]},"cart-philosopher":{id:"cart-philosopher",code:"CP76W3",name:"장바구니 철학가",shortName:"장바구니 철학가",badgeTag:"숙성고민형",accent:"#3182F6",softBg:"#EBF3FE",oneLiner:"담고 빼고 리뷰 200개 읽다 지쳐서 결국 품절될 때 후회합니다.",detailDesc:"별점 1점 후기부터 실제 착용샷까지 논문 쓰듯 분석한 뒤에야 결제 버튼을 누릅니다. 덕분에 헛돈은 덜 쓰지만 가끔 장바구니 관리에 반나절을 씁니다.",baseStats:{impulse:42,delivery:54,discount:82,defense:76},bestMatch:"delivery-king",worstMatch:"midnight-ninja",mission:"장바구니에 쌓인 목록 중 진짜 필요한 1개만 남기고 비워보기",traits:["#리뷰200개정독","#별점1점필독","#결국품절엔딩"]},"coupon-hunter":{id:"coupon-hunter",code:"CH98Q5",name:"할인쿠폰 사냥꾼",shortName:"쿠폰 사냥꾼",badgeTag:"세일집착형",accent:"#FF8A00",softBg:"#FFF4E5",oneLiner:"50% 세일이면 안 사면 손해라고 믿지만 원래 살 생각 없던 물건입니다.",detailDesc:"타임딜·카드할인·적립금 중복 조합을 예술의 경지로 끌어올립니다. 정가로 사는 건 자존심이 허락하지 않지만, 쿠폰 마감 알림에 약해 계획에 없던 물건도 데려옵니다.",baseStats:{impulse:74,delivery:68,discount:98,defense:62},bestMatch:"midnight-ninja",worstMatch:"cart-philosopher",mission:'쿠폰 마감 알림이 떠도 "원래 필요했나?" 딱 한 번만 되묻기',traits:["#중복할인마스터","#타임딜알람","#정가거부"]},"payday-magician":{id:"payday-magician",code:"PM88V6",name:"월급 증발 마술사",shortName:"월급 마술사",badgeTag:"초고속증발형",accent:"#F04452",softBg:"#FFECEE",oneLiner:"월급날 3일 만에 잔고를 사라지게 하는 생활 밀착형 일루셔니스트입니다.",detailDesc:"분명 사치한 기억은 없는데 커피·택시·배달·편의점이 합심해 월급을 스쳐 지나가게 만듭니다. 카드값 빠져나간 다음 날마다 통장 잔고를 보며 마술을 목격합니다.",baseStats:{impulse:88,delivery:86,discount:48,defense:14},bestMatch:"frugal-sage",worstMatch:"mood-flexer",mission:"오늘 하루 카드 결제 전 남은 예산을 머릿속으로 한 번 떠올리기",traits:["#월급스쳐지나감","#소확행누적","#잔고일루전"]}},E=Object.values(g),D=[{id:"q1",step:1,category:"월급날 루틴",prompt:`월급 들어온 첫날 저녁,
제일 먼저 하는 행동은?`,options:[{id:"q1-a",label:"장바구니 위시템 일괄 결제",sub:"기다렸던 나에게 바로 선물부터 쏜다",weights:{"payday-magician":3,"mood-flexer":2,"midnight-ninja":1},statDelta:{impulse:10,defense:-8}},{id:"q1-b",label:"배달앱 켜서 오늘 밤 치킨·야식 보상",sub:"월급날 저녁엔 주방 파업이 국룰이지",weights:{"delivery-king":3,"payday-magician":1},statDelta:{delivery:12,impulse:4}},{id:"q1-c",label:"고정비·생활비 예산부터 차분히 정리",sub:"쓸 돈과 남길 돈 구분해야 마음이 편하다",weights:{"frugal-sage":3,"cart-philosopher":2},statDelta:{defense:12,impulse:-10}},{id:"q1-d",label:"월초 할인쿠폰·타임딜 혜택부터 싹 훑기",sub:"놓치는 쿠폰이 없어야 진짜 승리자",weights:{"coupon-hunter":3,"midnight-ninja":1},statDelta:{discount:12,impulse:4}}]},{id:"q2",step:2,category:"야식 딜레마",prompt:`밤 11시 배달앱 켤 때
배달팁 4,000원이 떴다면?`,options:[{id:"q2-a",label:"최소주문 채워서 무료배달 맞추기",sub:"배달팁 아끼려고 사이드 메뉴 1만 원 추가",weights:{"delivery-king":4,"coupon-hunter":2},statDelta:{delivery:12,discount:8}},{id:"q2-b",label:"배고프면 장사 없다, 4,000원 즉시 결제",sub:"지금 당장 먹는 행복이 배달팁보다 크다",weights:{"mood-flexer":3,"payday-magician":2},statDelta:{impulse:10,delivery:8,defense:-6}},{id:"q2-c",label:"조용히 앱 닫고 냉장고 라면·계란 꺼내기",sub:"4,000원이면 라면 한 멀티팩 가격이다",weights:{"frugal-sage":4,"cart-philosopher":1},statDelta:{defense:12,delivery:-10}},{id:"q2-d",label:"배달 대신 새벽배송 간식 대량 담기",sub:"어차피 내일 아침에 문 앞에 와있으니까",weights:{"midnight-ninja":4,"sub-zombie":1},statDelta:{impulse:8,discount:6}}]},{id:"q3",step:3,category:"장바구니 심리",prompt:`장바구니에 3일째 담아둔
5만 원짜리 물건, 내 선택은?`,options:[{id:"q3-a",label:"새벽 감성에 취해 결국 원클릭 결제",sub:"3일이나 생각났으면 이건 운명이다",weights:{"midnight-ninja":4,"payday-magician":1},statDelta:{impulse:12,defense:-8}},{id:"q3-b",label:"별점 1점 리뷰까지 정독하며 3일 더 숙성",sub:"단점 5개 이상 찾아내면 안 살 수 있다",weights:{"cart-philosopher":4,"frugal-sage":2},statDelta:{defense:10,impulse:-8}},{id:"q3-c",label:"최저가·카드할인·적립금 다 조합해 사냥",sub:"1,000원이라도 더 싸게 사야 직성이 풀린다",weights:{"coupon-hunter":4,"delivery-king":1},statDelta:{discount:12,defense:4}},{id:"q3-d",label:"고민할 시간에 일단 써보고 판단",sub:"시간이 곧 돈, 일단 지르고 본다",weights:{"mood-flexer":3,"sub-zombie":2},statDelta:{impulse:10,defense:-6}}]},{id:"q4",step:4,category:"퇴근 후 유혹",prompt:`친구가 "오늘 퇴근하고
오마카세 갈래?"라고 한다면?`,options:[{id:"q4-a",label:'"당장 가자!" 오늘의 행복이 최우선',sub:"기분 좋은 날엔 가격표 잠시 덮어둔다",weights:{"mood-flexer":4,"payday-magician":2},statDelta:{impulse:12,defense:-8}},{id:"q4-b",label:'"그 가격이면 국밥이 몇 그릇..." 가성비 제안',sub:"맛있고 부담 없는 동네 찐맛집으로 유도",weights:{"frugal-sage":3,"cart-philosopher":3},statDelta:{defense:12,impulse:-8}},{id:"q4-c",label:'"잠깐, 할인 예약 앱·런치 특가부터 볼게!"',sub:"같은 오마카세도 혜택 챙겨야 두 배 맛있다",weights:{"coupon-hunter":3,"delivery-king":2},statDelta:{discount:10,defense:4}},{id:"q4-d",label:'"이번 달 끝났네" 웃으면서 2차까지 풀코스',sub:"말은 걱정해도 이미 식당 앞으로 가는 중",weights:{"payday-magician":4,"sub-zombie":1},statDelta:{impulse:8,delivery:6,defense:-8}}]},{id:"q5",step:5,category:"구독 알림",prompt:`구독 서비스 결제 문자가
날아왔을 때 내 반응은?`,options:[{id:"q5-a",label:'"어? 나 아직 쓰고 있었네... 다음 달엔 꼭 해지"',sub:"이미 6개월째 같은 다짐을 반복하는 중",weights:{"sub-zombie":5,"payday-magician":1},statDelta:{defense:-10,impulse:4}},{id:"q5-b",label:'"결제일 하루 전 알람 맞춰뒀지" 깔끔 해지',sub:"안 쓰는 자동결제는 1원도 허용 못 한다",weights:{"frugal-sage":3,"cart-philosopher":3},statDelta:{defense:12,impulse:-6}},{id:"q5-c",label:'"무료배송·할인 혜택 뽑아먹으니 오히려 이득!"',sub:"본전 이상 챙기는 멤버십 활용 만렙",weights:{"midnight-ninja":2,"delivery-king":2,"coupon-hunter":2},statDelta:{discount:10,delivery:6}},{id:"q5-d",label:'"어차피 만 원대잖아" 알림 바로 스와이프',sub:"소액 결제 문자는 기억에서 자동 삭제",weights:{"payday-magician":3,"sub-zombie":3,"mood-flexer":1},statDelta:{impulse:8,defense:-10}}]}];function I(e,n=44){const t=g[e],s=t.accent;switch(e){case"midnight-ninja":return`<svg width="${n}" height="${n}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect width="48" height="48" rx="14" fill="${t.softBg}"/>
        <path d="M31.5 14.5C25.5 15 21 20 21.5 26C22 30.8 25.6 34.4 30.2 35C23.6 36.2 17 31.4 16.2 24.6C15.4 17.8 20.5 12 27.3 12C28.9 12 30.3 12.9 31.5 14.5Z" fill="${s}"/>
        <path d="M33 16L34.4 19.6L38 21L34.4 22.4L33 26L31.6 22.4L28 21L31.6 19.6L33 16Z" fill="#00B493"/>
      </svg>`;case"delivery-king":return`<svg width="${n}" height="${n}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect width="48" height="48" rx="14" fill="${t.softBg}"/>
        <rect x="12" y="16" width="24" height="16" rx="4" fill="${s}"/>
        <path d="M18 16V13.5C18 12.1 19.1 11 20.5 11H27.5C28.9 11 30 12.1 30 13.5V16" stroke="${s}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="19" cy="35" r="3" fill="#191F28"/>
        <circle cx="29" cy="35" r="3" fill="#191F28"/>
        <path d="M19 24H29" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`;case"sub-zombie":return`<svg width="${n}" height="${n}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect width="48" height="48" rx="14" fill="${t.softBg}"/>
        <path d="M33 20C31.5 15.8 27.5 13 23 13C17.5 13 13 17.5 13 23" stroke="${s}" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M15 28C16.5 32.2 20.5 35 25 35C30.5 35 35 30.5 35 25" stroke="${s}" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M30 20H34.5V15.5" stroke="${s}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M18 28H13.5V32.5" stroke="${s}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="24" cy="24" r="3.2" fill="#F04452"/>
      </svg>`;case"frugal-sage":return`<svg width="${n}" height="${n}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect width="48" height="48" rx="14" fill="${t.softBg}"/>
        <path d="M24 11L35 15.5V23.5C35 30.2 30.4 35.4 24 37.5C17.6 35.4 13 30.2 13 23.5V15.5L24 11Z" fill="${s}"/>
        <path d="M19.5 24.2L22.6 27.3L28.8 21.1" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;case"mood-flexer":return`<svg width="${n}" height="${n}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect width="48" height="48" rx="14" fill="${t.softBg}"/>
        <path d="M24 11L27.5 19.5L36.5 20.5L29.7 26.5L31.7 35.5L24 30.8L16.3 35.5L18.3 26.5L11.5 20.5L20.5 19.5L24 11Z" fill="${s}"/>
      </svg>`;case"cart-philosopher":return`<svg width="${n}" height="${n}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect width="48" height="48" rx="14" fill="${t.softBg}"/>
        <path d="M12 15H16.5L19.5 28.5H32.5L35 19H18" stroke="${s}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="21" cy="34" r="2.6" fill="${s}"/>
        <circle cx="31" cy="34" r="2.6" fill="${s}"/>
        <circle cx="29" cy="14" r="2" fill="#00B493"/>
      </svg>`;case"coupon-hunter":return`<svg width="${n}" height="${n}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect width="48" height="48" rx="14" fill="${t.softBg}"/>
        <path d="M12 18C12 16.3 13.3 15 15 15H33C34.7 15 36 16.3 36 18V21.5C34.3 21.5 33 22.8 33 24.5C33 26.2 34.3 27.5 36 27.5V31C36 32.7 34.7 34 33 34H15C13.3 34 12 32.7 12 31V27.5C13.7 27.5 15 26.2 15 24.5C15 22.8 13.7 21.5 12 21.5V18Z" fill="${s}"/>
        <path d="M21 28L27 21" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="20.5" cy="21.5" r="1.7" fill="#FFFFFF"/>
        <circle cx="27.5" cy="27.5" r="1.7" fill="#FFFFFF"/>
      </svg>`;case"payday-magician":return`<svg width="${n}" height="${n}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect width="48" height="48" rx="14" fill="${t.softBg}"/>
        <path d="M15 33L29 19" stroke="${s}" stroke-width="4" stroke-linecap="round"/>
        <path d="M30 12L31.4 15.6L35 17L31.4 18.4L30 22L28.6 18.4L25 17L28.6 15.6L30 12Z" fill="#FF8A00"/>
        <circle cx="34.5" cy="26.5" r="2.2" fill="${s}"/>
        <circle cx="20.5" cy="15.5" r="2" fill="#3182F6"/>
      </svg>`}}function $(e,n){return e<n?`${e}|${n}`:`${n}|${e}`}const K={[$("midnight-ninja","coupon-hunter")]:{score:96,badge:"새벽 특가 콤비",tone:"blue",headline:"밤 12시 타임딜을 합작하는 최강 쇼핑 듀오!",comment:'한 명이 새벽 특가 링크를 던지면 다른 한 명이 3초 만에 중복 쿠폰을 찾아냅니다. 서로 "이건 안 사면 손해"라며 완벽한 명분을 만들어 주는 찰떡 궁합이에요.',sharedMission:"밤 11시 이후 서로에게 쇼핑 링크 보내기 24시간 금지"},[$("midnight-ninja","mood-flexer")]:{score:92,badge:"환장의 탕진 듀오",tone:"coral",headline:"같이 있으면 카드값 2배! 브레이크 없는 질주",comment:"기분파 플렉서가 불을 지피면 새벽 쿠팡 닌자가 로켓배송으로 기름을 붓습니다. 둘이 놀면 텐션은 200%지만 다음 달 카드 명세서 앞에서 함께 눈물을 훔칩니다.",sharedMission:"만나기 전에 오늘 쓸 최대 금액 딱 정해놓고 출발하기"},[$("delivery-king","cart-philosopher")]:{score:95,badge:"완벽한 가성비 콤비",tone:"mint",headline:"배달팁 0원 + 리뷰 평점 4.9만 고르는 천생연분!",comment:"배달팁 계산왕이 최적의 주문 조합을 짜면 장바구니 철학가가 숨은 찐맛집 리뷰를 검증합니다. 실패 없는 가성비 식사와 알뜰 소비를 함께 완성해요.",sharedMission:"다음 약속엔 배달 대신 동네 리뷰 1등 가성비 맛집 함께 가기"},[$("delivery-king","payday-magician")]:{score:46,badge:"야식 증발 주의보",tone:"coral",headline:"배달앱 켜는 순간 둘의 월급이 동시에 증발합니다",comment:'한 명이 최소주문 금액을 맞추자고 사이드를 추가하면 다른 한 명이 "2차 디저트도 시키자"며 판을 키웁니다. 야식 만족도는 최고지만 잔고는 3일 만에 바닥나요.',sharedMission:"둘이 야식 시킬 땐 메뉴 총 2개 이내로 제한하기"},[$("sub-zombie","frugal-sage")]:{score:94,badge:"지갑 구조대 케미",tone:"mint",headline:"새는 구독료를 싹 막아주는 천생연분 지갑 구원자!",comment:"짠테크 현자가 구독료 좀비의 스마트폰을 5분만 들여다보면 매달 3만 원이 살아납니다. 한 명은 챙겨주고 한 명은 고마워하는 최고의 상호보완 조합이에요.",sharedMission:"함께 커피 마시면서 안 쓰는 자동결제 1개씩 바로 정리하기"},[$("frugal-sage","mood-flexer")]:{score:88,badge:"액셀과 브레이크",tone:"blue",headline:"한 명이 긁으려 하면 한 명이 0.5초 만에 말리는 밸런스!",comment:"기분파 플렉서의 과감한 소비에 짠테크 현자가 현실 브레이크를 걸어 줍니다. 가끔 영수증 앞에서 티격태격하지만 결국 서로의 삶의 균형을 맞춰 주는 귀한 사이예요.",sharedMission:"플렉서가 제안한 코스에 현자가 가성비 대안 1개 섞기"},[$("mood-flexer","payday-magician")]:{score:38,badge:"카드값 폭발 경보",tone:"coral",headline:"같이 있으면 카드값 2배! 말리는 사람이 0명입니다",comment:'둘이 만나면 1차 오마카세, 2차 분위기 바, 3차 택시 귀가까지 논스톱으로 달립니다. 서로 "오늘만 살자"를 외쳐서 즐겁지만 월말엔 둘 다 라면 동지가 됩니다.',sharedMission:"둘이 만날 땐 현금이나 체크카드에 하루 예산만 담아 나오기"},[$("cart-philosopher","coupon-hunter")]:{score:54,badge:"고민하다 품절각",tone:"blue",headline:"쿠폰 찾고 리뷰 읽다 보면 결국 타임딜이 끝납니다",comment:"쿠폰 사냥꾼은 마감 임박을 외치며 재촉하고, 장바구니 철학가는 별점 1점 후기를 더 읽어야 한다고 버팁니다. 덕분에 돈은 아끼지만 결정까지 3시간이 걸려요.",sharedMission:"메뉴나 물건 고를 때 10분 타이머 맞추고 결정하기"},[$("midnight-ninja","sub-zombie")]:{score:48,badge:"자동결제 공범",tone:"coral",headline:"멤버십 무료배송 혜택에 묶여 빠져나오지 못하는 사이",comment:'새벽배송과 각종 구독 서비스가 만나 매달 고정 지출이 조용히 불어납니다. 서로 "이건 생활 필수품이야"라며 합리화하는 데 천재적인 재능을 발휘해요.',sharedMission:"둘이 쓰는 멤버십 중 겹치는 혜택 1개 찾아 공유하기"},[$("frugal-sage","payday-magician")]:{score:91,badge:"통장 심폐소생팀",tone:"mint",headline:"사라질 월급을 현자가 기적처럼 붙잡아 줍니다!",comment:'월급 증발 마술사가 결제 버튼을 누르기 직전, 짠테크 현자가 "그거 진짜 필요해?" 한마디로 마술을 풀어 버립니다. 옆에 두면 연말 통장 앞자리가 달라지는 귀인이에요.',sharedMission:"현자에게 오늘 살 물건 1개 승인받고 결제해 보기"},[$("midnight-ninja","cart-philosopher")]:{score:58,badge:"속도 차이 극과 극",tone:"blue",headline:"0.8초 원클릭 vs 3일 숙성, 소비 리듬이 정반대!",comment:"쿠팡 닌자가 이미 배송을 받아 뜯고 있을 때 장바구니 철학가는 아직 비교표를 만드는 중입니다. 서로 다른 페이스를 이해하면 오히려 최고의 조언자가 될 수 있어요.",sharedMission:"급한 지름 전 철학가 친구에게 링크 보내고 5분 심사받기"}};function z(e){if(!e)return null;const n=e.trim().toLowerCase();if(!n)return null;if(n in g)return n;const t=n.replace(/[^a-z0-9]/g,"").toUpperCase(),s=E.find(l=>l.code.replace(/[^A-Z0-9]/g,"")===t);if(s)return s.id;const a=E.find(l=>l.name.replace(/\s+/g,"")===e.trim().replace(/\s+/g,"")||l.shortName.replace(/\s+/g,"")===e.trim().replace(/\s+/g,""));return a?a.id:null}function O(e,n){const t=g[e],s=g[n];if(e===n){const r=t.baseStats.defense>=70;return{meId:e,partnerId:n,score:r?97:90,badge:r?"도플갱어 철벽팀":"거울 속 공범",tone:r?"mint":"coral",headline:r?"말 안 해도 통하는 완벽한 알뜰 소비 쌍둥이!":"똑같은 탕진 DNA! 서로 합리화해 주다 카드값 2배!",comment:r?`${t.name} 둘이 만나면 불필요한 지출은 0원! 가성비와 만족도를 동시에 챙기는 역대급 평화로운 소비 궁합입니다.`:`둘 다 ${t.name}라 눈빛만 봐도 "사도 돼!"가 나옵니다. 공감대는 100점이지만 통장 잔고는 서로 책임지지 못해요.`,sharedMission:r?"둘이 아낀 금액으로 가성비 좋은 디저트 하나 나눠 먹기":'서로의 충동결제에 "잠깐만!" 외쳐주는 1일 브레이크 역할 맡기'}}const a=$(e,n),l=K[a];if(l)return{meId:e,partnerId:n,...l};const o=(t.baseStats.impulse+s.baseStats.impulse)/2,p=(t.baseStats.defense+s.baseStats.defense)/2,c=(t.baseStats.discount+s.baseStats.discount)/2,u=Math.abs(t.baseStats.defense-s.baseStats.defense);if(o>=72){const r=Math.min(93,Math.round(76+(o-72)*.6));return{meId:e,partnerId:n,score:r,badge:"텐션 폭발 탕진팀",tone:"coral",headline:"같이 있으면 카드값 2배! 지름 시너지가 멈추지 않아요",comment:`${t.shortName}와 ${s.shortName}가 만나면 "이 정도면 합리적 소비지"라는 말이 자동으로 나옵니다. 함께 노는 재미는 최상이지만 예산 상한선을 정해두는 게 안전해요.`,sharedMission:"약속 날 결제 알림 올 때마다 서로에게 금액 공유하기"}}if(u>=45){const r=Math.min(92,Math.round(78+u*.2));return{meId:e,partnerId:n,score:r,badge:"완벽한 보완 케미",tone:"mint",headline:"한 명은 즐거움을, 한 명은 지갑을 지켜주는 꿀조합!",comment:`${t.shortName}와 ${s.shortName}는 소비 성향이 달라서 오히려 균형이 맞습니다. 지름신과 이성이 적절히 섞여 후회 없는 소비를 만들어 내요.`,sharedMission:"오늘 소비 중 가장 잘 쓴 1건과 아낀 1건 서로 칭찬하기"}}if(c>=72){const r=Math.min(94,Math.round(80+(c-72)*.5));return{meId:e,partnerId:n,score:r,badge:"혜택 사냥 콤비",tone:"blue",headline:"할인·적립·배달팁 계산까지 빈틈없는 실속 파트너!",comment:`${t.shortName}와 ${s.shortName}가 힘을 합치면 정가 결제는 절대 없습니다. 같은 돈으로도 남들보다 두 배 알차게 즐기는 실속파 케미예요.`,sharedMission:"함께 찾은 할인 혜택으로 아낀 금액만큼 저축 챌린지 하기"}}const f=Math.max(62,Math.min(89,Math.round(68+p*.25)));return{meId:e,partnerId:n,score:f,badge:"무난한 소비 메이트",tone:"blue",headline:"서로 부담 없이 맞춰가는 편안한 소비 리듬!",comment:`${t.shortName}와 ${s.shortName}는 큰 충돌 없이 무난하게 어울리는 조합입니다. 가끔 서로의 소비 포인트를 구경하며 신선한 자극을 주고받아요.`,sharedMission:"이번 주 각자 가장 만족스러웠던 1만 원 이하 소비 공유하기"}}const V="tangjin_dna_result_v1";function M(e){return Math.max(12,Math.min(99,Math.round(e)))}function J(e){const n={"midnight-ninja":0,"delivery-king":0,"sub-zombie":0,"frugal-sage":0,"mood-flexer":0,"cart-philosopher":0,"coupon-hunter":0,"payday-magician":0},t={impulse:0,delivery:0,discount:0,defense:0};D.forEach((c,u)=>{const f=e[u]??0,r=c.options[f]??c.options[0];for(const[d,m]of Object.entries(r.weights)){const w=d;n[w]+=m??0}t.impulse+=r.statDelta.impulse??0,t.delivery+=r.statDelta.delivery??0,t.discount+=r.statDelta.discount??0,t.defense+=r.statDelta.defense??0});let s=E[0].id,a=-1;const l=e.reduce((c,u,f)=>c+u*(f+3),0);E.forEach((c,u)=>{const f=n[c.id],r=(u+l)%E.length*.01;f+r>a&&(a=f+r,s=c.id)});const o=g[s].baseStats,p={impulse:M(o.impulse+t.impulse*.25),delivery:M(o.delivery+t.delivery*.25),discount:M(o.discount+t.discount*.25),defense:M(o.defense+t.defense*.25)};return{typeId:s,stats:p,answers:[...e],completedAt:new Date().toISOString()}}function X(){try{const e=window.localStorage.getItem(V);if(!e)return null;const n=JSON.parse(e);return!n.typeId||!(n.typeId in g)||!n.stats?null:{typeId:n.typeId,stats:{impulse:M(Number(n.stats.impulse)||50),delivery:M(Number(n.stats.delivery)||50),discount:M(Number(n.stats.discount)||50),defense:M(Number(n.stats.defense)||50)},answers:Array.isArray(n.answers)?n.answers:[0,0,0,0,0],completedAt:n.completedAt||new Date().toISOString()}}catch{return null}}function ee(e){try{window.localStorage.setItem(V,JSON.stringify(e))}catch{}}const v=1080,N=1350,h="-apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Pretendard', 'Malgun Gothic', 'Noto Sans KR', sans-serif";function b(e,n,t,s,a,l){const o=Math.min(l,s/2,a/2);e.beginPath(),e.moveTo(n+o,t),e.arcTo(n+s,t,n+s,t+a,o),e.arcTo(n+s,t+a,n,t+a,o),e.arcTo(n,t+a,n,t,o),e.arcTo(n,t,n+s,t,o),e.closePath()}function C(e,n,t,s=3){const a=n.split(" "),l=[];let o="";for(const u of a){const f=o?`${o} ${u}`:u;if(e.measureText(f).width<=t)o=f;else if(o&&l.push(o),e.measureText(u).width>t){let r="";for(const d of u)e.measureText(r+d).width>t&&r?(l.push(r),r=d):r+=d;o=r}else o=u}if(o&&l.push(o),l.length<=s)return l;const p=l.slice(0,s);let c=p[s-1];for(;c.length>1&&e.measureText(`${c}…`).width>t;)c=c.slice(0,-1);return p[s-1]=`${c}…`,p}function Y(e,n){e.fillStyle="#F2F4F6",e.fillRect(0,0,v,N),e.save(),e.globalAlpha=.1,e.fillStyle=n,e.beginPath(),e.arc(930,140,260,0,Math.PI*2),e.fill(),e.fillStyle="#00B493",e.beginPath(),e.arc(140,1210,220,0,Math.PI*2),e.fill(),e.restore(),e.save(),e.shadowColor="rgba(25, 31, 40, 0.08)",e.shadowBlur=40,e.shadowOffsetY=14,b(e,56,56,v-112,N-112,44),e.fillStyle="#FFFFFF",e.fill(),e.restore()}function j(e,n,t,s,a){const l=g[a],o=s/2;b(e,n-o,t-o,s,s,s*.3),e.fillStyle=l.softBg,e.fill(),e.save(),e.translate(n,t);const p=s/100;switch(e.scale(p,p),e.fillStyle=l.accent,e.strokeStyle=l.accent,e.lineCap="round",e.lineJoin="round",a){case"midnight-ninja":{e.beginPath(),e.arc(-4,0,24,.4*Math.PI,1.65*Math.PI,!1),e.arc(8,-4,19,1.55*Math.PI,.48*Math.PI,!0),e.closePath(),e.fill(),e.fillStyle="#00B493",e.beginPath(),e.arc(18,-14,6.5,0,Math.PI*2),e.fill();break}case"delivery-king":{b(e,-26,-14,52,32,9),e.fill(),e.lineWidth=6,e.beginPath(),e.moveTo(-12,-14),e.lineTo(-12,-24),e.lineTo(12,-24),e.lineTo(12,-14),e.stroke(),e.fillStyle="#191F28",e.beginPath(),e.arc(-13,25,6.5,0,Math.PI*2),e.arc(13,25,6.5,0,Math.PI*2),e.fill(),e.strokeStyle="#FFFFFF",e.lineWidth=6,e.beginPath(),e.moveTo(-11,2),e.lineTo(11,2),e.stroke();break}case"sub-zombie":{e.lineWidth=8,e.beginPath(),e.arc(0,0,22,-Math.PI*.85,Math.PI*.15),e.stroke(),e.beginPath(),e.arc(0,0,22,Math.PI*.15,Math.PI*.95),e.stroke(),e.fillStyle="#F04452",e.beginPath(),e.arc(0,0,7.5,0,Math.PI*2),e.fill();break}case"frugal-sage":{e.beginPath(),e.moveTo(0,-28),e.lineTo(24,-18),e.lineTo(24,2),e.quadraticCurveTo(24,21,0,30),e.quadraticCurveTo(-24,21,-24,2),e.lineTo(-24,-18),e.closePath(),e.fill(),e.strokeStyle="#FFFFFF",e.lineWidth=7,e.beginPath(),e.moveTo(-10,1),e.lineTo(-2,9),e.lineTo(12,-7),e.stroke();break}case"mood-flexer":{e.beginPath();for(let c=0;c<10;c++){const u=c%2===0?27:12,f=Math.PI*c/5-Math.PI/2,r=Math.cos(f)*u,d=Math.sin(f)*u;c===0?e.moveTo(r,d):e.lineTo(r,d)}e.closePath(),e.fill();break}case"cart-philosopher":{e.lineWidth=7,e.beginPath(),e.moveTo(-26,-18),e.lineTo(-16,-18),e.lineTo(-10,12),e.lineTo(20,12),e.lineTo(26,-9),e.lineTo(-13,-9),e.stroke(),e.beginPath(),e.arc(-6,23,5.5,0,Math.PI*2),e.arc(16,23,5.5,0,Math.PI*2),e.fill();break}case"coupon-hunter":{b(e,-27,-18,54,36,9),e.fill(),e.strokeStyle="#FFFFFF",e.lineWidth=6,e.beginPath(),e.moveTo(-9,9),e.lineTo(9,-9),e.stroke(),e.fillStyle="#FFFFFF",e.beginPath(),e.arc(-9,-7,4,0,Math.PI*2),e.arc(9,7,4,0,Math.PI*2),e.fill();break}case"payday-magician":{e.lineWidth=9,e.beginPath(),e.moveTo(-22,22),e.lineTo(12,-12),e.stroke(),e.fillStyle="#FF8A00",e.beginPath(),e.arc(18,-18,8,0,Math.PI*2),e.fill(),e.fillStyle="#3182F6",e.beginPath(),e.arc(-6,-18,5,0,Math.PI*2),e.fill();break}}e.restore()}function te(e){const n=document.createElement("canvas");n.width=v,n.height=N;const t=n.getContext("2d");if(!t)return n;const s=g[e.typeId],a=g[s.bestMatch],l=g[s.worstMatch];Y(t,s.accent);const o=112,p=v-o*2;b(t,o,112,336,52,26),t.fillStyle="#EBF3FE",t.fill(),t.fillStyle="#3182F6",t.font=`800 24px ${h}`,t.textAlign="center",t.textBaseline="middle",t.fillText("탕진 DNA 성적표 · 30초 진단",o+168,139),b(t,v-o-186,112,186,52,26),t.fillStyle="#F2F4F6",t.fill(),t.fillStyle="#4E5968",t.font=`800 23px ${h}`,t.fillText(`CODE ${s.code}`,v-o-93,139),j(t,o+74,276,148,s.id),t.textAlign="left",t.fillStyle=s.accent,t.font=`800 26px ${h}`,t.fillText(s.badgeTag,o+176,232),t.fillStyle="#191F28",t.font=`900 58px ${h}`,t.fillText(s.name,o+174,294),t.fillStyle="#6B7684",t.font=`700 24px ${h}`,t.fillText(s.traits.join("  "),o+176,344),b(t,o,392,p,134,28),t.fillStyle=s.softBg,t.fill(),t.fillStyle="#191F28",t.font=`800 32px ${h}`;const c=C(t,`"${s.oneLiner}"`,p-64,2),u=c.length===1?460:440;c.forEach((B,L)=>{t.fillText(B,o+34,u+L*44)}),t.fillStyle="#4E5968",t.font=`800 25px ${h}`,t.fillText("4축 소비 DNA 스탯",o,578),_.forEach((B,L)=>{const F=626+L*74,k=e.stats[B.key];t.fillStyle="#191F28",t.font=`800 26px ${h}`,t.textAlign="left",t.fillText(B.label,o,F+14);const U=o+132,x=p-224;b(t,U,F,x,28,14),t.fillStyle="#F2F4F6",t.fill(),b(t,U,F,Math.max(36,x*k/100),28,14),t.fillStyle=B.color,t.fill(),t.fillStyle=B.color,t.font=`900 28px ${h}`,t.textAlign="right",t.fillText(`${k}`,o+p,F+14)});const f=936,r=24,d=(p-r)/2;b(t,o,f,d,132,26),t.fillStyle="#E8F8F4",t.fill(),t.textAlign="left",t.fillStyle="#00B493",t.font=`800 22px ${h}`,t.fillText("찰떡 소비 궁합",o+28,f+42),t.fillStyle="#191F28",t.font=`900 32px ${h}`,t.fillText(a.name,o+28,f+88);const m=o+d+r;b(t,m,f,d,132,26),t.fillStyle="#FFECEE",t.fill(),t.fillStyle="#F04452",t.font=`800 22px ${h}`,t.fillText("파국 주의 궁합",m+28,f+42),t.fillStyle="#191F28",t.font=`900 32px ${h}`,t.fillText(l.name,m+28,f+88),b(t,o,1094,p,114,24),t.fillStyle="#F7F9FB",t.fill(),t.fillStyle="#3182F6",t.font=`800 22px ${h}`,t.fillText("오늘의 지갑 방어 미션",o+28,1132),t.fillStyle="#191F28",t.font=`700 26px ${h}`;const w=C(t,s.mission,p-56,1);return t.fillText(w[0],o+28,1174),t.textAlign="center",t.fillStyle="#8B95A1",t.font=`700 22px ${h}`,t.fillText("탕진 DNA 테스트 · 친구와 소비 궁합 비교하기",v/2,1252),n}function ne(e){const n=document.createElement("canvas");n.width=v,n.height=N;const t=n.getContext("2d");if(!t)return n;const s=g[e.meId],a=g[e.partnerId],l=e.tone==="mint"?"#00B493":e.tone==="coral"?"#F04452":"#3182F6",o=e.tone==="mint"?"#E8F8F4":e.tone==="coral"?"#FFECEE":"#EBF3FE";Y(t,l);const p=112,c=v-p*2;b(t,p,112,354,52,26),t.fillStyle=o,t.fill(),t.fillStyle=l,t.font=`800 24px ${h}`,t.textAlign="center",t.textBaseline="middle",t.fillText("탕진 DNA · 2인 소비 궁합표",p+177,139),b(t,v-p-230,112,230,52,26),t.fillStyle="#F2F4F6",t.fill(),t.fillStyle="#4E5968",t.font=`800 22px ${h}`,t.fillText(e.badge,v-p-115,139);const u=204;b(t,p,u,c,256,34),t.fillStyle="#F7F9FB",t.fill();const f=p+c*.25,r=p+c*.75,d=v/2;j(t,f,u+96,116,s.id),j(t,r,u+96,116,a.id),t.fillStyle="#8B95A1",t.font=`900 44px ${h}`,t.textAlign="center",t.fillText("×",d,u+98),t.fillStyle="#3182F6",t.font=`800 21px ${h}`,t.fillText("나 (MY DNA)",f,u+182),t.fillStyle="#191F28",t.font=`900 32px ${h}`,t.fillText(s.name,f,u+220),t.fillStyle="#00B493",t.font=`800 21px ${h}`,t.fillText("친구 (PARTNER)",r,u+182),t.fillStyle="#191F28",t.font=`900 32px ${h}`,t.fillText(a.name,r,u+220),t.textAlign="center",t.fillStyle="#6B7684",t.font=`800 26px ${h}`,t.fillText("둘의 소비 케미 점수",v/2,522),t.fillStyle=l,t.font=`900 132px ${h}`,t.fillText(`${e.score}점`,v/2,634),b(t,p,724,c,108,28),t.fillStyle=o,t.fill(),t.fillStyle="#191F28",t.font=`900 33px ${h}`;const m=C(t,e.headline,c-56,2),w=m.length===1?778:758;return m.forEach((F,k)=>{t.fillText(F,v/2,w+k*42)}),b(t,p,862,c,186,28),t.fillStyle="#FFFFFF",t.strokeStyle="#E5E8EB",t.lineWidth=2.5,t.fill(),t.stroke(),t.textAlign="left",t.fillStyle="#333D4B",t.font=`700 28px ${h}`,C(t,e.comment,c-64,3).forEach((F,k)=>{t.fillText(F,p+32,916+k*44)}),b(t,p,1074,c,126,24),t.fillStyle="#F7F9FB",t.fill(),t.fillStyle=l,t.font=`800 22px ${h}`,t.fillText("둘의 공동 지갑 방어 미션",p+28,1114),t.fillStyle="#191F28",t.font=`800 27px ${h}`,C(t,e.sharedMission,c-56,2).forEach((F,k)=>{t.fillText(F,p+28,1158+k*34)}),t.textAlign="center",t.fillStyle="#8B95A1",t.font=`700 22px ${h}`,t.fillText("탕진 DNA 테스트 · 내 소비 유형도 30초 만에 알아보기",v/2,1252),n}const R=document.getElementById("app");let T=null,A=null;function ie(){try{const e=new URLSearchParams(window.location.search),n=e.get("partner")||e.get("code");return z(n)}catch{return null}}const P=ie(),H=X(),i={screen:!P&&H?"result":"intro",step:0,answers:[],selectedOption:null,result:H,invitedPartnerId:P,partnerId:P,exportMode:P?"duo":"solo",previewDataUrl:null,previewFilename:"tangjin-dna-card.png"};function se(){return T||(T=document.createElement("div"),T.className="toast",T.setAttribute("role","status"),T.setAttribute("aria-live","polite"),document.body.appendChild(T)),T}function S(e){const n=se();n.textContent=e,n.classList.add("is-visible"),A!==null&&window.clearTimeout(A),A=window.setTimeout(()=>{n.classList.remove("is-visible")},2400)}async function q(e){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{const n=document.createElement("textarea");n.value=e,n.setAttribute("readonly","true"),n.style.position="fixed",n.style.opacity="0",n.style.left="-9999px",document.body.appendChild(n),n.select();const t=document.execCommand("copy");return document.body.removeChild(n),t}catch{return!1}}function ae(e){try{if(window.location.protocol==="http:"||window.location.protocol==="https:"){const n=new URL(window.location.href);return n.searchParams.set("partner",e),n.hash="",n.toString()}}catch{}return`https://madeby-me-kr.github.io/tangjin-dna/?partner=${e}`}function Q(e,n){const t=g[e.typeId],s=ae(e.typeId);if(n){const a=g[n],l=O(e.typeId,n);return["[탕진 DNA 소비 궁합 결과]",`${t.name} × ${a.name} = 케미 ${l.score}점!`,`"${l.headline}"`,`내 DNA 코드: ${t.code}`,"너도 30초 테스트하고 나랑 소비 궁합 확인해봐!",s].join(`
`)}return["[탕진 DNA 테스트 결과]",`내 소비 유형은 '${t.name}' (${t.code})`,`"${t.oneLiner}"`,`충동력 ${e.stats.impulse} · 배달력 ${e.stats.delivery} · 할인집착 ${e.stats.discount} · 방어력 ${e.stats.defense}`,"너는 어떤 유형이야? 아래 링크로 30초 만에 나랑 소비 궁합 측정해봐!",s].join(`
`)}function oe(e){if(!i.result)return null;const n=e==="duo"&&i.partnerId?"duo":"solo",s=(n==="duo"&&i.partnerId?ne(O(i.result.typeId,i.partnerId)):te(i.result)).toDataURL("image/png"),a=n==="duo"&&i.partnerId?`tangjin-dna-compat-${i.result.typeId}-${i.partnerId}.png`:`tangjin-dna-${i.result.typeId}.png`;return{dataUrl:s,filename:a}}function W(e,n){const t=document.createElement("a");t.href=e,t.download=n,document.body.appendChild(t),t.click(),document.body.removeChild(t)}async function le(e,n){if(typeof navigator.share!="function"||typeof File>"u")return!1;try{const s=await(await fetch(e)).blob(),a=new File([s],n,{type:"image/png"});return typeof navigator.canShare=="function"&&!navigator.canShare({files:[a]})?!1:(await navigator.share({title:"탕진 DNA 테스트 결과 카드",text:"30초 소비 성향 진단 · 나랑 소비 궁합 비교해봐!",files:[a]}),!0)}catch{return!1}}function Z(){if(!i.invitedPartnerId)return"";const e=g[i.invitedPartnerId];return`
    <div class="invite-banner" data-testid="invite-banner">
      ${I(e.id,42)}
      <div class="invite-banner-body">
        <div class="invite-banner-kicker">친구 소비 궁합 초대 도착</div>
        <div class="invite-banner-title">${e.name}님과 소비 케미를 측정 중이에요</div>
      </div>
    </div>
  `}function G(){const e=["midnight-ninja","delivery-king","mood-flexer","frugal-sage"],n=!!(i.invitedPartnerId&&i.result);return`
    <main class="app-shell">
      ${Z()}
      <section class="card intro-card">
        <div class="pill-row">
          <span class="brand-pill">탕진 DNA 테스트</span>
          <span class="meta-pill">30초 · 5문항 · 8유형</span>
        </div>
        <h1 class="intro-title">내 지갑이 얇아지는<br /><span class="accent">진짜 소비 DNA</span>는?</h1>
        <p class="intro-desc">
          터치 5번으로 4축 소비 스탯과 팩폭 성적표를 확인하고,
          친구와 둘의 소비 궁합 케미 점수까지 바로 비교해 보세요.
        </p>

        <div class="preview-strip">
          ${e.map(t=>{const s=g[t];return`
                <div class="preview-mini">
                  ${I(t,38)}
                  <span class="preview-mini-name">${s.shortName}</span>
                </div>
              `}).join("")}
        </div>

        <div class="highlight-list">
          <div class="highlight-item">
            <span class="highlight-dot">1</span>
            <span>5문항 초스피드 진단 · 8종 탕진 DNA 캐릭터</span>
          </div>
          <div class="highlight-item">
            <span class="highlight-dot mint">2</span>
            <span>친구 초대 링크 &amp; 앱 내 즉시 2인 소비 궁합</span>
          </div>
          <div class="highlight-item">
            <span class="highlight-dot coral">3</span>
            <span>1080×1350 고화질 성적표 · 케미 카드 저장</span>
          </div>
        </div>

        <div class="btn-stack">
          <button type="button" class="btn-primary" id="startQuizBtn">
            ${i.invitedPartnerId?"30초 테스트하고 친구와 궁합 보기":"30초 만에 내 탕진 DNA 확인하기"}
          </button>
          ${n&&i.result?`<button type="button" class="btn-secondary" id="quickCompatBtn">내 기존 결과(${g[i.result.typeId].shortName})로 바로 궁합 보기</button>`:""}
        </div>
      </section>
      <div class="footer-note">재미로 보는 소비 성향 테스트 · 모든 결과는 내 기기에만 저장돼요</div>
    </main>
  `}function re(){const e=D[i.step],n=(i.step+1)/D.length*100;return`
    <main class="app-shell">
      ${Z()}
      <section class="card quiz-card" data-testid="quiz-card">
        <div class="progress-top">
          <span class="progress-cat">${e.category}</span>
          <span class="progress-step">${i.step+1} / ${D.length}</span>
        </div>
        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill" style="width: ${n}%"></div>
        </div>

        <h2 class="quiz-prompt">${e.prompt}</h2>

        <div class="option-list">
          ${e.options.map((t,s)=>`
              <button
                type="button"
                class="option-btn${i.selectedOption===s?" is-selected":""}"
                data-option-idx="${s}"
              >
                <span class="option-label">${t.label}</span>
                <span class="option-sub">${t.sub}</span>
              </button>
            `).join("")}
        </div>

        <div class="quiz-foot">
          <button
            type="button"
            class="prev-link"
            id="prevQuestionBtn"
            ${i.step===0?"disabled":""}
          >
            ${i.step===0?"첫 번째 질문":"← 이전 질문"}
          </button>
          <span class="quiz-hint">한 번 탭하면 다음으로 넘어가요</span>
        </div>
      </section>
    </main>
  `}function de(e,n){const t=g[e.typeId],s=g[n],a=O(e.typeId,n);return`
    <section class="card compat-card tone-${a.tone}" data-testid="compat-card">
      <div class="result-top-row">
        <span class="compat-badge tone-${a.tone}">${a.badge}</span>
        <span class="meta-pill">2인 소비 궁합</span>
      </div>

      <div class="compat-duo-row">
        <div class="compat-person">
          ${I(t.id,44)}
          <span class="compat-role">나</span>
          <span class="compat-person-name">${t.name}</span>
        </div>
        <span class="compat-x">×</span>
        <div class="compat-person">
          ${I(s.id,44)}
          <span class="compat-role">친구</span>
          <span class="compat-person-name">${s.name}</span>
        </div>
      </div>

      <div class="compat-score-wrap">
        <div>
          <div class="section-sub">둘의 소비 케미 점수</div>
          <div class="compat-score-num tone-${a.tone}">${a.score}점</div>
        </div>
      </div>

      <div class="compat-headline">${a.headline}</div>
      <p class="compat-comment">${a.comment}</p>

      <div class="mission-box">
        <span class="mission-kicker">둘의 공동 지갑 방어 미션</span>
        <span class="mission-text">${a.sharedMission}</span>
      </div>
    </section>
  `}function ce(){const e=i.result;if(!e)return G();const n=g[e.typeId],t=g[n.bestMatch],s=g[n.worstMatch];return`
    <main class="app-shell">
      ${i.partnerId?de(e,i.partnerId):""}

      <section class="card result-hero" data-testid="result-card">
        <div class="result-top-row">
          <span class="dna-type-pill" style="background:${n.softBg};color:${n.accent};">
            ${n.badgeTag}
          </span>
          <button type="button" class="dna-code-btn" id="copyCodeBtn" title="내 6자리 DNA 코드 복사">
            CODE ${n.code}
          </button>
        </div>

        <div class="dna-identity">
          ${I(n.id,62)}
          <div class="dna-name-wrap">
            <h1 class="dna-title">${n.name}</h1>
            <div class="dna-traits">
              ${n.traits.map(a=>`<span class="trait-chip">${a}</span>`).join("")}
            </div>
          </div>
        </div>

        <div class="oneliner-box" style="background:${n.softBg};">
          "${n.oneLiner}"
        </div>

        <p class="detail-copy">${n.detailDesc}</p>

        <div>
          <h2 class="section-label">
            <span>4축 소비 스탯</span>
            <span class="section-sub">내 응답 반영</span>
          </h2>
          <div class="stat-list">
            ${_.map(a=>{const l=e.stats[a.key];return`
                <div class="stat-row">
                  <span class="stat-name">${a.label}</span>
                  <div class="stat-bar-bg">
                    <div class="stat-bar-fill" style="width:${l}%;background:${a.color};"></div>
                  </div>
                  <span class="stat-val" style="color:${a.color};">${l}</span>
                </div>
              `}).join("")}
          </div>
        </div>

        <div class="match-grid">
          <button type="button" class="match-box best" data-pick-partner="${t.id}">
            <span class="match-kicker">찰떡 궁합 유형</span>
            <span class="match-name">${t.name}</span>
            <span class="match-tap">탭해서 궁합 보기 →</span>
          </button>
          <button type="button" class="match-box worst" data-pick-partner="${s.id}">
            <span class="match-kicker">파국 궁합 유형</span>
            <span class="match-name">${s.name}</span>
            <span class="match-tap">탭해서 궁합 보기 →</span>
          </button>
        </div>

        <div class="mission-box">
          <span class="mission-kicker">오늘의 지갑 방어 미션</span>
          <span class="mission-text">${n.mission}</span>
        </div>
      </section>

      <section class="card" data-testid="partner-picker">
        <h2 class="section-label">
          <span>친구 유형 골라 궁합 보기</span>
          <span class="section-sub">1초 즉시 비교</span>
        </h2>

        <div class="picker-grid">
          ${E.map(a=>`
              <button
                type="button"
                class="picker-chip${i.partnerId===a.id?" is-active":""}"
                data-pick-partner="${a.id}"
              >
                ${I(a.id,34)}
                <span class="picker-chip-text">
                  <span class="picker-chip-name">${a.shortName}</span>
                  <span class="picker-chip-code">${a.code}</span>
                </span>
              </button>
            `).join("")}
        </div>

        <form class="code-form" id="partnerCodeForm">
          <input
            type="text"
            class="code-input"
            id="partnerCodeInput"
            maxlength="12"
            placeholder="친구 코드 입력 (예: NJ92K4)"
            autocomplete="off"
          />
          <button type="submit" class="code-submit">궁합 확인</button>
        </form>
      </section>

      <section class="card">
        ${i.partnerId?`
          <div class="mode-tabs" role="tablist" aria-label="저장할 카드 선택">
            <button type="button" class="mode-tab${i.exportMode==="duo"?" is-active":""}" data-export-mode="duo">
              2인 궁합 카드
            </button>
            <button type="button" class="mode-tab${i.exportMode==="solo"?" is-active":""}" data-export-mode="solo">
              내 성적표 카드
            </button>
          </div>
        `:""}

        <div class="btn-stack">
          <button type="button" class="btn-primary" id="saveCardBtn">
            결과 카드 저장
          </button>
          <button type="button" class="btn-secondary" id="copyInviteBtn">
            친구 궁합 초대 문구 복사
          </button>
          <button type="button" class="btn-ghost" id="retryQuizBtn">
            다시 테스트하기
          </button>
        </div>
      </section>

      <div class="footer-note">탕진 DNA 테스트 · 결과는 내 브라우저에만 안전하게 보관돼요</div>
    </main>
  `}function pe(){return i.previewDataUrl?`
    <div class="modal-backdrop" id="previewBackdrop" data-testid="card-preview-modal">
      <div class="modal-sheet" role="dialog" aria-modal="true" aria-label="1080x1350 결과 카드 미리보기">
        <div class="modal-head">
          <span class="modal-title">1080×1350 공유 카드</span>
          <button type="button" class="modal-close" id="closePreviewBtn">닫기</button>
        </div>
        <img
          src="${i.previewDataUrl}"
          alt="탕진 DNA 결과 카드 이미지"
          class="card-preview-img"
        />
        <div class="btn-stack">
          <button type="button" class="btn-primary" id="downloadCardBtn">PNG 이미지 저장하기</button>
          <button type="button" class="btn-secondary" id="nativeShareBtn">바로 공유하기</button>
        </div>
        <p class="modal-tip">저장 버튼이 막힌 인앱 화면에서는 위 이미지를 길게 눌러 저장할 수 있어요</p>
      </div>
    </div>
  `:""}function ue(){const e=document.getElementById("startQuizBtn");e&&e.addEventListener("click",()=>{i.screen="quiz",i.step=0,i.answers=[],i.selectedOption=null,y(),window.scrollTo({top:0,behavior:"smooth"})});const n=document.getElementById("quickCompatBtn");n&&n.addEventListener("click",()=>{i.result&&i.invitedPartnerId&&(i.partnerId=i.invitedPartnerId,i.exportMode="duo",i.screen="result",y(),window.scrollTo({top:0,behavior:"smooth"}))}),document.querySelectorAll("[data-option-idx]").forEach(d=>{d.addEventListener("click",()=>{const m=Number(d.dataset.optionIdx);Number.isNaN(m)||i.selectedOption!==null||(i.selectedOption=m,d.classList.add("is-selected"),window.setTimeout(()=>{if(i.answers[i.step]=m,i.selectedOption=null,i.step+1<D.length)i.step+=1,y(),window.scrollTo({top:0,behavior:"smooth"});else{const w=J(i.answers);i.result=w,ee(w),i.invitedPartnerId?(i.partnerId=i.invitedPartnerId,i.exportMode="duo"):i.exportMode=i.partnerId?"duo":"solo",i.screen="result",y(),window.scrollTo({top:0,behavior:"smooth"})}},110))})});const t=document.getElementById("prevQuestionBtn");t&&t.addEventListener("click",()=>{i.step>0&&(i.step-=1,i.selectedOption=null,y())});const s=document.getElementById("copyCodeBtn");s&&i.result&&s.addEventListener("click",async()=>{const d=g[i.result.typeId].code,m=await q(d);S(m?`내 DNA 코드 ${d} 복사 완료!`:`내 DNA 코드: ${d}`)}),document.querySelectorAll("[data-pick-partner]").forEach(d=>{d.addEventListener("click",()=>{const m=d.dataset.pickPartner;!m||!(m in g)||(i.partnerId=m,i.exportMode="duo",y(),window.scrollTo({top:0,behavior:"smooth"}),S(`${g[m].name}와 소비 궁합을 계산했어요!`))})});const a=document.getElementById("partnerCodeForm");a&&a.addEventListener("submit",d=>{d.preventDefault();const m=document.getElementById("partnerCodeInput"),w=z(m?.value);if(!w){S("6자리 DNA 코드(예: NJ92K4) 또는 유형명을 확인해 주세요");return}i.partnerId=w,i.exportMode="duo",y(),window.scrollTo({top:0,behavior:"smooth"}),S(`${g[w].name}와 소비 궁합이 열렸어요!`)}),document.querySelectorAll("[data-export-mode]").forEach(d=>{d.addEventListener("click",()=>{const m=d.dataset.exportMode;m&&(i.exportMode=m,y())})});const l=document.getElementById("saveCardBtn");l&&l.addEventListener("click",()=>{const d=oe(i.exportMode);d&&(i.previewDataUrl=d.dataUrl,i.previewFilename=d.filename,W(d.dataUrl,d.filename),y(),S("1080×1350 결과 카드를 생성했어요!"))});const o=document.getElementById("copyInviteBtn");o&&i.result&&o.addEventListener("click",async()=>{const d=Q(i.result,i.partnerId),m=await q(d);S(m?"친구 궁합 초대 문구와 링크를 복사했어요!":"초대 문구 복사에 실패했어요. 다시 시도해 주세요.")});const p=document.getElementById("retryQuizBtn");p&&p.addEventListener("click",()=>{i.screen="quiz",i.step=0,i.answers=[],i.selectedOption=null,i.previewDataUrl=null,y(),window.scrollTo({top:0,behavior:"smooth"})});const c=document.getElementById("closePreviewBtn");c&&c.addEventListener("click",()=>{i.previewDataUrl=null,y()});const u=document.getElementById("previewBackdrop");u&&u.addEventListener("click",d=>{d.target===u&&(i.previewDataUrl=null,y())});const f=document.getElementById("downloadCardBtn");f&&i.previewDataUrl&&f.addEventListener("click",()=>{i.previewDataUrl&&(W(i.previewDataUrl,i.previewFilename),S("PNG 결과 카드 저장을 시작했어요!"))});const r=document.getElementById("nativeShareBtn");r&&i.previewDataUrl&&i.result&&r.addEventListener("click",async()=>{if(!i.previewDataUrl||!i.result)return;if(!await le(i.previewDataUrl,i.previewFilename)){const m=Q(i.result,i.partnerId);await q(m),S("공유 대신 친구 초대 문구와 링크를 복사했어요!")}})}function y(){if(!R)return;let e="";i.screen==="intro"?e=G():i.screen==="quiz"?e=re():e=ce(),R.innerHTML=e+pe(),ue()}y();
