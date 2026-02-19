import { skipPartiallyEmittedExpressions } from "typescript";

export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "docs",
        "style",
        "refactor",
        "perf",
        "test",
        "build",
        "ci",
        "chore",
        "revert",
      ],
    ],
    "subject-full-stop": [0, "never"],
    "body-leading-blank": [2, "always"],
    "footer-leading-blank": [1, "always"],
    "header-max-length": [2, "always", 108],
    "subject-empty": [2, "never"],
    "type-empty": [2, "never"],
    "subject-case": [0],
  },
  prompt: {
    types: [
      { value: "feat", name: "新功能:新增功能" },
      { value: "fix", name: "修复:修复缺陷" },
      { value: "docs", name: "文档:更新文档" },
      { value: "refactor", name: "重构:代码重构（不新增功能也不修复bug）" },
      { value: "perf", name: "性能:提升性能" },
      { value: "test", name: "测试:添加测试" },
      { value: "style", name: "样式:格式调整（不影响代码运行的变动）" },
      { value: "revert", name: "回滚:代码回滚" },
      { value: "chore", name: "工具:构建过程或辅助工具的变动" },
    ],
    scopes: ["root","前端","后端", "projects", "library", "app", "utils"],
    allowCustomScopes: true,
    skipQuestions: ["body", "footer", "footerPrefix", "breaking"], // 跳过详细描述和底部信息
    messages: {
      type: "请选择提交类型:",
      scope: "请选择提交范围(可选):",
      subject: "请简要描述提交(必填):",
      body: "请输入详细描述(可选):",
      footer: "关联的ISSUE或BREAKING CHANGE(可选):",
      confirmCommit: "确认提交？",
    },
  },
};
