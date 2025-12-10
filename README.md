# Stony Brook University 웹사이트

이 프로젝트는 Next.js 기반의 다국어 웹사이트입니다.

## 사전 요구사항

- Node.js 18 이상
- pnpm

## 1. 설치 방법

### Mac

1. **Node.js 설치 확인**

   ```bash
   node --version
   ```

   Node.js가 설치되어 있지 않다면 [Node.js 공식 웹사이트](https://nodejs.org/)에서 다운로드하여 설치하세요.

2. **pnpm 설치**

   ```bash
   npm install -g pnpm
   ```

   또는 Homebrew를 사용하는 경우:

   ```bash
   brew install pnpm
   ```

3. **프로젝트 디렉토리로 이동**

   ```bash
   cd /path/to/stonybrookuniversity
   ```

4. **의존성 패키지 설치**
   ```bash
   pnpm install
   ```

### Windows

1. **Node.js 설치 확인**

   - 명령 프롬프트(CMD) 또는 PowerShell을 열고 다음 명령어를 실행:

   ```cmd
   node --version
   ```

   - Node.js가 설치되어 있지 않다면 [Node.js 공식 웹사이트](https://nodejs.org/)에서 Windows용 설치 파일을 다운로드하여 설치하세요.

2. **pnpm 설치**

   - PowerShell을 관리자 권한으로 열고 다음 명령어를 실행:

   ```powershell
   npm install -g pnpm
   ```

3. **프로젝트 디렉토리로 이동**

   ```cmd
   cd C:\path\to\stonybrookuniversity
   ```

4. **의존성 패키지 설치**
   ```cmd
   pnpm install
   ```

## 2. 개발 서버 실행 및 종료

### Mac

**개발 서버 실행:**

```bash
pnpm dev
```

개발 서버가 실행되면 브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 웹사이트를 확인할 수 있습니다.

**개발 서버 종료:**

- 터미널에서 `Ctrl + C`를 누르면 개발 서버가 종료됩니다.

### Windows

**개발 서버 실행:**

```cmd
pnpm dev
```

개발 서버가 실행되면 브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 웹사이트를 확인할 수 있습니다.

**개발 서버 종료:**

- 명령 프롬프트 또는 PowerShell에서 `Ctrl + C`를 누르면 개발 서버가 종료됩니다.

## 3. 번역 작업 방법

이 프로젝트는 `messages` 폴더에 번역 파일을 저장합니다.

### 번역 파일 위치

- 한국어: `messages/ko.json`
- 영어: `messages/en.json`

### 번역 수정 방법

1. **번역 파일 열기**

   - Mac: 텍스트 에디터(예: VS Code, TextEdit)로 `messages/ko.json` 또는 `messages/en.json` 파일을 엽니다.
   - Windows: 메모장, VS Code 등 텍스트 에디터로 `messages\ko.json` 또는 `messages\en.json` 파일을 엽니다.

2. **번역 내용 수정**

   - JSON 파일 내의 `"키": "번역 내용"` 형식으로 되어 있습니다.
   - 예시:

   ```json
   {
     "Navigation": {
       "Home": "홈페이지",
       "About_SBU": "SBU 소개"
     }
   }
   ```

   - 원하는 키를 찾아 번역 내용을 수정합니다.
   - **주의**: JSON 형식을 유지해야 하며, 따옴표와 쉼표를 정확히 사용해야 합니다.

3. **파일 저장**

   - Mac: `Cmd + S` 또는 파일 메뉴에서 저장
   - Windows: `Ctrl + S` 또는 파일 메뉴에서 저장

4. **변경사항 확인**
   - 개발 서버가 실행 중이라면 자동으로 변경사항이 반영됩니다.
   - 브라우저를 새로고침(`F5` 또는 `Cmd/Ctrl + R`)하여 변경된 번역을 확인합니다.

### 번역 키 추가 방법

새로운 번역 키를 추가하려면:

1. `messages/ko.json`과 `messages/en.json` 모두에 동일한 키를 추가해야 합니다.
2. 키의 구조(중첩된 객체)를 동일하게 유지해야 합니다.
3. 예시:
   ```json
   {
     "Navigation": {
       "Home": "홈페이지",
       "New_Key": "새로운 번역"
     }
   }
   ```

### 번역 키 사용 위치

번역 키는 코드에서 다음과 같이 사용됩니다:

**1. 서버 컴포넌트에서 사용 (페이지 파일 등)**

```typescript
import { getTranslations } from "next-intl/server";

export default async function HomePage() {
  const t = await getTranslations("HomePage");

  return <h1>{t("Hero_Title")}</h1>;
}
```

**2. 클라이언트 컴포넌트에서 사용**

```typescript
"use client";
import { useTranslations } from "next-intl";

export default function MyComponent() {
  const t = useTranslations("Navigation");

  return <button>{t("Home")}</button>;
}
```

**번역 키 구조 설명:**

- 번역 파일의 최상위 키(예: `"HomePage"`, `"Navigation"`, `"Common"`)는 **네임스페이스**입니다.
- `getTranslations("HomePage")` 또는 `useTranslations("HomePage")`로 네임스페이스를 지정합니다.
- 그 안의 키(예: `"Hero_Title"`, `"Home"`)를 `t("키이름")` 형식으로 사용합니다.

**예시:**

- `messages/ko.json`의 `"HomePage": { "Hero_Title": "자신의 기대를 뛰어넘으세요" }`는
- 코드에서 `t("Hero_Title")`로 사용하면 현재 언어에 맞는 번역이 표시됩니다.

**주요 네임스페이스:**

- `HomePage`: 홈페이지 번역
- `AboutPage`: SBU 소개 페이지 번역
- `FlyPage`: FLY 프로그램 페이지 번역
- `FlyChinaPage`: FLY@중국 페이지 번역
- `FlyKoreaPage`: FLY@한국 페이지 번역
- `FlyItalyPage`: FLY@이탈리아 페이지 번역
- `ContactPage`: 문의하기 페이지 번역
- `Navigation`: 네비게이션 메뉴 번역
- `Footer`: 푸터 번역
- `Common`: 공통으로 사용되는 번역

### 주의사항

- JSON 파일을 수정할 때 문법 오류가 발생하면 개발 서버가 오류를 표시합니다.
- 따옴표는 반드시 쌍따옴표(`"`)를 사용해야 합니다.
- 마지막 항목 뒤에는 쉼표를 붙이지 않습니다.
- 파일을 저장한 후 개발 서버의 콘솔에서 오류 메시지를 확인하세요.

## 추가 명령어

### Mac

**프로덕션 빌드:**

```bash
pnpm build
```

**프로덕션 서버 실행:**

```bash
pnpm start
```

**린트 검사:**

```bash
pnpm lint
```

### Windows

**프로덕션 빌드:**

```cmd
pnpm build
```

**프로덕션 서버 실행:**

```cmd
pnpm start
```

**린트 검사:**

```cmd
pnpm lint
```

## 4. 내용 수정 및 배포 방법

이 프로젝트는 `main` 브랜치에 커밋하고 push하면 Vercel에 자동으로 배포됩니다.

### Mac

**1. 변경사항 확인:**

```bash
git status
```

**2. 변경된 파일 추가:**

```bash
git add .
```

특정 파일만 추가하려면:

```bash
git add messages/ko.json
```

**3. 커밋 생성:**

```bash
pnpm commit
```

이 명령어를 실행하면 대화형 커밋 메시지 작성 도구가 실행됩니다. 변경 내용에 맞는 커밋 메시지를 선택하거나 입력하세요.

**4. main 브랜치로 push:**

```bash
git push origin main
```

**5. 배포 확인:**

- push가 완료되면 Vercel에서 자동으로 빌드가 시작됩니다.
- Vercel 대시보드에서 배포 상태를 확인할 수 있습니다.
- 배포가 완료되면 변경사항이 웹사이트에 반영됩니다.

### Windows

**1. 변경사항 확인:**

```cmd
git status
```

**2. 변경된 파일 추가:**

```cmd
git add .
```

특정 파일만 추가하려면:

```cmd
git add messages\ko.json
```

**3. 커밋 생성:**

```cmd
pnpm commit
```

이 명령어를 실행하면 대화형 커밋 메시지 작성 도구가 실행됩니다. 변경 내용에 맞는 커밋 메시지를 선택하거나 입력하세요.

**4. main 브랜치로 push:**

```cmd
git push origin main
```

**5. 배포 확인:**

- push가 완료되면 Vercel에서 자동으로 빌드가 시작됩니다.
- Vercel 대시보드에서 배포 상태를 확인할 수 있습니다.
- 배포가 완료되면 변경사항이 웹사이트에 반영됩니다.

### 주의사항

- **main 브랜치에 직접 push하면 자동 배포됩니다.** 신중하게 작업하세요.
- 커밋 메시지는 변경 내용을 명확하게 작성하세요.
- 배포 전에 로컬에서 개발 서버를 실행하여 변경사항을 확인하는 것을 권장합니다.
- 빌드 오류가 발생하면 Vercel 대시보드에서 오류 로그를 확인할 수 있습니다.
