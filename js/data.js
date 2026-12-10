// 이 파일의 값만 바꾸면 프로젝트, 기술, 연락처가 페이지에 반영됩니다.
const portfolioData = {
  name: "Game Developer",
  github: "https://github.com/Yun-Jiyeol",
  email: "yir0612@gmail.com",
  phone: "010-2015-6316",
  projects: [
    {
      title: "NewWorld",
      group: "personal",
      category: "대표 프로젝트 · PERSONAL PROJECT · UNITY 3D",
      description: "블록을 설치하고 편집하며 자신만의 3D 공간을 자유롭게 구성하는 월드 제작 프로젝트입니다.",
      tags: ["Unity", "C#", "Chunk", "Shader", "ScriptableObject", "JSON"],
      image: "assets/projects/newworld.png",
      page: "projects/newworld.html",
      github: "https://github.com/Yun-Jiyeol/NewWorld",
      demo: ""
    },
    {
      title: "OneGame Keyboard",
      group: "personal",
      category: "개인 웹게임 프로젝트 · HTML / CSS / JAVASCRIPT",
      description: "5×5 키보드 ASMR 게임. 십자가 범위 입력과 스택 점수 규칙, 키캡 재질·타건음, 개인·세계 기록을 구현한 브라우저 미니게임입니다.",
      tags: ["HTML", "CSS", "JavaScript", "AI 활용 개발", "Cloudflare Pages"],
      image: "assets/projects/keyboard-cover.webp",
      page: "projects/onegame-keyboard.html",
      github: "",
      demo: "https://onegame-five.pages.dev"
    },
    {
      title: "팬 애니메이션 : Anamanaguchi - Miku",
      group: "personal",
      category: "개인 애니메이션 연습 · UNITY 2D",
      description: "Unity로 그림·Sprite·Bone Animation과 영상 연출을 연습해 완성한 개인 팬 애니메이션입니다. 게임이 아닌 영상 제작 프로젝트입니다.",
      tags: ["Unity", "2D Animation", "Sprite", "Bone Animation"],
      image: "assets/projects/miku-cover.webp",
      page: "projects/miku-animation.html",
      github: "",
      demo: "https://youtu.be/SPSjxLUbSBY"
    },
    {
      title: "팬 게임 : Chzzk 연동 채팅 RPG",
      group: "personal",
      category: "개인 개발 · 방송 플랫폼 연동 도구",
      description: "치지직의 채팅·후원 이벤트를 Node.js에서 수신하고 WebSocket·JSON으로 Unity에 전달하는 실시간 방송 연동 시스템입니다.",
      tags: ["Unity", "C#", "Node.js", "OAuth", "Socket.IO", "WebSocket"],
      image: "assets/projects/chzzk-cover.webp",
      page: "projects/chzzk-unity.html",
      github: "",
      demo: ""
    },
    {
      title: "팬 프로그램 : 트리컬 리바이브",
      group: "personal",
      category: "개인 학습 프로젝트 · UNITY 2D",
      description: "캐릭터 표정 전환과 마우스 클릭 반응, Bone Animation을 활용한 볼 꼬집기 상호작용을 구현한 팬 프로젝트입니다.",
      tags: ["Unity", "2D Animation", "Bone Animation", "Interaction", "Live2D"],
      image: "assets/projects/trickcal-cover.webp",
      page: "projects/trickcal.html",
      github: "",
      demo: "https://youtu.be/DHd_4DPS6-U"
    },
    {
      title: "팬 게임 : Muse Dash",
      group: "personal",
      category: "개인 학습 프로젝트 · UNITY 2D",
      description: "2라인 리듬 게임의 클릭·홀드 노트와 캐릭터 애니메이션을 실험한 개인 팬 프로젝트입니다. 학습 중 난이도 조절 문제로 개발을 중단했습니다.",
      tags: ["Unity", "C#", "Rhythm Game", "Sprite", "Bone Animation"],
      image: "assets/projects/muse-dash-cover.webp",
      page: "projects/muse-dash.html",
      github: "",
      demo: "https://youtu.be/h6kORn6_KSU"
    },
    {
      title: "Farmfluencer · 팜플루언서",
      group: "team",
      category: "5인 팀 프로젝트 · UNITY 2D",
      description: "농사와 방송을 결합한 2D 생활 시뮬레이션 RPG. 농사·낚시·NPC·상점·제작·사운드 등 게임 시스템 개발에 참여했습니다.",
      tags: ["Unity", "C#", "2D RPG", "Excel", "Team Project"],
      image: "assets/projects/farmfluencer-cover.webp",
      page: "projects/farmfluencer.html",
      github: "https://github.com/Yun-Jiyeol/Become_Celebrity_on_Farm",
      demo: "https://yunjiyeol.itch.io/farm"
    },
    {
      title: "Spartan XXVII: Fires of Rtan",
      group: "team",
      category: "5인 팀 프로젝트 · UNITY 3D TPS",
      description: "FSM 기반 몬스터 AI, 시야·Raycast 탐지, AI Navigation, 보스 부위별 OBB 충돌과 탄환 오브젝트 풀링을 구현했습니다.",
      tags: ["Unity", "C#", "FSM", "AI Navigation", "OBB", "Pooling"],
      image: "assets/projects/spartan-cover.webp",
      page: "projects/spartan-xxvii.html",
      github: "https://github.com/fishking9112/UnityMaster_Team17",
      demo: "https://youtu.be/uby08K4Ww8U"
    },
    {
      title: "궁수의 전설",
      group: "team",
      category: "5인 팀 프로젝트 · UNITY 2D",
      description: "시작 화면·로비·상점·인벤토리·스테이지 선택 UI를 제작하고, 애니메이션과 바람·보스 기믹 작업에 참여했습니다.",
      tags: ["Unity", "C#", "UI", "Animation", "Team Project"],
      image: "assets/projects/archero-cover.webp",
      page: "projects/archero.html",
      github: "https://github.com/25maru/Archero",
      demo: "https://www.youtube.com/watch?v=ApbGSVOhZLc"
    },
    {
      title: "TextRPG",
      group: "team",
      category: "5인 팀 프로젝트 · C# 콘솔 RPG",
      description: "C#으로 만든 텍스트 RPG. 몬스터·전투·스테이지, 플레이어 스탯, 인벤토리·상점·장비와 게임 저장·불러오기 시스템을 개발했습니다.",
      tags: ["C#", "Console", "RPG", "Battle", "Save / Load"],
      image: "assets/projects/textrpg-cover.webp",
      page: "projects/textrpg.html",
      github: "https://github.com/Yun-Jiyeol/14_TextRPG",
      demo: ""
    }
  ],
  // 각 분야별 요약과 상세 경험. 상세 내용은 카드 클릭 시 펼쳐집니다.
  skills: [
    {
      title: "Game Development", icon: "🎮",
      detail: "Unity · C# · 2D/3D · AI · Raycast · Physics",
      points: [
        "Unity와 C# 기반 2D·3D 개인 및 팀 게임 프로젝트 개발",
        "몬스터의 추적·공격·대기 상태 기반 AI 로직 구현",
        "FSM·AI Navigation 및 거리·시야각·Raycast를 결합한 몬스터 탐지 구현",
        "상황별 Sprite 변경 및 오브젝트 상태 제어",
        "Raycast, 2D Collider, Trigger를 활용한 상호작용 처리",
        "OBB 기반 충돌 판정 로직 구현 및 최적화",
        "씬 전환 및 게임 진행 흐름 관리",
        "AudioSource 기반 BGM·효과음 및 볼륨 관리",
        "성장 단계·계절에 따른 작물 및 나무 상태 전환, 농사·낚시·제작 시스템 구현",
        "NPC 대화 및 계절별 상점 구매·판매 시스템 구현"
      ]
    },
    {
      title: "UI & Animation", icon: "✨",
      detail: "Unity UI · TextMeshPro · DOTween · Bone Animation",
      points: [
        "메뉴·설정·상태창·HUD 등 Unity UI 제작",
        "InputField·Button 등 UI 이벤트 및 사용자 입력 처리",
        "TextMeshPro 기반 대사·로그·타이핑 연출 구현",
        "DOTween을 활용한 UI 전환 및 애니메이션",
        "AudioManager 기반 상황별 효과음 및 거리별 사운드 제어",
        "Coroutine을 활용한 단계별 비동기 연출",
        "Bone Animation을 활용한 2D 캐릭터·오브젝트 애니메이션",
        "Camera Shader 및 Viewport 기반 화면 연출",
        "씬 전환 로딩 화면 및 진행 상태 UI 구현"
      ]
    },
    {
      title: "Data & Architecture", icon: "🗂️",
      detail: "ScriptableObject · Singleton · JSON · CSV · Excel",
      points: [
        "Singleton / Manager 패턴을 활용한 게임 시스템 관리",
        "ScriptableObject 기반 데이터 구조 설계",
        "JSON·CSV·Excel을 활용한 게임 및 설정 데이터 관리",
        "Excel → JSON → ScriptableObject 데이터 변환 및 아이템 ID 기반 조회",
        "게임 설정 저장·불러오기 및 로컬 파일 데이터 처리",
        "오브젝트 활성화·비활성화 및 상태 관리 로직 구현"
      ]
    },
    {
      title: "Optimization", icon: "⚡",
      detail: "Object Pooling · Chunk · Collision Optimization",
      points: [
        "Object Pooling을 활용한 오브젝트 재사용 및 생성·제거 비용 최적화",
        "Chunk 시스템을 활용한 월드·오브젝트 로딩 관리",
        "불필요한 충돌 판정 연산 감소 및 처리 최적화",
        "Enemy·Bullet 오브젝트 풀링 및 반복 파티클 생성 방지 경험"
      ]
    },
    {
      title: "Server & Web", icon: "🌐",
      detail: "Node.js · OAuth · API · HTML / CSS / JavaScript",
      points: [
        "Node.js·Express를 활용한 치지직 API OAuth 인증 및 세션 연결 구조 구현",
        "Socket.IO를 이용한 채팅·후원 이벤트 구독 및 수신 처리",
        "WebSocket·JSON을 통한 Node.js → Unity(C#) 실시간 데이터 전달 및 테스트",
        "HTML·CSS·JavaScript 기반 웹 미니게임 개발 및 학습",
        "5×5 키보드 게임의 Pointer·Touch 입력과 턴·점수 시스템 구현",
        "Web Audio와 localStorage를 활용한 사운드·설정·기록 관리",
        "Cloudflare Pages 배포 및 온라인 세계 기록 API 연동"
      ]
    },
    {
      title: "Tools & Collaboration", icon: "🛠️",
      detail: "Git · Visual Studio · Figma · GIMP 2 · ChatGPT",
      points: [
        "Git / GitHub 기반 팀 프로젝트 버전 관리",
        "Visual Studio를 활용한 C# 코드 작성 및 디버깅",
        "Figma 기반 팀 기획 공유 및 브레인스토밍",
        "GIMP 2를 활용한 게임 이미지·UI 리소스 제작 및 편집",
        "ChatGPT를 활용한 코드 작성 보조·디버깅·기술 학습",
        "Unity Package Manager 및 Asset Store·itch.io 에셋 활용",
        "VTube Studio 기반 Live2D 모델 설정 및 운용",
        "다양한 장르의 게임 플레이·영상 콘텐츠 분석"
      ]
    }
  ]
};
