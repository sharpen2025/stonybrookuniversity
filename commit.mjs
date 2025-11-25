/* eslint-disable no-console */

import { exec } from "child_process";
import { promisify } from "util";
import inquirer from "inquirer";

const execAsync = promisify(exec);

const keywords = [
  {
    name: "✨ feat - 새로운 기능 추가",
    value: "✨ feat",
  },
  {
    name: "🐛 fix - 버그 수정",
    value: "🐛 fix",
  },
  {
    name: "📝 docs - 문서 수정 및 추가",
    value: "📝 docs",
  },
  {
    name: "🔍 modify - 코드 간단히 수정",
    value: "🔍 modify",
  },
  {
    name: "💄 style - 코드 의미에 영향을 주지 않는 변경사항(코드 포맷팅, 세미콜론 누락 등)",
    value: "💄 style",
  },
  {
    name: "🔨 refactor - 코드 리팩토링(사용하지 않거나 중복된 코드를 정리)",
    value: "🔨 refactor",
  },
  {
    name: "📦 chore - 빌드 부분 혹은 패키지 매니저 수정 사항(예:.gitignore 수정)",
    value: "📦 chore",
  },
];

async function runCommitScript() {
  try {
    // 스테이징된 파일만 확인
    const { stdout } = await execAsync("git diff --cached --name-only");

    // 스테이징된 파일이 없으면 커밋 불가
    if (!stdout.trim()) {
      console.log("커밋할 변경사항이 없습니다.");
      return;
    }

    // 키워드 선택 프롬프트
    const { selectedKeyword } = await inquirer.prompt({
      type: "list",
      name: "selectedKeyword",
      message: "커밋 키워드를 선택하세요:",
      choices: keywords,
    });

    // 커밋 메시지 입력 프롬프트
    const { commitMessage } = await inquirer.prompt({
      type: "input",
      name: "commitMessage",
      message: "커밋 메시지를 입력하세요:",
      validate: (input) => {
        // 메시지 입력해야 커밋 가능
        if (!input.trim()) return "커밋 메시지를 입력해주세요.";
        return true;
      },
    });

    const fullCommitMessage = `${selectedKeyword}: ${commitMessage}`;

    const { stdout: commitStdout } = await execAsync(
      `git commit -m "${fullCommitMessage}"`
    );
    if (commitStdout) {
      console.log("커밋 성공:", commitStdout.trim());
    }
  } catch (error) {
    if (error.message.includes("fatal")) {
      console.error("Git 상태 확인 실패:", error.message);
    } else if (error.message.includes("nothing to commit")) {
      console.error("커밋할 변경사항이 없습니다.");
    } else {
      console.error("커밋 실패:", error.message);
    }
  }
}

runCommitScript();
