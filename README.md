# 极简目标学堂 · GoalStudio LMS 

> **基于大学研讨网课闭环理念的极简个人目标达成与 AI 伴学导师平台**  
> *A minimalist personal goal accomplishment platform inspired by academic seminar closed-loop pedagogies and powered by an AI Mentor.*
>
> [https://goalstudio-lms-639118505625.us-east1.run.app](https://goalstudio-lms.ai.studio)

---

## 📖 项目初衷 · Project Motivation

###  中文
大多数个人目标（如学习新技术、写作输出、考证攻坚或建立习惯）之所以半途而废，主要原因在于：
1. **目标过于宏大，缺乏阶梯式拆解**；
2. **缺乏明确的最低交付标准（验收指标）**；
3. **缺乏即时的客观反馈与复盘机制**。

**极简目标学堂（GoalStudio LMS）** 借鉴了大学 Moodle 课程中经典且严谨的**师生互动闭环**模式：
- 将个人长线目标转化为一门**严肃的个人研讨课**。
- 由 **AI 导师** 为你备课拆解大纲，设定逐级作业与**量化验收底线**。
- 学生按期呈交作业，AI 导师严格客观批改、给予定量评分（GPA）与定性复盘指导。
- 最终形成闭环结课，颁发学术荣誉证书并归入结业档案室。
- 全站采用 **Artistic Flair** 典雅学术美学，辅以咖啡馆专注白噪音，帮助学习者进入沉浸心流。

---

###  English
Most long-term self-directed goals (such as mastering a technical stack, content creation, exam prep, or fitness routines) fall short due to three core friction points:
1. **Overwhelming scope** without structured, progressive breakdown;
2. **Lack of explicit minimum deliverable criteria** (concrete acceptance standards);
3. **Absence of objective grading, constructive critique, and reflective learning loops**.

**GoalStudio LMS** translates the proven rigor of university academic seminars and LMS platforms (like Moodle) into a focused personal achievement engine:
- Transforms any ambitious goal into a formal, semester-style **Personal Seminar**.
- An **AI Mentor** prepares the syllabus, breaking down phases into actionable assignments with **mandatory acceptance criteria**.
- Learners execute deliverables, submit reflections, and receive objective AI evaluations (Letter Grades, Strengths, Growth Areas, and Key Takeaways).
- Culminates in a graduation review, conferring a **Formal Certificate of Academic Achievement** stored in your archival portfolio.
- Designed with an **Artistic Flair** editorial aesthetic and ambient cafe white noise to foster pure focus.

---

## 🔄 核心七步闭环 · The 7-Step Academic Loop

```text
[ 1. 选课立项 / Enrollment ] ──► [ 2. 导师备课 / Syllabus ] ──► [ 3. 布置作业 / Assignment ]
                                                                       │
[ 7. 结业证书 / Graduation ] ◄── [ 6. 吸收复盘 / Reflection ] ◄── [ 5. 智能批改 / Evaluation ] ◄── [ 4. 交付做作业 / Submission ]
```

1. **Step 01 · 目标输入（学生选课）**：确立长期大目标、周期（2~12周）与基础水平。
2. **Step 02 · 目标拆解（导师备课）**：AI 导师将大目标分解为 3~4 个递进清晰的学术攻坚阶段。
3. **Step 03 · 任务布置（老师留作业）**：设定明确的训练目的、建议耗时、截止期限与**最低量化验收指标**。
4. **Step 04 · 任务提交（学生做作业）**：提供抽屉式提交通道，支持产出正文、心得反思、外链与自查清单。
5. **Step 05 · 智能批改（老师客观评分）**：对照指标给出 0~100 得分、等第（S/A+/A/B/C）、亮点与待改进项。
6. **Step 06 · 复盘吸收（学生研读要点）**：提炼核心金句与下一步行动指引，确认复盘心得。
7. **Step 07 · 阶段推进与结课荣誉**：解锁下一阶段任务；全部修满后颁发学术结业证书，永久归档。

---

## 🛠️ 技术栈 · Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Motion (Framer Motion)
- **Data Visualization**: Recharts (Phased Milestone Tracker & GPA Analytics)
- **Backend & AI**: Node.js, Express, `@google/genai` (Gemini 3.7 Flash & multi-tier resilience fallback)
- **Audio Engine**: Web Audio API (Synthesized calming warm ambient noise)
- **Storage**: LocalStorage with schema validation & persistent archival state
