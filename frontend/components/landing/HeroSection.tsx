import Link from 'next/link'

// The timeline preview component — shows what the product actually does
function TimelinePreview() {
  const events = [
    { type: 'USER_INPUT', name: 'user_question', time: '10:00:01', dur: '', dot: '#64748B', bg: '#F8FAFC', border: '#E2E8F0', col: '#475569' },
    { type: 'LLM_CALL', name: 'openai/gpt-4', time: '10:00:02', dur: '2.3s', dot: '#3B82F6', bg: '#EFF6FF', border: '#BFDBFE', col: '#2563EB' },
    { type: 'TOOL_CALL', name: 'search_flights', time: '10:00:04', dur: '0.8s', dot: '#8B5CF6', bg: '#F5F3FF', border: '#DDD6FE', col: '#7C3AED' },
    { type: 'OUTPUT', name: 'agent_response', time: '10:00:05', dur: '', dot: '#10B981', bg: '#ECFDF5', border: '#A7F3D0', col: '#059669' },
  ]

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-900">support_agent</p>
          <p className="text-xs text-slate-400 font-mono mt-0.5">run_a00949e4...</p>
        </div>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          ● Success
        </span>
      </div>
      <div className="grid grid-cols-4 border-b border-slate-100">
        {[
          { v: '2.4s', l: 'Duration' },
          { v: '4', l: 'Events' },
          { v: '1', l: 'LLM Calls' },
          { v: '0', l: 'Errors' },
        ].map((stat) => (
          <div key={stat.l} className="px-4 py-3 text-center border-r border-slate-100 last:border-0">
            <p className="text-sm font-bold font-mono text-slate-900">{stat.v}</p>
            <p className="text-[10px] text-slate-400 mt-0.5 tracking-wide">{stat.l}</p>
          </div>
        ))}
      </div>
      <div className="p-4 space-y-2">
        {events.map((event, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full shrink-0" style={{ background: event.dot }} />
            <div
              className="flex-1 flex items-center justify-between rounded-lg px-3 py-2 border text-[11px]"
              style={{ background: event.bg, borderColor: event.border }}
            >
              <div className="flex items-center gap-2">
                <span className="font-mono font-semibold" style={{ color: event.col }}>
                  {event.type.replace('_', ' ')}
                </span>
                <span className="text-slate-400 font-mono">{event.name}</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-slate-300">
                {event.dur && <span>{event.dur}</span>}
                <span>{event.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function CodePreview() {
  const lines = [
    { t: 'from kivviq import Kivviq', c: '#93C5FD' },
    { t: '', c: '' },
    { t: 'kivviq = Kivviq(api_key="kvq_...")', c: '#E2E8F0' },
    { t: '', c: '' },
    { t: '@kivviq.trace', c: '#FCD34D' },
    { t: 'def support_agent(query: str):', c: '#7DD3FC' },
    { t: '    response = client.chat.completions.create(', c: '#E2E8F0' },
    { t: '        model="gpt-4",', c: '#E2E8F0' },
    { t: '        messages=[{"role":"user","content":query}]', c: '#E2E8F0' },
    { t: '    )', c: '#E2E8F0' },
    { t: '    return response.choices[0].message.content', c: '#E2E8F0' },
    { t: '', c: '' },
    { t: 'support_agent("Find the latest order status")', c: '#E2E8F0' },
  ]

  return (
    <div className="code-block">
      <div className="px-4 py-3 border-b border-white/5 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <span className="ml-1 text-[11px] text-white/25 font-mono">agent.py</span>
      </div>
      <div className="p-5 font-mono text-[12px] leading-[1.85] overflow-auto">
        {lines.map((line, index) => (
          <div key={index} style={{ color: line.c || 'transparent' }}>
            {line.t || '\u00A0'}
          </div>
        ))}
      </div>
    </div>
  )
}

export function HeroSection() {
  return (
    <section className="relative bg-[#0F172A] grid-bg min-h-screen flex flex-col overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative flex-1 max-w-6xl mx-auto px-6 pt-36 pb-20 w-full">
        <div className="inline-flex items-center gap-2 text-xs font-mono bg-white/5 text-white/60 border border-white/10 px-3 py-1.5 rounded-full mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse-soft" />
          AI agent observability
        </div>

        <h1 className="text-5xl md:text-6xl font-bold tracking-tighter text-white leading-[1.08] mb-5 max-w-3xl">
          Know exactly what your AI agent did.
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            Trace every step.
          </span>
        </h1>

        <p className="text-lg text-white/55 mb-10 max-w-2xl leading-relaxed">
          Kivviq records LLM calls, tool calls, execution events, and errors in one
          timeline—so you can inspect every run instead of guessing from the final response.
        </p>

        <div className="flex flex-wrap gap-3 mb-20">
          <Link
            href="/register"
            className="px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start for free
          </Link>
          <a
            href="https://github.com/DayveLite/Kivviq"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 border border-white/15 text-white/75 text-sm font-medium rounded-lg hover:border-white/30 hover:text-white transition-colors"
          >
            View SDKs on GitHub ↗
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-5 items-start">
          <CodePreview />
          <TimelinePreview />
        </div>
      </div>
    </section>
  )
}
