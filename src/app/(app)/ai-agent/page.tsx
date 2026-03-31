'use client'

import { useChat } from 'ai/react'
import { Send, Bot, User, AlertCircle } from 'lucide-react'

export default function AiAgentPage() {
  // @ts-ignore
  const { messages, input, handleInputChange, handleSubmit, isLoading, error } = useChat()

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] animate-in fade-in duration-500">
      <div className="pb-6 border-b border-white/10 shrink-0">
        <h1 className="text-3xl font-bold text-white tracking-tight">AI Assistant</h1>
        <p className="text-white/60 mt-2">Ask questions about inventory, past stocks, and alerts.</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 flex flex-col pt-6">
        {messages.length === 0 && (
          <div className="text-center m-auto opacity-50 flex flex-col items-center">
            <Bot className="w-16 h-16 mb-4" />
            <p>I can help you monitor stock levels, check daily summaries, and find low-stock items.</p>
            <p className="text-sm mt-2">Example: "What items are low on stock?" or "Stock of apples?"</p>
          </div>
        )}
        
        {messages.map((m: any) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[80%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${m.role === 'user' ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'}`}>
                {m.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className={`p-4 rounded-xl text-[0.95rem] leading-relaxed ${m.role === 'user' ? 'bg-blue-600/20 border border-blue-500/10 text-white' : 'bg-white/5 border border-white/10 text-white/90'}`}>
                {m.content}
              </div>
            </div>
          </div>
        ))}

        {error && (
          <div className="flex justify-center mt-4">
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-3 max-w-[80%]">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <p className="text-sm">Error: {error.message}. Please check if you have provided the GOOGLE_GENERATIVE_AI_API_KEY environment variable in your .env.local file.</p>
            </div>
          </div>
        )}
      </div>

      <div className="shrink-0 pt-4 mt-2">
        <form onSubmit={handleSubmit} className="relative flex items-center">
          <input
            className="w-full bg-slate-800/80 border border-white/10 rounded-xl px-4 py-4 pr-12 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
            value={input}
            placeholder="Ask about your inventory..."
            onChange={handleInputChange}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 p-2 rounded-lg bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  )
}
