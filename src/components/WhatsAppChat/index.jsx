"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, BotMessageSquare, ChevronDown, Languages, LayoutList, MessageCircle, RotateCcw, SendHorizontal, X } from "lucide-react"
import { detectLanguage, findIntent, getIntent, getPage, menuTree, welcome } from "./knowledge"

const FOCUS_RING = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
const CHIP = `rounded-full border border-border bg-card px-3 py-1.5 text-left text-xs font-medium text-foreground transition-colors cursor-pointer hover:border-primary hover:text-brand ${FOCUS_RING}`
const CHIP_QUIET = `inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors cursor-pointer hover:bg-muted hover:text-foreground ${FOCUS_RING}`
const SOLID_GREEN = "bg-[#00674b] text-white hover:bg-[#00563f] dark:bg-emerald-700 dark:hover:bg-emerald-600"
const THIN_SCROLLBAR = "[scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]"

const WHATSAPP_NUMBER = "923286477314"
const WHATSAPP_MESSAGE = "Hi Tousif! I visited your portfolio and I'm interested in your services. Can we discuss my project?"

const TEXT = {
  en: {
    menu: "Menu",
    back: "Back",
    newChat: "New Chat",
    otherLanguage: "Roman Urdu",
    whatsapp: "Chat on WhatsApp",
    pickTopic: "What would you like to know about? Pick a topic below, or type your question.",
    pickQuestion: "Pick a question below, or type your own.",
    switched: "Sure, I'll answer in English. What would you like to know?",
    placeholder: "Type your question...",
  },
  ur: {
    menu: "Menu",
    back: "Wapas",
    newChat: "New Chat",
    otherLanguage: "English",
    whatsapp: "WhatsApp par baat karein",
    pickTopic: "Kis baare mein jaanna chahte hain? Neeche se topic chunein, ya apna sawal likhein.",
    pickQuestion: "Neeche se sawal chunein, ya apna sawal likhein.",
    switched: "Theek hai, ab main Roman Urdu mein jawab doonga. Kya jaanna chahte hain?",
    placeholder: "Apna sawal likhein...",
  },
}

const quickTopics = [
  { en: "Services", ur: "Services", id: "services" },
  { en: "Pricing", ur: "Pricing", id: "price" },
  { en: "Portfolio", ur: "Portfolio", id: "portfolio" },
  { en: "Hire Me", ur: "Hire Me", id: "contact" },
]

function BotAvatar() {
  return (
    <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-brand" aria-hidden="true">
      <BotMessageSquare className="h-4 w-4" />
    </div>
  )
}

function TypingDots() {
  return (
    <div className="mb-4 flex items-start gap-2.5 px-4" role="status" aria-label="Assistant is typing">
      <BotAvatar />
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md bg-muted px-4 py-3.5">
        {[0, 200, 400].map((delay) => (
          <span
            key={delay}
            className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce motion-reduce:animate-none"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>
    </div>
  )
}

function ChatMessage({ msg, onLinkClick }) {
  const isUser = msg.from === "user"
  const time = new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  return (
    <div data-from={msg.from} className={`mb-4 flex items-start gap-2.5 px-4 ${isUser ? "justify-end" : ""}`}>
      {!isUser && <BotAvatar />}
      <div className="min-w-0 max-w-[82%]">
        <div className={`whitespace-pre-line px-3.5 py-2.5 text-sm leading-relaxed [overflow-wrap:anywhere] ${
          isUser
            ? "rounded-2xl rounded-br-md bg-[#00674b] text-white dark:bg-emerald-700"
            : "rounded-2xl rounded-tl-md bg-muted text-foreground"
        }`}>
          {msg.text}
        </div>
        {msg.link && (
          <Link
            href={msg.link.href}
            onClick={onLinkClick}
            className={`mt-1.5 inline-flex items-center gap-1.5 rounded-lg px-1 py-1 text-sm font-semibold text-brand hover:underline underline-offset-4 ${FOCUS_RING}`}
          >
            {msg.link.label}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
        <span className={`mt-1 block px-1 text-[11px] text-muted-foreground ${isUser ? "text-right" : ""}`}>{time}</span>
      </div>
    </div>
  )
}

export default function WhatsAppChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [language, setLanguage] = useState("en")
  // null, "top" (list of topics) or the index of an open topic in menuTree
  const [menu, setMenu] = useState(null)
  // Text for the WhatsApp button under the last answer, or null for no button
  const [whatsappText, setWhatsappText] = useState(null)
  const [unreadCount, setUnreadCount] = useState(0)
  const [showScrollBtn, setShowScrollBtn] = useState(false)
  const messagesContainerRef = useRef(null)
  const isOpenRef = useRef(false)
  const lastTopicRef = useRef(null)
  const replyTimerRef = useRef(null)

  const text = TEXT[language]

  const scrollToBottom = useCallback(() => {
    const el = messagesContainerRef.current
    el?.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
  }, [])

  // Bring the last question to the top, so that a long answer is read from its first line
  useEffect(() => {
    const el = messagesContainerRef.current
    if (!el) return
    const questions = el.querySelectorAll('[data-from="user"]')
    const last = questions[questions.length - 1]
    const top = last && !isTyping ? last.offsetTop - 12 : el.scrollHeight
    el.scrollTo({ top, behavior: "smooth" })
  }, [messages, isTyping, isOpen])

  useEffect(() => {
    if (!sessionStorage.getItem("chat_auto_opened")) {
      setUnreadCount(1)
      sessionStorage.setItem("chat_auto_opened", "true")
    }
    return () => clearTimeout(replyTimerRef.current)
  }, [])

  const handleScroll = () => {
    const el = messagesContainerRef.current
    if (el) setShowScrollBtn(el.scrollHeight - el.scrollTop - el.clientHeight > 120)
  }

  /** Shows the typing dots, then the reply. `reply` is { text, link?, whatsapp?, menu? } */
  const sendReply = (reply) => {
    setIsTyping(true)
    setMenu(null)
    setWhatsappText(null)
    clearTimeout(replyTimerRef.current)
    replyTimerRef.current = setTimeout(() => {
      setIsTyping(false)
      setMessages((prev) => [...prev, { from: "bot", text: reply.text, link: reply.link, timestamp: Date.now() }])
      setWhatsappText(reply.whatsapp ?? null)
      setMenu(reply.menu ?? null)
      if (!isOpenRef.current) setUnreadCount((count) => count + 1)
    }, 700)
  }

  const addUserMessage = (message) => setMessages((prev) => [...prev, { from: "user", text: message, timestamp: Date.now() }])

  const answer = (intent, lang, question) => {
    if (intent.topic) lastTopicRef.current = intent.id
    const page = getPage(intent)
    sendReply({
      text: intent[lang],
      link: page && { href: page.href, label: page[lang] },
      whatsapp: intent.ask ? (intent.id === "fallback" ? `Hi Tousif! I have a question: ${question}` : WHATSAPP_MESSAGE) : null,
    })
  }

  const openChat = () => {
    setIsOpen(true)
    isOpenRef.current = true
    setUnreadCount(0)
    if (messages.length === 0 && !isTyping) sendReply({ text: welcome })
  }

  const closeChat = () => {
    setIsOpen(false)
    isOpenRef.current = false
  }

  // On phones the chat covers the page that the link opens
  const handleLinkClick = () => {
    if (window.innerWidth < 640) closeChat()
  }

  const restart = () => {
    setMessages([])
    lastTopicRef.current = null
    sendReply({ text: welcome })
  }

  const askTopic = (item) => {
    addUserMessage(item[language])
    answer(getIntent(item.id), language, item[language])
  }

  const openMenu = () => {
    addUserMessage(text.menu)
    sendReply({ text: text.pickTopic, menu: "top" })
  }

  const openCategory = (categoryIndex) => {
    addUserMessage(menuTree[categoryIndex][language])
    sendReply({ text: text.pickQuestion, menu: categoryIndex })
  }

  const switchLanguage = () => {
    const next = language === "en" ? "ur" : "en"
    setLanguage(next)
    addUserMessage(text.otherLanguage)
    sendReply({ text: TEXT[next].switched })
  }

  const handleSend = () => {
    const question = inputValue.trim()
    if (!question || isTyping) return
    setInputValue("")

    const command = question.toLowerCase()
    if (["new chat", "restart", "reset", "start over"].includes(command)) return restart()

    // A number picks from the open menu
    if (menu !== null && /^[1-9]$/.test(question)) {
      const picked = Number(question) - 1
      if (menu === "top" && menuTree[picked]) return openCategory(picked)
      if (menu !== "top" && menuTree[menu].questions[picked]) return askTopic(menuTree[menu].questions[picked])
    }

    if (["menu", "main menu", "back", "wapas", "wapis"].includes(command)) return openMenu()

    const lang = detectLanguage(question) ?? language
    setLanguage(lang)
    addUserMessage(question)
    answer(findIntent(question, lastTopicRef.current), lang, question)
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        <div className="hidden whitespace-nowrap rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground shadow-md animate-fade-in-up motion-reduce:animate-none md:block">
          Chat with me
        </div>
        <button
          onClick={openChat}
          className={`relative flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg transition-colors cursor-pointer md:h-16 md:w-16 ${SOLID_GREEN} ${FOCUS_RING}`}
          aria-label="Open chat"
        >
          {unreadCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-accent-foreground ring-2 ring-background">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
          <BotMessageSquare className="h-6 w-6 md:h-7 md:w-7" aria-hidden="true" />
        </button>
      </div>
    )
  }

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 sm:inset-x-auto sm:bottom-6 sm:right-6">
      <div
        role="dialog"
        aria-label="AI Assistant"
        className="flex h-[min(600px,calc(100dvh-1.5rem))] w-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-2xl animate-slide-up motion-reduce:animate-none sm:h-[min(600px,calc(100dvh-3rem))] sm:w-[384px]"
      >
        <div className="flex flex-shrink-0 items-center gap-3 bg-[#00674b] px-4 py-3.5 text-white dark:bg-[#064e3b]">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white/15" aria-hidden="true">
            <BotMessageSquare className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-[15px] font-semibold leading-tight">AI Assistant</h3>
            <p className="mt-1 flex items-center gap-1.5 text-xs leading-tight text-white/85">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Online — Ask me anything
            </p>
          </div>
          <button
            onClick={closeChat}
            aria-label="Close chat"
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-white/85 transition-colors cursor-pointer hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative min-h-0 flex-1">
          <div
            ref={messagesContainerRef}
            onScroll={handleScroll}
            role="log"
            aria-live="polite"
            className={`relative h-full overflow-y-auto overscroll-contain pt-4 ${THIN_SCROLLBAR}`}
          >
            {messages.map((msg, i) => <ChatMessage key={i} msg={msg} onLinkClick={handleLinkClick} />)}
            {isTyping && <TypingDots />}
            {whatsappText && !isTyping && (
              <div className="px-4 pb-4">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors ${SOLID_GREEN} ${FOCUS_RING}`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {text.whatsapp}
                </a>
              </div>
            )}
          </div>
          {showScrollBtn && (
            <button
              onClick={scrollToBottom}
              aria-label="Scroll to latest message"
              className={`absolute bottom-3 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md transition-colors cursor-pointer hover:bg-muted ${FOCUS_RING}`}
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex-shrink-0 border-t border-border p-3">
          {!isTyping && messages.length > 0 && (
            <div className={`mb-3 flex max-h-[148px] flex-wrap gap-1.5 overflow-y-auto p-0.5 ${THIN_SCROLLBAR}`}>
              {menu === null && quickTopics.map((topic) => (
                <button key={topic.id} onClick={() => askTopic(topic)} className={CHIP}>
                  {topic[language]}
                </button>
              ))}
              {menu === "top" && menuTree.map((category, i) => (
                <button key={category.en} onClick={() => openCategory(i)} className={CHIP}>
                  <span className="font-bold text-brand">{i + 1}.</span> {category[language]}
                </button>
              ))}
              {typeof menu === "number" && menuTree[menu].questions.map((question, i) => (
                <button key={question.id} onClick={() => askTopic(question)} className={CHIP}>
                  <span className="font-bold text-brand">{i + 1}.</span> {question[language]}
                </button>
              ))}
              {menu !== "top" && (
                <button onClick={openMenu} className={CHIP_QUIET}>
                  {menu === null ? <LayoutList className="h-3 w-3" aria-hidden="true" /> : <ArrowLeft className="h-3 w-3" aria-hidden="true" />}
                  {menu === null ? text.menu : text.back}
                </button>
              )}
              <button onClick={restart} className={CHIP_QUIET}>
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                {text.newChat}
              </button>
              {menu === null && (
                <button onClick={switchLanguage} className={CHIP_QUIET}>
                  <Languages className="h-3 w-3" aria-hidden="true" />
                  {text.otherLanguage}
                </button>
              )}
            </div>
          )}
          <div className="flex items-center gap-2 rounded-xl border border-border bg-background py-1.5 pl-3.5 pr-1.5 transition-colors focus-within:border-primary">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={text.placeholder}
              aria-label={text.placeholder}
              className="min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground sm:text-sm"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isTyping}
              aria-label="Send message"
              className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed disabled:bg-muted! disabled:text-muted-foreground! ${SOLID_GREEN} ${FOCUS_RING}`}
            >
              <SendHorizontal className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
