import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Kivviq — AI Agent Observability'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          overflow: 'hidden',
          background: '#0F172A',
          color: '#F8FAFC',
          padding: '58px 64px',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ position: 'absolute', width: 520, height: 520, borderRadius: 260, background: '#1D4ED8', opacity: 0.16, right: -100, top: -180, filter: 'blur(8px)' }} />
        <div style={{ position: 'absolute', width: 420, height: 420, borderRadius: 210, background: '#7C3AED', opacity: 0.12, right: 120, bottom: -250 }} />

        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <svg width="58" height="58" viewBox="0 0 128 128">
              <rect width="128" height="128" rx="28" fill="#111827" />
              <path d="M39 25 V103 M39 64 L91 29 M39 64 L91 99" fill="none" stroke="#60A5FA" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="39" cy="25" r="8" fill="#F8FAFC" />
              <circle cx="91" cy="29" r="8" fill="#2563EB" />
              <circle cx="91" cy="99" r="8" fill="#2563EB" />
            </svg>
            <span style={{ fontSize: 42, fontWeight: 700, letterSpacing: -2 }}>kivviq</span>
            <span style={{ marginLeft: 8, color: '#93C5FD', fontSize: 15, letterSpacing: 2, fontWeight: 600 }}>AI AGENT OBSERVABILITY</span>
          </div>

          <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'space-between', gap: 32 }}>
            <div style={{ display: 'flex', flexDirection: 'column', width: 540, paddingTop: 26 }}>
              <div style={{ fontSize: 58, lineHeight: 1.08, fontWeight: 700, letterSpacing: -2 }}>
                See exactly what happened
                <span style={{ display: 'block', color: '#60A5FA' }}>inside your AI agent.</span>
              </div>
              <div style={{ marginTop: 24, fontSize: 21, lineHeight: 1.45, color: '#CBD5E1', maxWidth: 500 }}>
                Trace LLM calls, tool calls, execution events, and errors in one clear timeline.
              </div>
              <div style={{ marginTop: 30, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ background: '#2563EB', padding: '12px 20px', borderRadius: 9, fontSize: 17, fontWeight: 600 }}>Trace your agents</div>
                <div style={{ color: '#94A3B8', fontSize: 16 }}>kivviq.vercel.app</div>
              </div>
            </div>

            <div style={{ width: 430, background: '#FFFFFF', color: '#0F172A', borderRadius: 18, padding: 20, display: 'flex', flexDirection: 'column', boxShadow: '0 24px 60px rgba(0,0,0,0.25)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #E2E8F0', paddingBottom: 14 }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: 16, fontWeight: 700 }}>support_agent</span>
                  <span style={{ fontSize: 11, color: '#94A3B8', marginTop: 4 }}>run_a00949e4...</span>
                </div>
                <span style={{ fontSize: 12, color: '#047857', background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: 20, padding: '5px 10px' }}>● Success</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px solid #E2E8F0' }}>
                {[
                  ['2.4s', 'Duration'],
                  ['4', 'Events'],
                  ['1', 'LLM Calls'],
                  ['0', 'Errors'],
                ].map(([value, label]) => (
                  <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ fontSize: 19, fontWeight: 700 }}>{value}</span>
                    <span style={{ fontSize: 10, color: '#94A3B8', marginTop: 4 }}>{label}</span>
                  </div>
                ))}
              </div>
              {[
                ['USER INPUT', 'user_question', '#64748B', '#F8FAFC'],
                ['LLM CALL', 'openai/gpt-4', '#2563EB', '#EFF6FF'],
                ['TOOL CALL', 'search_orders', '#7C3AED', '#F5F3FF'],
                ['OUTPUT', 'agent_response', '#059669', '#ECFDF5'],
              ].map(([type, name, color, background]) => (
                <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, padding: '11px 12px', background, borderRadius: 8, border: '1px solid #E2E8F0' }}>
                  <span style={{ width: 7, height: 7, borderRadius: 4, background: color }} />
                  <span style={{ fontSize: 11, fontWeight: 700, color, width: 100 }}>{type}</span>
                  <span style={{ fontSize: 11, color: '#64748B' }}>{name}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(148,163,184,0.2)', paddingTop: 18, color: '#64748B', fontSize: 13 }}>
            <span>One trace. Every step.</span>
            <span>Open source SDKs · Developer-first observability</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
