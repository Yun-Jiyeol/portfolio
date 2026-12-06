# Unity 게임 개발 포트폴리오 템플릿

GitHub Pages에 배포 가능한 정적 웹사이트입니다. 프레임워크/빌드 과정은 필요하지 않습니다.

## 먼저 수정할 곳

1. `js/data.js`: 프로젝트 이름, 설명, 사용 기술, GitHub/플레이 링크, 연락처 수정
2. `index.html`: 메인 소개 문구, 자기소개 문장 수정
3. `assets/projects/`: 프로젝트 스크린샷 추가. 예: `project1.png`
4. `js/data.js`에서 이미지 경로를 `assets/projects/project1.png`처럼 설정

프로젝트 카드를 줄이려면 `js/data.js`의 `projects` 배열에서 불필요한 객체를 삭제하세요.

## GitHub Pages 배포 방법

1. GitHub에서 새 공개 저장소(repository)를 만듭니다.
2. 이 폴더의 **내용물**(`index.html`, `css`, `js`, `assets` 등)을 저장소 최상위에 업로드합니다.
3. 저장소의 **Settings → Pages → Build and deployment**에서 `Deploy from a branch`를 고릅니다.
4. Branch를 `main`, 폴더를 `/(root)`로 선택하고 저장합니다.
5. GitHub에서 제공한 Pages 주소로 접속합니다. 배포 반영에는 약간의 시간이 걸릴 수 있습니다.

## 유의사항

- 프로젝트 3개는 내용이 확정되지 않은 **예시**입니다. 실제 프로젝트 내용으로 교체하세요.
- `js/data.js`는 개인정보를 비워 두었습니다. 이메일 등을 넣으면 공개 웹사이트에 노출됩니다.
- 이 템플릿은 순수 HTML/CSS/JS로 만들어져 있어 로컬에서 `index.html`을 열어도 확인할 수 있습니다.


## v6 기술 및 도구 카드 수정

`js/data.js` 파일의 `skills` 배열에서 제목(`title`), 요약(`detail`), 세부 경험(`points`)을 바꾸세요.
카드를 클릭하면 세부 경험이 펼쳐집니다. 프로젝트는 기존의 예시 상태로 유지했습니다.

## 프로젝트 상세 페이지 (v14)

`projects/newworld.html`은 향후 다른 프로젝트에도 사용할 수 있는 공통 상세 페이지 예시입니다.
새 프로젝트를 추가하려면 이 파일을 `projects/새이름.html`로 복사하고 제목, 내용, 이미지, 외부 링크를 변경하세요.
대표 이미지는 `assets/projects/`에 저장하며, 메인 페이지의 `js/data.js` 프로젝트 `page` 속성으로 상세 페이지를 연결합니다.

상세 페이지의 6개 구성: 소개 / 담당 역할 / 구현 기능 / 기술·최적화 / 개발 후기 / 관련 자료.
현재 화면에 표시되는 `기간 추가 예정`과 추가 이미지 영역, 문제 해결 사례 영역은 자료를 확인한 뒤 채우는 자리입니다.
