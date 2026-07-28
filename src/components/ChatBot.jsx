import { useState, useRef, useEffect } from 'react'
import { useI18n } from '../i18n'
import './ChatBot.css'

export default function ChatBot() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [conversationId, setConversationId] = useState(null)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const { t } = useI18n()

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
    setMessages(prev => [...prev, { role: 'assistant', content: '' }])

    try {
      const res = await fetch('/api/customer/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          conversationId: conversationId || undefined,
        }),
      })

      if (!res.ok) throw new Error(`HTTP ${res.status}`)

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let aiContent = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        aiContent += chunk

        setMessages(prev => {
          const updated = [...prev]
          updated[aiIndex] = { role: 'assistant', content: aiContent }
          return updated
        })
      }
    } catch (err) {
      setMessages(prev => {
        const updated = [...prev]
        updated[aiIndex] = {
          role: 'assistant',
          content: `${t('chatError')}: ${err.message}\n\n${t('chatErrorHint')}`,
        }
        return updated
      })
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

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
              {msg.content || (loading && msg.role === 'assistant' ? (
                <span className="typing-indicator">
                  <span></span><span></span><span></span>
                </span>
              ) : '')}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-area" onSubmit={sendMessage}>
        <input
          ref={inputRef}
          type="text"
          className="chat-input"
          placeholder={t('chatPlaceholder')}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        <button
          type="submit"
          className="send-btn"
          disabled={loading || !input.trim()}
        >
          {t('chatSend')}
        </button>
      </form>
    </div>
  )
}
