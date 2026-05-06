import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import { conversations as initialConversations } from '../data/chatData';

export default function MessagesPage() {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeConvId, setActiveConvId] = useState('conv1');
  const [searchQuery, setSearchQuery] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showMobileChat, setShowMobileChat] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const activeConv = conversations.find(c => c.id === activeConvId);

  const filteredConversations = conversations.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getInitials = (name) => name.split(' ').map(n => n[0]).join('');

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages?.length]);

  const selectConversation = (convId) => {
    setActiveConvId(convId);
    setShowMobileChat(true);
    // Clear unread
    setConversations(prev =>
      prev.map(c => c.id === convId ? { ...c, unread: 0 } : c)
    );
    setTimeout(() => inputRef.current?.focus(), 300);
  };

  const sendMessage = () => {
    if (!messageInput.trim()) return;

    const newMsg = {
      id: `m${Date.now()}`,
      sender: 'me',
      text: messageInput.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setConversations(prev =>
      prev.map(c =>
        c.id === activeConvId
          ? { ...c, messages: [...c.messages, newMsg], lastMessage: newMsg.text, lastTime: 'Just now' }
          : c
      )
    );
    setMessageInput('');

    // Simulate typing reply
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const replies = [
        'That sounds great! Let me think about it 🤔',
        'Absolutely! I\'ll get back to you on that.',
        'Cool! Let\'s discuss this more tomorrow 💪',
        'Perfect, I\'ll check and let you know!',
        'Haha nice! 😄 Talk soon!',
      ];
      const reply = {
        id: `m${Date.now() + 1}`,
        sender: 'them',
        text: replies[Math.floor(Math.random() * replies.length)],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setConversations(prev =>
        prev.map(c =>
          c.id === activeConvId
            ? { ...c, messages: [...c.messages, reply], lastMessage: reply.text, lastTime: 'Just now' }
            : c
        )
      );
    }, 1500 + Math.random() * 1000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const emojis = ['😀', '😂', '❤️', '🔥', '👍', '🎉', '🚀', '💡', '✅', '👋', '💪', '🤝', '😎', '🌟', '🎯', '💻'];

  return (
    <motion.div
      className="min-h-screen bg-navy-950"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-4 md:pb-8 h-[calc(100vh-0px)]">
        <div
          className="rounded-2xl overflow-hidden h-[calc(100vh-96px)] flex"
          style={{
            background: 'rgba(15, 29, 50, 0.4)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {/* ══════════ LEFT PANEL: Conversation List ══════════ */}
          <div
            className={`w-full md:w-80 lg:w-96 shrink-0 flex flex-col border-r border-white/5 ${
              showMobileChat ? 'hidden md:flex' : 'flex'
            }`}
          >
            {/* Header */}
            <div className="p-4 border-b border-white/5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-bold text-white">Messages</h2>
                <motion.button
                  className="px-3 py-1.5 rounded-xl text-[11px] font-semibold text-electric-light bg-electric/10 border border-electric/20 hover:bg-electric/20 transition-all cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  + New Chat
                </motion.button>
              </div>

              {/* Search */}
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M10 10L13 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
                <input
                  id="chat-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search conversations..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl text-xs bg-white/5 border border-white/8 text-slate-200 placeholder-slate-500 outline-none focus:border-electric/30 transition-all"
                  style={{ fontFamily: 'var(--font-sans)' }}
                />
              </div>
            </div>

            {/* Conversation List */}
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.map((conv) => (
                <motion.button
                  key={conv.id}
                  onClick={() => selectConversation(conv.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 text-left transition-all cursor-pointer border-l-2 ${
                    activeConvId === conv.id
                      ? 'bg-electric/8 border-electric'
                      : 'border-transparent hover:bg-white/3'
                  }`}
                  whileHover={{ x: 2 }}
                >
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center text-sm font-bold text-white"
                      style={{ background: conv.gradient }}
                    >
                      {getInitials(conv.name)}
                    </div>
                    {conv.online && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-navy-950" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className={`text-sm font-semibold truncate ${
                        activeConvId === conv.id ? 'text-white' : 'text-slate-200'
                      }`}>
                        {conv.name}
                      </h4>
                      <span className={`text-[10px] shrink-0 ml-2 ${
                        conv.unread > 0 ? 'text-electric-light font-bold' : 'text-slate-600'
                      }`}>
                        {conv.lastTime}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-0.5">
                      <p className={`text-xs truncate ${
                        conv.unread > 0 ? 'text-slate-300 font-medium' : 'text-slate-500'
                      }`}>
                        {conv.lastMessage}
                      </p>
                      {conv.unread > 0 && (
                        <span className="ml-2 shrink-0 w-5 h-5 rounded-full bg-electric flex items-center justify-center text-[10px] font-bold text-white">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.button>
              ))}

              {filteredConversations.length === 0 && (
                <div className="px-4 py-12 text-center">
                  <span className="text-2xl block mb-2">🔍</span>
                  <p className="text-sm text-slate-500">No conversations found</p>
                </div>
              )}
            </div>
          </div>

          {/* ══════════ RIGHT PANEL: Chat Window ══════════ */}
          <div className={`flex-1 flex flex-col ${!showMobileChat ? 'hidden md:flex' : 'flex'}`}>
            {activeConv ? (
              <>
                {/* Chat Header */}
                <div
                  className="flex items-center justify-between px-5 py-3 border-b border-white/5"
                  style={{
                    background: 'rgba(15, 29, 50, 0.6)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    {/* Back button (mobile) */}
                    <motion.button
                      className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer"
                      onClick={() => setShowMobileChat(false)}
                      whileTap={{ scale: 0.9 }}
                    >
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M12 3L6 9L12 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </motion.button>

                    <div className="relative">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                        style={{ background: activeConv.gradient }}
                      >
                        {getInitials(activeConv.name)}
                      </div>
                      {activeConv.online && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-navy-950" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{activeConv.name}</h3>
                      <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                        {activeConv.online ? (
                          <>
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                            <span className="text-green-400">Online</span>
                          </>
                        ) : (
                          <span>Last seen recently</span>
                        )}
                        <span className="text-slate-600">•</span>
                        <span>{activeConv.branch}</span>
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1">
                    {[
                      <svg key="call" width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M6.5 3H4.5C3.67 3 3 3.67 3 4.5C3 10.3 7.7 15 13.5 15C14.33 15 15 14.33 15 13.5V11.5L12 10L10.5 11.5C9 10.5 7.5 9 6.5 7.5L8 6L6.5 3Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
                      <svg key="video" width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4.5" width="10" height="9" rx="2" stroke="currentColor" strokeWidth="1.3"/><path d="M12 7.5L16 5V13L12 10.5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
                      <svg key="more" width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="5" r="1" fill="currentColor"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="9" cy="13" r="1" fill="currentColor"/></svg>,
                    ].map((icon, i) => (
                      <motion.button
                        key={i}
                        className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        {icon}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-1">
                  <AnimatePresence initial={false}>
                    {activeConv.messages.map((msg, i) => {
                      const isMe = msg.sender === 'me';
                      const showAvatar = !isMe && (i === 0 || activeConv.messages[i - 1]?.sender !== 'them');
                      const isLastInGroup = i === activeConv.messages.length - 1 || activeConv.messages[i + 1]?.sender !== msg.sender;

                      return (
                        <motion.div
                          key={msg.id}
                          className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'} ${isLastInGroup ? 'mb-3' : 'mb-0.5'}`}
                          initial={{ opacity: 0, y: 15, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 0.25 }}
                        >
                          {/* Avatar for received */}
                          {!isMe && (
                            <div className="w-7 shrink-0">
                              {showAvatar && (
                                <div
                                  className="w-7 h-7 rounded-lg flex items-center justify-center text-[9px] font-bold text-white"
                                  style={{ background: activeConv.gradient }}
                                >
                                  {getInitials(activeConv.name)}
                                </div>
                              )}
                            </div>
                          )}

                          <div className={`max-w-[70%] ${isMe ? 'order-1' : ''}`}>
                            <div
                              className={`px-3.5 py-2.5 text-sm leading-relaxed ${
                                isMe
                                  ? 'rounded-2xl rounded-br-md text-white'
                                  : 'rounded-2xl rounded-bl-md text-slate-200'
                              }`}
                              style={
                                isMe
                                  ? {
                                      background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                                      boxShadow: '0 2px 10px rgba(37,99,235,0.15)',
                                    }
                                  : {
                                      background: 'rgba(255,255,255,0.06)',
                                      border: '1px solid rgba(255,255,255,0.08)',
                                    }
                              }
                            >
                              {msg.text}
                            </div>
                            {isLastInGroup && (
                              <p className={`text-[10px] text-slate-600 mt-1 ${isMe ? 'text-right mr-1' : 'ml-1'}`}>
                                {msg.time}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>

                  {/* Typing Indicator */}
                  <AnimatePresence>
                    {isTyping && (
                      <motion.div
                        className="flex items-end gap-2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                      >
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-[9px] font-bold text-white shrink-0"
                          style={{ background: activeConv.gradient }}
                        >
                          {getInitials(activeConv.name)}
                        </div>
                        <div
                          className="px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-1"
                          style={{
                            background: 'rgba(255,255,255,0.06)',
                            border: '1px solid rgba(255,255,255,0.08)',
                          }}
                        >
                          {[0, 1, 2].map((dot) => (
                            <motion.div
                              key={dot}
                              className="w-2 h-2 rounded-full bg-slate-400"
                              animate={{
                                y: [0, -6, 0],
                                opacity: [0.4, 1, 0.4],
                              }}
                              transition={{
                                duration: 0.8,
                                repeat: Infinity,
                                delay: dot * 0.15,
                                ease: 'easeInOut',
                              }}
                            />
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div ref={messagesEndRef} />
                </div>

                {/* Input Bar */}
                <div className="px-4 py-3 border-t border-white/5">
                  {/* Emoji Picker */}
                  <AnimatePresence>
                    {showEmojiPicker && (
                      <motion.div
                        className="flex flex-wrap gap-1.5 p-3 mb-2 rounded-xl"
                        style={{
                          background: 'rgba(15, 29, 50, 0.9)',
                          border: '1px solid rgba(37,99,235,0.15)',
                        }}
                        initial={{ opacity: 0, y: 10, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={{ opacity: 0, y: 10, height: 0 }}
                      >
                        {emojis.map((emoji) => (
                          <motion.button
                            key={emoji}
                            onClick={() => {
                              setMessageInput(prev => prev + emoji);
                              inputRef.current?.focus();
                            }}
                            className="w-9 h-9 rounded-lg flex items-center justify-center text-lg hover:bg-white/10 transition-all cursor-pointer"
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            {emoji}
                          </motion.button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex items-end gap-2">
                    {/* Emoji Button */}
                    <motion.button
                      onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                      className={`p-2.5 rounded-xl transition-all cursor-pointer ${
                        showEmojiPicker
                          ? 'text-electric-light bg-electric/10'
                          : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/>
                        <circle cx="7" cy="8.5" r="1" fill="currentColor"/>
                        <circle cx="13" cy="8.5" r="1" fill="currentColor"/>
                        <path d="M6.5 12.5C7.5 14 12.5 14 13.5 12.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                      </svg>
                    </motion.button>

                    {/* Attachment Button */}
                    <motion.button
                      className="p-2.5 rounded-xl text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all cursor-pointer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M17 9.5L10.5 16C8.5 18 5.5 18 3.5 16C1.5 14 1.5 11 3.5 9L10 2.5C11.3 1.2 13.5 1.2 14.8 2.5C16.1 3.8 16.1 6 14.8 7.3L8.3 13.8C7.7 14.4 6.7 14.4 6.1 13.8C5.5 13.2 5.5 12.2 6.1 11.6L12 5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </motion.button>

                    {/* Text Input */}
                    <div className="flex-1 relative">
                      <textarea
                        ref={inputRef}
                        id="chat-input"
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type a message..."
                        rows={1}
                        className="w-full px-4 py-2.5 rounded-2xl text-sm bg-white/5 border border-white/10 text-white placeholder-slate-500 outline-none resize-none transition-all focus:border-electric/40 focus:bg-white/8"
                        style={{
                          fontFamily: 'var(--font-sans)',
                          maxHeight: '120px',
                        }}
                      />
                    </div>

                    {/* Send Button */}
                    <motion.button
                      id="btn-send-message"
                      onClick={sendMessage}
                      className={`p-2.5 rounded-xl transition-all cursor-pointer ${
                        messageInput.trim()
                          ? 'text-white bg-electric shadow-[0_0_15px_rgba(37,99,235,0.2)]'
                          : 'text-slate-600 bg-white/5'
                      }`}
                      whileHover={messageInput.trim() ? { scale: 1.1 } : {}}
                      whileTap={messageInput.trim() ? { scale: 0.9 } : {}}
                    >
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M3 17L18 10L3 3V8.5L13 10L3 11.5V17Z" fill="currentColor"/>
                      </svg>
                    </motion.button>
                  </div>
                </div>
              </>
            ) : (
              /* Empty state */
              <div className="flex-1 flex flex-col items-center justify-center p-8">
                <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mb-4">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M4 8C4 6.9 4.9 6 6 6H26C27.1 6 28 6.9 28 8V22C28 23.1 27.1 24 26 24H10L4 28V8Z" stroke="#3b82f6" strokeWidth="2" strokeLinejoin="round"/>
                    <path d="M10 13H22" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M10 17H18" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-1">Your Messages</h3>
                <p className="text-sm text-slate-400 text-center max-w-xs">
                  Select a conversation to start chatting or create a new one
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
