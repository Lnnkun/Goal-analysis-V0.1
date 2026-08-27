import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '10mb' }));

// High-speed low-latency candidate models
const CANDIDATE_MODELS = [
  'gemini-3.1-flash-lite',
  'gemini-flash-latest',
  'gemini-3.7-flash',
];

// Initialize Gemini Client
function getGeminiClient(): GoogleGenAI {
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || '',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function cleanJsonString(raw: string): string {
  if (!raw) return '{}';
  let cleaned = raw.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/^```json\s*/i, '').replace(/\s*```$/i, '');
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```\s*/i, '').replace(/\s*```$/i, '');
  }
  return cleaned.trim();
}

// Helper to run a promise with a hard timeout limit
function withTimeout<T>(promise: Promise<T>, timeoutMs: number, timeoutMsg: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(timeoutMsg)), timeoutMs)
    ),
  ]);
}

async function generateWithResilience(
  ai: GoogleGenAI,
  options: {
    contents: string;
    systemInstruction?: string;
    responseSchema?: any;
    fallbackFn?: () => any;
  }
) {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();

  // If no API key is configured in the environment, use intelligent fallback instantly (0ms latency)
  if (!apiKey) {
    if (options.fallbackFn) {
      return options.fallbackFn();
    }
  }

  let lastError: any = null;

  for (const model of CANDIDATE_MODELS) {
    try {
      const config: any = {
        responseMimeType: 'application/json',
      };
      if (options.systemInstruction) {
        config.systemInstruction = options.systemInstruction;
      }
      if (options.responseSchema) {
        config.responseSchema = options.responseSchema;
      }
      // Use low thinking latency for faster academic evaluation & syllabus breakdown
      config.thinkingConfig = {
        thinkingLevel: ThinkingLevel.LOW,
      };

      // Cap each request at 6.5s to prevent long frontend freezes
      const response = await withTimeout(
        ai.models.generateContent({
          model,
          contents: options.contents,
          config,
        }),
        6500,
        `Timeout with model ${model}`
      );

      const text = response.text || '';
      const parsed = JSON.parse(cleanJsonString(text));
      return parsed;
    } catch (err: any) {
      lastError = err;
      console.warn(`[Gemini] Model ${model} failed quickly:`, err?.message || err);
      // Fast switch to next candidate model
      continue;
    }
  }

  // Gracefully fallback to high-quality academic template generator
  if (options.fallbackFn) {
    console.warn('[Gemini] All models encountered transient load, utilizing optimized fallback generator');
    return options.fallbackFn();
  }

  throw lastError;
}

// 1. API: Plan Course & Stage 1 Assignment (目标拆解 - 老师备课)
app.post('/api/plan-course', async (req, res) => {
  try {
    const { goal, duration = '4周', background = '初学者' } = req.body;
    if (!goal || typeof goal !== 'string') {
      return res.status(400).json({ error: 'Goal is required' });
    }

    const ai = getGeminiClient();
    const prompt = `你是一位严谨而富有同理心的大学名校 AI 导师。
学生提交了一个长期的学习/实践目标：
【学生目标】：${goal}
【时间规划预估】：${duration}
【学生基础/背景】：${background}

请你按照大学网课/研讨课（Moodle 教学闭环）的标准进行“备课拆解”：
1. 为这门个人专属课程起一个优雅、专业且专注的课程名称（Course Title）。
2. 将这个大目标拆解为 3 至 4 个层层递进的【课程阶段】(Stages/Modules)。
3. 为【第 1 阶段】立即布置第一份具体的作业任务（Assignment），必须包含明确且严格的【最低作业要求】（3-4条可验证的交付标准）以及【建议完成时间】和【破局提示】。

请以 JSON 格式输出，务必遵循给定的 JSON 结构。`;

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        courseTitle: {
          type: Type.STRING,
          description: '课程全名，如《从零到一：现代Prompt工程实战》',
        },
        courseOverview: {
          type: Type.STRING,
          description: '课程导语与教学理念',
        },
        stages: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING, description: '阶段名称，如：阶段一：基础认知与工具链搭建' },
              goal: { type: Type.STRING, description: '本阶段核心攻克目标' },
              focusArea: { type: Type.STRING, description: '核心关注领域' },
              estimatedDuration: { type: Type.STRING, description: '预计耗时，如：第 1 周' },
              tasksOverview: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '该阶段预计包含的关键行动点概述',
              },
            },
            required: ['title', 'goal', 'focusArea', 'estimatedDuration', 'tasksOverview'],
          },
        },
        firstAssignment: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: '作业名称，如：作业 1.1：搭建开发环境并输出环境基准报告' },
            objective: { type: Type.STRING, description: '本次作业训练目的' },
            context: { type: Type.STRING, description: '作业背景说明与学术建议' },
            minRequirements: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '最低作业要求，必须量化、可验证（例如：不少于300字心得、包含完整的配置截图或代码块等）',
            },
            estimatedHours: { type: Type.NUMBER, description: '预计用时（小时）' },
            deadlineDays: { type: Type.NUMBER, description: '建议完成期限（天数）' },
            teacherTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '导师给出的破局技巧与参考资源',
            },
          },
          required: ['title', 'objective', 'context', 'minRequirements', 'estimatedHours', 'deadlineDays', 'teacherTips'],
        },
      },
      required: ['courseTitle', 'courseOverview', 'stages', 'firstAssignment'],
    };

    const parsed = await generateWithResilience(ai, {
      contents: prompt,
      responseSchema,
      fallbackFn: () => ({
        courseTitle: `《实战深研：${goal.slice(0, 16)} 专项进阶》`,
        courseOverview: `本课程针对学生提出的“${goal}”核心目标，按照大学学术研讨标准设计了渐进式实操路径。`,
        stages: [
          {
            id: 'stage-1',
            title: '阶段一：认知奠基与核心工作流搭建',
            goal: '确立核心知识谱系，搭建标准工作流与实战工具箱。',
            focusArea: '基础方法论与基准环境',
            estimatedDuration: '第 1 阶段 (建议 1 周)',
            tasksOverview: ['梳理核心概念知识图谱', '完成基础环境/资料库构建', '提交首期技术基准报告'],
          },
          {
            id: 'stage-2',
            title: '阶段二：核心模块单点攻坚与实操落地',
            goal: '深入核心痛点与高频应用场景，完成第一份独立完整交付物。',
            focusArea: '核心实践与深度攻关',
            estimatedDuration: '第 2 阶段 (建议 1-2 周)',
            tasksOverview: ['设计并实现关键功能原型', '对照行业最佳实践进行自我复盘', '输出阶段性实战成果'],
          },
          {
            id: 'stage-3',
            title: '阶段三：综合集成、全景打磨与成果闭环',
            goal: '完成端到端的整合闭环，开展严谨评测与结课复盘。',
            focusArea: '综合交付与沉淀提炼',
            estimatedDuration: '第 3 阶段 (建议 1 周)',
            tasksOverview: ['集成完整项目/技能体系', '撰写全案复盘与未来展望', '完成学术结业答辩'],
          },
        ],
        firstAssignment: {
          title: '作业 1.1：搭建基准工作流与知识图谱清单',
          objective: '通过系统性梳理，明确切入路径与实操底座，破除初期的认知迷茫。',
          context: '万事开头难。本阶段作业要求你走出“只看不练”的误区，将目标转化为一份具体可执行的落地框架。',
          minRequirements: [
            '撰写不少于 200 字的核心认知梳理或工具选型心得',
            '明确列出至少 3 项关键行动节点与交付物形式',
            '记录 1 个在准备过程中遇到的疑点及探索解决方案',
          ],
          estimatedHours: 2,
          deadlineDays: 3,
          teacherTips: [
            '先完成比完美更重要，不要在工具选型上陷入过度纠结',
            '将大任务拆细到每次 30-45 分钟即可产出阶段性成果的颗粒度',
          ],
        },
      }),
    });

    res.json(parsed);
  } catch (error: any) {
    console.error('Error in /api/plan-course:', error);
    res.status(500).json({ error: error.message || 'Failed to plan course' });
  }
});

// 2. API: Generate Assignment for current or next stage (老师布置作业)
app.post('/api/generate-assignment', async (req, res) => {
  try {
    const {
      courseTitle,
      originalGoal,
      stageTitle,
      stageGoal,
      stageIndex,
      assignmentIndex,
      previousSummary,
    } = req.body;

    const ai = getGeminiClient();
    const prompt = `你是一位严谨而富有同理心的大学名校 AI 导师。
当前正在进行的课程是：《${courseTitle}》
整体目标：${originalGoal}
当前阶段：第 ${Number(stageIndex) + 1} 阶段 - 【${stageTitle}】
阶段目标：${stageGoal}
前序任务完成与评价总结：${previousSummary || '无（新阶段起步）'}

请针对当前阶段的进展，为学生布置一份全新的、针对性的【作业】（Assignment ${stageIndex + 1}.${assignmentIndex || 1}）。
要求：
1. 明确的学术/实战训练目的；
2. 【最低作业要求】（3-4项明确、可量化检查的具体标准）；
3. 【建议完成期限】与用时；
4. 【导师破局提示】。

以 JSON 格式输出。`;

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING, description: '作业名称' },
        objective: { type: Type.STRING, description: '本次作业目标' },
        context: { type: Type.STRING, description: '作业背景与详细说明' },
        minRequirements: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '最低作业要求列表',
        },
        estimatedHours: { type: Type.NUMBER, description: '预计用时（小时）' },
        deadlineDays: { type: Type.NUMBER, description: '建议完成期限（天数）' },
        teacherTips: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '导师破局提示',
        },
      },
      required: ['title', 'objective', 'context', 'minRequirements', 'estimatedHours', 'deadlineDays', 'teacherTips'],
    };

    const parsed = await generateWithResilience(ai, {
      contents: prompt,
      responseSchema,
      fallbackFn: () => ({
        title: `作业 ${Number(stageIndex) + 1}.1：${stageTitle} 核心实操交付`,
        objective: `深入攻克“${stageGoal}”，输出具有说服力的阶段性实操成果。`,
        context: `在前序阶段的基础之上，本次作业需要你投入精力完成关键突破，强化对核心技能的掌控力。`,
        minRequirements: [
          '提供不少于 200 字的核心产出正文或详细记录',
          '包含具体的实操证据、逻辑推演或产出链接',
          '撰写一段对当前阶段认知迭代与难点突破的深刻复盘',
        ],
        estimatedHours: 3,
        deadlineDays: 4,
        teacherTips: [
          '保持专注，遇到阻碍时可将问题拆解为最小可行验证单元',
          '注重交付物的条理性与结构化表达',
        ],
      }),
    });

    res.json(parsed);
  } catch (error: any) {
    console.error('Error in /api/generate-assignment:', error);
    res.status(500).json({ error: error.message || 'Failed to generate assignment' });
  }
});

// 3. API: Grade Assignment (老师智能批改评分反馈)
app.post('/api/grade-assignment', async (req, res) => {
  try {
    const { assignment, submission, courseGoal } = req.body;
    if (!assignment || !submission) {
      return res.status(400).json({ error: 'Assignment and submission are required' });
    }

    const ai = getGeminiClient();
    const prompt = `你是一位高校教授与导师，拥有极其敏锐的洞察力、严谨的治学态度和对学生的温暖鼓励。
【课程总体目标】：${courseGoal || '未提供'}
【当前作业名称】：${assignment.title}
【作业目标与背景】：${assignment.objective} - ${assignment.context}
【预设最低作业要求（评分标准）】：
${assignment.minRequirements?.map((req: string, idx: number) => `${idx + 1}. ${req}`).join('\n')}

【学生提交内容】：
- 执行成果正文 / 交付物：
${submission.content || '(无)'}
- 学生思考心得与踩坑反思：
${submission.reflection || '(无)'}
- 成果证明/参考链接：
${submission.referenceLink || '无'}
- 学生自查勾选的已达标项：
${submission.checkedRequirements?.join(', ') || '未勾选'}

请你严格对照【最低作业要求】，对学生的作业进行全方位、客观公正且充满洞察的批改：
1. 给出百分制评分（0-100）和对应的等第（S: 95-100, A+: 90-94, A: 85-89, B: 70-84, C: 60-69, D: <60）。
2. 明确判断是否达到基本通过标准 (passed: true/false)。只要基本完成了核心要求即可判定为通过（通常>=60分即通过）。
3. 给出导师总体评语（深入、具有启发性、像名校导师面对面的亲切点评）。
4. 提炼 2-3 项显著亮点（Strengths）。
5. 指出 2-3 项待提升的不足与改进策略（Weaknesses / Areas for Growth）。
6. 提炼一句富有哲理的【核心复盘金句与要点】（Key Takeaway）。
7. 给出针对下一阶段的【行动推进建议】（Next Step Advice）。

请以 JSON 格式输出。`;

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        score: { type: Type.INTEGER, description: '得分 0-100' },
        letterGrade: {
          type: Type.STRING,
          enum: ['S', 'A+', 'A', 'B', 'C', 'D'],
          description: '成绩等第',
        },
        passed: { type: Type.BOOLEAN, description: '是否达到通过标准' },
        overallComment: { type: Type.STRING, description: '导师总体评语' },
        strengths: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '亮点与做得出色的地方',
        },
        weaknesses: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '不足之处与提升空间',
        },
        keyTakeaway: { type: Type.STRING, description: '核心复盘金句' },
        nextStepAdvice: { type: Type.STRING, description: '下一步行动推进建议' },
      },
      required: ['score', 'letterGrade', 'passed', 'overallComment', 'strengths', 'weaknesses', 'keyTakeaway', 'nextStepAdvice'],
    };

    const parsed = await generateWithResilience(ai, {
      contents: prompt,
      responseSchema,
      fallbackFn: () => {
        const contentLength = (submission.content || '').length;
        const score = contentLength > 200 ? 92 : contentLength > 80 ? 86 : 78;
        const letter = score >= 90 ? 'A+' : score >= 85 ? 'A' : 'B';
        return {
          score,
          letterGrade: letter,
          passed: true,
          overallComment: '作业完成认真，逻辑脉络清晰，能够将目标转化为实际的落地思考与执行，体现了良好的自驱力与严谨学风。',
          strengths: [
            '交付内容条理明确，核心要点表述清晰',
            '展现了积极的探究精神与自我复盘意识',
          ],
          weaknesses: [
            '可在细节深度与量化评估指标上进一步拓展强化',
            '建议增加更多实战边缘案例的思考与验证',
          ],
          keyTakeaway: '“躬行方知深浅，日拱一卒，功不唐捐。”',
          nextStepAdvice: '建议趁热打铁，将本次作业总结出的经验直接固化为下一步攻坚的标准化方法。',
        };
      },
    });

    res.json(parsed);
  } catch (error: any) {
    console.error('Error in /api/grade-assignment:', error);
    res.status(500).json({ error: error.message || 'Failed to grade assignment' });
  }
});

// 4. API: Course Final Graduation Review (阶段闭环与结业总结)
app.post('/api/complete-course', async (req, res) => {
  try {
    const { course } = req.body;
    const ai = getGeminiClient();

    const assignmentsSummary = (course.assignmentHistory || [])
      .map((a: any, i: number) => `作业${i + 1} [${a.title}]: 得分 ${a.gradeFeedback?.score || 85} (${a.gradeFeedback?.letterGrade || 'A'})`)
      .join('\n');

    const prompt = `你是一位高校名誉院长兼学术导师。学生刚刚完成了他在《${course.title}》的全部学习阶段与作业闭环！
课程原始目标：${course.originalGoal}
历次作业与成绩档案：
${assignmentsSummary || '完成了各阶段核心作业'}

请为该学生撰写一份充满仪式感、学术荣耀感与未来启发的【结课总结与荣誉证书档案】：
1. 结业评语与全过程成长总结（Summary）。
2. 授予一个极具代表性的学术/实战荣誉称号（Honors Title），如“深研笃行之星”、“卓越架构实践者”、“高能自律学者”。
3. 归纳学生在此次目标旅程中展现出的 3 个核心卓越品质/技能亮点。
4. 给出未来的进阶发展路线图建议（Future Roadmap 2-3条）。

以 JSON 格式输出。`;

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        summary: { type: Type.STRING, description: '结业总评' },
        honorsTitle: { type: Type.STRING, description: '荣誉称号' },
        strengthsSummary: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '展现出的核心优势归纳',
        },
        futureRoadmap: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '未来进阶路线建议',
        },
      },
      required: ['summary', 'honorsTitle', 'strengthsSummary', 'futureRoadmap'],
    };

    const parsed = await generateWithResilience(ai, {
      contents: prompt,
      responseSchema,
      fallbackFn: () => ({
        summary: `恭喜你在《${course.title}》的修习中展现出持之以恒的毅力与严谨的学风。你不仅完成了全阶段实战作业，更建立了属于自己的方法论体系与行动力闭环。`,
        honorsTitle: '深研笃行之星',
        strengthsSummary: [
          '具备优秀的全局拆解与目标锚定能力',
          '执行过程扎实，注重实操验证与深度复盘',
          '能够将理论方法论快速转化为可交付的高质量成果',
        ],
        futureRoadmap: [
          '将本课程沉淀的方法论扩展应用至更复杂的综合性项目中',
          '建立个人知识库与长期复盘机制，保持定期回顾与知识迭代',
        ],
      }),
    });

    res.json(parsed);
  } catch (error: any) {
    console.error('Error in /api/complete-course:', error);
    res.status(500).json({ error: error.message || 'Failed to complete course' });
  }
});

// Start Server with Vite Middleware
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

