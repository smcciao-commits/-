/* v270 (2027-01-02): 🎬 ORT Stage 6 승급 — 초6 이하린·손해솔 ORT Stage 4~5 12편 완주(80점 이상)로 index.html VQ_VIDEOS 에 ORT Stage 6 6편(6-1 In the Garden~6-6 The Treasure Chest · 각 5문항) 추가 · 12/18부터 경과일 n<=14(12/18~2027-01-01)는 기존 12편 n%12 그대로, n>=15(2027-01-02부터)는 Stage 6 6편 순환 · 홈 'ORT Stage 6 · 1/6' 표시 · 다른 반·기능 그대로 · 캐시 v270 — index.html·sw.js */
/* v269 (2027-01-02): 📚 하이퍼 2000 예문·뜻 마무리 — 비어 있던 예문 260개 + 해석 4개(진심·의심·중독성·미신적)를 수능·고3 수준 예문으로 채워 1,000단어 전부 예문·해석 완비 · 새 예문 260개 모두 표제어가 문장 안에 실제 형태로 등장해 ⑥ 예문 빈칸 출제 가능 · AI 작성 뜻 239개 검수 + 핵심 뜻이 빠졌거나 품사 표기가 어색한 14개 보강 · 다른 표제어와 예문이 겹치던 9개·지문 조각이던 3개 보완(중복 예문 0) · 멀쩡한 기존 예문 728개·기능·다른 책·다른 반 그대로 · 캐시 v269 — data/hyper2000.js·index.html·sw.js */
/* v268 (2027-01-02): 🔔 '오늘 완료'·원장님 폰 푸시는 오늘 몫을 전부 끝냈을 때만 — 초6(이하린) 2 / 3(능률VOCA 3/3 + ORT 통과, 초6 예습 6과 미완료)에서 '오늘 완료' 배지·[오늘의 할 일 완료] 푸시가 울리던 것 수리 · recordDailyStudy homeV220 반 goalDone = v220GoalDone(집: 오늘의 할 일 n/n · 학원: 자기주도 완주) · 부엉이 카드 집에 있는 날 _vd < _vt 면 '오늘의 할 일 _vd / _vt' + 비례 진행 바 · 학원 자기주도 날 [오늘의 할 일 완료] 푸시 차단 · ① 카드 외우기 완료 후 단어 메뉴 '미완료' 표시 수리(showWordMenu 저장 진도 합침) · 카드 완료 1.2초 뒤 홈 강제 이동 수리(홈일 때만) · 다른 반·기록 그대로 · 캐시 v268 — index.html·sw.js */
/* v267 (2027-01-01): 📚 고2·고3 '오늘의 학습' 하루 6 Day — 현암고2·홍천고2·고3만 능률VOCA 어원편 3 Day + 하이퍼 2000 3 Day (미완료 Day부터 3개씩 · 이미 끝낸 Day는 건너뜀 · 책 끝에 다다라 남은 Day만 있으면 남은 개수만 · 0 / 6 Day → 6개 다 끝내면 오늘 완료 · 카드에 두 책 3칩 묶음 + 책마다 시작 버튼) · 다른 반(고1·안양외고·중등·초등)은 이전과 100% 동일 · 캐시 v267 — index.html·sw.js */
/* v266 (2027-01-01): 📚 현암고2(이여원)·홍천고2(한서은·여예진)에 고3 단어장 나눠 보기 — 각자 방·진도·오늘의 할 일 그대로, 고3 책장 세트(하이퍼 2000 50세트 등 target에 고3 포함)를 책장에 함께 노출·학습 가능 · classG3Share/classTargetHasBan · target 문자열·시트 원본·다른 반 그대로 · 캐시 v266 */
/* v265 (2027-01-01): 🏫 예비고1 → 고1 반 이름 변경(수민 님 확정) — 호환표 CLASS_LEGACY_BANS '고1':['예비고1'] · 고1 학생은 예비고1 때 보던 과정(2027 올림포스 고1·능률VOCA 어원편·빠바 기초세우기·필수 구문·듣기평가·화·목 자기주도) 그대로 · 이 폰 예비고1 기록 승계 · 홈·숙제체크 반 이름·읽기앱 알림톡 반 버튼 '고1' · v264 호환표 그대로 · 캐시 v265 — index.html·reading.html·writing.html·listening.html·cats.html·edukids.html·harin.html·sw.js */
/* v264 (2027-01-01): 🏫 2027 새 학년 반 이름 이어 주기(호환표) — 시트에서 반 이름이 바뀌어도(초5→초6 · 풍덕초6→수지중1 · 수지중1→수지중2 · 수지중2→수지중3 · 홍천고1→홍천고2 · 현암고1→현암고2) 할 일·완료·기록이 이어지게 CLASS_LEGACY_BANS·classKey·classNowList 를 index·reading·writing·listening·cats·edukids·harin 에 넣음 · 예비고1·고3·안양외고는 그대로 · 바꾸기 전에는 지금과 똑같이 움직인다 · 캐시 v264 — index.html·reading·writing·listening·cats·edukids·harin.html·sw.js */
/* v263 (2027-01-01): 📚 하이퍼 2000 (Word Master 하이퍼 2000 · data/hyper2000.js) 탑재 — 50세트 × 20표제어 = 1,000단어 · target 고3(고2 합반)·안양외고 · 예비고1 제외 · 책장에 '하이퍼 2000' 한 책(Day 01~50) · 단어·뜻은 드라이브 「하이퍼 2000 (2026) 단어시험지.pdf」 day별 표제어 그대로, 뜻은 기존 앱 756개 재사용 + 239개 신규 + 5개 다듬음, 예문·해석은 기존 앱에 있던 740개 · 옛 고2 학교별 반(수지고·죽전고)의 고3 합반은 v254 그대로 · 문장 세트 이름 '수지고2' → '고3' · 다른 반·기능 그대로 · 캐시 v263 — index.html·sw.js·writing.html·data/hyper2000.js */
/* v262 (2026-12-30): 🔁 초5 능률VOCA 초등필수 '복습 2개까지 필수' — 오늘의 할 일 완료 = 🔁 복습 2개(그날 테스트 80점 이상) + 📒 새 Day 1개(100% 완주) 3개 모두 통과 · UI (선택) 표기 삭제, '1 / 3 완료 · 2 / 3 완료 · 3 / 3 완료!' · v261 날짜 순번·오름차순·남은 단계·ORT 점수 표시 그대로 · 다른 반·v259/v260·서버 스키마 그대로 · 캐시 v262 — index.html·sw.js */
/* v261 (2026-12-30): 📅 초5 능률VOCA 초등필수 '날짜 순번' — 날짜가 지나면 오늘의 새 Day가 다음 Day로 넘어간다(🔁 복습 2 + 📒 새 Day 1, 언제나 Day 오름차순) · 한 Day라도 단계가 빠지면(예: Day 02 예문빈칸) Day 01·02에 갇히던 것 수리, 기기를 복구해도 시트 진도·그날 손댄 Day로 오늘 순번을 정한다(topedu_ch5_sched_v261) · 오늘 몫 완료 = 오늘의 새 Day 1개 완주(복습 2개는 선택) · 못 끝낸 Day는 '밀린 오늘의 할 일'에 남김 · 🎬 ORT 영상독후퀴즈 '오늘 통과! 0점' 표시 수리(시트 진도DB 점수 읽기) · 다른 반·v259/v260 기능·서버 스키마 그대로 · 캐시 v261 — index.html·sw.js */
/* v260 (2026-12-30): ✅ 클래스카드 5단계 카드별 완료·미완료 배지 — 완료 카드 큰 ✅ 완료(2회 이상이면 '· N회') + 연한 민트 배경·초록 테두리, 미완료 카드 은은한 '미완료' · ⑦ 테스트(어두운 청록)는 흰 배지로 가독성 확보 · 단계별 완료 횟수는 이 폰 localStorage(topedu_modecnt_*)에만 셈 · 필수 카운트·완료 판정·서버 동기화 그대로 · 캐시 v260 (index.html) */
/* v258 (2026-12-30): 📚 안양외고 2027 마더텅 전국연합 학력평가 기출문제집 고2 영어 독해 탑재 — 단어장 .hwp 21세트(유형 01.글의 목적 파악 ~ 17.장문의 이해-복합지문 + 20분 미니모의고사 1~4회) · 4,232단어 · data/mother2027g2.js 별도 파일 · 예문(e)은 각 단어가 나오는 같은 단원 문제편 .hwp 원문 문장 4,187개 + 자체/기존 앱 예문 45개, 해석(k)은 원문 문장 한글 해석 · 책장에 '2027 마더텅 고2 영어 독해' 한 책(능률VOCA 수능완성 2200 옆) · target 안양외고 · 기존 suneung2200.js(능률VOCA 2200 55세트)·다른 반·기능 그대로 · 캐시 v258 — index.html·data/mother2027g2.js·sw.js */
/* v257 (2026-12-30): 📚 안양외고 능률VOCA 수능완성 2200 교재 원본 예문·해석 교체 — NE능률 공식 부가자료 「능률VOCA 수능완성 2200 (2022 개정) 어휘 시험」 문제+정답지 PDF(326쪽)에서 복원한 원본 예문·해석으로 표제어 2,200개 중 2,196개 e·k 교체 · PDF에 문항이 없던 Day 37 dare·Day 43 exterior·Day 43 futile 과 정답지에 call off 문장이 중복 인쇄된 구동사 03 hold off 4개는 v256 값 유지 · 단어·뜻·파생어·세트·target 그대로 · 교재 예문은 TOPEDU_NEW_EX 로 '예문' 표시 · data/suneung2200.js?v=257 · 다른 반·기능 그대로 · 캐시 v257 — index.html·data/suneung2200.js·sw.js */
/* v256 (2026-12-29): 📚 안양외고 반 추가 + 능률VOCA 수능완성 2200 (2023.01 구판 · 안양외고 전용 · data/suneung2200.js) 탑재 — Day 01~50 + 수능 필수 구동사 01~05 = 55세트 2,200표제어(+파생어 1,399) · 표제어·뜻·파생어는 어휘리스트, 예문(e)·해석(k)은 기존 고등부 앱 데이터 재활용 + 자체 작성 수능 수준 예문(빈칸 0) · 책장 '능률VOCA 수능완성 2200' 한 책 · 로그인 반 목록·반 필터·단어 인쇄·현황판·알림톡 고등부 제외(reading.html)·자동 누적 테스트(12/29~)에 안양외고 · 조윤아 1명만 예비고1→안양외고 시트 이동(학생!A21)·이 폰 예비고1 기록은 안양외고 첫 로그인 때 승계 · 다른 반·기능 그대로 · 캐시 v256 — index.html·reading.html·data/suneung2200.js·sw.js */
/* v255 (2026-12-27): 🔧 v253(초5 누적 반복) 버그 2건 수리 — ① 밀린 카드 🔁 복습 테스트가 오늘 복습으로도 인정(ch5CumMark) · ② v253 배포(12-26) 전 날짜·이미 일일완료한 지난 날짜는 누적 반복 묶음을 소급하지 않음(ch5CumOverdueOk) · 1/1 학년 변경 대비: reading 알림톡 고등부 제외에 홍천고2 추가 · classMergeLegacyLocal 이 CH5_CUM_KEY 누적 복습 기록도 승계 · 반 이름 변경 없음 · 캐시 v255 — index.html·reading.html·sw.js */
/* v254 (2026-12-26): 🏫 고2→고3 합반 — 수지고2·죽전고2 4명(정민기·김승현·박예원·박민서)을 고3으로 합침 · 능률VOCA 어원편 60세트·필수 구문 2세트 target 고3, 문장 세트(수지고2→고3 허용), 로그인 반 목록·반 필터·자동 누적 테스트(12/23~)에 고3 · 옛 고2 반 키의 이 폰 진도는 고3 첫 로그인 때 이어받음 · 다른 반·단어·기능 그대로 · 캐시 v254 — index.html·sw.js */
/* v253 (2026-12-26): 🔁 초5 전용 능률VOCA 초등필수 '전날 2일 통째 누적 반복' — 첫 시작 Day 01+Day 02, 이후 🔁 Day N-1 복습 + 🔁 Day N 복습 + 📒 새 Day(N+1) · 복습은 그날 테스트 80점 이상이면 완료 · v247 밀린 부엉이 카드도 같은 묶음 · 다른 반·단어·기능 그대로 · 캐시 v253 — index.html·sw.js */
/* v252 (2026-12-26): 겹치는 서버 요청 정리 — 앱을 열 때 학생 기록은 한 번만 읽기, 보내는 중인 기록은 다시 보내지 않기, 저장 응답 9초→25초 기다리기 · Pretendard 글씨체를 작은 판으로(빠진 글자는 assets/fonts/pretendard-gap.css로 보충, 모양 그대로) · 알림·단어·기능 그대로 · 캐시 v252 — index.html·assets/fonts·sw.js */
/* v251 (2026-12-25): 🔔 원장님 폰 완료 알림 정리 — 카드·짝맞추기·테스트 매회 [학습완료]·문제풀이 세트마다 [문제풀이 완료] 푸시 제거, 오늘의 할 일 완료·자기주도 완료만 하루 1회 발송(중복 방지) · 알림 고유 tag(v235)와 쪽지·이탈·공지 알림 그대로 · 캐시 v251 — index.html·sw.js */
/* v250 (2026-12-25): 2027 올림포스 고1 Unit 07 literally 뜻 "비유적으로" → "말 그대로" 바로잡음 · 빠바 기초세우기 15강에서 예문만 있던 42단어의 해석 채움 · 그 밖의 단어·기능 그대로 · 캐시 v250 — index.html·data/olympos2027g1.js·sw.js */
/* v249 (2026-12-25): 빈칸 보강 — 2027 올림포스 고1 606단어 예문·해석(+해석만 비던 9단어), 빠바 15강 12단어 예문·해석, 비상(황종배) 1~8과 282단어 영영풀이·예문 · 풍덕초6 자기주도 1단계에 비상 단어 연결 · 듣기평가 기록 날짜 보존 · 진도DB 전체 조회 겹침 방지·선택적 부분 조회 · 알림 대상 0명이면 서버 호출 안 함 · infinite 어원 오타 · 기존 단어·뜻·예문 그대로 · 캐시 v249 — index.html·listening.html·data/olympos2027g1.js·data/eowon2025.js·sw.js */
/* v248 (2026-12-25): 📖 수지중2 능률VOCA 어원편 고등 2025 — 67세트 1,626단어의 접두사·어근·접미사(pfx·root·sfx)와 비어 있던 어원 뜻·유의어·반의어 채움(확실하지 않은 어원은 비워 둠) · 기존 단어·뜻·파생어·예문·해석·세트 이름 그대로 · 캐시 v248 — data/eowon2025.js·index.html·sw.js */
/* v247 (2026-12-25): 📅 밀린 오늘의 할 일 몰아하기 — 최근 7일(시작일 이후) 중 수업일을 뺀 안 한 날을 날짜별 카드로, 오래된 날부터(부엉이 분노 3단계) · 오늘 판정 그대로 · 캐시 v247 — index.html·sw.js */
/* v246 (2026-12-25): 예비고1·수지중2 책장에 [제본용 완본] 2024 고1 고등영문법+유형별2·3·4 단어 66세트 추가(지문 64개 + 실전 29번형 SET 1·2) — data/jebon2024g1.js 별도 파일 · 책장에만 추가하고 오늘의 할 일·자기주도 일정은 그대로 · 캐시 v246 — index.html·data/jebon2024g1.js·sw.js */
/* v245 (2026-12-25): 예비고1 빠바 기초세우기 15강~ 끝까지 오늘의 할 일·자기주도 1단계에 1강씩 추가 · 책장 '빠바 기초세우기' 한 책(01~16강+수능유형 01~16) · '[올림포스 27 고1]' 옛 시트 세트 5개 정리(단어 37개는 2027 올림포스 Unit 01~05에 합침) · data/olympos2027g1.js?v=245.1 · 캐시 v245 — index.html·data/olympos2027g1.js·sw.js */
/* v244 (2026-12-25): 🔊 카드 펼쳐보기 버튼 삭제 — 카드를 누르면(뒷면) 예문·파생어·유의어·반의어·관련어·어원까지 전부 펼쳐 표시 · 탭/다시 듣기/발음 듣기 모두 단어→예문→유의어→반의어→파생어 끝까지 읽게(160자 묶음 요청·onended 즉시 이어읽기·6초 감시 타이머·기기 음성 onend 체인) · 예비고1 '오늘의 할 일'에 2027 올림포스 전국연합 고1 Unit 1개씩·자기주도 1단계에 Unit 2개씩, 캐시 v244 — index.html */
/* v243 (2026-12-25): 예비고1 2027 올림포스 전국연합 고1 Unit 01~20 단어·예문·유의어·반의어·파생어 탑재 — data/olympos2027g1.js · 책장 '2027 올림포스 전국연합 고1' 한 책, 캐시 v243 — index.html·data/olympos2027g1.js */
/* v242 (2026-12-25): 수지중2 능률VOCA 어원편 고등 2025 (Day 01~60 + 권미부록 7묶음) 탑재 — data/eowon2025.js 별도 파일(지연 아님, 즉시 로드) · 카드 뒷면 접어두기(펼쳐보기) · 카드 탭 시 단어→예문→유의어→반의어→파생어 연속 발음 · 오늘의 할 일·자기주도에 어원편 1 Day씩, 캐시 v242 — index.html·data/eowon2025.js */
/* v241 (2026-12-24): 날짜 덮어쓰기 사고(dbPushLocal 총량 재전송 → 조회 실패/0건 구분·대기열만 재전송) 수리 + 자기주도 현황판 시트 자동 새로고침, 캐시 v241 — index.html */
/* v240 (2026-12-24): 📩 미완료문자 문구를 원장님 스타일 그대로 5줄로 — '[수지탑에듀학원] / 어머니 안녕하세요^^ / 오늘 M월 D일 ○○ 학생의 탑에듀 앱 학습이 아직 완료되지 않았습니다. / 집에서 마무리할 수 있도록 지도 부탁드립니다. / 감사합니다♡' (줄바꿈 포함). 완료문자·다른 문구는 그대로, 캐시 v240 — index.html */
/* v239 (2026-12-23): ✅ 숙제 1초 체크 — 수지중1·수지중2 단어시험 '틀린 개수' 입력칸(숫자만 적으면 -N/총문제, 기본 60·반별 총 문제수 변경, 기존 '단어시험 o' 체크 기록은 ⭕로 유지·호환), 값은 숙제메모 '틀린개수:반|이름' 그룹으로 저장(서버 hwSave는 o/t/x만 받아 숫자 거절 → Apps Script 재배포 없이 기존 메모 동기화 사용), 요약 복사·학부모 리포트·알림톡 문구에 자동 반영 — index.html */
/* v238 (2026-12-23): 불규칙 3단변화 ④ 스펠링 쓰기 — 과거형만 묻던 것을 과거형·과거분사 2문제로 분리(12동사 → 24문제, 펼친 목록 전체 셔플·진행률·오답 중복 제거), 문제마다 과거형/과거분사 배지·원형 표시, 일반 단어 스펠링은 그대로 — index.html */
/* v237 (2026-12-23): 풍덕초6 서호준 단어앱에 2022 개정 비상(황종배) 중1 1~8과 단어 8세트(282단어) 탑재 — 비상교육 공식 e-book 부록 New Words 원문, 📖 [예비중1] 비상(황종배) 책을 동아(윤정미) 옆에 나란히, 예문·영영풀이는 원본 없어 미수록, 다른 반·자기주도·오늘의 할 일 불변 — index.html */
/* v236 (2026-12-23): 풍덕초6 서호준 단어앱에 2022 개정 동아(윤정미) 중1 1~8과 단어·영영풀이 16세트 탑재 — 단어장 맨 위 '불규칙 3단변화' 다음 1~8과 순서, 책장 📖 [예비중1] 동아(윤정미) / 다른 반·자기주도·오늘의 할 일 불변 — index.html */
/* v235 (2026-12-22): 🔔 원장님 폰 푸시 알림 여러 명 쌓임 — FCM 알림마다 고유 tag를 써서 학생 여러 명의 알림(자기주도 이탈 등)이 공용 tag 'topedu-note'로 서로 덮어쓰지 않고 알림 목록에 각각 쌓이게 수리. 알림 페이로드는 Firebase SDK가 자동 표시하므로 여기서 두 번 띄우지 않고, 옛 서버의 공용 tag 원장님 알림만 고유 tag로 다시 띄운다 — sw.js + Apps Script push_v122.gs */
/* v234 (2026-12-21): 초5 일일학습(오늘의 할 일) 통일 — 이하린·손해솔 모두 ① 자기 교과서 예습(해솔 아이스크림(박유미) / 하린 천재(함)) ② 능률VOCA 초등필수 2 Day ③ 🎬 영상 & 독후퀴즈(ORT) 3줄로 같게 하고, 하린이 화면에서 빠졌던 ORT 줄을 되살렸다(캐츠 읽기 2단계는 홈에서 뺌) — index.html */
/* v233: 손해솔 아이스크림미디어 박유미 초6 2022 개정 1~12과. 학생별 교과서·진도 분리. */
/* v232 (2026-12-21): harin.html — 2027 겨울방학 플래너 개편: 1기(12/21~1/6)·2기(1/7~3/1) 시간표 자동 전환 + 상단 전환 버튼, 월·금 낮 스스로 공부 완료 시 자유시간 달성 카드, 완주 도서관(다 푼 교재 한 줄 기록 localStorage) */
/* v231 (2026-12-19): 초5 이하린 단어앱 '오늘의 할 일' 2단계 (① 단어 공부 초6 예습+능률VOCA 1 Day → ② 캐츠 읽기 cats.html, 실제 학습·퀴즈 완료 연동·오늘 분량 고정), 오늘의 할 일에서 ORT 영상&독후퀴즈 중복 제거, 캐츠·에듀키즈 상단 '📚 탑에듀 단어앱' 이동 버튼 — index.html·cats.html·edukids.html */
/* v230: fair quiz choices, durable completion, isolated listening scores and lossless retry queue. */
/* v229: Cats daily Starter/ORT/textbook course, calm navigation and consistent vocabulary completion. */
/* v228 (2026-12-18): 자기주도 1단계 단어 암기 대기 시간을 전 반 공통 30초로 통일 — 단어 수와 관계없이 0:30 뒤 [외웠어요 · 시험 시작] 활성화 (index.html) */
/* v227 (2026-12-18): 수지중1 단어앱에 불규칙 3단변화 Day 01~05 추가 — 단어책 맨 위·집에 있는 날 '오늘의 할 일'(하루 1 Day)에 연결, 자기주도 Day 교재·다른 반과 분리 — index.html */
/* v226.2 (2026-12-18): 학원 자기주도 날에도 '오늘의 학습(2 Day)' 일일완료를 먼저 끝낸 학생은 오늘 1일차 카드가 '오늘 완료'·100%로 보이게 — index.html */
/* v226.1 (2026-12-18): 자기주도 진행 중(이어하기)일 때 오늘 1일차 진행 바가 ssTodayState의 진행률(pg)을 쓰도록 수정 — index.html */
/* v226 (2026-12-18): 풍덕초6 서호준 현장 수리 — ① 학원 자기주도 날 '🏫 오늘은 학원 자기주도 날' 카드를 누르면 아래 ⏱️ 자기주도 1시간 카드로 이동·강조(없으면 시작) ② 5개 반 부엉이 카드(오늘 1일차) 완료·진행 바를 v220 기준(학원=자기주도 진행률, 집=오늘의 할 일 %)으로 — 자기주도 완주·오늘의 할 일 완료 시 100%·'오늘 완료', 학원 날 울상·'2 Day면 끝나' 제거 ③ 자기주도 완주·집 할 일 완료를 스트릭·일일완료에 반영(v220ReconcileToday) ④ '불규칙 3단변화' 등 남은 필수 단계(카드 등) 안내 ⑤ 명예의 전당 '내 완료 0일' 첫 로딩 수리 — index.html */
/* v225 (2026-12-18): 초5 '지난 시험 · 기타 자료' 폴더의 세트 이름을 짧게 — [초5] 천재(함) 11과·12과가 잘리지 않게 '초5 천재(함) 11과'로 표기(그 밖의 지난 자료는 전체 이름 그대로) — index.html */
/* v224 (2026-12-18): 🎬 영상 & 독후퀴즈 화면에서 유튜브 '오류 153' 수리 — index.html의 <meta name="referrer" content="no-referrer"> 때문에 임베드가 재생을 거부하므로, 영상 화면에 있는 동안만 meta를 origin으로 바꾸고(인강관과 같은 방식) iframe에 referrerpolicy="origin"을 붙였다. 나갈 때 원래대로 복구 — index.html */
/* v223 (2026-12-18): 초5 오늘의 할 일 확정 — ① 초6 천재(함) 예습 ② 능률VOCA 초등필수 2 Day ③ 🎬 오늘의 영어 영상 & 독후퀴즈(edukids.html의 ORT4·ORT5 12편 날짜별 순환, 5문항 4지선다·80점 통과 → 진도DB '테스트' 저장·오늘의 할 일 3/3·성실왕 반영), 불규칙 3단변화는 단어책 목록에서만 — index.html */
/* v222 (2026-12-18): 초5 반 홈 정리 — ① 오늘의 할 일 다음 책 목록 번호를 ②로(초5는 자기주도 ② 카드가 없다, 자기주도가 있는 반은 ① ② ③ 유지), 초5 천재(함) 11~12과(지난 특훈분)를 단어책 목록에서 '지난 시험 · 기타 자료' 폴더로 접어 넣음 — index.html */
/* v221 (2026-12-17): 학생 홈 3단 정리 — ① 오늘의 할 일(부엉이 카드) → ② 자기주도 1시간 → 🏆 성실왕 명예의 전당(실시간 내 순위·기프티콘 커트라인) → ③ 단어·본문 책 목록(내년 새 학년 본문 과별 단어+영영풀이 / 단어책 Day별 / 지난 시험·기타 = 책장 아코디언) → 맨 아래 접기(쪽지·화상수업·다른 도구), 홈의 학습 달력 제거, 도착 쪽지는 있을 때만 맨 위, Test에 '영영풀이 문장 보고 단어 고르기' 4지선다 퀴즈 추가 — index.html */
/* v220 (2026-12-17): 5개 반 집·자기주도 분리 — 학원 오는 날은 ⏱️ 자기주도 1시간 카드만(부엉이 카드엔 안내 한 줄), 집에 있는 날은 🏠 오늘의 할 일(30~40분)만 + 자기주도 접힌 안내(진행/완료 기록 있으면 예외), 초5는 자기주도 숨김, 풍덕초6 수·금 자기주도 6 Day·15문항·16문장·16문제, 수지중2 15문항, 예비고1 집 숙제 빠바 13강 고정 줄 제거 — index.html */
/* v219 (2026-12-16): 수지중1 오늘(2026-12-16) 자기주도 완료 잠금 1회 해제 — v219 첫 실행 때 오늘 로컬 완료기록·스냅샷 초기화, 배포(18:45 KST) 전 완료는 폰·현황판·진도DB 판정에서 제외, v219 새 완주는 v219 마커·갱신시각으로 정상 잠금 - index.html */
/* v218 (2026-12-16): 수지중1 자기주도 시작일 12/16(수)로 앞당김·1~8과 회차 날짜 한 칸씩 당김·Day 시험 15문항(testEach 15, 기본값 15·일회성 마이그레이션) - index.html */
// TOP EDU PWA Service Worker - Auto Cache Purge + v83 공부 알림 + v121~v122 Firebase 웹 푸시(FCM) / v123~v124 JSONP 차단 우회(fetch omit) / v125 대시보드 반 필터 자동 생성 / v126 SW unregister 제거(푸시 구독 유지) / v127 하린 앱 쪽지 카드 / v128 자기주도 설정 동기화·중2 문장 정리·한빛중2 통합 / v129 자기주도 내 문장·문제 직접 추가 / v139 어순배열 칩 큰따옴표 이스케이프(reading.html) / v140 화면 이탈 1회 유예(2회부터 기록) - reading.html·index.html / v141 이탈 5회 오탐·누적 수리(블러·전체화면 감지 제거, 시험마다 0회 초기화, 잠금 화면 없이 토스트) / v142 오늘의 학습 완료 표시 전 반 확대(index.html) - reading.html·index.html / v143 스페셜 숙제 완료 버튼·완료 배지 추가(index.html) / v144 어순배열 칩 취소(reading.html·index.html 자기주도 2단계) + 스페셜 숙제는 실제 완료 기록만(index.html·reading.html) / v145 모의고사 선지 어디를 눌러도 즉시 답 선택(reading.html 선지 단어 뜻보기 가로채기 제거) / v146 자기주도 1·2·3단계 오답 100% 재도전 필수(틀린 단어·문장·문제를 모두 맞출 때까지 다음 단계·완주 잠금) / v147 오늘의 학습 하루 2 Day·부엉이 카드는 오늘 학습 전용(자기주도는 아래 카드만)·학생 폰 오늘 학습/자기주도 완료 분리 표시·현황판 완료 소요시간·이탈 횟수와 밖에서 머문 시간(awaySec) / v148 오늘의 학습 2 Day 교재 자동 인식(과별 어휘 세트가 앞에 있어도)·끝낸 Day를 저장 진도로 재확인(연속학습/출석/현황판 미완료 어긋남 수리)·현황판이 받은 상태를 폰에 남겨 새로고침·재시작 후에도 오늘 완료 유지(어제 완주는 오늘 완료로 안 보이게) / v149 선생님 전용 📝 반별 수업일지(시트 '수업일지' 탭 저장·조회, 카톡 단톡방 복사용 문구) / v150 하린이 초5 천재(함) 12과 단어·문장 3일 특훈(금11/27·토28·일29, 단어 스펠링 20 + 문장 어순·빈칸 12, 날짜별 ✅ 분리 기록, 원장님 미리보기) - index.html·harin.html / v150.1 특훈 화면이 홈 재렌더로 덮이지 않게 가드 - index.html / v151 초6 서호준 에듀키즈·캐츠훈련관 개방(캐츠 훈련관 버튼 초5+풍덕초6, edukids는 로그인한 학생 기준으로 스트릭·포인트·푸시·쪽지 분리) - index.html·edukids.html / v151.1 캐츠 훈련관(cats.html)도 같은 기준·하린 플래너 바로가기 숨김 / v152 오늘 자기주도 완주 후 다시 시작해 완료 기록·현황판 '완료'가 덮어쓰이던 문제 수리(완주 시 홈 버튼 잠금·ssEntry 차단·같은 날 done:false 덮어쓰기 방어) / v153 학생 홈을 부엉이 카드 1장으로 통일(오늘의 집 숙제·오늘의 학습·오늘 스페셜 통합, 수업일엔 부엉이+자기주도 2개만)·수지중1·2 기말 자기주도 3단계 개편(단어+영영 10+10=20문항, 본문 28문장, OX 내용이해 10 + 어법 고치기 10)·선생님 화면 🙋 한눈에 보기(자기주도 화목/수금 완료·미완료, 전 학년 일일학습 날짜별·7일 성실 기록)·시트 저장 응답 확인+자동 재시도 대기열+일일완료/자기주도완주 행·새로고침 버튼 옆 버전 표시 / v154 수지중1·수지중2 3단계 교과서 본문 OX 내용이해를 한글 5문장 + 영어 5문장으로(정답 O/X 5:5 균형, 해설은 한국어 유지) / v155 예비고1 자기주도 3단계 신설 — 빠바 기초세우기 13강(관계사의 이해 1, 11/26~11/30) → 14강(관계사의 이해 2, 12/1부터) 자동 전환, 강마다 관계사 문법 20 + 지문 OX 10(한글 5·영어 5) / v156 예비고1 자기주도 2단계 — 빠바 기초세우기 13강(11/26~11/30)·14강(12/1부터) 문법 설명 대표 예문 28문장씩 문장 배열 - index.html / v157 🎯 스페셜 숙제를 학생 폰으로 실제 전달(반별 시각 비교·보내기 전 합치기, 옛 기본 숙제 제거)·수지중1·2 어법 고치기 보기 섞기(정답 ① 쏠림 해소)·예비고1 2단계 강 예문 28문장 전부·새벽 부엉이 문구 - index.html / v158 예비고1 빠바 13강(관계사) 5지문 독해·변형 50제 + 집 숙제·배너 13강 연결 / v159 자기주도 이어하기 기록 학생별 저장(다른 학생 이름·반으로 바뀌던 문제) / v160 수지중1·2 기말 집중(~12/13): 오늘의 학습·집 숙제 단어를 시험범위 세트만, 능률보카 멈춤 / v161 수업일에도 단어 목록 항상 펼침 / v162 예비고1 어원편 11/26부터 Day 20 차례대로(Day 1 초기화 방지) / v163 자기주도 단어 암기 화면 최소 1~2분 뒤 시험 / v164 예비고1 자기주도 Day 4개 채우기 / v165 홍천고1 단어 = 외부지문 1~16 + 10월 모의 6지문 (어원편 대신) / v166 로그인 화면 반 목록을 서버 응답 전에 기본 10개로 즉시 표시(index.html) / v167 자기주도 이어하기 — 3시간 제한 폐지(오늘 하루 종일)·기기가 바뀌어도 ntfy 원격 스냅샷으로 이어하기·[처음부터] 2단 확인·홈 카드 진행률 표시(index.html) / v168 선생님 한눈에 보기·자기주도 현황판이 구글 시트 진도DB의 '자기주도완주' 행을 함께 확인 — ntfy 기록이 빠진 학생도 오늘 완주로 표시(index.html) / v169 날짜별·알림톡 — 자기주도 수업일(수지중1 수·금 / 수지중2·예비고1 화·목)은 '자기주도완주'가 있어야 완료로 표시(단어만 한 학생은 진행 중·미완료), 완주 학생 문구에 2단계 문장배열·3단계 문법/독해OX 점수와 전체 완주(소요 시간·이탈) 표시, 완주 시 2·3단계 점수도 진도DB에 저장(index.html) / v170 일일 단어 테스트(⑦ 마지막 테스트)와 자기주도 1단계 단어 시험 모두 80점 이상이어야 통과·완료(80점 미만은 재시험 필요·다시 시험 보기) - index.html / v171 문법 필수 구문 세트 2개(동명사 관용표현 72·수동태 전치사 관용표현 65, 수지중1·2·예비고1·고등 4반) + 뜻 겹치는 표현 오답 보기 제외 - index.html / v172 필수 구문 세트 137개 전부 카드 예문·해석 추가(수동태 57개는 프린트 예문) - index.html / v173 자기주도 1단계 안내 오타(재시험을 보게)·시작 화면 시험 문항 수를 실제 문항 수(기말 testEach)로 표시 - index.html / v174 🎧 예비고1 모의고사 영어듣기 신설(listening.html) — 2024·2025·2026학년도 고1·고2 전국연합학력평가 3·6·9·10월 24회 듣기 mp3(모노 48k)·문제·정답·대본·문항별 시작 초, 학년/연도 탭·배속 0.8/1.0/1.2·문항별 다시 듣기·대본 보기·최고점 저장·진도DB 저장 - index.html·listening.html / v175 ✅ 숙제 1초 체크 ⇄ 📅 날짜별·알림톡 한 문구 통합(숙제 완료·미완료 + 그날 온라인·자기주도 결과를 학부모 문자 하나로, 두 화면 같은 문구)·📩 학부모 리포트 펼칠 때 마지막 학생까지 스크롤되게 수정(index.html) / v178 예비고1 자기주도 🎧 0단계 듣기평가 — 수업마다 전국모의고사 듣기 17문항 1회분(고1 3월부터)을 자기주도 화면 안에서 풀고 채점해야 1단계 단어가 열림(index.html·listening.html) / v179 듣기평가 찍기 방지(그 문항 음성을 절반 이상 이어 들어야 보기 선택)·17문항 중 2개까지 틀려야 통과, 3개 이상은 정답·대본 숨기고 틀린 문항만 다시 듣고 고쳐 재채점(listening.html·index.html) / v180 듣기평가 결과를 선생님 화면·학부모 문자에 — 통과 시 시트 '듣기평가' 행(점수·정답 수, 재시도 대기열)·원장님 알림, 자기주도 현황판·한눈에 보기·📩 문자·요약 복사·날짜별/알림톡 문구에 '듣기평가 N점(17문항 중 R개 정답) 통과' 표시(index.html·listening.html)
// v183: 숙제·자기주도·듣기 8대 버그 수정 — 전송 중 같은 칸 재변경 유실(_sq 버전)·다른 기기 해제 반영(빈 값·서버에서 빠진 칸·📩 보냄)·단어시험 80점 미만 완료 제외·어제 자기주도 완료가 오늘 배지로 섞임(live 날짜 검사)·과거 날짜 자동 채우기 차단·듣기 저장 실패 재시도(ok:true만 큐 삭제)·듣기 숙제 저장 '듣기평가 (정답수/17)' 통일과 날짜별·알림톡·학생 홈 듣기 줄·자기주도 이어하기 2단계 정답 수 복원 (index.html·listening.html)
// v184: 듣기 회차 표기 통일(저장 이름 '2026_3_고1' ↔ 조회 ID '2026_3_g1' 정규화, 숙제 통과가 배지·날짜별·알림톡에 정확히 매칭) + 숙제체크 저장 중 같은 칸 재변경 시 남은 작업 자동 이어서 전송(무한 반복 방지 포함) (index.html·listening.html)
// v185: 🏠 집에서 할 일 3줄 자동 완료 — ①단어 숙제(능률보카 Day·기말 시험범위 세트)를 테스트 80점까지 끝내면 ✅/✓ 완료 ②문장 암기·변형·독해 문제는 writing.html(전 문항 80% 이상)·reading.html(어순배열 전부 정답 / 변형 10제 전부 풀기)이 남기는 실제 완료 기록(topedu_hp_auto_v185, 날짜|반|이름)을 읽어 ✓ 자동 표시(손 체크는 그대로 유지, 부엉이 카드 판정도 같은 기준) (index.html·writing.html·reading.html)
// v186: 완료·랭킹 집계 전수 감사 — ①선생님 스트릭(연속일)·현황판이 단어시험 80점 미만(재시험)을 학습일로 세던 구멍 수리(학생 앱 스트릭과 같은 기준) ②서버가 거절(ok:false)한 학습 기록을 버리지 않고 이 폰에 보관·학생 홈 경고·다시 보내기(비밀번호 변경·반 이동 대비, topedu_save_rejected_v186) ③자정을 넘겨 재전송되는 완료 기록에 원래 완료 날짜(d)를 함께 전송(대기열 항목 on) ④듣기 저장 대기열도 완료 날짜 보존·30초 주기 재전송 (index.html·listening.html)
// v187: 홍천고1 학교 2차어휘 프린트 8~9쪽(727~927번, 201단어) 탑재 — 외부14 상어피부(7)·외부15 The Lamb(47)·외부16 The Tyger(53)를 학교 2차어휘 세트로 새로 넣고 외부17(66)·외부18(28) 신설, 기말 대비 단어 회전을 학교 2차어휘 세트 기준으로 (index.html)
// v188: 🔁 예비고1 필수 구문 관용표현 데일리 반복 — 부엉이 카드 '🏠 집에서 할 일'에 [필수 구문] 동명사 관용표현 72 ↔ 수동태 전치사 관용표현 65를 날짜 기준으로 하루씩 번갈아 표시, '그날 그 세트' 테스트 80점 이상을 받아야 오늘 ✓ 완료(지난 날 통과 기록은 오늘 완료로 안 침·시트 진도DB 오늘 테스트 행과 폰 당일 기록을 함께 확인) (index.html)
// v189: 📅 날짜별·알림톡/✅ 숙제 1초 체크 — 그날 듣기 숙제가 배정된 월·수에는 다른 온라인 기록이 없는 학생도 알림톡에 '🎧 듣기평가 숙제 N점(17문항 중 R개 정답) 통과 / 아직 통과하지 않았습니다' 줄이 나오게 수정(듣기만 한 학생이 '아직 학습 안 함'으로 보이던 구멍) + 듣기 화면에 남아 있던 '2개까지 통과' 문구를 실제 기준(90점·3개까지)으로 정리 (index.html·listening.html 버전 표기 v189 통일)
// v190: 수지중2 8과 외부지문(나비효과) 탑재 — 단어 44개 세트 + 본문 22문장(자기주도 1·2단계) + 문장 연습 5문항
// v191: 수지중2 8과 외부지문 3단계(독해·어법 변형) 추가 — 지문 2편(What is the Butterfly Effect? / The Ending of the Story) 변형 10제씩 20문항 + 내용·어법 3문항씩 + 내용이해 OX 2문항씩, 3단계 '외부 · 지문' 묶음과 자동 OX 출제, reading.html에 8과 외부 지문 2편(변형 모의 10제·TF 10제) (index.html·reading.html)
// v192: 예비고1 자기주도 빠바 기초세우기 15강 '비교 구문'(12/3 목 수업부터, 14강은 12/2까지) — 2단계 15강 문법 설명 대표 예문 28문장(회차당 8) + 3단계 문법 20 + 지문 OX 10(한글 5·영어 5) (index.html)
// v193: 수지중1 자기주도 — 12/2(수) 하루만 '6·7·8과 본문 1시간 반복암기'(1단계 본문 단어 76개 → 2단계 본문 85문장 전체 교과서 순서 어순배열 → 3단계 본문 빈칸 20 + 본문 OX 10), 12/4부터 기본값 복귀 — index.html
// v194: 수지중2 8과 외부지문 2편(자연의 균형·과학 발전의 한계) 전면 탑재 — 단어 78개 세트 2개, 2단계 문장 31개(총 142), 3단계 지문 빈칸 56문항(회차당 15) + 내용이해 OX 12 + 변형 모의 20, 자기주도·단어 숙제 12/13까지 매일 개방, reading.html 지문 2편(변형 10제·TF 10제) — index.html·reading.html
// v195: 수지중2 12/2(수) 자기주도만 8과 외부 2번(자연의 균형)·3번(과학 발전의 한계) 제외 — 2단계 는 111문장(35문장씩)·3단계는 본문 빈칸 15 + OX 10 + 어법 5, 1단계 단어는 그대로 (index.html)
// v196: reading.html 수지중2 8과 외부 2번(자연의 균형)·3번(과학 발전의 한계) 지문 검수 반영 — 구문 해설 관계대명사 주격/목적격 정정(everything that science makes possible = 목적격, decisions that once required = 주격), provide A for B 문형 설명 정정, 14번 글의 순서 (B) 문단 3문장 복원, 현재완료 의미·the way how 불가·allow/let/make 의미 차이 보완, OX 정답 배열 섞기, 부제목에 시험범위(외부 2·3번) 표기 (reading.html)
// v197: 수지중2 기말 단어·자기주도 전수 검수(ChatGPT) 반영 — 복수 정답 위험 12문항 정리(probs 26·30·122·15·17·119·96, blanks 24·28·30·33·38·40·41·43·49), 문법 해설·태그 정정(probs 1·5·88·95·97·158, sent 47·101·111), 144 (B) 3문장·145 곤충 감소 사례 복원, 빈칸 발문을 '본문과 같은 표현'으로, 외부 2·3번 OX 배열 섞기, 단어장 유의어·반의어·영영풀이 정리와 7과 외부 1·2번 영영풀이 한글 80개 (index.html)
// v198: 홍천고1 마지막 외부지문 SR 18번(Free and Easy Wandering·장자 소요유) 1·2·3단계 탑재 — 1단계 단어 28개 회전 유지, 2단계 본문 23문장 어순배열, 3단계 본문 빈칸 12 + 내용 OX 8 + 어법 고치기 8 (회차당 8·5·5) (index.html)
// v199: 1단계 재시험·오답 재시험 버튼 불능 수리 — 이어하기(새로고침·다른 기기) 뒤 단어 목록이 비어 [🔄 재시험]이 빈 시험을 만들어 Day 목록으로 조용히 돌아가던 문제(12/3 수지중2 지시현). 재시험·오답 다시 전에 이 폰 단어장→서버로 단어를 다시 채우고, 0문제면 안내. 이어하기 스냅샷에 lastScore 도 저장
// v200: 수지중1 자기주도 — 12/2(수)에만 쓰던 '6·7·8과 본문 85문장 완전 암기'(1단계 본문 단어 76 → 2단계 본문 85문장 전체 교과서 순서 어순배열 → 3단계 본문 빈칸 20 + 본문 OX 10)를 12/4(금)~12/6(일) 사흘 내내 같은 구성으로 (index.html)
// v201: 초6 천재(함) 2022 개정 1~12과 단어·예문 12세트(197단어, 클래스카드 공식 폴더) + 2022 개정 공유 문장 5세트(104문장, 2·4·5·6·7과) 탑재 — 하린이(초5) 목록 8번째 묶음 '초6 예습', 자기주도 2단계 문제 풀은 그대로(noSS) (index.html)
// v202: 🎧 듣기평가 화면 문구 정리 — '통과 기준 90점 · 17문항 중 3개까지 틀려도 통과'를 원장님 지시대로 '17문항 중 3개까지 틀리면 통과'로(점수는 배점 환산이라 3개 오답이면 84점, 90점 문구가 혼동을 줌). 통과 판정(3개 이하 오답)은 그대로, 메인 앱 '🏠 집에서 할 일' 듣기 줄도 같은 문구 (listening.html·index.html 버전 표기 v202 통일)
// v203: ①성실왕·자기주도 성실 기록 날짜 덮어쓰기 수리 — 시트 pdSave_가 (반·이름·세트명·모드)가 같으면 새 행 없이 날짜만 덮어써 학생당 하루치만 남던 문제를 앱에서 해결(일일완료·자기주도완주·문장배열·문법·독해OX는 세트명 끝에 '(YYYY-MM-DD)'를 붙여 보낸다, 읽는 쪽은 모드로 판정) ②수지중1·수지중2 기말 집중 기간(11/26~12/13)에 단어 Day가 흘러 12/14에 Day 27·22로 건너뛰던 문제 수리(쉬는 기간은 Day를 세지 않아 12/14에 11·7로 이어짐) ③학생 홈·선생님 화면 완료 기준 점검 — 시트 날짜 표기가 달라도 오늘 행을 읽게(dbTodayMap), 세트 현황에서 날짜가 붙은 완료 기록은 한 줄로 합치게 (index.html)
/* v208 (2026-12-10): 수지중1 기말 4일 완성 플랜 — 12/10 6과 · 12/11 7과 · 12/12 8과 본문+학교 프린트 영영풀이 29 · 12/13 휴식 · 12/14 전 범위 파이널.
   1단계 학교 프린트 영영풀이 세트(모든 항목 engDef+engDefKo) · 2단계 대화문 A→B 흐름 순서(sentOrder:'text') · 3단계 학교 프린트 PART 7·8 실전 43문항 신설, 12/15부터 일반 진도 복귀. 캐시 이름을 올려 폰에 바로 뜨게 한다. */
/* v205 (2026-12-07): 예비고1 자기주도 빠바 기초세우기 마지막 16강 '특수 구문'(도치·강조·생략·삽입·동격·부정, 12/8 화 수업부터 · 15강은 12/7까지) — 2단계 16강 문법 설명 대표 예문 28문장(회차당 8) + 3단계 문법 20 + 적용 독해 OX 10(한글 5·영어 5). 캐시 이름을 올려 폰에 16강이 바로 뜨게 한다. */
/* v204 (2026-12-07): harin.html — 2026-12-06 확정 주간 계획표(요일별 공부·휴식 시간 배분) 반영.
   요일 시간표를 25분 집중+10~15분 휴식·밤 10시 이후 새 숙제 금지로 교체, 매일 고정 루틴(단어앱·리딩게이트/ORT 20분 + 엄마 영어·연산 15~20분)으로 정리.
   캐시 이름을 올려 폰에 새 플래너가 바로 뜨게 한다. */
/* v213 (2026-12-10): 중·고등 7개 반 자동 누적 테스트 6:4 — 일일 테스트(⑥·⑦)는 이전 진도 Day 최근 5개, 자기주도 1단계는 최근 12개(2~4주)에서 누적 단어를 40% 채우고(오답 노트 단어 우선), 오늘 새 단어 60%와 겹치지 않게 중복 제거·부족분은 새 단어로 보충. 예비고1 12/10~, 수지중1·2 12/15~(기말 4일 특훈 12/10~14 보호), 홍천고1·현암고1·수지고2·죽전고2 12/23~ 자동 활성화. 초5·풍덕초6은 그대로 (index.html) */
/* v214 (2026-12-15): 중1·중2 2학기 기말 시험대비 전용 본문·외부지문·대화문 정리 — SS_EXAM 기말 4일 플랜·본문 문장·변형 문제, 문장 세트(수지중1·수지중2), reading.html 수지중 지문 9편, writing.html 수지중 서술형을 뺐다. 12/15부터 평상시 단어(Day 11·7 · 6:4 누적)로 복귀. 수지중1·2는 문장·문제 세트가 없어 2·3단계를 건너뛰고 단어 완주로 기록. 캐시 이름을 올려 폰에 바로 뜨게 한다. (index.html·reading.html·writing.html) */
/* v215 (2026-12-15): 수지중1(현 중1 → 예비중2) 겨울방학 예습 — 2022 개정 동아(윤정미) 중2 1~8과
   단어·영영풀이 16세트, 본문·대화문 문장 세트 8개(문장 대결·어순배열), 겨울특강(2027-01-06~) 자기주도
   1과씩(본문 어순배열+단어 / 대화문 어순배열+영영풀이+어법) 코스를 넣었다. 교과서 원문은 동아출판 공식
   e-book 기준. 12/15~1/5는 기존 정규 진도·자기주도 그대로. 캐시 이름을 올려 폰에 바로 뜨게 한다. (index.html) */
const CACHE_NAME = 'topedu-pwa-v270';
const STATE_DB = 'topedu_sw_state';

/* v83: 알림 아이콘은 실제 PNG 파일만 사용합니다.
   안드로이드 크롬은 SVG/data URI 아이콘이 오면 showNotification 을 조용히 실패시키는 경우가 있어요. */
function notifIconUrl() {
  try { return new URL('icon-192.png', self.registration.scope).href; }
  catch (e) { return './icon-192.png'; }
}

self.addEventListener('install', function(e) {
  self.skipWaiting();
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.map(function(k) {
          return caches.delete(k);
        })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function(e) {
  // Always fetch fresh network first
  e.respondWith(
    fetch(e.request).catch(function() {
      return caches.match(e.request);
    })
  );
});

/* ===== v82: 알림 ===== */
function notifOptions(data) {
  var icon = notifIconUrl();
  var opts = {
    body: data.body || '',
    icon: icon,
    badge: icon,
    tag: data.tag || 'topedu-streak',
    renotify: true,
    data: { url: data.url || './' }
  };
  try { opts.vibrate = [140, 70, 140, 70, 220]; } catch (e) {}
  return opts;
}

/* ===== v121: Firebase 웹 푸시(FCM) — 앱을 꺼 둬도 학원 공지·쪽지가 폰 상단에 뜹니다.
   gstatic SDK를 못 받아오면(오프라인 등) 조용히 넘어가고 기존 PWA 기능은 그대로 동작합니다. */
var TOPEDU_FCM_CONFIG = {
  apiKey: 'AIzaSyB7dY-zIk5p9gvM7OVV7plOLAPGZfx8eEI',
  authDomain: 'topedu-push.firebaseapp.com',
  projectId: 'topedu-push',
  storageBucket: 'topedu-push.firebasestorage.app',
  messagingSenderId: '799252180174',
  appId: '1:799252180174:web:0d49cfa9d24f848b7d349f',
  measurementId: 'G-3RCPXNE3S0'
};

try {
  importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
  importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
} catch (e) { /* SDK 없이도 앱은 정상 동작 */ }

try {
  if (self.firebase && firebase.messaging) {
    if (!firebase.apps || !firebase.apps.length) firebase.initializeApp(TOPEDU_FCM_CONFIG);
    var topeduMessaging = firebase.messaging();
    /* v235: 알림마다 고유 tag — 학생 여러 명 알림이 서로 덮어쓰지 않고 알림 목록에 쌓입니다.
       · notification 페이로드는 Firebase SDK(firebase-messaging)가 webpush.notification 그대로
         이미 자동 표시합니다(아이콘·진동·서버가 보낸 tag 포함) → 여기서 또 띄우면 같은 알림이 두 번 뜹니다.
       · 서버(v235)는 알림마다 고유 tag를 보내므로 SDK가 띄운 알림이 그대로 쌓입니다.
       · 아직 공용 tag 'topedu-note'를 보내는 서버라면, 원장님 알림(d.type 'director')만
         SDK가 띄운 공용 tag 알림을 닫고 고유 tag로 다시 띄워 쌓이게 합니다.
         (학생 쪽지 d.type 'note'는 예전처럼 SDK 알림 하나만 남김)
       · data-only 메시지는 여기서 고유 tag로 직접 띄웁니다.
       · d.dedupe === '1' 또는 d.replaceTag 가 있으면 공용 tag 그대로(이전 알림 덮어쓰기). */
    topeduMessaging.onBackgroundMessage(function(payload) {
      payload = payload || {};
      var n = payload.notification || {};
      var d = payload.data || {};
      var hasNotif = !!(n.title || n.body);
      if (!hasNotif && !d.body) return;
      var baseTag = d.tag || 'topedu-note';
      var keepTag = (d.dedupe === '1' || d.replaceTag);
      var uniqTag = keepTag ? baseTag : (baseTag + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6));

      if (hasNotif) {
        if (keepTag || d.type !== 'director') return;
        return self.registration.getNotifications().then(function(list) {
          var oldShared = (list || []).filter(function(x) { return x.tag === 'topedu-note'; })[0];
          if (!oldShared) return;   /* 새 서버: SDK가 이미 고유 tag로 띄움 → 그대로 둠 */
          return self.registration.showNotification(n.title || '📢 수지탑에듀 알림', notifOptions({
            body: n.body || d.body || '',
            tag: uniqTag,
            url: d.url || './index.html'
          })).then(function() {
            return self.registration.getNotifications();
          }).then(function(all) {
            (all || []).forEach(function(x) { try { if (x.tag === 'topedu-note') x.close(); } catch (e) {} });
          });
        });
      }

      /* data-only 메시지 — 고유 tag로 직접 표시 */
      return self.registration.showNotification(d.title || n.title || '📢 수지탑에듀 알림', notifOptions({
        body: d.body || '',
        tag: uniqTag,
        url: d.url || './index.html'
      }));
    });
  }
} catch (e) { /* FCM 초기화 실패해도 PWA 기능은 유지 */ }

// 페이지에서 직접 띄울 때(안드로이드 크롬은 new Notification() 미지원 → SW 필수)
self.addEventListener('message', function(e) {
  var d = (e.data && typeof e.data === 'object') ? e.data : {};
  if (d.type === 'SHOW_NOTIFICATION') {
    e.waitUntil(self.registration.showNotification(d.title || '탑에듀', notifOptions(d)));
  } else if (d.type === 'CLOSE_NOTIFICATIONS') {
    e.waitUntil(self.registration.getNotifications().then(function(list) {
      list.forEach(function(n) { n.close(); });
    }));
  }
});

self.addEventListener('notificationclick', function(e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].url.indexOf('/-/') >= 0 || list[i].url.indexOf('index.html') >= 0) {
          try { list[i].focus(); } catch (err) {}
          return;
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(url);
    })
  );
});

/* ===== v82: 백그라운드 주기 동기화(PeriodicSync) — 지원되는 안드로이드 PWA에서만 ===== */
function idbState() {
  return new Promise(function(resolve) {
    try {
      var req = indexedDB.open(STATE_DB, 1);
      req.onupgradeneeded = function() {
        try { req.result.createObjectStore('kv'); } catch (e) {}
      };
      req.onsuccess = function() {
        try {
          var db = req.result;
          var tx = db.transaction('kv', 'readonly');
          var g = tx.objectStore('kv').get('state');
          g.onsuccess = function() { var v = g.result || null; try { db.close(); } catch (e) {} resolve(v); };
          g.onerror = function() { try { db.close(); } catch (e) {} resolve(null); };
        } catch (e) { resolve(null); }
      };
      req.onerror = function() { resolve(null); };
    } catch (e) { resolve(null); }
  });
}

function todayStr() {
  var d = new Date();
  return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
}

function minutesNow() {
  var d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

self.addEventListener('periodicsync', function(e) {
  if (e.tag !== 'topedu-streak-check') return;
  e.waitUntil(idbState().then(function(st) {
    if (!st || !st.enabled || !st.name) return;
    if (st.doneDate === todayStr()) return;
    var parts = String(st.time || '20:00').split(':');
    var due = ((+parts[0]) || 20) * 60 + ((+parts[1]) || 0);
    if (minutesNow() < due) return;
    return self.registration.showNotification('🔥 ' + st.name + ' 학생, 오늘 학습 아직!', notifOptions({
      body: (st.streak > 0 ? (st.streak + '일 연속 스트릭이 오늘 끊길 수 있어. ') : '10분만 하면 끝나!'),
      tag: 'topedu-nag-' + todayStr(),
      url: './index.html'
    }));
  }));
});
