---
theme: default
title: SdE — Agent Serving Infrastructure
aspectRatio: 16/9
highlighter: shiki
transition: slide-left
drawings:
  enabled: false
colorSchema: light
---

<div class="slidev-layout sde-bookend h-full w-full absolute inset-0 flex flex-col justify-between p-14">
  <div class="flex justify-between items-center border-b border-white/15 pb-4">
    <span class="font-mono text-xs tracking-widest uppercase text-[#B88A3E]">
      Agent Serving Infrastructure · Agentic Web
    </span>
    <span class="font-mono text-xs text-white/70">
      selfdrivingeconomy.com/agentic-web
    </span>
  </div>

  <div class="my-auto max-w-4xl">
    <h1 class="!text-5xl !leading-tight mb-5">
      SdE: <span class="font-serif-accent text-[#B88A3E]">Agent</span> Serving Infrastructure
    </h1>
    <p class="text-xl text-white/85 font-normal leading-relaxed max-w-3xl">
      The Agentic Web — Serving <strong>Billions of Users</strong> to <strong>Millions of Specialist-Owned Agents</strong> Backed by Human Judgement &amp; Accountability.
    </p>
  </div>

  <div class="border-t border-white/15 pt-4 flex justify-between items-center font-mono text-xs text-white/70">
    <span>Orchestrated Stack · PCDN · Full-Duplex Adaptive UI · One-Person Company</span>
    <span class="text-[#B88A3E]">Investor Deck</span>
  </div>
</div>

---

<div class="sde-kicker">02 · The Shift</div>

# From Static Websites to the <span class="font-serif-accent text-[#B88A3E]">Agentic Web</span>

<div class="grid grid-cols-2 gap-5 mt-5">
  <div v-click class="sde-card border-l-4" style="border-left-color: #9EB1B7;">
    <div class="font-mono text-xs uppercase text-[#4E5D62] mb-2">Today · Inference-Only AI Wrappers</div>
    <ul class="text-sm space-y-2 pl-4 m-0">
      <li>Unowned, stateless prompts with <strong>no accountability</strong></li>
      <li>LLM-planned loops are slow, costly, and non-deterministic</li>
      <li>No tenant-isolated context or real-time policy guards</li>
      <li>Chat-only boxes instead of adaptive, multi-modal interfaces</li>
    </ul>
  </div>
  <div v-click class="sde-card border-l-4" style="border-left-color: #0F3D4C;">
    <div class="font-mono text-xs uppercase text-[#B88A3E] mb-2">SdE · Orchestrated Stack</div>
    <ul class="text-sm space-y-2 pl-4 m-0">
      <li>Every agent is <strong>owned &amp; backed by a specialist</strong></li>
      <li>Deterministic control plane — models execute only inside leaf nodes</li>
      <li>Private Context Delivery Network (<strong>PCDN</strong>) + Ed25519 sign-off</li>
      <li><strong>Full-duplex, multi-modal, multi-turn</strong> adaptive UI streaming</li>
    </ul>
  </div>
</div>

<div v-click class="sde-card mt-5 bg-[#F2F0EA] flex items-center justify-between">
  <div class="text-sm font-medium text-[#0F3D4C]">
    Core Insight: The web moved from documents to apps. Now it moves to <strong>owner-governed specialist agents</strong>.
  </div>
  <span class="sde-chip-dark">S<i>d</i>E Stack</span>
</div>

<div class="sde-footer">
  <span>SdE · Agent Serving Infrastructure</span>
  <span><SlideCurrentNo /> / <SlidesTotal /></span>
</div>

---
title: The 5 Pillars of the SdE Stack
---

<div class="sde-kicker">03 · Orchestrated Stack</div>

<div class="flex items-center justify-between mb-3">
  <h1 class="!m-0">The 5 Pillars of the <span class="font-serif-title">S<i>d</i>E Stack</span></h1>
  <div class="flex gap-1.5 items-center bg-white border border-[#D4DCE0] rounded-lg p-1">
    <span class="sde-chip-dark"><i>d</i> Orchestrated Stack</span>
    <span class="text-[11px] px-2 text-[#4E5D62]">Inference-Only AI</span>
  </div>
</div>

<div class="grid grid-cols-12 gap-4 items-stretch">
  <div class="col-span-6 space-y-2">
    <div class="sde-pillar-card active">
      <span class="font-mono text-[11px] font-semibold text-[#B88A3E]">01</span>
      <div>
        <div class="text-xs font-semibold text-[#0F3D4C]">Right Context</div>
        <div class="text-[11px] sde-muted">Secure, private, compounding knowledge.</div>
      </div>
    </div>
    <div class="sde-pillar-card">
      <span class="font-mono text-[11px] font-semibold text-[#B88A3E]">02</span>
      <div>
        <div class="text-xs font-semibold text-[#0F3D4C]">Right Environment</div>
        <div class="text-[11px] sde-muted">Direct integration with real applications, tools, and systems.</div>
      </div>
    </div>
    <div class="sde-pillar-card">
      <span class="font-mono text-[11px] font-semibold text-[#B88A3E]">03</span>
      <div>
        <div class="text-xs font-semibold text-[#0F3D4C]">Right Inference</div>
        <div class="text-[11px] sde-muted">Cost-aware frontier reasoning orchestrated as a modular tool.</div>
      </div>
    </div>
    <div class="sde-pillar-card">
      <span class="font-mono text-[11px] font-semibold text-[#B88A3E]">04</span>
      <div>
        <div class="text-xs font-semibold text-[#0F3D4C]">Right Governance &amp; Scalable Oversight</div>
        <div class="text-[11px] sde-muted">Real-time observability, policy enforcement, predictability, and irreversibility guards.</div>
      </div>
    </div>
    <div class="sde-pillar-card">
      <span class="font-mono text-[11px] font-semibold text-[#B88A3E]">05</span>
      <div>
        <div class="text-xs font-semibold text-[#0F3D4C]">Right Human Judgement &amp; Accountability</div>
        <div class="text-[11px] sde-muted">Only humans hold judgement and accountability.</div>
      </div>
    </div>
  </div>

  <div class="col-span-6 sde-card flex flex-col justify-between p-5">
    <div class="flex justify-between items-center border-b border-[#D4DCE0] pb-2.5">
      <span class="font-mono text-[11px] sde-muted">Pillar 01 of 05</span>
      <span class="sde-chip">S<i>d</i>E Orchestrated Stack</span>
    </div>
    <div class="my-auto py-4">
      <div class="font-serif-title text-4xl text-[#0F3D4C] mb-1">Right Context</div>
      <div class="font-serif-accent text-lg text-[#B88A3E] mb-4">Secure, private, compounding knowledge.</div>
      <p class="text-sm text-[#1B262A] leading-relaxed m-0">
        Every run grounds reasoning in your organization’s <strong>Private Context Delivery Network (PCDN)</strong>: tenant-isolated, permission-scoped, and compounding with each completed workflow.
      </p>
    </div>
    <div class="border-t border-[#D4DCE0] pt-2.5 flex justify-between items-center font-mono text-[11px] sde-muted">
      <span>Zero cross-tenant leakage, compounding institutional memory</span>
      <span class="text-[#0F3D4C]">✓</span>
    </div>
  </div>
</div>

<div class="sde-footer">
  <span>SdE · Agent Serving Infrastructure</span>
  <span><SlideCurrentNo /> / <SlidesTotal /></span>
</div>

---

<div class="sde-kicker">04 · Request Resolution</div>

# Every Request Resolves to an <span class="font-serif-accent text-[#B88A3E]">Owner &amp; Artifacts</span>

<div class="flex items-center justify-between gap-2 my-4">
  <div class="sde-card flex-1 text-center py-2.5">
    <div class="font-mono text-[10px] text-[#B88A3E] uppercase">1. Ingress</div>
    <div class="text-sm font-semibold text-[#0F3D4C]">User Request</div>
  </div>
  <div class="text-[#B88A3E] font-mono text-lg">→</div>
  <div class="sde-card flex-1 text-center py-2.5">
    <div class="font-mono text-[10px] text-[#B88A3E] uppercase">2. Target</div>
    <div class="text-sm font-semibold text-[#0F3D4C]">Which Agent?</div>
  </div>
  <div class="text-[#B88A3E] font-mono text-lg">→</div>
  <div class="sde-card flex-1 text-center py-2.5 border-[#0F3D4C]" style="border-width: 1.5px;">
    <div class="font-mono text-[10px] text-[#B88A3E] uppercase">3. Accountability</div>
    <div class="text-sm font-semibold text-[#0F3D4C]">Agent Owner</div>
  </div>
  <div class="text-[#B88A3E] font-mono text-lg">→</div>
  <div class="sde-card flex-1 text-center py-2.5 bg-[#0F3D4C] text-white">
    <div class="font-mono text-[10px] text-[#B88A3E] uppercase">4. Grounding</div>
    <div class="text-sm font-semibold">Owner Artifacts</div>
  </div>
</div>

<div v-click class="grid grid-cols-4 gap-3 mt-4">
  <div class="sde-card">
    <div class="font-mono text-[11px] font-semibold text-[#B88A3E] mb-1">01 · Objectives</div>
    <p class="text-xs sde-muted m-0">Explicit goals, KPIs, and success criteria that steer every agent turn.</p>
  </div>
  <div class="sde-card">
    <div class="font-mono text-[11px] font-semibold text-[#B88A3E] mb-1">02 · Assets</div>
    <p class="text-xs sde-muted m-0">Proprietary <strong>Data</strong> and the owner’s live <strong>Goods &amp; Service Catalogue</strong>.</p>
  </div>
  <div class="sde-card">
    <div class="font-mono text-[11px] font-semibold text-[#B88A3E] mb-1">03 · Governance</div>
    <p class="text-xs sde-muted m-0">Policies, irreversibility guards, and Ed25519 human approval gates.</p>
  </div>
  <div class="sde-card">
    <div class="font-mono text-[11px] font-semibold text-[#B88A3E] mb-1">04 · Business Logic</div>
    <p class="text-xs sde-muted m-0">Deterministic workflows, pricing rules, constraints, and SLA bounds.</p>
  </div>
</div>

<div class="sde-footer">
  <span>SdE · Agent Serving Infrastructure</span>
  <span><SlideCurrentNo /> / <SlidesTotal /></span>
</div>

---
title: How SdE Orchestrates the Agentic Web
---

<div class="sde-kicker">05 · Live System Architecture</div>

<h1 class="font-serif-title !text-3xl !mb-2">How SdE Orchestrates the Agentic Web</h1>

<div class="flex items-stretch gap-1.5 mt-2">
  <div class="w-[21%] sde-boundary flex flex-col justify-between">
    <div class="sde-boundary-label">Outside Trust Boundary</div>
    <div class="sde-card my-auto border-[#0F3D4C]" style="border-width: 1.5px;">
      <div class="sde-boundary-label text-[#B88A3E]">External Actor</div>
      <div class="text-sm font-bold text-[#0F3D4C] mt-0.5">User</div>
      <div class="text-[11px] sde-muted mb-2">Multi-Turn · Full-Duplex</div>
      <div class="flex flex-wrap gap-1">
        <span class="sde-chip-dark">Voice</span>
        <span class="sde-chip">Adaptive UI</span>
        <span class="sde-chip">Chat</span>
        <span class="sde-chip">Document</span>
      </div>
    </div>
    <div class="text-center font-mono text-[9px] sde-muted">Ingress / Egress</div>
  </div>
  <div class="flex flex-col justify-center items-center gap-1 px-0.5">
    <span class="sde-arrow-pill">Req →</span>
    <span class="font-mono text-[10px] font-bold text-[#B88A3E]">⇄</span>
    <span class="sde-arrow-pill">← Res</span>
  </div>
  <div class="flex-1 flex flex-col gap-1">
    <div class="sde-boundary">
      <div class="sde-boundary-label mb-1">Outside Trust Boundary · External Enterprise &amp; Founder Assets</div>
      <div class="grid grid-cols-3 gap-1.5">
        <div class="bg-white border border-[#D4DCE0] rounded-md p-1.5">
          <div class="font-mono text-[9px] text-[#B88A3E] uppercase">Private Knowledge</div>
          <div class="text-[11px] font-semibold text-[#0F3D4C]">PCDN</div>
          <div class="text-[9.5px] sde-muted leading-tight">Tenant-isolated context</div>
        </div>
        <div class="bg-white border border-[#D4DCE0] rounded-md p-1.5">
          <div class="font-mono text-[9px] text-[#B88A3E] uppercase">Tools &amp; Systems</div>
          <div class="text-[11px] font-semibold text-[#0F3D4C]">Environment</div>
          <div class="text-[9.5px] sde-muted leading-tight">Live apps, APIs, ledgers</div>
        </div>
        <div class="bg-white border border-[#D4DCE0] rounded-md p-1.5">
          <div class="font-mono text-[9px] text-[#B88A3E] uppercase">Domain Rules</div>
          <div class="text-[11px] font-semibold text-[#0F3D4C]">Business Logic</div>
          <div class="text-[9.5px] sde-muted leading-tight">Policies &amp; constraints</div>
        </div>
      </div>
    </div>
    <div class="flex justify-center items-center gap-2">
      <span class="sde-arrow-pill">↕ Scoped Access (Read / Execute)</span>
    </div>
    <div class="sde-boundary-core flex-1">
      <div class="flex justify-between items-center mb-1.5">
        <span class="font-serif-title text-base font-semibold text-[#0F3D4C]">S<i>d</i>E Architecture</span>
        <span class="sde-chip-dark !text-[9px] !py-0.5">INSIDE TRUST BOUNDARY</span>
      </div>
      <div class="grid grid-cols-2 gap-1.5 mb-1.5">
        <div class="border border-[#0F3D4C] rounded-md p-1.5 bg-white">
          <div class="font-mono text-[9px] text-[#B88A3E] uppercase">Interface Runtime</div>
          <div class="text-[11px] font-semibold text-[#0F3D4C]">Agent Server</div>
          <div class="text-[9.5px] sde-muted leading-tight">Multi-modal adaptive UI &amp; barge-in</div>
        </div>
        <div class="border border-[#0F3D4C] rounded-md p-1.5 bg-white">
          <div class="font-mono text-[9px] text-[#B88A3E] uppercase">Control Plane</div>
          <div class="text-[11px] font-semibold text-[#0F3D4C]">Agency &amp; Orchestration</div>
          <div class="text-[9.5px] sde-muted leading-tight">Planning, Progress, Performance, Protect</div>
        </div>
      </div>
      <div class="border border-[#D4DCE0] rounded-md p-1.5 bg-white">
        <div class="font-mono text-[9px] text-[#B88A3E] uppercase mb-1">Agent Registry · Lifecycle &amp; Capability Store</div>
        <div class="grid grid-cols-3 gap-1.5 text-[9.5px]">
          <div class="bg-[#FAF9F6] rounded px-1.5 py-1"><strong class="text-[#0F3D4C]">Versioned Packages</strong><div class="sde-muted">Portable specs</div></div>
          <div class="bg-[#FAF9F6] rounded px-1.5 py-1"><strong class="text-[#0F3D4C]">Agent Evolution</strong><div class="sde-muted">Refinement</div></div>
          <div class="bg-[#FAF9F6] rounded px-1.5 py-1"><strong class="text-[#0F3D4C]">One-Person Co.</strong><div class="sde-muted">Founder-scale</div></div>
        </div>
      </div>
    </div>
    <div class="flex justify-center items-center gap-2">
      <span class="sde-arrow-pill">↕ Ed25519 Final Sign-Off</span>
    </div>
    <div class="sde-boundary">
      <div class="flex items-center justify-between">
        <div>
          <div class="font-mono text-[9px] text-[#B88A3E] uppercase">Final Authority · Outside Trust Boundary</div>
          <div class="text-xs font-semibold text-[#0F3D4C]">Human Judgement &amp; Accountability</div>
        </div>
        <span class="text-[9.5px] sde-muted">Irreversible commitments &amp; strategy</span>
      </div>
    </div>
  </div>
  <div class="flex flex-col justify-center items-center gap-1 px-0.5">
    <span class="sde-arrow-pill">Call →</span>
    <span class="font-mono text-[10px] font-bold text-[#B88A3E]">⇄</span>
    <span class="sde-arrow-pill">← Out</span>
  </div>
  <div class="w-[21%] sde-boundary flex flex-col justify-between">
    <div class="sde-boundary-label">Outside Trust Boundary</div>
    <div class="sde-card my-auto">
      <div class="sde-boundary-label text-[#B88A3E]">Swappable Reasoning</div>
      <div class="text-sm font-bold text-[#0F3D4C] mt-0.5 mb-1">Inference / Models</div>
      <p class="text-[10px] sde-muted leading-relaxed m-0">
        Local SLMs &amp; Cloud LLMs treated as <strong>untrusted external tools</strong> — no raw credentials or autonomous control.
      </p>
    </div>
    <div class="text-center font-mono text-[9px] sde-muted">Guarded Boundary</div>
  </div>
</div>

<div class="sde-footer">
  <span>SdE · Agent Serving Infrastructure</span>
  <span><SlideCurrentNo /> / <SlidesTotal /></span>
</div>

---

<div class="sde-kicker">06 · Agency Stack and Lean System Design</div>

# LLM Inference Is <span class="font-serif-accent text-[#B88A3E] text-4xl">Never</span> Used for Planning

<p class="text-sm sde-muted mb-4">
  Interest Preserving Agency — <strong>Planning, Progress, Performance, Protect</strong> — compiled deterministically from owner assets and policy rules. Models execute strictly inside leaf nodes.
</p>

<div v-click class="my-4">

```mermaid {scale: 0.88}
%%{init: {'theme': 'base', 'themeVariables': { 'primaryColor': '#0F3D4C', 'primaryTextColor': '#FAF9F6', 'primaryBorderColor': '#0F3D4C', 'lineColor': '#B88A3E'}}}%%
flowchart LR
    R["User<br/>Request"] --> A["Owner Assets &amp;<br/>Business Logic"]
    A --> D["Deterministic<br/>DAG Compiler"]
    D --> P["Policy Pruning<br/>(governance/)"]
    P --> E["MCP Tools &amp;<br/>Bounded Inference"]
    E --> V["Validation &amp;<br/>Credit Assignment"]
```

</div>

<div v-click class="grid grid-cols-3 gap-4 mt-5 text-xs">
  <div class="sde-card">
    <strong class="text-[#0F3D4C]">Reproducible DAGs</strong>
    <div class="sde-muted mt-1">Same inputs and policy version produce the exact same execution graph.</div>
  </div>
  <div class="sde-card">
    <strong class="text-[#0F3D4C]">Compile-Time Safety</strong>
    <div class="sde-muted mt-1">Disallowed actions are pruned before any tool or model is invoked.</div>
  </div>
  <div class="sde-card">
    <strong class="text-[#0F3D4C]">Attributed Unit Economics</strong>
    <div class="sde-muted mt-1">Token and tool costs map directly to DAG node credit assignment.</div>
  </div>
</div>

<div class="sde-footer">
  <span>SdE · Agent Serving Infrastructure</span>
  <span><SlideCurrentNo /> / <SlidesTotal /></span>
</div>

---

<div class="sde-kicker">07 · Interface Engine</div>

# Interactive &amp; Adaptive <span class="font-serif-accent text-[#B88A3E]">Full-Duplex</span> Agentic Interfaces

<p class="text-sm sde-muted mb-3">
  <strong>Multi-Modal, Multi-Turn</strong> interface generation and streaming — moving beyond static chat boxes.
</p>

<div class="grid grid-cols-2 gap-4 my-3">
  <div v-click class="sde-card border-l-4" style="border-left-color: #B88A3E;">
    <h2>Source A · Direct Link / <code>&lt;sde-agent&gt;</code></h2>
    <p class="text-xs sde-muted mb-2">Embed any specialist agent directly on the open web</p>
    <ul class="text-xs space-y-1.5 pl-4 m-0">
      <li>Resolves Edge KV <code>agent-card.json</code> in <strong>&lt;50 ms</strong></li>
      <li>Skips vector discovery and binds straight into the session</li>
    </ul>
  </div>
  <div v-click class="sde-card border-l-4" style="border-left-color: #0F3D4C;">
    <h2>Source B · Search Engine Intent</h2>
    <p class="text-xs sde-muted mb-2">Open-ended intent routed via <code>POST /v1/search/orchestrate</code></p>
    <ul class="text-xs space-y-1.5 pl-4 m-0">
      <li>Hybrid <code>StreamingDiskANN</code> + GIN lexical retrieval</li>
      <li>Scored and ranked by deterministic <code>AgentRank</code></li>
    </ul>
  </div>
</div>

<div v-click class="sde-card mt-4 flex items-center justify-between gap-3 bg-white">
  <div class="text-center flex-1">
    <div class="sde-pill">1. Schema Gate</div>
    <div class="text-[11px] mt-1 sde-muted">Validate I/O contract</div>
  </div>
  <div class="text-[#B88A3E] font-mono">→</div>
  <div class="text-center flex-1">
    <div class="sde-pill">2. Adaptive UI Stream</div>
    <div class="text-[11px] mt-1 sde-muted">Full-duplex <code>sde.ui.v1</code></div>
  </div>
  <div class="text-[#B88A3E] font-mono">→</div>
  <div class="text-center flex-1">
    <div class="sde-pill">3. Multi-Modal Turns</div>
    <div class="text-[11px] mt-1 sde-muted">Voice · UI · Chat · Doc</div>
  </div>
  <div class="text-[#B88A3E] font-mono">→</div>
  <div class="text-center flex-1">
    <div class="sde-pill">4. Epoch Barge-In</div>
    <div class="text-[11px] mt-1 sde-muted">Instant cancellation</div>
  </div>
</div>

<div class="sde-footer">
  <span>SdE · Agent Serving Infrastructure</span>
  <span><SlideCurrentNo /> / <SlidesTotal /></span>
</div>

---
title: Self-Driving Economy Architecture
---

<div class="sde-kicker">08 · Architecture Roadmap</div>

<div class="flex items-end justify-between mb-6">
  <h1 class="font-serif-title !text-4xl !m-0">Self-Driving Economy Architecture</h1>
  <span class="font-mono text-xs text-[#0F3D4C]">selfdrivingeconomy.com/agentic-web →</span>
</div>

<div class="grid grid-cols-4 gap-4 my-4">
  <div class="sde-phase-card active">
    <div class="font-mono text-xs font-semibold text-[#B88A3E] mb-3">01</div>
    <div class="text-base font-semibold text-[#0F3D4C] mb-1">Platform Foundation</div>
    <div class="text-xs sde-muted">Package, Registry, Server</div>
  </div>
  <div class="sde-phase-card">
    <div class="font-mono text-xs font-semibold text-[#B88A3E] mb-3">02</div>
    <div class="text-base font-semibold text-[#0F3D4C] mb-1">Connect &amp; Integrate</div>
    <div class="text-xs sde-muted">Context, Environment, Oversight</div>
  </div>
  <div class="sde-phase-card">
    <div class="font-mono text-xs font-semibold text-[#B88A3E] mb-3">03</div>
    <div class="text-base font-semibold text-[#0F3D4C] mb-1">Agentic Web &amp; Search</div>
    <div class="text-xs sde-muted">AgentRank, Cross-Modal</div>
  </div>
  <div class="sde-phase-card">
    <div class="font-mono text-xs font-semibold text-[#B88A3E] mb-3">04</div>
    <div class="text-base font-semibold text-[#0F3D4C] mb-1">Agentic Economy</div>
    <div class="text-xs sde-muted">One-Person Company</div>
  </div>
</div>

<div v-click class="sde-card mt-5 bg-[#F2F0EA] grid grid-cols-3 gap-4 text-xs">
  <div>
    <strong class="text-[#0F3D4C]">10-Part Immutable Package</strong>
    <div class="sde-muted mt-0.5"><code>agent.md</code>, <code>agent-card.json</code>, <code>agent-manifest.json</code>, <code>governance/</code>, <code>schema/</code>, <code>accountability/</code>, <code>provenance/</code>.</div>
  </div>
  <div>
    <strong class="text-[#0F3D4C]">Billions → Millions Topology</strong>
    <div class="sde-muted mt-0.5">Stateless edge discovery routing billions of users to millions of specialist-owned agents.</div>
  </div>
  <div>
    <strong class="text-[#0F3D4C]">Standardized Trust Layer</strong>
    <div class="sde-muted mt-0.5">Verifiable Ed25519 human sign-off and hash-chained audit lineage on every committed action.</div>
  </div>
</div>

<div class="sde-footer">
  <span>SdE · Agent Serving Infrastructure</span>
  <span><SlideCurrentNo /> / <SlidesTotal /></span>
</div>

---

<div class="sde-kicker">09 · Agent Evolution &amp; Future of Work</div>

# Agent Evolution &amp; the <span class="font-serif-accent text-[#B88A3E]">One-Person Company</span>

<div class="grid grid-cols-4 gap-3 my-5">
  <div v-click class="sde-card text-center">
    <div class="font-mono text-xs text-[#B88A3E] mb-1">Step 01</div>
    <div class="text-sm font-semibold text-[#0F3D4C] mb-1">Human Judgement</div>
    <div class="text-xs sde-muted">Specialist encodes domain rules, objectives &amp; approval gates.</div>
  </div>
  <div v-click class="sde-card text-center">
    <div class="font-mono text-xs text-[#B88A3E] mb-1">Step 02</div>
    <div class="text-sm font-semibold text-[#0F3D4C] mb-1">Versioned Package</div>
    <div class="text-xs sde-muted">10-part immutable bundle published to the Agent Registry.</div>
  </div>
  <div v-click class="sde-card text-center">
    <div class="font-mono text-xs text-[#B88A3E] mb-1">Step 03</div>
    <div class="text-sm font-semibold text-[#0F3D4C] mb-1">Global Serving</div>
    <div class="text-xs sde-muted">Serves millions of concurrent full-duplex user sessions safely.</div>
  </div>
  <div v-click class="sde-card text-center border-[#0F3D4C]" style="border-width: 1.5px;">
    <div class="font-mono text-xs text-[#B88A3E] mb-1">Step 04</div>
    <div class="text-sm font-semibold text-[#0F3D4C] mb-1">Compounding Evolution</div>
    <div class="text-xs sde-muted">Provenance &amp; human sign-off refine reliability without org bloat.</div>
  </div>
</div>

<div v-click class="sde-card bg-[#0F3D4C] text-white flex items-center justify-between px-6 py-4 mt-3">
  <div>
    <div class="font-mono text-[11px] text-[#B88A3E] uppercase mb-0.5">The Economic Unlock</div>
    <div class="text-base font-medium">One specialist + one governed agent package = global-scale <strong>One-Person Company</strong>.</div>
  </div>
  <div class="font-mono text-2xl font-semibold text-[#B88A3E]">1 → 1M+</div>
</div>

<div class="sde-footer">
  <span>SdE · Agent Serving Infrastructure</span>
  <span><SlideCurrentNo /> / <SlidesTotal /></span>
</div>

---

<div class="sde-kicker">10 · Scale &amp; Unit Economics</div>

# Built to Scale <span class="font-serif-accent text-[#B88A3E]">Without Rewrites</span>

<div class="grid grid-cols-3 gap-4 my-4">
  <div v-click class="sde-card">
    <div class="font-mono text-xs text-[#B88A3E] mb-1">Phase 1 · 1K–50K MAU</div>
    <div class="text-xs text-[#1B262A]">Single NVMe VPS with 2-table PostgreSQL 17 (<code>sde_entities</code> / <code>sde_events</code>) + <code>pgvectorscale</code>.</div>
  </div>
  <div v-click class="sde-card">
    <div class="font-mono text-xs text-[#B88A3E] mb-1">Phase 2 · 50K–100K+ MAU</div>
    <div class="text-xs text-[#1B262A]">Horizontal API/worker replicas + Redis 7.4 write-behind + <code>VECTOR_BACKEND=qdrant</code> toggle.</div>
  </div>
  <div v-click class="sde-card">
    <div class="font-mono text-xs text-[#B88A3E] mb-1">Phase 3 · 100K–1M+ MAU</div>
    <div class="text-xs text-[#1B262A]">Hash-key <code>pk</code> sharding and multi-region Cloudflare Edge dispatch.</div>
  </div>
</div>

<div v-click class="grid grid-cols-4 gap-4 bg-[#0F3D4C] rounded-xl p-5 mt-4">
  <div>
    <div class="sde-stat">&lt; 500 ms</div>
    <div class="sde-stat-label">P95 Coordination Latency</div>
  </div>
  <div>
    <div class="sde-stat">0</div>
    <div class="sde-stat-label">Dead-Letter Queue Target</div>
  </div>
  <div>
    <div class="sde-stat">&lt; 5 min</div>
    <div class="sde-stat-label">RPO (R2 WAL Archiving)</div>
  </div>
  <div>
    <div class="sde-stat">&lt; 30 min</div>
    <div class="sde-stat-label">RTO (Full Node Restore)</div>
  </div>
</div>

<div class="sde-footer">
  <span>SdE · Agent Serving Infrastructure</span>
  <span><SlideCurrentNo /> / <SlidesTotal /></span>
</div>

---

<div class="sde-kicker">11 · Traction &amp; Team</div>

# Built for the <span class="font-serif-accent text-[#B88A3E]">Agentic Web</span>

<div class="grid grid-cols-2 gap-5 mt-4">
  <div class="sde-card">
    <div class="font-mono text-xs text-[#B88A3E] uppercase mb-2">Key Milestones</div>
    <ul class="text-sm space-y-2 pl-4 m-0">
      <li>10-part immutable Agent Package &amp; Registry spec complete</li>
      <li>Full-duplex <code>sde.ui.v1</code> WebSocket &amp; barge-in runtime</li>
      <li>2-table PostgreSQL 17 + Redis 7.4 durable stream architecture</li>
      <li><code>[PLACEHOLDER: Design partners / live agents / LOIs]</code></li>
    </ul>
  </div>
  <div class="sde-card">
    <div class="font-mono text-xs text-[#B88A3E] uppercase mb-2">Founding Team</div>
    <div class="space-y-3 mt-2">
      <div class="border-b border-[#D4DCE0] pb-2">
        <div class="text-sm font-semibold text-[#0F3D4C]"><code>[Founder Name]</code> · CEO / Architect</div>
        <div class="text-xs sde-muted"><code>[1-line relevant systems or domain credential]</code></div>
      </div>
      <div>
        <div class="text-sm font-semibold text-[#0F3D4C]"><code>[Co-Founder Name]</code> · CTO / Systems</div>
        <div class="text-xs sde-muted"><code>[1-line relevant infrastructure credential]</code></div>
      </div>
    </div>
  </div>
</div>

<div class="sde-footer">
  <span>SdE · Agent Serving Infrastructure</span>
  <span><SlideCurrentNo /> / <SlidesTotal /></span>
</div>

---
title: Funding the Agentic Web Standard
---

<div class="slidev-layout sde-bookend h-full w-full absolute inset-0 flex flex-col justify-between p-14">
  <div>
    <div class="sde-kicker">12 · The Ask</div>
    <h1 class="!text-4xl">Funding the <span class="font-serif-accent text-[#B88A3E]">Agentic Web</span> Standard</h1>
  </div>

  <div class="grid grid-cols-3 gap-5 my-4">
    <div v-click class="sde-card-dark">
      <div class="font-mono text-xs text-[#B88A3E] mb-1">Target Raise</div>
      <div class="text-2xl font-mono font-semibold text-white mb-1">[ $X M ]</div>
      <div class="text-xs text-white/75">[Pre-Seed / Seed] round · 18-month runway</div>
    </div>
    <div v-click class="sde-card-dark">
      <div class="font-mono text-xs text-[#B88A3E] mb-1">Use of Funds</div>
      <div class="text-xs text-white/85 space-y-1">
        <div>• Core Agent Server &amp; Registry engineering</div>
        <div>• Design-partner specialist onboarding</div>
        <div>• AgentRank &amp; Edge KV global rollout</div>
      </div>
    </div>
    <div v-click class="sde-card-dark">
      <div class="font-mono text-xs text-[#B88A3E] mb-1">18-Month Milestones</div>
      <div class="text-xs text-white/85 space-y-1">
        <div>• [X] production specialist agents</div>
        <div>• [X] monthly governed sessions</div>
        <div>• One-Person Company launch cohort</div>
      </div>
    </div>
  </div>

  <div class="flex justify-between items-center font-mono text-xs text-white/70 border-t border-white/15 pt-4">
    <span>selfdrivingeconomy.com/agentic-web · [contact@email]</span>
    <span><SlideCurrentNo /> / <SlidesTotal /></span>
  </div>
</div>
