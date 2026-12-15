const STORAGE_KEY = "portfolio_custom_content_v1";
let isEditing = false;

const toggleEditBtn = document.getElementById("toggleEditBtn");
const resetDataBtn = document.getElementById("resetDataBtn");
const editBanner = document.getElementById("editBanner");
const editableContent = document.getElementById("editableContent");

// 網頁載入時，讀取先前在瀏覽器儲存的修改內容
document.addEventListener("DOMContentLoaded", () => {
  const savedHTML = localStorage.getItem(STORAGE_KEY);
  if (savedHTML) {
    editableContent.innerHTML = savedHTML;
  }
  setEditableState(false);
});

// 切換「編輯模式」與「儲存模式」
toggleEditBtn.addEventListener("click", () => {
  isEditing = !isEditing;
  setEditableState(isEditing);

  if (!isEditing) {
    // 儲存最新修改內容到 localStorage
    localStorage.setItem(STORAGE_KEY, editableContent.innerHTML);
    alert("✅ 已儲存你的修改內容！");
  }
});

// 恢復預設內容
resetDataBtn.addEventListener("click", () => {
  if (confirm("確定要清除所有自訂修改，恢復成原始預設內容嗎？")) {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  }
});

// 設定所有 .editable 元素的可編輯狀態
function setEditableState(active) {
  const elements = document.querySelectorAll(".editable");
  elements.forEach(el => {
    el.setAttribute("contenteditable", active ? "true" : "false");
  });

  if (active) {
    document.body.classList.add("editing-active");
    toggleEditBtn.textContent = "💾 儲存並結束編輯";
    toggleEditBtn.classList.add("saving");
    resetDataBtn.style.display = "inline-block";
    editBanner.style.display = "block";
  } else {
    document.body.classList.remove("editing-active");
    toggleEditBtn.textContent = "✏️ 開啟編輯模式";
    toggleEditBtn.classList.remove("saving");
    resetDataBtn.style.display = "none";
    editBanner.style.display = "none";
  }
}

// 新增技能標籤
function addSkill() {
  const container = document.getElementById("skillsContainer");
  const span = document.createElement("span");
  span.className = "skill-tag editable";
  span.setAttribute("contenteditable", "true");
  span.innerHTML = `新技能名稱 <button class="del-btn edit-only" onclick="removeItem(this)">×</button>`;
  container.appendChild(span);
}

// 新增經歷時間軸項目
function addExperience() {
  const container = document.getElementById("experienceContainer");
  const div = document.createElement("div");
  div.className = "timeline-item";
  div.innerHTML = `
    <button class="del-card-btn edit-only" onclick="removeCard(this)">刪除</button>
    <span class="timeline-date editable" contenteditable="true">時期｜YYYY.MM – YYYY.MM</span>
    <h3 class="editable" contenteditable="true">新經歷標題（點擊修改）</h3>
    <p class="editable" contenteditable="true">請在此輸入你的擔任職務、競賽或學習成果描述。</p>
  `;
  container.prepend(div);
}

// 新增專案作品集卡片
function addProject() {
  const container = document.getElementById("projectsContainer");
  const div = document.createElement("div");
  div.className = "project-card";
  div.innerHTML = `
    <button class="del-card-btn edit-only" onclick="removeCard(this)">刪除</button>
    <div>
      <h3 class="editable" contenteditable="true">新專案名稱（點擊修改）</h3>
      <div class="project-role editable" contenteditable="true">角色分工：請輸入你的負責項目</div>
      <p class="editable" contenteditable="true">請簡述這個專案的核心功能、使用的技術或創作理念。</p>
    </div>
    <a href="#projects" class="project-link editable" contenteditable="true">查看專案細節 →</a>
  `;
  container.appendChild(div);
}

// 刪除單一技能標籤
function removeItem(btn) {
  btn.parentElement.remove();
}

// 刪除整張經歷或作品卡片
function removeCard(btn) {
  btn.parentElement.remove();
}