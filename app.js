// 제국 데모 — 오프라인, 샘플 데이터만 사용합니다. 외부 호출·키 없음.
"use strict";

// 샘플 메일 (데모용, 실제 메일이 아님)
const sampleMails = [
  { category: "contest", label: "공모전", title: "[샘플] 비 마이 에이전트 공모전 마감 연장 안내", status: "답장 필요" },
  { category: "job", label: "구직", title: "[샘플] AI Agent Builder 지원 결과 안내", status: "확인 필요" },
  { category: "security", label: "정보보안 지원사업", title: "[샘플] 강원 ICT 정보보안 지원사업 제출 서류 안내", status: "서류 준비 중" },
  { category: "promo", label: "프로모션", title: "[샘플] Simplilearn 뉴스레터", status: "보관 대상" },
  { category: "info", label: "정보", title: "[샘플] Claude Academy 배지 도착", status: "읽음" }
];

// 샘플 일정 (데모용)
const sampleSchedule = [
  "10:00 — 비 마이 에이전트 보안·배포 점검 (샘플)",
  "11:00 — AI 토큰 사용 및 제출 초안 저장 (샘플)",
  "15:00 — AIFactory 최종 제출 확인 (샘플)"
];

// 샘플 할 일
const sampleTasks = [
  "배지 3개 링크를 제출물에 넣기",
  "보안 점검: API 키·.env 노출 확인",
  "배포 링크 시크릿 모드·모바일 테스트",
  "AIFactory 최종 제출 후 완료 화면 캡처"
];

const tagClass = {
  contest: "tag-contest",
  job: "tag-job",
  security: "tag-security",
  promo: "tag-promo",
  info: "tag-info"
};

function renderMails() {
  const tbody = document.getElementById("mailTable");
  tbody.innerHTML = sampleMails.map(function (m) {
    return "<tr><td><span class=\"tag " + tagClass[m.category] + "\">" + m.label +
      "</span></td><td>" + m.title + "</td><td>" + m.status + "</td></tr>";
  }).join("");
}

function renderSchedule() {
  document.getElementById("scheduleList").innerHTML =
    sampleSchedule.map(function (s) { return "<li>" + s + "</li>"; }).join("");
}

function renderTasks() {
  document.getElementById("taskList").innerHTML =
    sampleTasks.map(function (t) {
      return "<li><label><input type=\"checkbox\"> " + t + "</label></li>";
    }).join("");
}

// 규칙 기반 분류: 키워드만으로 분류합니다. 외부 AI 호출 없음.
function classify(text) {
  const t = (text || "").toLowerCase();
  const has = function () {
    for (let i = 0; i < arguments.length; i++) {
      if (t.indexOf(arguments[i]) !== -1) return true;
    }
    return false;
  };
  if (has("비 마이 에이전트", "공모전", "aifactory", "작품 제출", "배지", "claude academy")) {
    return { label: "공모전", cls: "tag-contest", advice: "마감과 제출 상태를 먼저 확인하세요." };
  }
  if (has("정보보안", "강원 ict", "ict", "보안 지원", "견적", "공급사", "세금완납")) {
    return { label: "정보보안 지원사업", cls: "tag-security", advice: "제출 서류와 견적·일정을 확인하세요." };
  }
  if (has("지원", "면접", "합격", "불합격", "채용", "ai agent builder", "growth engineer", "서류 결과")) {
    return { label: "구직", cls: "tag-job", advice: "답장 기한과 다음 단계를 확인하세요." };
  }
  if (has("할인", "세일", "뉴스레터", "구독", "프로모션", "광고", "simplilearn", "semrush")) {
    return { label: "프로모션", cls: "tag-promo", advice: "중요 메일이 아니면 보관·구독 해지를 검토하세요." };
  }
  return { label: "정보", cls: "tag-info", advice: "읽고 보관하면 됩니다." };
}

const examples = {
  contest: { subject: "비 마이 에이전트 공모전 마감 연장 안내", body: "작품 제출 마감일이 12월 12일 토요일 15시로 연장되었습니다." },
  job: { subject: "AI Agent Builder 서류 결과 안내", body: "지원해주셔서 감사합니다. 면접 일정은 추후 안내드립니다." },
  promo: { subject: "Simplilearn 뉴스레터", body: "이번 주 할인 혜택을 확인하세요." }
};

document.addEventListener("DOMContentLoaded", function () {
  renderMails();
  renderSchedule();
  renderTasks();

  document.getElementById("classifyBtn").addEventListener("click", function () {
    const subject = document.getElementById("subject").value;
    const body = document.getElementById("body").value;
    const result = classify(subject + "\n" + body);
    const box = document.getElementById("result");
    box.style.display = "block";
    box.innerHTML = "분류: <span class=\"tag " + result.cls + "\">" + result.label +
      "</span><br>" + result.advice +
      "<br><span style=\"font-size:13px;color:#6b7280;\">규칙 기반 데모 분류입니다. 서버로 전송되지 않았습니다.</span>";
  });

  document.querySelectorAll("[data-example]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const ex = examples[btn.getAttribute("data-example")];
      document.getElementById("subject").value = ex.subject;
      document.getElementById("body").value = ex.body;
      document.getElementById("classifyBtn").click();
    });
  });

  document.getElementById("addTaskBtn").addEventListener("click", function () {
    sampleTasks.push("샘플 할 일 " + (sampleTasks.length + 1));
    renderTasks();
  });
});
