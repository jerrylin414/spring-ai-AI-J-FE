import { useState, useRef, useEffect, useCallback, useMemo } from 'react'
import { useI18n } from '../i18n'
import client from '../api/client'
import './styles/ChatBot.css'

export default function ChatBot() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [conversationId, setConversationId] = useState(null)
  const [ragMode, setRagMode] = useState(false)
  const [uploadStatus, setUploadStatus] = useState(null)
  const [roles, setRoles] = useState([])
  const [selectedRole, setSelectedRole] = useState('')
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const fileInputRef = useRef(null)
  const abortControllerRef = useRef(null)
  const { t } = useI18n()

  // 获取角色列表
  useEffect(() => {
    client.get('/roles')
      .then(res => {
        const roleList = res.data.object || []
        setRoles(roleList)
        // 默认选中 jerry，不存在则选第一个
        const defaultRole = roleList.find(r => r.roleName === 'jerry')
        setSelectedRole(defaultRole ? defaultRole.roleName : roleList[0]?.roleName || '')
      })
      .catch(err => console.error('获取角色列表失败:', err.message))
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async (e) => {
    e?.preventDefault()
    const text = input.trim()
    if (!text || loading) return

    const userMsg = { role: 'user', content: text }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    const aiIndex = messages.length + 1
    setMessages(prev => [...prev, { role: 'assistant', content: '', displayedContent: '' }])

    const controller = new AbortController()
    abortControllerRef.current = controller

    try {
      const endpoint = ragMode ? '/api/je/chatRag' : '/api/je/chat'
      const params = new URLSearchParams();
      params.append('message', text);
      params.append('role', selectedRole);
      if (conversationId) {
        params.append('conversationId', conversationId || undefined);
      }
      const url = `${endpoint}?${params.toString()}`;



      const res = await fetch(url, {
        method: 'GET',
        signal: controller.signal
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`)

      const newConvId = res.headers.get('X-Conversation-Id')
      if (newConvId) {
        setConversationId(newConvId)
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let aiContent = ''
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() ?? ''

        let delta = ''
        for (const line of lines) {
          if (line.startsWith('data:')) {
            const data = line.slice(5)
            delta += data
          }
        }

        if (delta) {
          aiContent += delta
          setMessages(prev => {
            const updated = [...prev]
            if (!updated[aiIndex]) return prev
            updated[aiIndex] = {
              ...updated[aiIndex],
              role: 'assistant',
              content: aiContent,
              displayedContent: updated[aiIndex].displayedContent || ''
            }
            return updated
          })
        }
      }

      if (buffer.startsWith('data:')) {
        const remaining = buffer.slice(5)
        if (remaining) {
          aiContent += remaining
          setMessages(prev => {
            const updated = [...prev]
            if (!updated[aiIndex]) return prev
            updated[aiIndex] = {
              ...updated[aiIndex],
              role: 'assistant',
              content: aiContent,
              displayedContent: updated[aiIndex].displayedContent || ''
            }
            return updated
          })
        }
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        console.log('用户中止了生成')
      } else {
        setMessages(prev => {
          const updated = [...prev]
          updated[aiIndex] = {
            role: 'assistant',
            content: `${t('chatError')}: ${err.message}\n\n${t('chatErrorHint')}`,
          }
          return updated
        })
      }
    } finally {
      setLoading(false)
      abortControllerRef.current = null
      inputRef.current?.focus()
    }
  }


  const stopGeneration = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }
  }, [])

  // 上传文件到知识库
  const handleUploadFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadStatus({ type: 'loading', message: `正在上传 ${file.name}...` })

    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await client.post('/uploadFileRag', formData)
      setUploadStatus({ type: 'success', message: res.data.message })
    } catch (err) {
      setUploadStatus({ type: 'error', message: `上传失败: ${err.message}` })
    }

    // 3 秒后清除状态
    setTimeout(() => setUploadStatus(null), 3000)
    // 重置 input 以便重复上传同一文件
    e.target.value = ''
  }

  // 打字机效果：只要任意 assistant 消息的 displayedContent 还没追上 content，
  // 就持续逐字显示。与 loading 状态无关——串流结束后仍会把剩余文字逐字打出，
  // 而不是在 loading 翻为 false 时一次性全部显现。
  // 同时推进所有未显示完的消息，避免用户在上一条还没打完时发送新消息导致旧消息停在半截。
  useEffect(() => {
    const hasPending = messages.some(
      m => m.role === 'assistant'
        && (m.displayedContent ?? '').length < (m.content?.length || 0)
    )
    if (!hasPending) return

    const timer = window.setTimeout(() => {
      setMessages(prev => prev.map(m => {
        if (m.role !== 'assistant') return m
        const displayedLen = m.displayedContent?.length || 0
        if (displayedLen < (m.content?.length || 0)) {
          return { ...m, displayedContent: m.content.slice(0, displayedLen + 1) }
        }
        return m
      }))
    }, 25)

    return () => window.clearTimeout(timer)
  }, [messages])

  const clearChat = () => {
    setMessages([])
    setConversationId(null)
  }

  return (
    <div className="chatbot">
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="chat-avatar">AI</div>
          <div>
            <h2 className="chat-title">{t('chatTitle')}</h2>
            <p className="chat-status">
              <span className="status-dot"></span>
              {t('chatStatus')}
            </p>
          </div>
        </div>
        <button className="clear-btn" onClick={clearChat} title={t('chatClear')}>
          {t('chatClear')}
        </button>
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="chat-empty">
            <div className="empty-icon">💬</div>
            <p>{t('chatEmpty')}</p>
            <p className="empty-hint">{t('chatEmptyHint')}</p>
          </div>
        )}

        {messages.map((msg, i) => (
          <div className={`message message-${msg.role}`} key={i}>
            <div className="message-avatar">
              {msg.role === 'user' ? '我' : 'AI'}
            </div>
            <div className="message-bubble">
              {msg.role === 'assistant' ? (
                <>
                  {msg.displayedContent ?? msg.content}
                  {msg.content && msg.displayedContent !== msg.content ? (
                    <span className="typing-cursor" />
                  ) : null}
                </>
              ) : (
                msg.content
              )}
              {!msg.content && loading && msg.role === 'assistant' ? (
                <span className="typing-indicator">
                  <span></span><span></span><span></span>
                </span>
              ) : null}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* 上传状态提示 */}
      {ragMode && uploadStatus && (
        <div className={`upload-status upload-status-${uploadStatus.type}`}>
          {uploadStatus.message}
        </div>
      )}

      {/* 工具栏：角色选择 + RAG 切换 + 上传文件 */}
      <div className="chat-toolbar">
        <select
          className="role-select"
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
          title="选择 AI 角色"
        >
          {roles.map(role => (
            <option key={role.roleName} value={role.roleName}>
              {role.roleLabel || role.roleName}
            </option>
          ))}
        </select>

        <button
          type="button"
          className={`rag-toggle ${ragMode ? 'active' : ''}`}
          onClick={() => setRagMode(prev => !prev)}
          title={ragMode ? '当前使用知识库回答' : '当前普通对话'}
        >
          {ragMode ? '📚 知识库' : '💬 普通'}
        </button>

        {ragMode && (
          <>
            <button
              type="button"
              className="upload-btn"
              onClick={() => fileInputRef.current?.click()}
              title="上传文件到知识库"
            >
              📎 上传
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.txt,.md"
              onChange={handleUploadFile}
              style={{ display: 'none' }}
            />
          </>
        )}
      </div>

      <form className="chat-input-area" onSubmit={sendMessage}>
        <input
          ref={inputRef}
          type="text"
          className="chat-input"
          placeholder={ragMode ? '基于知识库提问...' : t('chatPlaceholder')}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        {loading ? (
          <button
            type="button"
            className="stop-btn"
            onClick={stopGeneration}
            title="停止生成"
          >
            ⏹
          </button>
        ) : (
          <button
            type="submit"
            className="send-btn"
            disabled={!input.trim()}
          >
            {t('chatSend')}
          </button>
        )}
      </form>
    </div>
  )
}
