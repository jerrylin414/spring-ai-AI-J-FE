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
    heroDesc: '深耕 Java 后端，探索 AI 应用落地。这里是我的作品集，也内置了一个基于 Spring AI + RAG 的智能问答助手，欢迎体验！',
    heroChatBtn: '试试 AI 问答',
    heroGithub: 'GitHub',

    // About
    aboutTitle: '关于我',
    aboutSubtitle: '不断学习，持续成长',
    aboutText: '我是一名对技术充满热情的后端工程师，深耕 Java 生态，擅长构建高性能、可扩展的企业级系统。工作中主导过从单体架构到微服务的迁移，解决过高并发、分布式事务等实际挑战。近期在探索 AI 与后端技术的结合，尝试用 Spring AI 构建智能应用。喜欢写干净的代码，相信好的架构能让复杂变简单。开源爱好者，欢迎交流！',
    aboutTimeline1: 'Java 后端开发',
    aboutTimeline1Desc: 'Spring Boot + MyBatis 企业级项目，从 0 到 1 搭建核心业务系统',
    aboutTimeline2: '微服务架构',
    aboutTimeline2Desc: 'Spring Cloud 微服务拆分、服务治理、分布式事务实践',
    aboutTimeline3: 'AI 应用开发',
    aboutTimeline3Desc: 'Spring AI + LLM + RAG 智能问答、知识库检索落地',
    aboutTimeline1Year: '2022',
    aboutTimeline2Year: '2024',
    aboutTimeline3Year: '2026',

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
    project3Title: 'AMS Recruitment Platform',
    project3Desc: '香港醫療輔助隊招募管理系統，處理招募、面試、報名、表格生成等業務流程。',
    projectView: '查看项目',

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

    // Contact
    contactTitle: '联系我',
    contactSubtitle: '欢迎交流与合作',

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
    heroDesc: '深耕 Java 後端，探索 AI 應用落地。這裡是我的作品集，也內置了一個基於 Spring AI + RAG 的智能問答助手，歡迎體驗！',
    heroChatBtn: '試試 AI 問答',
    heroGithub: 'GitHub',

    // About
    aboutTitle: '關於我',
    aboutSubtitle: '不斷學習，持續成長',
    aboutText: '我是一名對技術充滿熱情的後端工程師，深耕 Java 生態，擅長構建高性能、可擴展的企業級系統。工作中主導過從單體架構到微服務的遷移，解決過高並發、分散式事務等實際挑戰。近期在探索 AI 與後端技術的結合，嘗試用 Spring AI 構建智能應用。喜歡寫乾淨的代碼，相信好的架構能讓複雜變簡單。開源愛好者，歡迎交流！',
    aboutTimeline1: 'Java 後端開發',
    aboutTimeline1Desc: 'Spring Boot + MyBatis 企業級項目，從 0 到 1 搭建核心業務系統',
    aboutTimeline2: '微服務架構',
    aboutTimeline2Desc: 'Spring Cloud 微服務拆分、服務治理、分散式事務實踐',
    aboutTimeline3: 'AI 應用開發',
    aboutTimeline3Desc: 'Spring AI + LLM + RAG 智能問答、知識庫檢索落地',
    aboutTimeline1Year: '2022',
    aboutTimeline2Year: '2024',
    aboutTimeline3Year: '2026',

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
    project3Title: 'AMS Recruitment Platform',
    project3Desc: '香港醫療輔助隊招募管理系統，處理招募、面試、報名、表格生成等業務流程。',
    projectView: '查看項目',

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

    // Contact
    contactTitle: '聯繫我',
    contactSubtitle: '歡迎交流與合作',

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
    heroDesc: 'Java backend engineer exploring AI application delivery. This is my portfolio, featuring an AI Q&A assistant powered by Spring AI + RAG — feel free to try it out!',
    heroChatBtn: 'Try AI Chat',
    heroGithub: 'GitHub',

    // About
    aboutTitle: 'About Me',
    aboutSubtitle: 'Always learning, always growing',
    aboutText: 'I am a backend engineer passionate about technology, specializing in Java ecosystem and building high-performance enterprise systems. I have led the migration from monolithic to microservices architecture, solving real-world challenges like high concurrency and distributed transactions. Currently exploring the integration of AI with backend technologies, building intelligent applications with Spring AI. Open source enthusiast — feel free to connect!',
    aboutTimeline1: 'Java Backend Dev',
    aboutTimeline1Desc: 'Spring Boot + MyBatis enterprise systems, built from scratch',
    aboutTimeline2: 'Microservices',
    aboutTimeline2Desc: 'Spring Cloud decomposition, service governance, distributed transactions',
    aboutTimeline3: 'AI Applications',
    aboutTimeline3Desc: 'Spring AI + LLM + RAG for intelligent Q&A and knowledge retrieval',
    aboutTimeline1Year: '2022',
    aboutTimeline2Year: '2024',
    aboutTimeline3Year: '2026',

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
    project3Title: 'AMS Recruitment Platform',
    project3Desc: 'Hong Kong Auxiliary Medical Service recruitment management system — handling recruitment, interviews, enrollment, and form generation.',
    projectView: 'View Project',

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

    // Contact
    contactTitle: 'Contact Me',
    contactSubtitle: 'Feel free to reach out for collaboration',

    // Footer
    footer: '© 2026 Jerry\'s Space. Built with React + Spring AI.',
  },
}

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en')

  const t = useCallback((key) => {
    return translations[lang][key] || key
  }, [lang])

  const setLanguage = useCallback((newLang) => {
    setLang(newLang)
    localStorage.setItem('lang', newLang)
  }, [])

  const toggleLang = useCallback(() => {
    setLang(prev => {
      const next = prev === 'en' ? 'zt' : prev === 'zt' ? 'zh' : 'en'
      localStorage.setItem('lang', next)
      return next
    })
  }, [])

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useI18n() {
  return useContext(LanguageContext)
}
