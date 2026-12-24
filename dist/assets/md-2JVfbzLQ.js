import{_ as c,a as p,I as x}from"./slidev/default-CL_K8Nss.js";import{o as u,f as v,w as m,b as e,v as t,k as d,p as n,q as b,s as g,u as a}from"./modules/vue-Df-PAnGW.js";import{u as f,f as F}from"./slidev/context-DZcmR5o7.js";import"./index-ChAEeyYc.js";import"./modules/shiki-BaeyS9OC.js";const y={class:"sde-footer"},T={__name:"slides.md__slidev_5",setup(C){const{$clicksContext:o,$frontmatter:i}=f();return o.setup(),(A,s)=>{const r=c,l=p;return u(),v(x,b(g(a(F)(a(i),4))),{default:m(()=>[s[2]||(s[2]=e("div",{class:"sde-kicker"},"05 · Live System Architecture",-1)),s[3]||(s[3]=e("h1",{class:"font-serif-title !text-3xl !mb-2"},"How SdE Orchestrates the Agentic Web",-1)),s[4]||(s[4]=e("div",{class:"grid grid-cols-12 gap-2.5 items-stretch mt-2"},[t(" LEFT: USER "),e("div",{class:"col-span-3 sde-boundary flex flex-col justify-between"},[e("div",{class:"sde-boundary-label"},"Outside Trust Boundary"),e("div",{class:"sde-card my-auto border-[#0F3D4C]",style:{"border-width":"1.5px"}},[e("div",{class:"sde-boundary-label text-[#B88A3E]"},"External Actor"),e("div",{class:"text-sm font-bold text-[#0F3D4C] mt-0.5"},"User"),e("div",{class:"text-[11px] sde-muted mb-2"},"Multi-Turn · Full-Duplex"),e("div",{class:"flex flex-wrap gap-1"},[e("span",{class:"sde-chip-dark"},"Voice"),e("span",{class:"sde-chip"},"Adaptive UI"),e("span",{class:"sde-chip"},"Chat"),e("span",{class:"sde-chip"},"Document")])]),e("div",{class:"text-center font-mono text-[10px] text-[#0F3D4C]"},"Full-Duplex ⇄")]),t(" CENTER: ASSETS + CORE + HUMAN AUTHORITY "),e("div",{class:"col-span-6 flex flex-col gap-2"},[t(" Top Assets "),e("div",{class:"sde-boundary"},[e("div",{class:"sde-boundary-label mb-1"},"Outside Trust Boundary · External Enterprise & Founder Assets"),e("div",{class:"grid grid-cols-3 gap-1.5"},[e("div",{class:"bg-white border border-[#D4DCE0] rounded-md p-1.5"},[e("div",{class:"font-mono text-[9px] text-[#B88A3E] uppercase"},"Private Knowledge"),e("div",{class:"text-[11px] font-semibold text-[#0F3D4C]"},"PCDN"),e("div",{class:"text-[10px] sde-muted leading-tight"},"Tenant-isolated context & memory")]),e("div",{class:"bg-white border border-[#D4DCE0] rounded-md p-1.5"},[e("div",{class:"font-mono text-[9px] text-[#B88A3E] uppercase"},"Tools & Systems"),e("div",{class:"text-[11px] font-semibold text-[#0F3D4C]"},"Environment"),e("div",{class:"text-[10px] sde-muted leading-tight"},"Live apps, APIs, ledgers & workflows")]),e("div",{class:"bg-white border border-[#D4DCE0] rounded-md p-1.5"},[e("div",{class:"font-mono text-[9px] text-[#B88A3E] uppercase"},"Domain Rules"),e("div",{class:"text-[11px] font-semibold text-[#0F3D4C]"},"Business Logic"),e("div",{class:"text-[10px] sde-muted leading-tight"},"Policies, workflows & constraints")])])]),e("pre",null,[e("code",null,`<!-- Core SdE -->
<div class="sde-boundary-core flex-1">
  <div class="flex justify-between items-center mb-1.5">
    <span class="font-serif-title text-base text-[#0F3D4C]">S<i>d</i>E Architecture</span>
    <span class="sde-boundary-label text-[#0F3D4C]">Inside Trust Boundary</span>
  </div>
  <div class="grid grid-cols-2 gap-1.5 mb-1.5">
    <div class="border border-[#0F3D4C] rounded-md p-1.5 bg-[#FAF9F6]">
      <div class="font-mono text-[9px] text-[#B88A3E] uppercase">Interface Runtime</div>
      <div class="text-[11px] font-semibold text-[#0F3D4C]">Agent Server</div>
      <div class="text-[10px] sde-muted leading-tight">Multi-modal adaptive UI, voice &amp; barge-in control</div>
    </div>
    <div class="border border-[#0F3D4C] rounded-md p-1.5 bg-[#FAF9F6]">
      <div class="font-mono text-[9px] text-[#B88A3E] uppercase">Control Plane</div>
      <div class="text-[11px] font-semibold text-[#0F3D4C]">Agency &amp; Orchestration</div>
      <div class="text-[10px] sde-muted leading-tight">Planning, Progress, Performance, Protect</div>
    </div>
  </div>
  <div class="border border-[#D4DCE0] rounded-md p-1.5 bg-white">
    <div class="font-mono text-[9px] text-[#B88A3E] uppercase mb-1">Agent Registry · Lifecycle &amp; Capability Store</div>
    <div class="grid grid-cols-3 gap-1.5 text-[10px]">
      <div class="bg-[#FAF9F6] rounded px-1.5 py-1"><strong class="text-[#0F3D4C]">Versioned Packages</strong><div class="sde-muted">Portable specs &amp; discovery</div></div>
      <div class="bg-[#FAF9F6] rounded px-1.5 py-1"><strong class="text-[#0F3D4C]">Agent Evolution</strong><div class="sde-muted">Reliability &amp; refinement</div></div>
      <div class="bg-[#FAF9F6] rounded px-1.5 py-1"><strong class="text-[#0F3D4C]">One-Person Co.</strong><div class="sde-muted">Founder-scale reach</div></div>
    </div>
  </div>
</div>

<!-- Bottom Human Judgement -->
<div class="sde-boundary">
  <div class="flex items-center justify-between">
    <div>
      <div class="font-mono text-[9px] text-[#B88A3E] uppercase">Final Authority · Outside Trust Boundary</div>
      <div class="text-xs font-semibold text-[#0F3D4C]">Human Judgement &amp; Accountability</div>
    </div>
    <span class="text-[10px] sde-muted">Owns irreversible commitments, strategy &amp; final sign-off</span>
  </div>
</div>
`)])]),t(" RIGHT: INFERENCE "),e("div",{class:"col-span-3 sde-boundary flex flex-col justify-between"},[e("div",{class:"sde-boundary-label"},"Outside Trust Boundary"),e("div",{class:"sde-card my-auto"},[e("div",{class:"sde-boundary-label text-[#B88A3E]"},"Swappable Reasoning"),e("div",{class:"text-sm font-bold text-[#0F3D4C] mt-0.5 mb-1"},"Inference / Models"),e("p",{class:"text-[10px] sde-muted leading-relaxed m-0"},[d(" Local SLMs & Cloud LLMs treated as "),e("strong",null,"untrusted external tools"),d(" — no raw credentials or autonomous control. ")])]),e("div",{class:"text-center font-mono text-[10px] text-[#0F3D4C]"},"⇄ Guarded Call")])],-1)),e("div",y,[s[1]||(s[1]=e("span",null,"SdE · Agent Serving Infrastructure",-1)),e("span",null,[n(r),s[0]||(s[0]=d(" / ",-1)),n(l)])])]),_:1},16)}}};export{T as default};
