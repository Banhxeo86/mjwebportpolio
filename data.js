/**
 * 📂 웹앱 포트폴리오 데이터 설정 파일
 * - 마지막 정리: 2026. 12. 4.
 * - 아이콘 확인(https://lucide.dev/)
 */

const projects = [
    {
        category: "자료 모음",
        icon: "library",
        items: [
            {
                title: "내가 만든 도구 모음",
                description: "업무와 수업에서 불편했던 일을 AI에게 설명해 만든 웹앱 15개를 평가, 업무, 수업, 학급 생활로 나눠 모은 페이지.",
                link: "https://tool-hub-alpha-two.vercel.app/",
                icon: "layout-grid"
            },
            {
                title: "AI-ON 교과연구회 수업용 자료",
                description: "AI-ON 교과연구회가 바이브 코딩으로 만든 수업용 웹앱 모음.",
                link: "https://aion-class-alpha.vercel.app/",
                icon: "book-open"
            },
            {
                title: "AI-ON 교과연구회 업무용 자료",
                description: "학급 운영, 평가, 학교 업무에 쓰는 연구회 제작 웹앱 모음.",
                link: "https://aion-work.vercel.app/",
                icon: "briefcase"
            },
            {
                title: "AI, 디지털 도구 소개",
                description: "연구회가 자료를 만들 때 쓴 AI 도구와 바이브 코딩 방법, 배포와 공유 방법 안내.",
                link: "https://aion-ai-tools.vercel.app/",
                icon: "wrench"
            },
            {
                title: "AI교무실 자료실",
                description: "가정통신문 작성 등 반복되는 학교 업무를 줄이는 클로드 스킬과 웹 도구를 내려받는 자료실.",
                link: "https://ai-gyomusil.vercel.app/",
                icon: "folder-open"
            },
            {
                title: "연구회 홈페이지",
                description: "Antigravity로 제작한 AI-ON 교과연구회 공식 홈페이지.",
                link: "https://aionweb-xi.vercel.app/",
                icon: "home"
            }
        ]
    },
    {
        category: "Cursor/Antigravity/Claude",
        icon: "zap",
        items: [
            {
                title: "표·그래프 공작소",
                description: "2학년 2학기 수학 5단원 '표와 그래프'를 익히는 게임형 학습 웹앱.",
                link: "https://grade2-table-graph.vercel.app/",
                icon: "chart-column"
            },
            {
                title: "째깍째깍 시간의 탑 수호대",
                description: "2학년 2학기 수학 4단원 '시각과 시간'. 시계 바늘을 돌려 시각을 읽고 시간을 계산하는 게임형 학습 웹앱.",
                link: "https://grade2-time-adventure.vercel.app/",
                icon: "clock"
            },
            {
                title: "튼튼 보건실",
                description: "손 씻기, 급식판, 잠까지 하루 건강 습관을 고르는 7일 육성 게임.",
                link: "https://teunteun-health-room.vercel.app/",
                icon: "heart-pulse"
            },
            {
                title: "젭퀴즈 탈출기",
                description: "교사가 문제를 만들면 학생이 2D 맵을 돌아다니며 퀴즈를 풀고 방을 탈출하는 게임.",
                link: "https://zep-quiz-escape.vercel.app/",
                icon: "door-open"
            },
            {
                title: "초롱마을 돋보기 탐정단",
                description: "초롱마을을 돌아다니며 마을 사람들과 대화하고 소문 속 진실을 찾아내는 픽셀 탐정 게임.",
                link: "https://chorong-detective.vercel.app/",
                icon: "search"
            },
            {
                title: "쌓기나무 짝 퀴즈",
                description: "쌓기나무를 돌려 보며 위, 앞, 옆에서 본 모양을 맞히는 퀴즈.",
                link: "https://claude.ai/artifact/8896R84LT1c17JAte6WkgC",
                icon: "boxes"
            },
            {
                title: "우리반 인생네컷",
                description: "교실 태블릿으로 찍고 스티커, 글자, 프레임으로 꾸미는 학급용 포토부스.",
                link: "https://insaeng4cut.vercel.app/",
                icon: "camera"
            },
            {
                title: "QR 주소 변환기",
                description: "카톡으로 받은 QR 사진을 올리거나 붙여 넣으면 주소로 바꿔 주는 도구.",
                link: "https://qr-reader-ecru.vercel.app/",
                icon: "qr-code"
            },
            {
                title: "냉장고 레시피북",
                description: "있는 재료로 레시피를 찾고 장보기 목록을 만드는 웹앱.",
                link: "https://claude.ai/artifact/Ch3r3VvZFjKx99tDvuzgYE",
                icon: "chef-hat"
            },
            {
                title: "평가 결과 분석",
                description: "답안 엑셀 파일을 올리면 점수, 성취수준, 문항별 정답률, 오답률 높은 문항을 바로 보여 주는 도구.",
                link: "https://banhxeo86.github.io/26exam-answer-analyzer/",
                icon: "chart-spline"
            },
            {
                title: "지구탐험대",
                description: "6학년 2학기 사회 1단원 세계의 자연환경을 탐험 단계로 나눈 학습 게임.",
                link: "https://jigu-explorer.vercel.app/",
                icon: "globe"
            },
            {
                title: "수학 연산 게임",
                description: "연산 문제를 풀며 탐험하는 RPG형 수학 연습 게임.",
                link: "https://banhxeo86.github.io/MagicCatMathRPG/",
                icon: "gamepad-2"
            },
            {
                title: "체험학습 안내 웹앱1",
                description: "현장체험학습 일정, 준비물, 안전 수칙, 장소 정보를 휴대폰으로 확인하는 안내서.",
                link: "https://banhxeo86.github.io/fieldtrip0623/",
                icon: "bus"
            },
            {
                title: "체험학습 안내 웹앱2",
                description: "해외 문화교류 체험학습 일정과 유의사항 안내서.",
                link: "https://banhxeo86.github.io/fieldtrip0821/",
                icon: "bus"
            },
            {
                title: "자기장 탐구실",
                description: "초등 과학 교육과정 기반, 자석의 성질과 자기장을 힘 지향 그래프 알고리즘으로 시뮬레이션하는 인터랙티브 웹앱.",
                link: "https://banhxeo86.github.io/magnetic-field-lab/",
                icon: "magnet"
            },
            {
                title: "실시간 OX 퀴즈(학생용)",
                description: "방 코드로 입장해 O, X를 고르면 교사 화면에 바로 모이는 퀴즈.",
                link: "https://interactive-ox-quiz.onrender.com/student",
                icon: "users"
            },
            {
                title: "실시간 OX 퀴즈(교사용)",
                description: "문제를 내고 학생 O, X 응답을 실시간으로 보는 교사 화면.",
                link: "https://interactive-ox-quiz.onrender.com/teacher",
                icon: "users"
            },
            {
                title: "다했어요 체크리스트",
                description: "학생별 과제 활동 여부를 한눈에 확인하고 관리하는 학급형 체크리스트 웹앱.",
                link: "https://purplewinterblue.github.io/checklist/",
                icon: "square-check-big"
            }
        ]
    },
    {
        category: "Canva/Gemini/Gems",
        icon: "layout",
        items: [
            {
                title: "우리반 바탕화면",
                description: "교실 TV에 시계, 급식, 날씨 등 우리 반 정보를 한 화면으로 띄우는 자료.",
                link: "https://banhxeo86.github.io/batang/",
                icon: "school"
            },
            {
                title: "우리반 활동 안내 타이머",
                description: "활동 내용과 시간을 직접 입력하면 순서대로 자동 진행되는 맞춤형 수업 타이머.",
                link: "https://c-geumsan.my.canva.site/myclasstodo",
                icon: "alarm-clock-check"
            },
            {
                title: "나라 수도 게임",
                description: "대결하며 여러 나라의 국기와 수도를 알아보는 교육용 게임.",
                link: "https://banhxeo86.github.io/capital/",
                icon: "landmark"
            },
            {
                title: "스마트 좌석 배치도",
                description: "학생 좌석 배치를 쉽게 바꿀 수 있도록 도와주는 웹앱.",
                link: "https://banhxeo86.github.io/seat-sellect/",
                icon: "replace"
            },
            {
                title: "초등상담가 Gems",
                description: "따뜻한 공감과 대화로 초등학생의 고민을 함께 나누는 Gems.",
                link: "https://gemini.google.com/gem/17JUlJxjEZKoNayxW4oRb5eGEp6VAPUJp?usp=sharing",
                icon: "message-circle"
            },
            {
                title: "글쓰기 도우미 Gems",
                description: "초등학생의 글쓰기를 단계별로 도와주는 Gems.",
                link: "https://gemini.google.com/gem/1NoM_EoTMAxtWRLrsZCrNbQdY1eIPAGx0?usp=sharing",
                icon: "notebook-pen"
            },
            {
                title: "공학용 계산기",
                description: "제미나이 캔버스로 쉽게 만드는 공학용 계산기.",
                link: "https://gemini.google.com/share/13270d6dc0cd",
                icon: "calculator"
            },
            {
                title: "10만들기",
                description: "10을 만들 수 있는 숫자를 찾아 연결하는 수학 게임.",
                link: "https://banhxeo86.github.io/plus10/",
                icon: "school"
            },
            {
                title: "뚝딱! 블록 대전",
                description: "쌓기나무 모양을 보며 쌓기나무 개수를 알아보는 수학 게임.",
                link: "https://banhxeo86.github.io/block1/",
                icon: "blocks"
            },
            {
                title: "문장 카드 놀이",
                description: "낱말 카드로 문장을 만들며 문장 구성 요소를 학습하는 자료.",
                link: "https://banhxeo86.github.io/sentence-card/",
                icon: "columns-4"
            },
            {
                title: "연수 주제 생성기",
                description: "교사 자율연수(41조) 주제와 계획을 만들어 주는 도구.",
                link: "https://banhxeo86.github.io/41yeonsu/",
                icon: "lightbulb"
            },
            {
                title: "분류하기 게임",
                description: "전자칠판에서 두 모둠이 겨루는 분류하기 대결 게임.",
                link: "https://banhxeo86.github.io/math2_sorting/",
                icon: "gamepad-directional"
            }
        ]
    },
    {
        category: "Apps script",
        icon: "code-2",
        items: [
            {
                title: "속담 빈칸 게임",
                description: "30초 동안 속담 빈칸을 맞히고 순위가 시트에 저장되는 게임.",
                link: "https://script.google.com/macros/s/AKfycbxIU8W1HTqN8BjruTMy4R74PiyBtI6L5Pb-eo8cEdPLZ_cPQHnNT9AQx5Tqz3mHEX9FiA/exec",
                icon: "puzzle"
            },
            {
                title: "과학토론 문제 생성기",
                description: "구글 API를 활용한 제미나이 기반 과학토론 문제 생성기.",
                link: "https://script.google.com/macros/s/AKfycbwWvSBoxbfo_n_rbjc6Uz9OZQEqQjga9q99mu6GlPg-brHckSE6knQ02bWE4McUij7D/exec",
                icon: "flask-conical"
            },
            {
                title: "학생 답안 제출",
                description: "학생들이 평가 답안지를 제출하여 취합하는 도구.",
                link: "https://script.google.com/macros/s/AKfycbx6-3sTv5srDKlWH8c440ewpL3uxWhyk13OOP1Vf5i-YzQ6nfpo2ylFvJPdlKnfLQ/exec",
                icon: "book-check"
            },
            {
                title: "우리반 소리함",
                description: "칭찬, 건의, 고민을 이름 없이 남기고 교사만 확인하는 도구.",
                link: "https://script.google.com/macros/s/AKfycbyRflrqlk26A76VsQuPKx3o9OSq_YqWxRX2GRKUNoxOtdENL_pvXJ2NX0PhV_Rcjt91/exec",
                icon: "mailbox"
            },
            {
                title: "일기쓰기 도우미",
                description: "학생들이 쓴 일기를 제출하여 DB로 관리하는 웹앱.",
                link: "https://script.google.com/macros/s/AKfycbwp0OPKGbjGiHkZHVt6rg-ggnB0qIx2nr4W0cMunWs/dev",
                icon: "book-text"
            },
            {
                title: "필수연수 이수증 제출 시스템",
                description: "교직원 연말 필수연수 이수 정보를 입력하고 증빙 파일을 간편하게 제출하는 관리 도구.",
                link: "https://script.google.com/macros/s/AKfycbx3fN9_tLRmX9emn14owoGehSVbQlwUI-_Ped9B5GgoPZbLLTE8NUVIeu3vd9zJSGo/exec",
                icon: "file-text"
            },
            {
                title: "연구회 협의록",
                description: "연구회 협의를 위해 작성한 웹앱. 내용 수정 및 작성, 작성된 내용 DB로 자동 저장.",
                link: "https://script.google.com/macros/s/AKfycbzH6XJhjCrXCbXJLJHtrVjOir6hm2du0JO1lVJz-jM/dev",
                icon: "speech"
            }
        ]
    },
    {
        category: "AI Studio",
        icon: "cpu",
        items: [
            {
                title: "우리가 만드는 사회 웹앱",
                description: "개념기반 교육과정 운영을 위한 사회 교과 문제 출제 및 해설 생성 웹앱.",
                link: "https://service-69394360653.asia-south1.run.app/",
                icon: "book-open-text"
            },
            {
                title: "알파벳 매칭게임",
                description: "카드게임 형태로 알파벳 대/소문자를 학습할 수 있는 교육용 게임.",
                link: "https://alphamatch-alphabet-card-memory-game-69394360653.asia-south1.run.app",
                icon: "book-a"
            },
            {
                title: "구구단 카드배틀",
                description: "카드게임 형태로 서로 대결하며 구구단을 학습하는 교육용 게임.",
                link: "https://multiplication-battle-964240085349.asia-south1.run.app",
                icon: "copy-x"
            },
            {
                title: "구구단 카드배틀(교사용)",
                description: "구구단 카드배틀 방 생성 및 학생 관리를 할 수 있는 관리자용 웹앱.",
                link: "https://multiplication-battle-964240085349.asia-south1.run.app/teacher",
                icon: "presentation"
            }
        ]
    },
    {
        category: "기타",
        icon: "more-horizontal",
        items: [
            {
                title: "AI 토론&토의 주제 생성기",
                description: "토론 토의 주제를 생성할 수 있는 스트림릿 기반 웹앱.",
                link: "https://debate-aion.streamlit.app/",
                icon: "messages-square"
            },
            {
                title: "스마트 점수판",
                description: "체육 시간에 활용할 수 있는 스마트 점수판.",
                link: "https://smart-scoreboard1.streamlit.app/",
                icon: "volleyball"
            }
        ]
    }
];
