import { createContext, useContext, useState, useCallback } from 'react'

const translations = {
  zh: {
    // Navbar
    navHome: '首页',
    navChat: 'AI 问答',
    brand: "Jerry's Space",

    // Hero
    heroGreeting: '你好，我是',
    heroRole: 'Java 后端开发工程师 · Spring AI 探索者',
    heroDesc: '热爱技术，专注于后端架构与 AI 应用开发。这是一个展示我作品的个人空间，也内置了一个基于 Spring AI 的智能问答助手。',
    heroChatBtn: '试试 AI 问答',
    heroGithub: 'GitHub',

    // About
    aboutTitle: '关于我',
    aboutSubtitle: '不断学习，持续成长',
    aboutText: '我是一名对技术充满热情的后端工程师，专注于 Java 生态和分布式系统。近期在探索 AI 与后端技术的结合，尝试用 Spring AI 构建智能应用。喜欢写干净的代码，相信好的架构能让复杂变简单。',
    aboutTimeline1: 'Java 后端开发',
    aboutTimeline1Desc: 'Spring Boot + MyBatis 企业级项目开发',
    aboutTimeline2: '微服务架构',
    aboutTimeline2Desc: 'Spring Cloud 微服务拆分与治理',
    aboutTimeline3: 'AI 应用开发',
    aboutTimeline3Desc: 'Spring AI + LLM 智能应用探索',

    // Skills
    skillsTitle: '技术栈',
    skillsSubtitle: '正在使用和关注的技术',
    skillsBackend: '后端',
    skillsAI: 'AI / 数据',
    skillsTools: '工具',

    // Projects
    projectsTitle: '项目展示',
    projectsSubtitle: '一些我做过的东西',
    project1Title: 'AI-J Chat',
    project1Desc: '基于 Spring AI 的智能问答系统，支持 SSE 流式输出、多轮对话记忆、RAG 知识库检索。',
    project2Title: 'investhk-bams-be',
    project2Desc: '企业级后台管理系统后端，包含权限管理、数据导入、审批流等模块。',
    project3Title: '更多项目...',
    project3Desc: '持续开发中，敬请期待。',

    // Chat
    chatTitle: '智能问答助手',
    chatStatus: '基于 Spring AI · 支持多轮对话',
    chatClear: '清空',
    chatEmpty: '有什么想问的？',
    chatEmptyHint: '试试问我关于技术的问题吧',
    chatPlaceholder: '输入消息，按 Enter 发送...',
    chatSend: '发送',
    chatError: '连接失败',
    chatErrorHint: '请确认后端已启动 (localhost:8088)',

    // Footer
    footer: '© 2026 Jerry\'s Space. Built with React + Spring AI.',
  },
  zt: {
    // Navbar
    navHome: '首頁',
    navChat: 'AI 問答',
    brand: "Jerry's Space",

    // Hero
    heroGreeting: '你好，我是',
    heroRole: 'Java 後端開發工程師 · Spring AI 探索者',
    heroDesc: '熱愛技術，專注於後端架構與 AI 應用開發。這是一個展示我作品的個人空間，也內置了一個基於 Spring AI 的智能問答助手。',
    heroChatBtn: '試試 AI 問答',
    heroGithub: 'GitHub',

    // About
    aboutTitle: '關於我',
    aboutSubtitle: '不斷學習，持續成長',
    aboutText: '我是一名對技術充滿熱情的後端工程師，專注於 Java 生態和分布式系統。近期在探索 AI 與後端技術的結合，嘗試用 Spring AI 構建智能應用。喜歡寫乾淨的代碼，相信好的架構能讓複雜變簡單。',
    aboutTimeline1: 'Java 後端開發',
    aboutTimeline1Desc: 'Spring Boot + MyBatis 企業級項目開發',
    aboutTimeline2: '微服務架構',
    aboutTimeline2Desc: 'Spring Cloud 微服務拆分與治理',
    aboutTimeline3: 'AI 應用開發',
    aboutTimeline3Desc: 'Spring AI + LLM 智能應用探索',

    // Skills
    skillsTitle: '技術棧',
    skillsSubtitle: '正在使用和關注的技術',
    skillsBackend: '後端',
    skillsAI: 'AI / 數據',
    skillsTools: '工具',

    // Projects
    projectsTitle: '項目展示',
    projectsSubtitle: '一些我做過的東西',
    project1Title: 'AI-J Chat',
    project1Desc: '基於 Spring AI 的智能問答系統，支持 SSE 流式輸出、多輪對話記憶、RAG 知識庫檢索。',
    project2Title: 'investhk-bams-be',
    project2Desc: '企業級後台管理系統後端，包含權限管理、數據導入、審批流等模塊。',
    project3Title: '更多項目...',
    project3Desc: '持續開發中，敬請期待。',

    // Chat
    chatTitle: '智能問答助手',
    chatStatus: '基於 Spring AI · 支持多輪對話',
    chatClear: '清空',
    chatEmpty: '有什麼想問的？',
    chatEmptyHint: '試試問我關於技術的問題吧',
    chatPlaceholder: '輸入消息，按 Enter 發送...',
    chatSend: '發送',
    chatError: '連接失敗',
    chatErrorHint: '請確認後端已啟動 (localhost:8088)',

    // Footer
    footer: '© 2026 Jerry\'s Space. Built with React + Spring AI.',
  },
  en: {
    // Navbar
    navHome: 'Home',
    navChat: 'AI Chat',
    brand: "Jerry's Space",

    // Hero
    heroGreeting: "Hi, I'm",
    heroRole: 'Java Backend Developer · Spring AI Explorer',
    heroDesc: 'Passionate about technology, focused on backend architecture and AI application development. This is my personal portfolio space, featuring an AI Q&A assistant powered by Spring AI.',
    heroChatBtn: 'Try AI Chat',
    heroGithub: 'GitHub',

    // About
    aboutTitle: 'About Me',
    aboutSubtitle: 'Always learning, always growing',
    aboutText: 'I am a backend engineer passionate about technology, specializing in Java ecosystem and distributed systems. Recently exploring the integration of AI and backend technologies, trying to build intelligent applications with Spring AI. I love writing clean code and believe good architecture makes complexity simple.',
    aboutTimeline1: 'Java Backend Dev',
    aboutTimeline1Desc: 'Spring Boot + MyBatis enterprise project development',
    aboutTimeline2: 'Microservices',
    aboutTimeline2Desc: 'Spring Cloud microservice decomposition and governance',
    aboutTimeline3: 'AI Applications',
    aboutTimeline3Desc: 'Spring AI + LLM intelligent application exploration',

    // Skills
    skillsTitle: 'Tech Stack',
    skillsSubtitle: 'Technologies I use and follow',
    skillsBackend: 'Backend',
    skillsAI: 'AI / Data',
    skillsTools: 'Tools',

    // Projects
    projectsTitle: 'Projects',
    projectsSubtitle: 'Things I\'ve built',
    project1Title: 'AI-J Chat',
    project1Desc: 'An intelligent Q&A system based on Spring AI, supporting SSE streaming, multi-turn conversation memory, and RAG knowledge base retrieval.',
    project2Title: 'investhk-bams-be',
    project2Desc: 'Enterprise backend management system with permission management, data import, approval workflow modules.',
    project3Title: 'More projects...',
    project3Desc: 'Coming soon, stay tuned.',

    // Chat
    chatTitle: 'AI Assistant',
    chatStatus: 'Powered by Spring AI · Multi-turn conversation',
    chatClear: 'Clear',
    chatEmpty: 'What would you like to ask?',
    chatEmptyHint: 'Try asking me about technology',
    chatPlaceholder: 'Type a message, press Enter to send...',
    chatSend: 'Send',
    chatError: 'Connection failed',
    chatErrorHint: 'Please make sure backend is running (localhost:8088)',

    // Footer
    footer: '© 2026 Jerry\'s Space. Built with React + Spring AI.',
  },
}

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')

  const t = useCallback((key) => {
    return translations[lang][key] || key
  }, [lang])

  const toggleLang = useCallback(() => {
    setLang(prev => {
      if (prev === 'en') return 'zt'
      if (prev === 'zt') return 'zh'
      return 'en'
    })
  }, [])

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useI18n() {
  return useContext(LanguageContext)
}
