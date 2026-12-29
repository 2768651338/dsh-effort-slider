window.__ModuleLoader__.load({
	id: "@txc2768651338/dsh-effort-slider",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_dom_client = require("react-dom/client");
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region \0dsh-effort-css:src/client/effort/effort.module.css.mjs
		const css$2 = ".jVj4Ka_panel{user-select:none;z-index:10;pointer-events:auto;width:min(var(--effort-panel-w,280px),calc(100vw - 16px));position:absolute;top:0;left:0}.jVj4Ka_glow{opacity:.6;filter:blur(8px);z-index:0;pointer-events:none;background:linear-gradient(135deg,#a855f74d,#3b82f626,#a855f733);border-radius:18px;position:absolute;inset:-3px}.jVj4Ka_inner{z-index:1;background:linear-gradient(160deg,#0e0a16 0%,#140e20 50%,#0c0818 100%);border:1px solid #a855f71f;border-radius:13px;padding:14px 16px 12px;position:relative;box-shadow:0 8px 32px #00000080,inset 0 1px #ffffff0a}.jVj4Ka_head{justify-content:space-between;align-items:center;margin-bottom:2px;display:flex}.jVj4Ka_headLeft{align-items:center;gap:7px;font-size:14px;font-weight:500;display:inline-flex;overflow:hidden}.jVj4Ka_labelText{color:#8880a0;letter-spacing:.03em;font-weight:600}.jVj4Ka_status{color:#aaa0c0;text-transform:uppercase;will-change:transform, opacity, filter;vertical-align:middle;font-family:Georgia,Palatino Linotype,serif;font-style:italic;font-weight:700;transition:color .4s cubic-bezier(.25,.46,.45,.94),text-shadow .4s cubic-bezier(.25,.46,.45,.94);display:inline-block}.jVj4Ka_statusGlow{color:#c084fc;text-shadow:0 0 14px #a855f7b3}.jVj4Ka_statusError{color:#f87171}.jVj4Ka_level0{color:#c882a0bf}.jVj4Ka_level1{color:#c8aa82bf}.jVj4Ka_level2{color:#82aac8bf}.jVj4Ka_level3{color:#c084fcf2;text-shadow:0 0 10px #a855f7b3}.jVj4Ka_level4{color:#d8b4fe;text-shadow:0 0 12px #a855f7}.jVj4Ka_close{color:#8880a0;cursor:pointer;background:#a855f714;border:1px solid #a855f72e;border-radius:7px;justify-content:center;align-items:center;width:24px;height:24px;font-size:13px;line-height:1;display:inline-flex}.jVj4Ka_close:hover{color:#e8e0f0;background:#a855f729;border-color:#a855f766}.jVj4Ka_headActions{align-items:center;gap:6px;display:inline-flex}.jVj4Ka_help{color:#8880a0;cursor:pointer;background:#a855f714;border:1px solid #a855f72e;border-radius:50%;justify-content:center;align-items:center;width:24px;height:24px;padding:0;font-size:12px;font-weight:700;line-height:1;display:inline-flex}.jVj4Ka_help:hover,.jVj4Ka_helpExpanded{color:#e8e0f0;background:#a855f729;border-color:#a855f766}.jVj4Ka_helpHint{color:#aaa0c0;letter-spacing:.01em;z-index:3;background:#0c0818;border:1px solid #a855f72e;border-radius:8px;padding:8px 10px;font-size:11px;font-weight:500;line-height:1.7;position:absolute;top:40px;left:12px;right:12px;box-shadow:0 6px 18px #00000080}.jVj4Ka_levelLabels{height:15px;margin-bottom:4px;position:relative}.jVj4Ka_levelLabel{color:#6a6080;letter-spacing:.04em;text-transform:uppercase;font-size:10px;font-weight:700;transition:color .15s;position:absolute;top:0;transform:translate(-50%)}.jVj4Ka_levelLabelActive{color:#c084fc}.jVj4Ka_trackWrapper{isolation:isolate;background:#08050e;border:1px solid #a855f714;border-radius:8px;height:32px;position:relative;overflow:hidden}.jVj4Ka_trackBg{z-index:0;background:linear-gradient(135deg,#0c0518,#06030c);position:absolute;inset:0}.jVj4Ka_dotsLayer{pointer-events:none;z-index:1;position:absolute;inset:0}.jVj4Ka_dot{background:#a855f740;border-radius:50%;width:4px;height:4px;transition:background .15s,box-shadow .15s;position:absolute;top:50%;transform:translate(-50%,-50%)}.jVj4Ka_dotActive{background:#c084fc;box-shadow:0 0 8px #a855f7e6}.jVj4Ka_fire{pointer-events:none;mix-blend-mode:screen;z-index:2;width:100%;height:100%;position:absolute;inset:0}.jVj4Ka_range{-webkit-appearance:none;appearance:none;cursor:pointer;z-index:5;background:0 0;outline:none;width:100%;height:100%;margin:0;padding:0;position:absolute;inset:0}.jVj4Ka_range::-webkit-slider-thumb{-webkit-appearance:none;cursor:grab;width:var(--effort-thumb-w,28px);height:var(--effort-thumb-w,28px);background:linear-gradient(145deg,#e8e0f0 0%,#c8b8e0 50%,#b8a8d8 100%);border:none;border-radius:8px;transition:box-shadow .5s cubic-bezier(.25,.46,.45,.94),transform .35s cubic-bezier(.34,1.56,.64,1);box-shadow:0 2px 8px #0006,0 0 0 1px #a855f726,inset 0 1px #ffffff80}.jVj4Ka_range::-webkit-slider-thumb:active{cursor:grabbing;transform:scale(.92);box-shadow:0 1px 4px #00000080,0 0 0 1px #a855f740}.jVj4Ka_rangeGlow::-webkit-slider-thumb{box-shadow:0 2px 8px #0006,0 0 0 1px #a855f74d,0 0 20px #a855f759,0 0 40px #a855f726,inset 0 1px #ffffff80}.jVj4Ka_rangeGlow::-webkit-slider-thumb:active{box-shadow:0 1px 4px #00000080,0 0 0 1px #a855f766,0 0 24px #a855f766,0 0 48px #a855f733}.jVj4Ka_range::-moz-range-thumb{cursor:grab;width:var(--effort-thumb-w,28px);height:var(--effort-thumb-w,28px);background:linear-gradient(145deg,#e8e0f0 0%,#c8b8e0 50%,#b8a8d8 100%);border:none;border-radius:7px;box-shadow:0 2px 8px #0006,0 0 0 1px #a855f726}.jVj4Ka_range::-moz-range-thumb:active{cursor:grabbing;transform:scale(.95)}.jVj4Ka_range::-moz-range-track{background:0 0;border:none;height:32px}.jVj4Ka_pointLight{pointer-events:none;z-index:3;opacity:0;background:radial-gradient(circle,#a855f733 0%,#a855f70f 30%,#a855f704 55%,#0000 70%);border-radius:50%;width:150px;height:150px;transition:opacity .25s cubic-bezier(.25,.46,.45,.94);position:absolute;transform:translate(-50%,-50%)}.jVj4Ka_pointLightOn{opacity:1}.jVj4Ka_emptyOverlay{color:#6a6080;letter-spacing:.02em;text-align:center;padding:10px 0 2px;font-size:13px;font-weight:600}.jVj4Ka_overlayHint{color:#6a6080;letter-spacing:.01em;margin-top:7px;font-size:11px;font-weight:500;line-height:1.6}.jVj4Ka_retry{color:#c8b8e0;cursor:pointer;letter-spacing:.02em;background:#a855f714;border:1px solid #a855f72e;border-radius:7px;margin-top:7px;padding:2px 14px;font-family:inherit;font-size:12px;font-weight:600}.jVj4Ka_retry:hover{color:#e8e0f0;background:#a855f729;border-color:#a855f766}.jVj4Ka_statusEnterActive{transition:opacity .4s cubic-bezier(.25,.46,.45,.94),filter .4s cubic-bezier(.25,.46,.45,.94),transform .4s cubic-bezier(.25,.46,.45,.94)}.jVj4Ka_statusEnterFrom{opacity:0;filter:blur(10px);transform:translateY(8px)}.jVj4Ka_panel.jVj4Ka_claude{width:max-content;min-width:min(264px,100vw - 16px);max-width:min(320px,100vw - 16px)}.jVj4Ka_claude{--claude-apex:color-mix(in oklch,var(--dsw-alias-brand-primary) 82%,var(--dsw-alias-label-primary));--claude-apex-flash:color-mix(in srgb,var(--dsw-alias-brand-primary) 52%,var(--dsw-static-neutral-bluish-00,#fff));color:var(--dsw-alias-label-primary);font-family:var(--dsw-font-family,inherit);transform-origin:100% 100%}.jVj4Ka_claudeCard{background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l1);box-sizing:border-box;border-radius:12px;flex-direction:column;gap:3px;min-width:0;padding:9px 13px 10px;display:flex;position:relative;box-shadow:0 10px 32px #14141329,0 2px 8px #14141314}.jVj4Ka_claudeHead{align-items:baseline;gap:6px;min-width:0;min-height:16px;display:flex}.jVj4Ka_claudeLabel{color:var(--dsw-alias-label-secondary);white-space:nowrap;flex:none;font-size:13px;font-weight:400;line-height:16px}.jVj4Ka_claudeValue{color:var(--dsw-alias-label-primary);white-space:nowrap;min-width:0;font-size:13px;font-weight:400;line-height:16px;display:inline-grid;overflow:hidden}.jVj4Ka_claudeValueLayer{text-overflow:ellipsis;grid-area:1/1;min-width:0;transition:opacity .2s cubic-bezier(.22,.61,.36,1),translate .2s cubic-bezier(.22,.61,.36,1),filter .2s cubic-bezier(.22,.61,.36,1);overflow:hidden}.jVj4Ka_claudeValue[data-error]{color:var(--dsw-alias-state-error-primary,#ef4444)}.jVj4Ka_claudeDefault{border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font:inherit;cursor:pointer;background:0 0;border-radius:999px;flex:none;margin-left:auto;padding:1px 7px;font-size:11px;line-height:15px;transition:background-color .15s,color .15s,border-color .15s}.jVj4Ka_claudeDefault:hover{background:var(--dsw-alias-interactive-bg-hover,#0000000f);color:var(--dsw-alias-label-primary)}.jVj4Ka_claudeDefault[aria-pressed=true]{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 48%,transparent);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,transparent);color:var(--dsw-alias-brand-primary)}.jVj4Ka_claudeEnds{color:var(--dsw-alias-label-caption,var(--dsw-alias-label-tertiary));justify-content:space-between;align-items:center;gap:8px;font-size:11px;font-weight:400;line-height:14px;display:flex}.jVj4Ka_claudeTrack{touch-action:none;height:30px;margin-top:1px;position:relative;overflow:visible}.jVj4Ka_claudeGroove{background:var(--dsw-alias-interactive-bg-hover,color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent));pointer-events:none;border-radius:8px;position:absolute;inset:2px 0}.jVj4Ka_trackFill{z-index:1;background:color-mix(in srgb,var(--dsw-alias-label-primary) 26%,transparent);pointer-events:none;border-radius:8px 0 0 8px;transition:width .2s cubic-bezier(.22,.61,.36,1),opacity .2s;position:absolute;top:2px;bottom:2px;left:0}.jVj4Ka_claude .jVj4Ka_dotsLayer{z-index:2;inset:0}.jVj4Ka_claude .jVj4Ka_dot,.jVj4Ka_claude .jVj4Ka_dotActive{background:color-mix(in srgb,var(--dsw-alias-label-primary) 26%,transparent);box-shadow:none;width:4px;height:4px}.jVj4Ka_claudeMatrix{z-index:3;color:var(--claude-apex);pointer-events:none;border-radius:8px;position:absolute;inset:2px 0;overflow:hidden}.jVj4Ka_claudeMatrix canvas{width:100%;height:100%;color:var(--claude-apex-flash);display:block}.jVj4Ka_claudeKnob{z-index:4;width:16px;height:30px;translate:var(--claude-knob-x,0px) -50%;background:var(--dsw-static-neutral-bluish-00,#fff);pointer-events:none;border-radius:5px;transition:translate .2s cubic-bezier(.22,.61,.36,1),scale .12s ease-out,background-color .2s,box-shadow .2s;position:absolute;top:50%;left:0;scale:1;box-shadow:0 1px 3px #14141347,0 0 0 1px #1414130f}.jVj4Ka_claude[data-effort-tier=spark] .jVj4Ka_trackFill{background:linear-gradient(90deg,color-mix(in srgb,var(--dsw-alias-label-primary) 18%,transparent),color-mix(in srgb,var(--dsw-alias-brand-primary) 34%,transparent))}.jVj4Ka_claude[data-effort-tier=pulse] .jVj4Ka_trackFill{background:linear-gradient(90deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 34%,transparent),color-mix(in srgb,var(--dsw-alias-brand-primary) 46%,transparent));animation:2.4s ease-in-out infinite jVj4Ka_claude-effort-pulse}.jVj4Ka_claude[data-effort-tier=surge] .jVj4Ka_trackFill{background:linear-gradient(110deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 44%,transparent),color-mix(in srgb,var(--claude-apex) 62%,transparent),color-mix(in srgb,var(--dsw-alias-brand-primary) 44%,transparent));background-size:200% 100%;animation:4s infinite jVj4Ka_claude-effort-surge}.jVj4Ka_claude[data-effort-tier=surge] .jVj4Ka_dot{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 55%,transparent)}.jVj4Ka_claude[data-effort-tier=spark] .jVj4Ka_claudeKnob{box-shadow:0 1px 4px #14141342,0 0 0 1px color-mix(in srgb,var(--dsw-alias-brand-primary) 36%,transparent)}.jVj4Ka_claude[data-effort-tier=pulse] .jVj4Ka_claudeKnob{box-shadow:0 1px 4px #14141347,0 0 8px color-mix(in srgb,var(--dsw-alias-brand-primary) 48%,transparent)}.jVj4Ka_claude[data-effort-tier=surge] .jVj4Ka_claudeKnob{box-shadow:0 1px 6px #1414134d,0 0 12px color-mix(in srgb,var(--dsw-alias-brand-primary) 64%,transparent),0 0 0 1px color-mix(in srgb,var(--claude-apex) 45%,transparent)}.jVj4Ka_claude[data-apex] .jVj4Ka_trackFill,.jVj4Ka_claude[data-apex] .jVj4Ka_dotsLayer{opacity:0}.jVj4Ka_claude[data-apex] .jVj4Ka_claudeKnob{background:color-mix(in srgb,var(--claude-apex) 22%,#fff);box-shadow:0 0 10px color-mix(in srgb,var(--claude-apex) 80%,transparent),0 0 0 1px color-mix(in srgb,var(--claude-apex) 35%,transparent)}.jVj4Ka_claude[data-default] .jVj4Ka_trackFill,.jVj4Ka_claude[data-default] .jVj4Ka_claudeKnob{opacity:0}.jVj4Ka_claude[data-dragging] .jVj4Ka_claudeKnob{transition:scale .12s ease-out,background-color .2s,box-shadow .2s;scale:1.1}.jVj4Ka_claude[data-dragging] .jVj4Ka_trackFill,.jVj4Ka_claude[data-dragging] .jVj4Ka_claudeValueLayer{transition:none}.jVj4Ka_claude[data-apex] .jVj4Ka_trackFill,.jVj4Ka_claude[data-apex] .jVj4Ka_claudeKnob{animation:none}@keyframes jVj4Ka_claude-effort-pulse{0%,to{filter:brightness(.95)}50%{filter:brightness(1.16)}}@keyframes jVj4Ka_claude-effort-surge{0%{background-position:100%}to{background-position:-100%}}.jVj4Ka_claude .jVj4Ka_range{cursor:pointer;opacity:0;z-index:5;height:30px}.jVj4Ka_claude .jVj4Ka_range::-webkit-slider-thumb{opacity:0;width:16px;height:30px}.jVj4Ka_claude .jVj4Ka_range::-moz-range-thumb{opacity:0;width:16px;height:30px}.jVj4Ka_claude .jVj4Ka_range::-webkit-slider-runnable-track{background:0 0;border:0;height:30px}.jVj4Ka_claude .jVj4Ka_range::-moz-range-track{background:0 0;border:0;height:30px}.jVj4Ka_claudeTrack:has(.jVj4Ka_range:focus-visible){outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px;border-radius:10px}.jVj4Ka_claude .jVj4Ka_range:disabled{cursor:not-allowed}.jVj4Ka_claude[data-empty] .jVj4Ka_claudeGroove{opacity:.55}.jVj4Ka_claude[data-empty] .jVj4Ka_claudeValue{color:var(--dsw-alias-label-caption,var(--dsw-alias-label-tertiary))}.jVj4Ka_claude .jVj4Ka_emptyOverlay{color:var(--dsw-alias-label-secondary);text-align:center;padding:4px 7px 1px;font-size:12px;line-height:1.45}.jVj4Ka_claude .jVj4Ka_overlayHint{color:var(--dsw-alias-label-secondary);margin-top:4px;font-size:10px;line-height:1.45}.jVj4Ka_claude .jVj4Ka_retry{color:var(--dsw-alias-label-primary);cursor:pointer;border:1px solid var(--dsw-alias-border-l1);font:inherit;background:0 0;border-radius:7px;margin-top:4px;padding:2px 12px;font-size:11px}.jVj4Ka_claude .jVj4Ka_retry:hover{background:var(--dsw-alias-bg-layer-2,transparent);border-color:var(--dsw-alias-border-l2)}.jVj4Ka_claude.jVj4Ka_ripple{--effort-ripple-surface:#fff;--effort-ripple-hover-surface:#f6f3f1;--effort-ripple-border:#e9e9e9;--effort-ripple-groove:#ebebeb;--effort-ripple-text:#161616;--effort-ripple-label:#70696b;--effort-ripple-caption:#70696b;--effort-ripple-accent:#d97757;--effort-ripple-low:#e9a38d;--effort-ripple-high:#b2644b;--effort-ripple-apex-ink:#9f4a34;--effort-ripple-knob:#f9e7e1;--effort-ripple-knob-shadow:0 1px 3px #0002,0 0 0 1px #0001;--claude-apex:#b2644b;--claude-apex-flash:#ebb8a8;--dsw-alias-bg-overlay:var(--effort-ripple-surface);--dsw-alias-bg-layer-2:var(--effort-ripple-hover-surface);--dsw-alias-border-l1:var(--effort-ripple-border);--dsw-alias-border-l2:var(--effort-ripple-border);--dsw-alias-label-primary:var(--effort-ripple-text);--dsw-alias-label-secondary:var(--effort-ripple-label);--dsw-alias-label-tertiary:var(--effort-ripple-caption);--dsw-alias-label-caption:var(--effort-ripple-caption);--dsw-alias-interactive-bg-hover:var(--effort-ripple-groove);--dsw-alias-brand-primary:var(--effort-ripple-accent);--dsw-static-neutral-bluish-00:var(--effort-ripple-knob)}body[data-ds-dark-theme] .jVj4Ka_claude.jVj4Ka_ripple{--effort-ripple-surface:#232323;--effort-ripple-hover-surface:#343434;--effort-ripple-border:#ffffff17;--effort-ripple-groove:#343434;--effort-ripple-text:#fdfdfd;--effort-ripple-label:#beb6b8;--effort-ripple-caption:#beb6b8;--effort-ripple-accent:#d97757;--effort-ripple-low:#e39e87;--effort-ripple-high:#ffb99d;--effort-ripple-apex-ink:#ffb29d;--effort-ripple-knob:#f9e7e1;--effort-ripple-knob-shadow:0 1px 3px #0000008c,0 0 0 1px #0006;--claude-apex:#e29075;--claude-apex-flash:#ebb8a8}.jVj4Ka_claude.jVj4Ka_ripple .jVj4Ka_claudeKnob{background:var(--effort-ripple-knob);box-shadow:var(--effort-ripple-knob-shadow)}.jVj4Ka_claude.jVj4Ka_ripple .jVj4Ka_claudeDefault[aria-pressed=true]{border-color:color-mix(in srgb,var(--effort-ripple-apex-ink) 48%,transparent);background:color-mix(in srgb,var(--effort-ripple-apex-ink) 14%,transparent);color:var(--effort-ripple-apex-ink)}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier=spark] .jVj4Ka_claudeKnob{box-shadow:0 1px 4px #14141342,0 0 0 1px color-mix(in srgb,var(--effort-ripple-low) 36%,transparent)}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier=pulse] .jVj4Ka_claudeKnob{box-shadow:0 1px 4px #14141347,0 0 8px color-mix(in srgb,var(--effort-ripple-low) 48%,transparent),0 0 0 1px color-mix(in srgb,var(--effort-ripple-high) 32%,transparent)}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier=surge] .jVj4Ka_claudeKnob{box-shadow:0 1px 6px #1414134d,0 0 12px color-mix(in srgb,var(--effort-ripple-high) 64%,transparent),0 0 0 1px color-mix(in srgb,var(--claude-apex) 45%,transparent)}.jVj4Ka_claude.jVj4Ka_ripple[data-apex] .jVj4Ka_claudeKnob{background:var(--effort-ripple-knob);box-shadow:0 0 10px color-mix(in srgb,var(--claude-apex) 80%,transparent),0 0 0 1px color-mix(in srgb,var(--claude-apex) 35%,transparent)}.jVj4Ka_claude.jVj4Ka_ripple[data-apex] .jVj4Ka_claudeValue:not([data-error]){color:var(--effort-ripple-apex-ink)}.jVj4Ka_claude.jVj4Ka_ripple .jVj4Ka_claudeTrack:has(.jVj4Ka_range:focus-visible){outline-color:var(--effort-ripple-accent)}.jVj4Ka_claude.jVj4Ka_ripple .jVj4Ka_claudeDefault:focus-visible{outline:2px solid var(--effort-ripple-apex-ink);outline-offset:2px}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier=spark] .jVj4Ka_trackFill{background:linear-gradient(90deg,color-mix(in srgb,var(--effort-ripple-text) 18%,transparent),color-mix(in srgb,var(--effort-ripple-low) 34%,transparent))}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier=pulse] .jVj4Ka_trackFill{background:linear-gradient(90deg,color-mix(in srgb,var(--effort-ripple-low) 34%,transparent),color-mix(in srgb,var(--effort-ripple-high) 46%,transparent))}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier=surge] .jVj4Ka_trackFill{background:linear-gradient(110deg,color-mix(in srgb,var(--effort-ripple-high) 44%,transparent),color-mix(in srgb,var(--claude-apex) 62%,transparent),color-mix(in srgb,var(--effort-ripple-high) 44%,transparent));background-size:200% 100%}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier=surge] .jVj4Ka_dot{background:color-mix(in srgb,var(--effort-ripple-high) 55%,transparent)}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier] .jVj4Ka_trackFill{animation:none}.jVj4Ka_ripple[data-keyboard] .jVj4Ka_claudeKnob,.jVj4Ka_ripple[data-keyboard] .jVj4Ka_trackFill,.jVj4Ka_ripple[data-keyboard] .jVj4Ka_claudeValueLayer{transition:none}.jVj4Ka_close:focus-visible,.jVj4Ka_help:focus-visible,.jVj4Ka_retry:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#a855f7);outline-offset:2px}@media (prefers-reduced-motion:reduce){.jVj4Ka_panel *,.jVj4Ka_panel :before,.jVj4Ka_panel :after{transition:none!important;animation:none!important}.jVj4Ka_fire,.jVj4Ka_pointLight{display:none}}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style]{--v-ease:cubic-bezier(.22,.61,.36,1);color:var(--v-text,#1f2937)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_inner{background:var(--v-surface);border:1px solid var(--v-border);border-radius:var(--v-radius,14px);box-shadow:var(--v-shadow);backdrop-filter:var(--v-backdrop,none);padding:14px 16px 12px;transition:background-color .25s,border-color .25s,box-shadow .25s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_glow{background:var(--v-glow);opacity:var(--v-glow-opacity,.4);filter:blur(var(--v-glow-blur,10px))}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_labelText{color:var(--v-label);letter-spacing:var(--v-label-tracking,.03em)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_status{color:var(--v-status);text-shadow:none;font-family:var(--v-status-font,\"Segoe UI\",ui-sans-serif,sans-serif);font-style:var(--v-status-style,normal);font-weight:var(--v-status-weight,600);letter-spacing:var(--v-status-tracking,.02em)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_statusGlow{color:var(--v-status-strong,var(--v-status));text-shadow:var(--v-status-glow,none)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_statusError{color:var(--v-error,#dc2626);text-shadow:none}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_levelLabel{color:var(--v-caption);font-family:var(--v-small-font,inherit)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_levelLabelActive{color:var(--v-active)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_close,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_help{color:var(--v-label);background:var(--v-control-bg);border-color:var(--v-control-border)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_close:hover,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_help:hover,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_helpExpanded{color:var(--v-text);background:var(--v-control-hover);border-color:var(--v-control-border-hover,var(--v-border))}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_helpHint{color:var(--v-text);background:var(--v-popover,var(--v-surface));border-color:var(--v-border);box-shadow:var(--v-popover-shadow,0 8px 22px #0f172a29)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_emptyOverlay,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_overlayHint{color:var(--v-label)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_retry{color:var(--v-text);background:var(--v-control-bg);border-color:var(--v-border)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_retry:hover{background:var(--v-control-hover);border-color:var(--v-control-border-hover,var(--v-border))}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_trackWrapper{background:var(--v-track);border:1px solid var(--v-track-border);border-radius:var(--v-track-radius,999px);box-shadow:var(--v-track-shadow);transition:box-shadow .25s,border-color .25s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_trackBg{background:var(--v-track-bg,transparent)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_dotsLayer{z-index:2}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_dot{background:var(--v-dot);box-shadow:var(--v-dot-shadow,none);transition:background-color .2s,box-shadow .2s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_dotActive{background:var(--v-dot-active);box-shadow:var(--v-dot-glow,none)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_variantFill{pointer-events:none;left:calc(var(--effort-thumb-w,28px) / 2);z-index:1;height:var(--v-fill-height,5px);border-radius:var(--v-fill-radius,999px);background:var(--v-fill-bg);box-shadow:var(--v-fill-shadow,none);opacity:.96;transition:opacity .25s,box-shadow .3s,height .25s;position:absolute;top:50%;overflow:hidden;translate:0 -50%}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style][data-effort-stage=idle] .jVj4Ka_variantFill{opacity:.22}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style][data-effort-stage=apex] .jVj4Ka_variantFill{height:var(--v-fill-height-apex,var(--v-fill-height,5px));box-shadow:var(--v-fill-shadow-apex,var(--v-fill-shadow,none))}.jVj4Ka_variantDecor{pointer-events:none;z-index:3;position:absolute;inset:0}.jVj4Ka_variantSweep{pointer-events:none;opacity:0;background:linear-gradient(90deg,#0000,#fffffff2 45%,#e0e7ff 62%,#0000);border-radius:999px;width:28%;height:2px;animation:1.15s cubic-bezier(.22,.61,.36,1) both jVj4Ka_effort-aurora-sweep;position:absolute;top:calc(50% - 1px);left:-35%;box-shadow:0 0 10px #c4b5fdf2,0 0 18px #38bdf88c}.jVj4Ka_variantWave{pointer-events:none;left:var(--effort-thumb-x,14px);width:24px;height:24px;position:absolute;top:50%;translate:-50% -50%}.jVj4Ka_variantWave i{border:1.5px solid var(--v-wave,#d96b50);opacity:0;border-radius:50%;animation:.66s cubic-bezier(.22,.61,.36,1) both jVj4Ka_effort-coral-ripple;position:absolute;inset:0}.jVj4Ka_variantWave i:last-child{animation-duration:.74s;animation-delay:90ms}.jVj4Ka_variantOrbit{pointer-events:none;left:var(--effort-thumb-x,14px);border:1.5px solid #a5b4fc99;border-radius:50%;width:38px;height:38px;animation:7s linear infinite jVj4Ka_effort-orbit-spin;position:absolute;top:50%;translate:-50% -50%;box-shadow:0 0 12px #6366f16b,inset 0 0 8px #38bdf82e}.jVj4Ka_variantOrbit:before{content:\"\";background:#7dd3fc;border-radius:50%;width:6px;height:6px;margin-left:-3px;position:absolute;top:-3px;left:50%;box-shadow:0 0 8px #38bdf8,0 0 14px #7dd3fcb3}.jVj4Ka_variantOrbit i{background:radial-gradient(circle at 35% 30%,#fff 0%,#bae6fd 30%,#818cf8 64%,#4f46e5 100%);border-radius:50%;width:14px;height:14px;position:absolute;top:50%;left:50%;translate:-50% -50%;box-shadow:0 0 10px #818cf8e6,0 0 18px #38bdf873,inset 0 1px #fffc}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_range::-webkit-slider-thumb{cursor:grab;box-sizing:border-box;width:var(--effort-thumb-w,28px);height:var(--effort-thumb-w,28px);background:var(--v-knob-bg);border:var(--v-knob-border,1px solid #ffffffc7);border-radius:var(--v-knob-radius,50%);box-shadow:var(--v-knob-shadow);transition:box-shadow .25s ease,transform .25s var(--v-ease),background-color .25s ease}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_range::-moz-range-thumb{cursor:grab;box-sizing:border-box;width:var(--effort-thumb-w,28px);height:var(--effort-thumb-w,28px);background:var(--v-knob-bg);border:var(--v-knob-border,1px solid #ffffffc7);border-radius:var(--v-knob-radius,50%);box-shadow:var(--v-knob-shadow);transition:box-shadow .25s ease,transform .25s var(--v-ease),background-color .25s ease}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_rangeGlow::-webkit-slider-thumb,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_rangeGlow::-moz-range-thumb{box-shadow:var(--v-knob-shadow-glow,var(--v-knob-shadow))}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_range:disabled{cursor:not-allowed}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_trackWrapper:has(.jVj4Ka_range:focus-visible){outline:2px solid var(--v-focus,var(--v-active));outline-offset:2px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=aurora]{--v-text:#1f2a44;--v-label:#586981;--v-status:#4f46e5;--v-status-strong:#7c3aed;--v-status-glow:0 0 14px #8b5cf652;--v-caption:#7a89a3;--v-active:#4338ca;--v-focus:#6366f1;--v-surface:linear-gradient(150deg,#fff 0%,#f4f6ff 56%,#eefbff 100%);--v-border:#d5dcf5;--v-shadow:0 12px 34px #4338ca29,0 2px 6px #3b82f614,inset 0 1px #ffffffe6;--v-glow:linear-gradient(135deg,#60a5fa57,#8b5cf638 52%,#22d3ee3d);--v-glow-opacity:.5;--v-control-bg:#6366f114;--v-control-hover:#6366f129;--v-control-border:#6366f12e;--v-popover:#f7f8ff;--v-popover-shadow:0 8px 24px #4338ca2e;--v-track:linear-gradient(180deg,#edf1ff,#e8eafb);--v-track-border:#cdd5f3;--v-track-shadow:inset 0 1px 2px #1e293b1f,0 1px 0 #ffffffd9;--v-dot:#6366f157;--v-dot-active:#fff;--v-dot-glow:0 0 0 1px #6366f161,0 0 8px #6366f18c;--v-fill-bg:linear-gradient(90deg,#38bdf8 0%,#6366f1 52%,#a855f7 100%);--v-fill-height:6px;--v-fill-shadow:0 0 12px #6366f16b;--v-fill-shadow-apex:0 0 14px #6366f19e,0 0 24px #22d3ee47;--v-knob-bg:radial-gradient(circle at 35% 30%,#fff 0%,#e0e7ff 45%,#818cf8 100%);--v-knob-border:1px solid #ffffffe6;--v-knob-shadow:0 3px 10px #4338ca4d,0 0 0 1px #818cf847,0 0 14px #6366f142,inset 0 1px 1px #fffffff2;--v-knob-shadow-glow:0 3px 12px #4338ca52,0 0 0 2px #818cf861,0 0 20px #6366f18c,0 0 34px #22d3ee40,inset 0 1px 1px #fff}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=aurora]{--v-text:#eef2ff;--v-label:#a7b4d0;--v-status:#a5b4fc;--v-status-strong:#e0e7ff;--v-status-glow:0 0 14px #818cf873;--v-caption:#8796b5;--v-active:#c4b5fd;--v-focus:#a5b4fc;--v-surface:linear-gradient(150deg,#10162b 0%,#141631 54%,#0b1c2c 100%);--v-border:#818cf847;--v-shadow:0 14px 36px #0206178c,0 2px 8px #00000040,inset 0 1px #ffffff17;--v-control-bg:#818cf821;--v-control-hover:#818cf83d;--v-control-border:#818cf838;--v-popover:#151a33;--v-popover-shadow:0 10px 28px #0000008c;--v-track:linear-gradient(180deg,#0b1124,#151a35);--v-track-border:#818cf842;--v-track-shadow:inset 0 1px 2px #00000073,0 1px 0 #ffffff0f;--v-dot:#a5b4fc5c;--v-dot-active:#eef2ff;--v-dot-glow:0 0 0 1px #818cf873,0 0 9px #818cf8e6}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=aurora] .jVj4Ka_levelLabelActive{color:#e0e7ff}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=aurora] .jVj4Ka_levelLabel{color:#8796b5}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel]{--v-radius:10px;--v-text:#1e293b;--v-label:#475569;--v-status:#2563eb;--v-status-strong:#1d4ed8;--v-status-glow:0 0 10px #2563eb38;--v-caption:#64748b;--v-active:#1d4ed8;--v-focus:#2563eb;--v-status-font:ui-monospace,\"Cascadia Mono\",Consolas,monospace;--v-status-weight:700;--v-status-tracking:.07em;--v-label-tracking:.07em;--v-small-font:ui-monospace,\"Cascadia Mono\",Consolas,monospace;--v-surface:linear-gradient(155deg,#f8fafc,#eef2f8 55%,#f4f7fb);--v-border:#cbd5e1;--v-shadow:4px 4px 0 #33415529,0 12px 26px #0f172a1f,inset 0 1px #fff;--v-glow:linear-gradient(135deg,#60a5fa47,#94a3b829,#818cf833);--v-glow-opacity:.3;--v-glow-blur:12px;--v-control-bg:#e2e8f0;--v-control-hover:#dbe3ef;--v-control-border:#cbd5e1;--v-popover:#f8fafc;--v-popover-shadow:4px 4px 0 #33415526,0 8px 22px #0f172a1f;--v-track:#e8edf5;--v-track-border:#bac5d6;--v-track-radius:5px;--v-track-shadow:inset 0 2px 4px #0f172a1f,inset 0 0 0 1px #ffffff80;--v-dot:#94a3b8;--v-dot-active:#1d4ed8;--v-dot-glow:0 0 0 2px #3b82f633,0 0 7px #2563eb73;--v-fill-bg:repeating-linear-gradient(90deg,#1d4ed8 0 6px,#60a5fa 6px 8px);--v-fill-height:8px;--v-fill-radius:1px;--v-fill-shadow:2px 2px 0 #1e40af38;--v-fill-shadow-apex:2px 2px 0 #1e40af47,0 0 14px #2563eb8c,0 0 22px #38bdf852;--v-knob-bg:linear-gradient(135deg,#fff 0%,#e8eef8 45%,#93c5fd 100%);--v-knob-border:1px solid #ffffffd9;--v-knob-radius:3px;--v-knob-shadow:3px 3px 0 #0f172ab8,0 0 0 1px #2563eb5c,inset 2px 2px 0 #ffffffe6;--v-knob-shadow-glow:3px 3px 0 #0f172acc,0 0 0 2px #2563eb61,0 0 16px #38bdf885,inset 2px 2px 0 #fff}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel]{--v-text:#f1f5f9;--v-label:#94a3b8;--v-status:#60a5fa;--v-status-strong:#bfdbfe;--v-status-glow:0 0 11px #60a5fa57;--v-caption:#7c8da6;--v-active:#bfdbfe;--v-focus:#60a5fa;--v-surface:linear-gradient(155deg,#111827,#172033 54%,#0b1220);--v-border:#334155;--v-shadow:4px 4px 0 #0006,0 12px 30px #00000080,inset 0 1px #ffffff12;--v-control-bg:#1e293b;--v-control-hover:#293548;--v-control-border:#334155;--v-popover:#111827;--v-popover-shadow:4px 4px 0 #0006,0 10px 26px #00000080;--v-track:#0b1220;--v-track-border:#3b4b63;--v-track-shadow:inset 0 2px 5px #0000007a,inset 0 0 0 1px #ffffff08;--v-dot:#64748b;--v-dot-active:#93c5fd;--v-dot-glow:0 0 0 2px #3b82f640,0 0 8px #60a5faa6}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel] .jVj4Ka_trackBg{background-image:linear-gradient(#4755691a 1px,#0000 1px),linear-gradient(90deg,#4755691a 1px,#0000 1px);background-size:8px 8px}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel] .jVj4Ka_trackBg{background-image:linear-gradient(#94a3b813 1px,#0000 1px),linear-gradient(90deg,#94a3b813 1px,#0000 1px)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel] .jVj4Ka_dot{border-radius:1px;width:4px;height:8px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel] .jVj4Ka_variantFill:before{content:\"\";pointer-events:none;background:linear-gradient(90deg,#0000,#ffffffc7,#0000);width:28%;animation:1.8s steps(8,end) infinite jVj4Ka_effort-pixel-scan;position:absolute;top:0;bottom:0;left:-32%}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel] .jVj4Ka_variantFill:after{content:\"\";pointer-events:none;background:repeating-linear-gradient(#ffffff42 0 1px,#0000 1px 3px);position:absolute;inset:0}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel][data-effort-stage=high] .jVj4Ka_variantFill:before{animation-duration:.9s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel][data-effort-stage=apex] .jVj4Ka_variantFill:before{animation-duration:.55s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel] .jVj4Ka_levelLabelActive{text-shadow:0 0 10px #2563eb42}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=coral]{--v-radius:15px;--v-text:#3e2924;--v-label:#805a50;--v-status:#c4553b;--v-status-strong:#a9442e;--v-status-glow:0 0 12px #ef6f5047;--v-caption:#96756b;--v-active:#b5472e;--v-focus:#d96b50;--v-status-font:Georgia,\"Times New Roman\",serif;--v-status-style:italic;--v-status-weight:700;--v-status-tracking:.01em;--v-label-tracking:.02em;--v-surface:linear-gradient(155deg,#fffaf7 0%,#fff3ec 52%,#fbeee9 100%);--v-border:#f3cfc1;--v-shadow:0 12px 34px #b4530921,0 2px 6px #78350f14,inset 0 1px #fffc;--v-glow:linear-gradient(135deg,#fb923c47,#f472b629,#fb718533);--v-glow-opacity:.42;--v-control-bg:#d96b5017;--v-control-hover:#d96b502b;--v-control-border:#d96b5033;--v-popover:#fff8f4;--v-popover-shadow:0 8px 24px #b453092b;--v-track:linear-gradient(180deg,#f8e5dc,#f4d9cd);--v-track-border:#e9c0b1;--v-track-radius:12px;--v-track-shadow:inset 0 2px 4px #78350f24,0 1px 0 #ffffffa6;--v-dot:#b4604b61;--v-dot-active:#c4553b;--v-dot-glow:0 0 0 1px #d96b504d,0 0 8px #ef6f5080;--v-fill-bg:linear-gradient(90deg,#ffb48f 0%,#ff8f6b 52%,#e35d44 100%);--v-fill-height:6px;--v-fill-shadow:0 0 10px #ef6f5052;--v-fill-shadow-apex:0 0 14px #ef6f508c,0 0 24px #ff8c6947;--v-knob-bg:radial-gradient(circle at 38% 34%,#fffaf4 0%,#ffe0cf 42%,#f39a79 68%,transparent 69.5%),repeating-conic-gradient(from 0deg,#a84a36 0deg 5deg,transparent 5deg 30deg),radial-gradient(circle at 38% 34%,#ffd9c6 0%,#f59d7b 48%,#c6543b 100%);--v-knob-border:1px solid #fffc;--v-knob-shadow:0 3px 9px #78350f3d,0 0 0 1px #c4553b47,0 0 14px #ef6f5047,inset 0 1px 2px #ffffffe6;--v-knob-shadow-glow:0 3px 10px #78350f42,0 0 0 2px #e06b4c61,0 0 18px #ef6f5080,0 0 30px #ff9e7c40,inset 0 1px 2px #fff;--v-wave:#d96b50}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=coral]{--v-text:#fff1e8;--v-label:#d3aa9d;--v-status:#ffb69e;--v-status-strong:#ffcab6;--v-caption:#b89287;--v-active:#ffd0bd;--v-focus:#ff9a7b;--v-surface:linear-gradient(155deg,#2a1813 0%,#211310 52%,#1a100e 100%);--v-border:#ff9a7a42;--v-shadow:0 14px 36px #0c050499,0 2px 8px #00000047,inset 0 1px #ffe9df17;--v-control-bg:#ff9a7a1a;--v-control-hover:#ff9a7a30;--v-control-border:#ff9a7a38;--v-popover:#251612;--v-popover-shadow:0 10px 28px #0000008c;--v-track:linear-gradient(180deg,#241310,#321b16 55%,#21120f);--v-track-border:#ff9a7a38;--v-track-shadow:inset 0 2px 4px #00000059,0 1px 0 #ffffff0f;--v-dot:#ffb49757;--v-dot-active:#ffd0bd;--v-dot-glow:0 0 0 1px #ff9a7a57,0 0 9px #ff9a7aad;--v-wave:#ffab8c}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=coral] .jVj4Ka_levelLabelActive{color:#ffd0bd}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=inset]{--v-text:#2b2f36;--v-label:#626874;--v-status:#3f4652;--v-status-strong:#1f2937;--v-status-glow:0 0 10px #0f172a1f;--v-caption:#7d8490;--v-active:#1f2937;--v-focus:#475569;--v-surface:linear-gradient(160deg,#f4f4f6 0%,#e9e9ed 58%,#f7f7f8 100%);--v-border:#ffffffb3;--v-shadow:0 10px 26px #0f172a1f,inset 0 1px 0 #fff,inset 0 -1px 0 #0f172a14;--v-glow:linear-gradient(135deg,#94a3b833,#ffffff1f,#64748b24);--v-glow-opacity:.35;--v-glow-blur:12px;--v-control-bg:#0f172a0b;--v-control-hover:#0f172a14;--v-control-border:#0f172a12;--v-popover:#f6f6f8;--v-popover-shadow:0 8px 22px #0f172a2e,0 1px 0 #fff;--v-track:linear-gradient(180deg,#d4d7de,#eef0f4 55%,#dce0e6);--v-track-border:#0f172a1c;--v-track-radius:9px;--v-track-shadow:inset 0 3px 8px #0f172a45,inset 0 1px 2px #0f172a33,0 1px 0 #ffffffd6;--v-dot:#3341558c;--v-dot-active:#3f4652;--v-dot-shadow:0 1px 0 #ffffffa6;--v-dot-glow:0 0 0 1.5px #ffffff6b,0 1px 2px #0f172a52;--v-fill-bg:linear-gradient(180deg,#fff,#cbd2dd);--v-fill-height:3px;--v-fill-shadow:0 1px 2px #0f172a33,inset 0 1px #fff;--v-knob-bg:linear-gradient(145deg,#fff 0%,#e3e5ea 45%,#a9adb7 78%,#858a95 100%);--v-knob-border:1px solid #ffffffd9;--v-knob-radius:8px;--v-knob-shadow:0 2px 3px #00000047,0 5px 10px #0f172a26,inset 0 2px 2px #ffffffe6,inset 0 -2px 3px #0f172a40;--v-knob-shadow-glow:0 1px 1px #0000004d,0 0 0 1px #ffffff73,inset 0 2px 5px #0f172a47,inset 0 1px 1px #ffffff80}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=inset]{--v-text:#edf0f4;--v-label:#a4acb9;--v-status:#cbd2dd;--v-status-strong:#f3f5f8;--v-status-glow:0 0 11px #cbd2dd2e;--v-caption:#8b93a1;--v-active:#f3f5f8;--v-focus:#cbd2dd;--v-surface:linear-gradient(160deg,#20232a,#15171d 58%,#1c1f26);--v-border:#ffffff17;--v-shadow:0 12px 30px #00000080,inset 0 1px #ffffff14,inset 0 -1px #0000008c;--v-control-bg:#ffffff0f;--v-control-hover:#ffffff1c;--v-control-border:#ffffff14;--v-popover:#1b1e25;--v-popover-shadow:0 10px 26px #0000008c,0 1px 0 #ffffff0f;--v-track:linear-gradient(180deg,#0e1014,#1c2027 55%,#121419);--v-track-border:#ffffff12;--v-track-shadow:inset 0 3px 8px #000000bf,inset 0 1px 2px #000c,0 1px 0 #ffffff12;--v-dot:#ffffff4d;--v-dot-active:#e2e5ec;--v-dot-shadow:0 1px 0 #000000a6;--v-dot-glow:0 0 0 1.5px #00000073,0 0 6px #e2e8f042;--v-fill-bg:linear-gradient(180deg,#f2f4f8,#87909f);--v-fill-shadow:0 1px 4px #00000073,inset 0 1px #fffc;--v-knob-bg:linear-gradient(145deg,#f1f3f7 0%,#cdd2dc 44%,#828a99 78%,#5d6472 100%);--v-knob-border:1px solid #ffffff4d;--v-knob-shadow:0 2px 4px #0000008c,0 6px 12px #00000047,inset 0 2px 2px #ffffffa8,inset 0 -2px 3px #0000007a;--v-knob-shadow-glow:0 1px 2px #0000008c,0 0 0 1px #ffffff2b,0 0 12px #e2e8f026,inset 0 2px 5px #00000075,inset 0 1px 1px #ffffff47}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=inset] .jVj4Ka_dot{width:3px;height:3px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit]{--v-radius:16px;--v-text:#eef0ff;--v-label:#aab4df;--v-status:#c4b5fd;--v-status-strong:#e0e7ff;--v-status-glow:0 0 14px #818cf880;--v-caption:#8290c4;--v-active:#e0e7ff;--v-focus:#a5b4fc;--v-label-tracking:.04em;--v-status-tracking:.03em;--v-surface:linear-gradient(155deg,#0f172a 0%,#18183a 52%,#11122b 100%);--v-border:#8b9bff52;--v-shadow:0 14px 36px #0a0e2a73,0 2px 8px #0a0e2a40,inset 0 1px #ffffff1a;--v-glow:linear-gradient(135deg,#38bdf861,#6366f157,#a855f74d);--v-glow-opacity:.55;--v-glow-blur:16px;--v-control-bg:#818cf821;--v-control-hover:#818cf83d;--v-control-border:#818cf838;--v-popover:#151735;--v-popover-shadow:0 10px 28px #0206178c;--v-track:linear-gradient(90deg,#0b1027,#1c2054 50%,#0d1238);--v-track-border:#8b9bff59;--v-track-shadow:inset 0 1px #ffffff14,0 0 22px #6366f138;--v-dot:#a5b4fc73;--v-dot-active:#fff;--v-dot-glow:0 0 10px #818cf8e6,0 0 18px #38bdf873;--v-fill-bg:linear-gradient(90deg,#38bdf8 0%,#6366f1 46%,#c084fc 100%);--v-fill-height:4px;--v-fill-shadow:0 0 10px #6366f18c;--v-fill-shadow-apex:0 0 12px #6366f1b8,0 0 24px #38bdf852;--v-knob-bg:transparent;--v-knob-border:0 solid transparent;--v-knob-shadow:none;--v-knob-shadow-glow:none}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit] .jVj4Ka_trackWrapper{overflow:visible}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit] .jVj4Ka_trackBg:before{content:\"\";pointer-events:none;border:1px solid #a5b4fc29;border-radius:999px;position:absolute;inset:7px 8%}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit] .jVj4Ka_dot{width:3px;height:3px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit] .jVj4Ka_range::-webkit-slider-thumb,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit] .jVj4Ka_range::-moz-range-thumb{box-shadow:none;transform:none}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit] .jVj4Ka_range::-webkit-slider-thumb:active,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit] .jVj4Ka_range::-moz-range-thumb:active{box-shadow:none;transform:none}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit][data-effort-stage=high] .jVj4Ka_variantOrbit{animation-duration:3.8s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit][data-effort-stage=apex] .jVj4Ka_variantOrbit{border-color:#a5b4fc;animation-duration:2.1s;box-shadow:0 0 16px #818cf8c7,0 0 28px #38bdf84d,inset 0 0 8px #38bdf842}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit][data-effort-stage=apex] .jVj4Ka_variantOrbit:after{content:\"\";border:1px dashed #a5b4fc9e;border-radius:50%;animation:9s linear infinite reverse jVj4Ka_effort-orbit-spin;position:absolute;inset:-6px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=glass]{--v-text:#24304a;--v-label:#52617d;--v-status:#5b4fcf;--v-status-strong:#7c3aed;--v-status-glow:0 0 14px #8b5cf647;--v-caption:#6b7a96;--v-active:#4f46e5;--v-focus:#6366f1;--v-surface:#ffffff8f;--v-border:#ffffffb8;--v-shadow:0 14px 36px #47556929,0 2px 6px #47556914,inset 0 1px #ffffffd9;--v-backdrop:blur(18px) saturate(165%);--v-glow:linear-gradient(135deg,#60a5fa61,#a855f742 52%,#f472b64d);--v-glow-opacity:.55;--v-glow-blur:16px;--v-control-bg:#ffffff61;--v-control-hover:#ffffff9e;--v-control-border:#ffffff94;--v-popover:#f4f6ff;--v-popover-shadow:0 10px 26px #4755692e;--v-track:#ffffff3d;--v-track-border:#ffffff94;--v-track-shadow:inset 0 1px 2px #fff6,inset 0 -1px 2px #64748b29,0 1px 0 #ffffff59;--v-dot:#64748b5c;--v-dot-active:#fff;--v-dot-glow:0 0 0 1px #8b5cf63d,0 0 8px #f472b68c;--v-fill-bg:linear-gradient(90deg,#60a5fa 0%,#8b5cf6 52%,#f0abfc 100%);--v-fill-height:10px;--v-fill-shadow:0 0 14px #8b5cf67a;--v-fill-shadow-apex:0 0 18px #8b5cf6ad,0 0 28px #f472b657;--v-knob-bg:radial-gradient(circle at 34% 26%,#fffffffa 0%,#ffffff9e 30%,#cbd5e180 64%,#94a3b894 100%);--v-knob-border:1px solid #ffffffd6;--v-knob-shadow:0 4px 12px #1e293b42,0 0 0 1px #ffffff38,inset 0 1px 2px #fffffff2,inset 0 -2px 4px #6366f13d,0 0 16px #8b5cf652;--v-knob-shadow-glow:0 4px 14px #1e293b47,0 0 0 2px #fff6,0 0 22px #8b5cf699,0 0 34px #f472b647,inset 0 1px 2px #fff}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=glass]{--v-text:#f6f7ff;--v-label:#bdc8e0;--v-status:#c4b5fd;--v-status-strong:#e9d5ff;--v-status-glow:0 0 14px #8b5cf680;--v-caption:#96a4c2;--v-active:#e9d5ff;--v-focus:#c4b5fd;--v-surface:#13172694;--v-border:#ffffff29;--v-shadow:0 14px 38px #02061775,0 2px 8px #02061740,inset 0 1px #ffffff29;--v-control-bg:#ffffff12;--v-control-hover:#ffffff24;--v-control-border:#ffffff24;--v-popover:#171c30;--v-popover-shadow:0 10px 28px #0206178c;--v-track:#0f172a38;--v-track-border:#ffffff29;--v-track-shadow:inset 0 1px 2px #ffffff1a,inset 0 -1px 2px #00000040,0 1px 0 #ffffff0d;--v-dot:#e2e8f05c;--v-dot-active:#fff;--v-dot-glow:0 0 0 1px #c4b5fd42,0 0 9px #c4b5fdb3;--v-knob-bg:radial-gradient(circle at 34% 26%,#fffffff5 0%,#e0e7ff8f 32%,#94a3b86b 64%,#6366f17a 100%);--v-knob-border:1px solid #ffffff94;--v-knob-shadow:0 4px 14px #0206177a,0 0 0 1px #ffffff29,inset 0 1px 2px #fffc,inset 0 -2px 4px #4f46e55c,0 0 18px #8b5cf666;--v-knob-shadow-glow:0 4px 16px #0206177a,0 0 0 2px #ffffff3d,0 0 24px #8b5cf6a3,0 0 36px #38bdf84d,inset 0 1px 2px #fff}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=glass] .jVj4Ka_trackWrapper{backdrop-filter:blur(10px)saturate(150%)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=glass] .jVj4Ka_trackBg{background:linear-gradient(105deg,#ffffff29,#bfdbfe33 48%,#f5d0fe29)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=glass] .jVj4Ka_variantFill:after{content:\"\";pointer-events:none;background:linear-gradient(90deg,#ffffff40,#ffffffc7 48%,#ffffff3d);border-radius:999px;height:3px;position:absolute;top:1px;left:2px;right:2px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=glass] .jVj4Ka_range::-webkit-slider-thumb{backdrop-filter:blur(8px)saturate(140%)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl]{--v-radius:16px;--v-text:#332218;--v-label:#74533e;--v-status:#a5551b;--v-status-strong:#7e3e11;--v-status-glow:0 0 14px #d9770642;--v-caption:#896b55;--v-active:#7e3e11;--v-focus:#b3692d;--v-status-font:Georgia,\"Times New Roman\",serif;--v-status-weight:700;--v-status-tracking:.045em;--v-label-tracking:.13em;--v-surface:radial-gradient(ellipse at 88% 8%,#fff7dea6,transparent 44%),linear-gradient(148deg,#fbf5e9 0%,#f1e1c9 54%,#e7cfb1 100%);--v-border:#7e522a3d;--v-shadow:0 14px 36px #5130152e,0 2px 6px #5130151a,inset 0 1px #ffffffdb;--v-glow:linear-gradient(135deg,#f59e0b4d,#92400e38 55%,#fbbf2433);--v-glow-opacity:.44;--v-control-bg:#7e492014;--v-control-hover:#7e492026;--v-control-border:#7e49202b;--v-popover:#faefd9;--v-popover-shadow:0 8px 24px #51301538;--v-track:linear-gradient(180deg,#211918 0%,#2e2420 50%,#171211 100%);--v-track-border:#e8b87466;--v-track-shadow:inset 0 1px 3px #000c,0 1px 0 #ffffffb3,0 3px 8px #51301533;--v-dot:#f4d29a57;--v-dot-active:#ffe8b0;--v-dot-glow:0 0 0 1px #ffe2a852,0 0 8px #f59e0bb3;--v-fill-bg:linear-gradient(90deg,#8a4a1e 0%,#d89645 30%,#ffe2a1 54%,#d99a4b 76%,#b97431 100%);--v-fill-height:8px;--v-fill-shadow:0 0 10px #f59e0b57,inset 0 1px #fff6d68c;--v-fill-shadow-apex:0 0 15px #f59e0b99,0 0 24px #fbbf243d,inset 0 1px #fffbe7c2;--v-knob-bg:radial-gradient(circle at 50% 50%,#ffe6a3 0 11%,#b86d2b 12% 17%,#432616 18% 23%,transparent 24%),radial-gradient(circle at 34% 28%,#ffffff47 0%,transparent 28%),repeating-radial-gradient(circle at 50% 50%,#ffffff24 0 .6px,transparent .8px 2.4px),conic-gradient(from 205deg,#1a1b20 0 20deg,#3c3e45 30deg,#101115 58deg,#332d2b 120deg,#0e0f12 190deg,#3c3d43 275deg,#121317 325deg,#1a1b20);--v-knob-border:1px solid #ffe0a6a8;--v-knob-radius:14px;--v-knob-shadow:0 3px 8px #2613077a,0 0 0 1px #dfa35370,0 0 14px #f59e0b5c,inset 0 1px #ffffff38;--v-knob-shadow-glow:0 3px 9px #2613077a,0 0 0 2px #ffda927a,0 0 20px #f59e0ba3,0 0 32px #fbbf2442,inset 0 1px #ffffff4d}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl]{--v-text:#fff1dc;--v-label:#d8bfa5;--v-status:#f4c177;--v-status-strong:#ffe1ac;--v-status-glow:0 0 14px #f59e0b5c;--v-caption:#b59b84;--v-active:#ffe0a3;--v-focus:#f4c177;--v-surface:radial-gradient(ellipse at 88% 8%,#f59e0b21,transparent 44%),linear-gradient(148deg,#2b211c 0%,#1f1714 54%,#15100e 100%);--v-border:#f4c47c3b;--v-shadow:0 14px 36px #00000094,0 2px 8px #00000047,inset 0 1px #ffe8c517;--v-control-bg:#f4c47c1a;--v-control-hover:#f4c47c2e;--v-control-border:#f4c47c33;--v-popover:#211815;--v-popover-shadow:0 10px 28px #00000094;--v-track:linear-gradient(180deg,#080606,#1d1614 52%,#0a0807);--v-track-border:#f4c47c47;--v-track-shadow:inset 0 1px 3px #000000db,0 1px 0 #ffffff12,0 3px 10px #00000052;--v-dot:#ffdea64d;--v-dot-active:#fff0c9;--v-dot-glow:0 0 0 1px #ffe1aa52,0 0 9px #f59e0bdb;--v-knob-border:1px solid #ffe2b194;--v-knob-shadow:0 3px 9px #0009,0 0 0 1px #f0b26280,0 0 17px #f59e0b7a,inset 0 1px #ffffff47;--v-knob-shadow-glow:0 3px 9px #0009,0 0 0 2px #ffe2b194,0 0 24px #f59e0bbd,0 0 36px #fbbf2447,inset 0 1px #ffffff52}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl] .jVj4Ka_trackBg{background:repeating-linear-gradient(90deg,#0000 0 9px,#ffffff09 9px 10px)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl] .jVj4Ka_dot{width:3px;height:3px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl] .jVj4Ka_variantFill:before{content:\"\";pointer-events:none;background:linear-gradient(90deg,#0000,#fffbe7c7 48%,#0000);border-radius:999px;height:1.5px;position:absolute;top:1px;left:2px;right:2px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl] .jVj4Ka_variantFill:after{content:\"\";pointer-events:none;opacity:0;background:linear-gradient(90deg,#0000,#fff8dee0,#0000);width:22%;animation:3.6s cubic-bezier(.22,.61,.36,1) infinite jVj4Ka_effort-vinyl-glint;position:absolute;top:-2px;bottom:-2px;left:-24%;transform:skew(-24deg)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl][data-effort-stage=high] .jVj4Ka_variantFill:after{animation-duration:2.7s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl][data-effort-stage=apex] .jVj4Ka_variantFill:after{animation-duration:1.9s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl][data-effort-stage=idle] .jVj4Ka_variantFill:after{opacity:0;animation:none}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=ink]{--v-radius:14px;--v-text:#2d211e;--v-label:#6d5b51;--v-status:#a33328;--v-status-strong:#83241c;--v-status-glow:0 0 12px #b331272e;--v-caption:#887367;--v-active:#9c2f24;--v-focus:#b03a2e;--v-status-font:\"Palatino Linotype\",\"Book Antiqua\",Georgia,serif;--v-status-weight:700;--v-status-tracking:.045em;--v-label-tracking:.13em;--v-surface:radial-gradient(circle at 50% 50%,#755b3f1d 0 1px,transparent 1.5px),radial-gradient(circle at 50% 50%,#755b3f13 0 1px,transparent 1.5px),linear-gradient(150deg,#faf5e8 0%,#f2e8d4 54%,#ede0c9 100%);--v-border:#68503b38;--v-shadow:0 12px 34px #563d2626,0 2px 6px #563d2614,inset 0 1px #ffffffbd;--v-glow:linear-gradient(135deg,#c49a683d,#a42e271f 48%,#64706d2e);--v-glow-opacity:.34;--v-control-bg:#503e3011;--v-control-hover:#503e3021;--v-control-border:#503e3026;--v-popover:#f6efdf;--v-popover-shadow:0 8px 24px #42302333;--v-track:linear-gradient(180deg,#d7ccb8,#e8dfce 55%,#d3c7ae);--v-track-border:#bbaa90;--v-track-shadow:inset 0 2px 4px #4b392a33,0 1px 0 #ffffffa3;--v-dot:#4e3f3457;--v-dot-active:#9c2f24;--v-dot-glow:0 0 0 1px #b331272e,0 0 6px #b331274d;--v-fill-bg:linear-gradient(90deg,#272d3542 0%,#565b60 20%,#252b33 54%,#0e1218 100%);--v-fill-height:7px;--v-fill-shadow:0 1px 2px #11182747,inset 0 1px #ffffff24;--v-fill-shadow-apex:0 1px 2px #11182747,0 0 10px #0f172a29,inset 0 1px #fff3;--v-knob-bg:radial-gradient(circle at 30% 32%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 70% 32%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 50% 51%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 30% 69%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 70% 69%,#ffe9c9 0 1.3px,transparent 1.7px),linear-gradient(135deg,#f47a5d 0%,#cb4435 48%,#93231d 100%);--v-knob-border:1px solid #ffe8c675;--v-knob-radius:6px;--v-knob-shadow:0 2px 5px #701a1357,0 0 0 1px #ffe8c666,inset 0 0 0 2px #ffddba2e,inset 0 1px #ffffff38;--v-knob-shadow-glow:0 2px 6px #701a1357,0 0 0 2px #ffe6c075,0 0 15px #be3a2761,inset 0 0 0 2px #ffe1c33d,inset 0 1px #ffffff4d;--v-ink-aura:#181f2759;--v-ink-streak:#ffffff1c;--v-ink-edge:#fff3}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=ink]{--v-text:#f4e9d9;--v-label:#cbb9a4;--v-status:#ff9b82;--v-status-strong:#ffc1a8;--v-status-glow:0 0 12px #ff826938;--v-caption:#ac9886;--v-active:#ffd0bb;--v-focus:#ff9b82;--v-surface:radial-gradient(circle at 50% 50%,#ffefd413 0 1px,transparent 1.5px),radial-gradient(circle at 50% 50%,#ffefd40b 0 1px,transparent 1.5px),radial-gradient(circle at 82% 0%,#c448371a,transparent 46%),linear-gradient(150deg,#282227 0%,#1e1a20 54%,#17151b 100%);--v-border:#f5e1c624;--v-shadow:0 14px 36px #0000008f,0 2px 8px #00000042,inset 0 1px #fff2dc17;--v-control-bg:#fff0d611;--v-control-hover:#fff0d61f;--v-control-border:#fff0d621;--v-popover:#262028;--v-popover-shadow:0 10px 28px #00000094;--v-track:linear-gradient(180deg,#121016,#26222b 55%,#141217);--v-track-border:#efdcc22b;--v-track-shadow:inset 0 2px 4px #0000008a,0 1px 0 #ffffff0e;--v-dot:#f4e4cd47;--v-dot-active:#ffb7a1;--v-dot-glow:0 0 0 1px #ff9e8b42,0 0 7px #ff82696b;--v-fill-bg:linear-gradient(90deg,#e5cea83d 0%,#cbb994 20%,#f5ead4 54%,#e9d6ad 100%);--v-fill-shadow:0 1px 2px #0006,inset 0 1px #ffffff6b;--v-fill-shadow-apex:0 1px 3px #00000061,0 0 12px #ffcc8c4d,inset 0 1px #ffffffa3;--v-knob-bg:radial-gradient(circle at 30% 32%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 70% 32%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 50% 51%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 30% 69%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 70% 69%,#ffe9c9 0 1.3px,transparent 1.7px),linear-gradient(135deg,#ff8a6c 0%,#db4d39 48%,#9c2820 100%);--v-knob-border:1px solid #ffe9cd8f;--v-knob-shadow:0 2px 6px #0000007a,0 0 0 1px #ffe6c470,0 0 14px #ff775a3d,inset 0 0 0 2px #ffe1c333,inset 0 1px #ffffff47;--v-knob-shadow-glow:0 2px 6px #0000007a,0 0 0 2px #ffe9cb8f,0 0 17px #ff775a75,0 0 26px #ffc48c2e,inset 0 0 0 2px #ffe1c342,inset 0 1px #ffffff57;--v-ink-aura:#fae0b64d;--v-ink-streak:#49341c30;--v-ink-edge:#fff6d657}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=ink] .jVj4Ka_inner{background-position:0 0,11px 7px,0 0;background-size:23px 19px,37px 29px,auto}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=ink] .jVj4Ka_variantFill:before{content:\"\";pointer-events:none;background:repeating-linear-gradient(104deg,transparent 0 5px,var(--v-ink-streak) 5px 6px,transparent 6px 11px);border-radius:999px;position:absolute;inset:1px 3px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=ink] .jVj4Ka_variantFill:after{content:\"\";pointer-events:none;background:linear-gradient(90deg,transparent,var(--v-ink-edge));border-radius:0 999px 999px 0;width:12px;position:absolute;top:0;bottom:0;right:0}.jVj4Ka_variantInk{pointer-events:none;left:var(--effort-thumb-x,14px);background:radial-gradient(ellipse at 50% 50%,var(--v-ink-aura,#1f2937) 0%,transparent 68%);filter:blur(2px);opacity:.46;border-radius:50%;width:42px;height:32px;animation:5.6s ease-in-out infinite jVj4Ka_effort-ink-breathe;position:absolute;top:50%;translate:-50% -50%}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide]{--v-radius:16px;--v-text:#123f47;--v-label:#3e6d75;--v-status:#087f8c;--v-status-strong:#0d6875;--v-status-glow:0 0 14px #22d3ee38;--v-caption:#608a92;--v-active:#0e7490;--v-focus:#0891b2;--v-status-tracking:.035em;--v-label-tracking:.1em;--v-surface:radial-gradient(ellipse at 12% 0%,#7dd3fc3b,transparent 46%),linear-gradient(150deg,#f3fdfb 0%,#e5f8f6 48%,#def3f1 100%);--v-border:#bce4e1;--v-shadow:0 14px 34px #0865742b,0 2px 6px #0e749014,inset 0 1px #ffffffe6;--v-glow:linear-gradient(135deg,#2dd4bf57,#38bdf838 50%,#14b8a640);--v-glow-opacity:.48;--v-control-bg:#0891b214;--v-control-hover:#0891b226;--v-control-border:#0891b22e;--v-popover:#edfaf9;--v-popover-shadow:0 8px 24px #08526430;--v-track:linear-gradient(180deg,#083d49 0%,#0b606c 48%,#083c48 100%);--v-track-border:#7bcfcc;--v-track-shadow:inset 0 2px 5px #021b258f,0 1px 0 #ffffffbd,0 0 12px #2dd4bf29;--v-dot:#b7f1ec66;--v-dot-active:#fff;--v-dot-glow:0 0 0 1px #67e8f957,0 0 8px #22d3eec7;--v-fill-bg:linear-gradient(90deg,#0d9488 0%,#22d3c5 38%,#67e8f9 68%,#d5fff7 100%);--v-fill-height:11px;--v-fill-shadow:0 0 12px #22d3ee85,inset 0 1px #ffffffb8;--v-fill-shadow-apex:0 0 18px #22d3eeb8,0 0 28px #2dd4bf57,inset 0 1px #ffffffd1;--v-knob-bg:radial-gradient(circle at 34% 28%,#fff 0%,#d5fff8 24%,#7deeea 55%,#10a7b8 100%);--v-knob-border:1px solid #ffffffdb;--v-knob-radius:56% 44% 52% 48% / 60% 56% 44% 40%;--v-knob-shadow:0 3px 10px #0858695c,0 0 0 1px #7de8e361,0 0 15px #22d3ee70,inset 0 2px 3px #fffffff2,inset 0 -3px 5px #086c794d;--v-knob-shadow-glow:0 3px 12px #08586961,0 0 0 2px #bafaf47a,0 0 22px #22d3ee9e,0 0 32px #2dd4bf47,inset 0 2px 3px #fffffffa,inset 0 -3px 5px #086c7942}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide]{--v-text:#e1fffa;--v-label:#9bd2d3;--v-status:#67e8f9;--v-status-strong:#b6f6ff;--v-status-glow:0 0 14px #22d3ee61;--v-caption:#7eb8bd;--v-active:#ccfbf1;--v-focus:#67e8f9;--v-surface:radial-gradient(ellipse at 12% 0%,#22d3ee21,transparent 46%),linear-gradient(150deg,#092831 0%,#0a303a 48%,#082630 100%);--v-border:#67e8f938;--v-shadow:0 14px 36px #0000008f,0 2px 8px #00000047,inset 0 1px #cffafe17;--v-control-bg:#67e8f917;--v-control-hover:#67e8f92b;--v-control-border:#67e8f930;--v-popover:#0a2b34;--v-popover-shadow:0 10px 28px #00000094;--v-track:linear-gradient(180deg,#03161d,#08313b 52%,#04212b);--v-track-border:#67e8f94d;--v-track-shadow:inset 0 2px 5px #0000009e,0 1px 0 #ffffff12,0 0 14px #22d3ee1a;--v-dot:#a5f3fc57;--v-dot-active:#fff;--v-dot-glow:0 0 0 1px #67e8f957,0 0 9px #22d3eee6;--v-fill-bg:linear-gradient(90deg,#0b9b94 0%,#2dd4bf 34%,#67e8f9 66%,#d1fff6 100%);--v-knob-border:1px solid #e0fffd9e;--v-knob-shadow:0 3px 12px #0000008a,0 0 0 1px #7de8f06b,0 0 18px #22d3ee7a,inset 0 2px 3px #fffffff2,inset 0 -3px 5px #045c6c61;--v-knob-shadow-glow:0 3px 12px #0000008a,0 0 0 2px #cbfbf785,0 0 24px #22d3eeb8,0 0 36px #2dd4bf4d,inset 0 2px 3px #fffffffa,inset 0 -3px 5px #045c6c52}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide] .jVj4Ka_trackBg{background:radial-gradient(at 72% 28%,#ffffff1a,#0000 38%)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide] .jVj4Ka_variantFill{overflow:hidden}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide] .jVj4Ka_variantFill:before{content:\"\";pointer-events:none;opacity:.78;background:radial-gradient(at 50% 140%,#0000 52%,#ffffff7a 55% 61%,#0000 64%) 0 0/18px 100% repeat-x;animation:3.2s linear infinite jVj4Ka_effort-tide-wave;position:absolute;inset:0 -24px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide] .jVj4Ka_variantFill:after{content:\"\";pointer-events:none;background:linear-gradient(90deg,#0000,#ffffffc7 46%,#0000);border-radius:999px;height:2px;position:absolute;top:1px;left:3px;right:3px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide][data-effort-stage=high] .jVj4Ka_variantFill:before{animation-duration:2.2s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide][data-effort-stage=apex] .jVj4Ka_variantFill:before{animation-duration:1.45s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide][data-effort-stage=idle] .jVj4Ka_variantFill:before{animation:none}.jVj4Ka_variantTide{pointer-events:none;left:var(--effort-thumb-x,14px);z-index:0;width:42px;height:32px;position:absolute;top:50%;translate:-50% -50%}.jVj4Ka_variantTide i{opacity:0;background:radial-gradient(circle at 34% 28%,#fffffff5,#a5f3fc4d 50%,#0000 78%);border:1px solid #ffffffa8;border-radius:50%;width:5px;height:5px;margin-left:-2.5px;animation:3.6s cubic-bezier(.25,.46,.45,.94) infinite jVj4Ka_effort-tide-bubble;position:absolute;top:67%;left:50%;box-shadow:0 0 4px #a5f3fc5c}.jVj4Ka_variantTide i:first-child{--tide-drift:5px;width:5px;height:5px;margin-left:5px}.jVj4Ka_variantTide i:nth-child(2){--tide-drift:-4px;width:4px;height:4px;margin-left:-11px;animation-delay:1.2s}.jVj4Ka_variantTide i:nth-child(3){--tide-drift:2px;width:3px;height:3px;margin-left:1px;animation-delay:2.35s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami]{--v-radius:13px;--v-text:#2a294a;--v-label:#636386;--v-status:#5546c9;--v-status-strong:#4338ca;--v-status-glow:0 0 12px #818cf84d;--v-caption:#8180a0;--v-active:#4338ca;--v-focus:#6366f1;--v-status-weight:700;--v-status-tracking:.045em;--v-label-tracking:.12em;--v-surface:linear-gradient(128deg,#ffffffa8 0 28%,transparent 28.2% 100%),linear-gradient(232deg,#c4b5fd33 0 32%,transparent 32.2% 100%),linear-gradient(152deg,#f9f8ff 0%,#eef0ff 55%,#edf9ff 100%);--v-border:#d2d3f2;--v-shadow:0 3px 0 #6366f11f,0 14px 30px #4338ca21,inset 0 1px #fffffff2;--v-glow:linear-gradient(135deg,#60a5fa47,#a78bfa38 52%,#f472b62e);--v-glow-opacity:.4;--v-glow-blur:14px;--v-control-bg:#6366f112;--v-control-hover:#6366f124;--v-control-border:#6366f12b;--v-popover:#f6f5ff;--v-popover-shadow:0 8px 24px #4338ca2e;--v-track:linear-gradient(135deg,#d9e4ff 0%,#e3ddff 38%,#f3e5ff 68%,#dceeff 100%);--v-track-border:#c2c8ef;--v-track-radius:6px;--v-track-shadow:inset 0 1px 2px #1e293b29,0 1px 0 #ffffffeb,0 2px 4px #4338ca14;--v-dot:#4f46e547;--v-dot-active:#4f46e5;--v-dot-glow:0 0 0 1px #4f46e53d,0 0 7px #818cf87a;--v-fill-bg:linear-gradient(118deg,#38bdf8 0%,#60a5fa 16%,#818cf8 34%,#c084fc 58%,#f0abfc 78%,#fda4af 100%);--v-fill-height:9px;--v-fill-radius:3px;--v-fill-shadow:0 1px 0 #ffffff9e,0 2px 5px #6366f13d;--v-fill-shadow-apex:0 1px 0 #ffffffb8,0 3px 8px #6366f147,0 0 15px #a78bfa75;--v-knob-bg:radial-gradient(circle at 28% 22%,#fffffff5,transparent 42%),conic-gradient(from 130deg at 50% 50%,#fff 0 18%,#bfdbfe 18% 40%,#c7d2fe 40% 58%,#f5d0fe 58% 78%,#e0e7ff 78% 100%);--v-knob-border:1px solid #fffffff0;--v-knob-radius:4px 15px 4px 15px;--v-knob-shadow:0 2px 0 #4338ca52,0 5px 10px #4338ca3d,0 0 0 1px #818cf847,inset 0 2px 2px #fffffff5;--v-knob-shadow-glow:0 2px 0 #4338ca57,0 5px 11px #4338ca42,0 0 0 2px #a5b4fc70,0 0 17px #a78bfa8a,0 0 26px #f472b638,inset 0 2px 2px #fff}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami]{--v-text:#f2efff;--v-label:#bab6df;--v-status:#c4b5fd;--v-status-strong:#ede9fe;--v-status-glow:0 0 13px #a78bfa61;--v-caption:#918fbd;--v-active:#ede9fe;--v-focus:#a5b4fc;--v-surface:linear-gradient(128deg,#818cf824 0 28%,transparent 28.2% 100%),linear-gradient(232deg,#c084fc1f 0 32%,transparent 32.2% 100%),linear-gradient(152deg,#1b1932 0%,#1b2340 55%,#23203c 100%);--v-border:#a5b4fc40;--v-shadow:0 3px 0 #00000047,0 14px 34px #00000085,inset 0 1px #e0e7ff1f;--v-control-bg:#a5b4fc1a;--v-control-hover:#a5b4fc2e;--v-control-border:#a5b4fc36;--v-popover:#201d3d;--v-popover-shadow:0 10px 28px #00000094;--v-track:linear-gradient(135deg,#10132a 0%,#1c1b3f 38%,#252044 68%,#101c31 100%);--v-track-border:#a5b4fc47;--v-track-shadow:inset 0 1px 2px #0000007a,0 1px 0 #ffffff14,0 2px 8px #0000003d;--v-dot:#c4b5fd5c;--v-dot-active:#fff;--v-dot-glow:0 0 0 1px #c4b5fd57,0 0 9px #a78bfacc;--v-knob-bg:radial-gradient(circle at 28% 22%,#fffffff0,transparent 42%),conic-gradient(from 130deg at 50% 50%,#fff 0 16%,#93c5fd 16% 38%,#a5b4fc 38% 57%,#f0abfc 57% 77%,#c4b5fd 77% 100%);--v-knob-border:1px solid #ffffffb3;--v-knob-shadow:0 2px 0 #1e1b4b8f,0 5px 12px #0006,0 0 0 1px #a5b4fc70,0 0 15px #818cf85c,inset 0 2px 2px #ffffffdb;--v-knob-shadow-glow:0 2px 0 #1e1b4b94,0 5px 13px #0000006b,0 0 0 2px #c4b5fd9e,0 0 22px #a78bfab8,0 0 32px #f472b647,inset 0 2px 2px #ffffffeb}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami] .jVj4Ka_trackBg{background:linear-gradient(120deg,#0000 0 23%,#ffffff57 23.2% 24%,#0000 24.2% 100%),linear-gradient(60deg,#0000 0 61%,#6366f11a 61.2% 62%,#0000 62.2% 100%)}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami] .jVj4Ka_trackBg{background:linear-gradient(120deg,#0000 0 23%,#e0e7ff17 23.2% 24%,#0000 24.2% 100%),linear-gradient(60deg,#0000 0 61%,#c4b5fd13 61.2% 62%,#0000 62.2% 100%)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami] .jVj4Ka_variantFill:before{content:\"\";pointer-events:none;background:repeating-linear-gradient(116deg,#0000 0 11px,#ffffff52 11px 12px,#0000 12px 24px,#2b2f6621 24px 25px);position:absolute;inset:0}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami] .jVj4Ka_variantFill:after{content:\"\";pointer-events:none;opacity:0;background:linear-gradient(90deg,#0000,#ffffffd1,#0000);width:20%;animation:4.2s cubic-bezier(.22,.61,.36,1) infinite jVj4Ka_effort-origami-glint;position:absolute;top:-3px;bottom:-3px;left:-26%;transform:skew(28deg)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami][data-effort-stage=high] .jVj4Ka_variantFill:after{animation-duration:3s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami][data-effort-stage=apex] .jVj4Ka_variantFill:after{animation-duration:2.1s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami][data-effort-stage=idle] .jVj4Ka_variantFill:after{opacity:0;animation:none}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami] .jVj4Ka_variantSweep{background:linear-gradient(90deg,#0000,#fffffff5 44%,#dbeafe 62%,#0000);box-shadow:0 0 10px #a5b4fcd9,0 0 18px #f472b661}@keyframes jVj4Ka_effort-aurora-sweep{0%{opacity:0;left:-35%}12%{opacity:1}72%{opacity:.8}to{opacity:0;left:125%}}@keyframes jVj4Ka_effort-pixel-scan{0%{left:-32%}to{left:108%}}@keyframes jVj4Ka_effort-coral-ripple{0%{opacity:.8;transform:scale(.9)}65%{opacity:.38}to{opacity:0;transform:scale(2.4)}}@keyframes jVj4Ka_effort-orbit-spin{to{rotate:360deg}}@keyframes jVj4Ka_effort-vinyl-glint{0%{opacity:0;transform:translate(0)skew(-24deg)}12%{opacity:1}62%{opacity:.78}to{opacity:0;transform:translate(520%)skew(-24deg)}}@keyframes jVj4Ka_effort-ink-breathe{0%,to{opacity:.28;scale:.92}50%{opacity:.58;scale:1.1}}@keyframes jVj4Ka_effort-tide-wave{0%{transform:translate(0)}to{transform:translate(-18px)}}@keyframes jVj4Ka_effort-tide-bubble{0%{opacity:0;transform:translateY(3px)scale(.65)}14%{opacity:.8}66%{opacity:.55}to{opacity:0;transform:translate(var(--tide-drift,0px),-15px) scale(1.12)}}@keyframes jVj4Ka_effort-origami-glint{0%{opacity:0;transform:translate(0)skew(28deg)}14%{opacity:1}64%{opacity:.72}to{opacity:0;transform:translate(530%)skew(28deg)}}@media (width<=420px){.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_inner{padding:12px 12px 10px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_trackWrapper{height:30px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style] .jVj4Ka_levelLabel{font-size:9px}}@media (prefers-reduced-motion:reduce){.jVj4Ka_variantSweep,.jVj4Ka_variantWave i{opacity:0}.jVj4Ka_variantOrbit{animation:none;rotate:0deg}.jVj4Ka_variantInk{opacity:.36;animation:none}.jVj4Ka_variantTide i,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl] .jVj4Ka_variantFill:after,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami] .jVj4Ka_variantFill:after{opacity:0;animation:none}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide] .jVj4Ka_variantFill:before{animation:none;transform:none}}";
		const tagId$2 = "@txc2768651338/dsh-effort-slider/effort.module.css";
		if (typeof document !== "undefined") {
			let tag = document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$2) + "]");
			if (tag === null) {
				tag = document.createElement("style");
				tag.dataset.plugin = "@txc2768651338/dsh-effort-slider";
				tag.dataset.pluginCss = tagId$2;
				document.head.appendChild(tag);
			}
			if (tag.textContent !== css$2) tag.textContent = css$2;
		}
		var effort_module_css_default = {
			"claude": "jVj4Ka_claude",
			"claude-effort-pulse": "jVj4Ka_claude-effort-pulse",
			"claude-effort-surge": "jVj4Ka_claude-effort-surge",
			"claudeCard": "jVj4Ka_claudeCard",
			"claudeDefault": "jVj4Ka_claudeDefault",
			"claudeEnds": "jVj4Ka_claudeEnds",
			"claudeGroove": "jVj4Ka_claudeGroove",
			"claudeHead": "jVj4Ka_claudeHead",
			"claudeKnob": "jVj4Ka_claudeKnob",
			"claudeLabel": "jVj4Ka_claudeLabel",
			"claudeMatrix": "jVj4Ka_claudeMatrix",
			"claudeTrack": "jVj4Ka_claudeTrack",
			"claudeValue": "jVj4Ka_claudeValue",
			"claudeValueLayer": "jVj4Ka_claudeValueLayer",
			"close": "jVj4Ka_close",
			"dot": "jVj4Ka_dot",
			"dotActive": "jVj4Ka_dotActive",
			"dotsLayer": "jVj4Ka_dotsLayer",
			"effort-aurora-sweep": "jVj4Ka_effort-aurora-sweep",
			"effort-coral-ripple": "jVj4Ka_effort-coral-ripple",
			"effort-ink-breathe": "jVj4Ka_effort-ink-breathe",
			"effort-orbit-spin": "jVj4Ka_effort-orbit-spin",
			"effort-origami-glint": "jVj4Ka_effort-origami-glint",
			"effort-pixel-scan": "jVj4Ka_effort-pixel-scan",
			"effort-tide-bubble": "jVj4Ka_effort-tide-bubble",
			"effort-tide-wave": "jVj4Ka_effort-tide-wave",
			"effort-vinyl-glint": "jVj4Ka_effort-vinyl-glint",
			"emptyOverlay": "jVj4Ka_emptyOverlay",
			"fire": "jVj4Ka_fire",
			"glow": "jVj4Ka_glow",
			"head": "jVj4Ka_head",
			"headActions": "jVj4Ka_headActions",
			"headLeft": "jVj4Ka_headLeft",
			"help": "jVj4Ka_help",
			"helpExpanded": "jVj4Ka_helpExpanded",
			"helpHint": "jVj4Ka_helpHint",
			"inner": "jVj4Ka_inner",
			"labelText": "jVj4Ka_labelText",
			"level0": "jVj4Ka_level0",
			"level1": "jVj4Ka_level1",
			"level2": "jVj4Ka_level2",
			"level3": "jVj4Ka_level3",
			"level4": "jVj4Ka_level4",
			"levelLabel": "jVj4Ka_levelLabel",
			"levelLabelActive": "jVj4Ka_levelLabelActive",
			"levelLabels": "jVj4Ka_levelLabels",
			"overlayHint": "jVj4Ka_overlayHint",
			"panel": "jVj4Ka_panel",
			"pointLight": "jVj4Ka_pointLight",
			"pointLightOn": "jVj4Ka_pointLightOn",
			"range": "jVj4Ka_range",
			"rangeGlow": "jVj4Ka_rangeGlow",
			"retry": "jVj4Ka_retry",
			"ripple": "jVj4Ka_ripple",
			"status": "jVj4Ka_status",
			"statusEnterActive": "jVj4Ka_statusEnterActive",
			"statusEnterFrom": "jVj4Ka_statusEnterFrom",
			"statusError": "jVj4Ka_statusError",
			"statusGlow": "jVj4Ka_statusGlow",
			"trackBg": "jVj4Ka_trackBg",
			"trackFill": "jVj4Ka_trackFill",
			"trackWrapper": "jVj4Ka_trackWrapper",
			"variantDecor": "jVj4Ka_variantDecor",
			"variantFill": "jVj4Ka_variantFill",
			"variantInk": "jVj4Ka_variantInk",
			"variantOrbit": "jVj4Ka_variantOrbit",
			"variantSweep": "jVj4Ka_variantSweep",
			"variantTide": "jVj4Ka_variantTide",
			"variantWave": "jVj4Ka_variantWave"
		};
		//#endregion
		//#region src/client/effort/claude-matrix.tsx
		/**
		* Adapted from the reasoning-effort matrix in dsh-claude-style.
		* Copyright (c) 2026 Nwflower. Distributed under MIT; see THIRD_PARTY_NOTICES.md.
		* The source's field timing, pixel grid, scattered flash and travelling flow are
		* retained; its page scheduler and selector contracts are replaced by this
		* component's local canvas lifecycle.
		*/
		const BAND_H = 26;
		const FIELD_ROWS = 5;
		const FLASH_S = 1.45;
		const FLOW_S = 4;
		const SURFACE_S = .15;
		const FLOW_CLUSTERS = 9;
		const FLOW_ROW_SHIFT = .03;
		const FLOW_JITTER = .05;
		const PEAK_APEX_SHARE = 62;
		const PEAK_SHARE_SPREAD = 22;
		const GLOW_PEAK = .9;
		const FLOW_PEAK = .95;
		const DPR_LIMIT = 2;
		function cellUnit(r, c, seed) {
			let h = Math.imul(r + 1, 2654435761) ^ Math.imul(c + 1, 2246822507) ^ Math.imul(seed + 1, 668265263);
			h = Math.imul(h ^ h >>> 15, 625341585);
			h ^= h >>> 13;
			return (h >>> 0) / 4294967296;
		}
		function smoothstep(edge0, edge1, value) {
			const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
			return t * t * (3 - 2 * t);
		}
		function flowStrength(r, c, fx) {
			const coarse = cellUnit(Math.min(8, Math.floor(fx * FLOW_CLUSTERS)), r, 6);
			const fine = cellUnit(r, c, 7);
			return .04 + smoothstep(.46, .58, coarse * .4 + fine * .6) * .92;
		}
		function cellFade(fx) {
			if (fx <= .05) return 0;
			if (fx >= .75) return 1;
			const t = (fx - .05) / .7;
			return t * t * (3 - 2 * t);
		}
		function solveField(widthDev, dpr) {
			const gap = Math.max(1, Math.round(dpr));
			const margin = Math.max(1, Math.round(.5 * dpr));
			const heightDev = Math.round(BAND_H * dpr);
			const size = Math.max(3, Math.floor((heightDev - 2 * margin - 4 * gap) / FIELD_ROWS));
			const cols = Math.max(1, Math.floor((widthDev + gap) / (size + gap)));
			const restX = widthDev - (cols * size + (cols - 1) * gap);
			const restY = heightDev - (FIELD_ROWS * size + 4 * gap);
			const left = Math.floor(restX / 2);
			const top = Math.floor(restY / 2);
			const blocks = [];
			for (let r = 0; r < FIELD_ROWS; r += 1) for (let c = 0; c < cols; c += 1) {
				const fx = cols > 1 ? c / (cols - 1) : 1;
				blocks.push({
					x: left + c * (size + gap),
					y: top + r * (size + gap),
					size,
					peak: (100 - (PEAK_APEX_SHARE - cellUnit(r, c, 1) * PEAK_SHARE_SPREAD)) / 100,
					flashDelay: cellUnit(r, c, 2) * FLASH_S * .95 + FLASH_S * .21,
					flashDur: FLASH_S * (.92 + cellUnit(r, c, 3) * .16),
					entrance: (1 - fx) * FLASH_S * .31 + cellUnit(r, c, 4) * FLASH_S * .055,
					flowOffset: fx * FLOW_S + r * FLOW_S * FLOW_ROW_SHIFT + cellUnit(r, c, 5) * FLOW_S * FLOW_JITTER,
					flowStrength: flowStrength(r, c, fx),
					fade: cellFade(fx)
				});
			}
			return {
				widthDev,
				heightDev,
				dpr,
				blocks
			};
		}
		/** CSS `ease` and `ease-in-out` curves, used by the source matrix envelopes. */
		function bezierAt(x1, y1, x2, y2, x) {
			const sample = (a, b, t) => 3 * a * (1 - t) ** 2 * t + 3 * b * (1 - t) * t * t + t * t * t;
			let low = 0;
			let high = 1;
			let t = x;
			for (let i = 0; i < 12; i += 1) {
				const at = sample(x1, x2, t);
				if (Math.abs(at - x) < 1e-4) break;
				if (at < x) low = t;
				else high = t;
				t = (low + high) / 2;
			}
			return sample(y1, y2, t);
		}
		const easeStandard = (t) => bezierAt(.25, .1, .25, 1, t);
		const easeInOut = (t) => bezierAt(.42, 0, .58, 1, t);
		function flashEnvelope(p) {
			if (p < .14) return 0;
			if (p < .2) return easeInOut((p - .14) / .06);
			if (p <= .34) return 1;
			if (p >= 1) return 0;
			return 1 - easeInOut((p - .34) / .66);
		}
		function arrivalPhase(t, entrance) {
			return (t - entrance) / SURFACE_S;
		}
		function arrivalRise(phase) {
			if (phase <= 0) return 0;
			if (phase >= 1) return 1;
			return easeStandard(phase);
		}
		function arrivalGlow(phase) {
			if (phase <= 0 || phase >= 1) return 0;
			if (phase < .3) return GLOW_PEAK * easeStandard(phase / .3);
			return GLOW_PEAK * (1 - easeStandard((phase - .3) / .7));
		}
		function flowEnvelope(p, strength) {
			const peak = strength * FLOW_PEAK;
			if (p < .03) return peak * (p / .03);
			if (p < .06) return peak * (1 - (p - .03) / .03);
			return 0;
		}
		function flashAt(block, t) {
			let p = (t - block.flashDelay) / block.flashDur % 1;
			if (p < 0) p += 1;
			return block.peak * flashEnvelope(p);
		}
		function flowAt(block, t) {
			let p = (t + block.flowOffset) / FLOW_S % 1;
			if (p < 0) p += 1;
			return flowEnvelope(p, block.flowStrength);
		}
		function readRgb(value) {
			const rgb = /^rgba?\(([^)]+)\)$/i.exec(value.trim());
			const srgb = /^color\(srgb\s+([^)]+)\)$/i.exec(value.trim());
			const oklch = /^oklch\(\s*([+-]?(?:\d+\.?\d*|\.\d+)%?)\s+([+-]?(?:\d+\.?\d*|\.\d+))\s+(none|[+-]?(?:\d+\.?\d*|\.\d+))(deg|rad|turn|grad)?(?:\s*\/\s*[+-]?(?:\d+\.?\d*|\.\d+)%?)?\s*\)$/i.exec(value.trim());
			if (oklch !== null) {
				const lightnessToken = oklch[1];
				const chromaToken = oklch[2];
				const hueToken = oklch[3];
				if (lightnessToken === void 0 || chromaToken === void 0 || hueToken === void 0) return null;
				const lightness = Number.parseFloat(lightnessToken) / (lightnessToken.endsWith("%") ? 100 : 1);
				const chroma = Number.parseFloat(chromaToken);
				const rawHue = Number.parseFloat(hueToken);
				const unit = oklch[4]?.toLowerCase();
				const hue = hueToken.toLowerCase() === "none" ? 0 : unit === "rad" ? rawHue : unit === "turn" ? rawHue * Math.PI * 2 : unit === "grad" ? rawHue * Math.PI / 200 : rawHue * Math.PI / 180;
				const a = chroma * Math.cos(hue);
				const b = chroma * Math.sin(hue);
				const l = (lightness + .3963377774 * a + .2158037573 * b) ** 3;
				const m = (lightness - .1055613458 * a - .0638541728 * b) ** 3;
				const s = (lightness - .0894841775 * a - 1.291485548 * b) ** 3;
				return [
					4.0767416621 * l - 3.3077115913 * m + .2309699292 * s,
					-1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
					-.0041960863 * l - .7034186147 * m + 1.707614701 * s
				].map((channel) => {
					const clipped = Math.max(0, Math.min(1, channel));
					const encoded = clipped <= .0031308 ? clipped * 12.92 : 1.055 * clipped ** (1 / 2.4) - .055;
					return Math.round(encoded * 255);
				});
			}
			const body = rgb?.[1] ?? srgb?.[1];
			if (body === void 0) return null;
			const parts = body.replace(/[,/]/g, " ").trim().split(/\s+/).slice(0, 3);
			if (parts.length !== 3) return null;
			const channels = parts.map((part) => {
				const percent = part.endsWith("%");
				const valueNumber = Number.parseFloat(part);
				return percent ? valueNumber * 2.55 : srgb !== null ? valueNumber * 255 : valueNumber;
			});
			if (channels.some((channel) => !Number.isFinite(channel))) return null;
			return channels.map((channel) => Math.round(Math.max(0, Math.min(255, channel))));
		}
		/** Draws the reference's five-row animated particle matrix only at the top rung. */
		function ClaudeMatrix() {
			const hostRef = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				const host = hostRef.current;
				if (host === null || typeof window.CanvasRenderingContext2D === "undefined") return;
				const canvas = document.createElement("canvas");
				const context = canvas.getContext("2d");
				if (context === null) return;
				canvas.setAttribute("aria-hidden", "true");
				host.appendChild(canvas);
				let grid = null;
				let accent = null;
				let flash = null;
				let palette = [];
				let frame = 0;
				let enteredAt = 0;
				let disposed = false;
				let geometryKey = "";
				const readPalette = () => {
					const accentColor = readRgb(getComputedStyle(host).color);
					const flashColor = readRgb(getComputedStyle(canvas).color);
					if (accentColor === null || flashColor === null) return false;
					const key = `${accentColor.join(",")}|${flashColor.join(",")}`;
					if (accent !== null && flash !== null && key === `${accent.join(",")}|${flash.join(",")}`) return true;
					accent = accentColor;
					flash = flashColor;
					palette = Array.from({ length: 256 }, (_, i) => {
						const share = i / 255;
						return `rgb(${Math.round(accentColor[0] + (flashColor[0] - accentColor[0]) * share)} ${Math.round(accentColor[1] + (flashColor[1] - accentColor[1]) * share)} ${Math.round(accentColor[2] + (flashColor[2] - accentColor[2]) * share)})`;
					});
					return true;
				};
				const ensureGrid = () => {
					const width = host.getBoundingClientRect().width;
					if (width <= 0) return false;
					const dpr = Math.min(window.devicePixelRatio > 0 ? window.devicePixelRatio : 1, DPR_LIMIT);
					const widthDev = Math.round(width * dpr);
					const key = `${widthDev}@${dpr}`;
					if (key !== geometryKey) {
						grid = solveField(widthDev, dpr);
						canvas.width = grid.widthDev;
						canvas.height = grid.heightDev;
						canvas.style.width = `${grid.widthDev / dpr}px`;
						canvas.style.height = `${grid.heightDev / dpr}px`;
						context.imageSmoothingEnabled = false;
						geometryKey = key;
						enteredAt = 0;
					}
					return readPalette() && grid !== null;
				};
				const paintBlock = (block, radius) => {
					context.beginPath();
					if (typeof context.roundRect === "function") context.roundRect(block.x, block.y, block.size, block.size, radius);
					else {
						const r = Math.min(radius, block.size / 2);
						context.moveTo(block.x + r, block.y);
						context.arcTo(block.x + block.size, block.y, block.x + block.size, block.y + block.size, r);
						context.arcTo(block.x + block.size, block.y + block.size, block.x, block.y + block.size, r);
						context.arcTo(block.x, block.y + block.size, block.x, block.y, r);
						context.arcTo(block.x, block.y, block.x + block.size, block.y, r);
					}
					context.fill();
				};
				const draw = (now, still) => {
					if (grid === null || accent === null || flash === null) return;
					context.clearRect(0, 0, grid.widthDev, grid.heightDev);
					const radius = Math.min(Math.max(1, Math.round(grid.dpr)), grid.blocks[0]?.size ? grid.blocks[0].size / 2 : 0);
					if (radius === 0) return;
					const t = still ? 0 : (now - enteredAt) / 1e3;
					let lastStyle = "";
					for (const block of grid.blocks) {
						const phase = arrivalPhase(t, block.entrance);
						const rise = still ? 1 : arrivalRise(phase);
						if (rise === 0 || block.fade === 0) continue;
						const flashShare = still ? 0 : flashAt(block, t);
						const glow = still ? 0 : arrivalGlow(phase);
						const flow = still ? 0 : flowAt(block, t);
						const over = glow + flow - glow * flow;
						const mix = flashShare + over - flashShare * over;
						const style = palette[Math.round(mix * 255)] ?? `rgb(${accent.join(" ")})`;
						context.globalAlpha = block.fade * rise;
						if (style !== lastStyle) {
							context.fillStyle = style;
							lastStyle = style;
						}
						paintBlock(block, radius);
					}
					context.globalAlpha = 1;
				};
				const schedule = () => {
					if (frame === 0 && !disposed) frame = requestAnimationFrame(tick);
				};
				const tick = (now) => {
					frame = 0;
					if (disposed || document.hidden || !ensureGrid()) return;
					if (enteredAt === 0) enteredAt = now;
					draw(now, false);
					schedule();
				};
				const redraw = () => {
					if (!ensureGrid()) return;
					if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) draw(0, true);
					else schedule();
				};
				const onVisibility = () => {
					if (document.hidden) {
						if (frame !== 0) cancelAnimationFrame(frame);
						frame = 0;
						return;
					}
					enteredAt = 0;
					redraw();
				};
				const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
				const onMotion = () => {
					if (frame !== 0) cancelAnimationFrame(frame);
					frame = 0;
					enteredAt = 0;
					if (reducedMotion.matches) {
						if (ensureGrid()) draw(0, true);
					} else schedule();
				};
				if (typeof reducedMotion.addEventListener === "function") reducedMotion.addEventListener("change", onMotion);
				else reducedMotion.addListener(onMotion);
				document.addEventListener("visibilitychange", onVisibility);
				const resizeObserver = typeof ResizeObserver === "function" ? new ResizeObserver(redraw) : null;
				resizeObserver?.observe(host);
				if (resizeObserver === null) window.addEventListener("resize", redraw);
				const themeObserver = typeof MutationObserver === "function" ? new MutationObserver(redraw) : null;
				if (themeObserver !== null) {
					const themeAttributes = [
						"class",
						"style",
						"data-ds-dark-theme"
					];
					themeObserver.observe(document.documentElement, {
						attributes: true,
						attributeFilter: themeAttributes
					});
					if (document.body !== null) themeObserver.observe(document.body, {
						attributes: true,
						attributeFilter: themeAttributes
					});
				}
				redraw();
				return () => {
					disposed = true;
					if (frame !== 0) cancelAnimationFrame(frame);
					document.removeEventListener("visibilitychange", onVisibility);
					if (typeof reducedMotion.removeEventListener === "function") reducedMotion.removeEventListener("change", onMotion);
					else reducedMotion.removeListener(onMotion);
					resizeObserver?.disconnect();
					if (resizeObserver === null) window.removeEventListener("resize", redraw);
					themeObserver?.disconnect();
					canvas.width = 0;
					canvas.height = 0;
					canvas.remove();
				};
			}, []);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				ref: hostRef,
				className: effort_module_css_default.claudeMatrix,
				"data-effort-matrix": "true",
				"aria-hidden": "true"
			});
		}
		//#endregion
		//#region \0dsh-effort-css:src/client/effort/codex.module.css.mjs
		const css$1 = "._6OYnma_card{--codex-surface:#fff;--codex-border:#0000001f;--codex-text:#0d0d0d;--codex-muted:#898989;--codex-hover:#0000000b;--codex-error:#c93634;--codex-focus:#2b68cb;--codex-ease:ease;--codex-ease-out:cubic-bezier(.2, .8, .2, 1);--codex-ease-scroll:cubic-bezier(.22, 1, .36, 1);--codex-title:#2b68cb;--codex-blue:#2b68cb;--codex-track:#e5e4e4;--codex-max-text:#7744c4;--codex-max-blue:#3a4ebd;--codex-purple:#844fcc;--codex-violet:#5134ad;--codex-max-glow:#bd8dff;--codex-max-ice:#adaaff;--codex-model:#777;--codex-model-hover-bg:#eee;--codex-model-hover-text:#303030;--codex-tick:#adadad;--codex-tick-on:#ffffff4d;--codex-tick-hover:#7f7f7f;--codex-tick-hover-on:#ffffff73;--codex-knob:#fff;--codex-knob-shadow:0 1px 4px #00000078, 0 0 0 1px #0000000f;--codex-knob-hover-shadow:0 1px 6px #00000087, 0 0 0 1px #0000000f;--codex-shadow:0 8px 24px #0000001a;box-sizing:border-box;border:1px solid var(--codex-border);background:var(--codex-surface);width:100%;min-width:0;box-shadow:var(--codex-shadow);color:var(--codex-text);font-family:var(--dsw-font-family,inherit);border-radius:16px;padding:12px;animation:.13s both _6OYnma_codex-fade-in;position:relative;overflow:hidden}body[data-ds-dark-theme] ._6OYnma_card{--codex-surface:#2d2d2d;--codex-border:#ffffff14;--codex-text:#fcfcfc;--codex-muted:#ffffff80;--codex-hover:#ffffff0b;--codex-error:#ff6764;--codex-focus:#339cff;--codex-title:#4c9bfe;--codex-blue:#4c9bfe;--codex-track:#3e3e3e;--codex-max-text:#b98cff;--codex-model:#ffffff9e;--codex-model-hover-bg:#3c3b3b;--codex-model-hover-text:#fff;--codex-tick:#ffffff38;--codex-tick-on:#ffffff4d;--codex-tick-hover:#ffffff73;--codex-tick-hover-on:#ffffff73;--codex-shadow:0 16px 32px -8px #00000030}._6OYnma_codex{corner-shape:round;min-width:0;position:relative}._6OYnma_heading{text-align:center;flex-direction:column;align-items:center;gap:2px;padding:0 20px 10px;display:flex}._6OYnma_title{max-width:100%;color:var(--codex-title);text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:600;line-height:18px;transition:color .15s;overflow:hidden}._6OYnma_title[data-error]{color:var(--codex-error)}._6OYnma_codex[data-max] ._6OYnma_title{color:var(--codex-max-text)}._6OYnma_codex[data-max] ._6OYnma_title[data-error]{color:var(--codex-error)}._6OYnma_model{corner-shape:round;min-width:0;max-width:100%;color:var(--codex-model);font:inherit;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:999px;justify-content:center;align-items:center;gap:2px;margin:0;padding:4px 10px;font-size:12px;line-height:16px;transition:background-color .12s,color .12s;display:inline-flex}._6OYnma_modelName{text-overflow:ellipsis;min-width:0;overflow:hidden}._6OYnma_model svg{flex:none}._6OYnma_model:hover:not(:disabled){background:var(--codex-model-hover-bg);color:var(--codex-model-hover-text)}._6OYnma_model:disabled,._6OYnma_reset:disabled{cursor:default}._6OYnma_reset{z-index:2;width:22px;height:22px;color:var(--codex-muted);cursor:pointer;background:0 0;border:0;border-radius:6px;justify-content:center;align-items:center;margin:0;padding:0;display:inline-flex;position:absolute;top:-4px;right:-4px}._6OYnma_reset:hover:not(:disabled){background:var(--codex-hover);color:var(--codex-text)}._6OYnma_slider{corner-shape:round;cursor:pointer;touch-action:none;user-select:none;border-radius:999px;outline:none;height:32px;margin:0 2px;position:relative}._6OYnma_slider:focus-visible,._6OYnma_model:focus-visible,._6OYnma_reset:focus-visible,._6OYnma_retry:focus-visible{outline:2px solid var(--codex-focus);outline-offset:2px}._6OYnma_slider[aria-disabled=true]{cursor:default;opacity:1}._6OYnma_slider[aria-disabled=true] ._6OYnma_thumb{pointer-events:none}._6OYnma_track{corner-shape:round;background:var(--codex-track);border-radius:999px;height:24px;position:absolute;inset:4px 0;overflow:hidden}._6OYnma_fill,._6OYnma_max,._6OYnma_stars,._6OYnma_stars i,._6OYnma_thumb,._6OYnma_tick:after,._6OYnma_burst i{corner-shape:round}._6OYnma_fill{border-radius:inherit;background:var(--codex-blue);transform-origin:0;transition:transform .14s var(--codex-ease-scroll);position:absolute;inset:0}._6OYnma_max{border-radius:inherit;background:linear-gradient(90deg, var(--codex-max-blue), var(--codex-purple) 52%, var(--codex-violet));opacity:0;transition:opacity .18s;position:absolute;inset:0}._6OYnma_codex[data-max] ._6OYnma_max{opacity:1}._6OYnma_max:before,._6OYnma_max:after{content:\"\";animation-play-state:paused;position:absolute}._6OYnma_max:before{background:radial-gradient(ellipse, var(--codex-max-ice), #a095ffd9 22%, transparent 58%);animation:2.8s linear -.45s infinite _6OYnma_codex-max-flow;inset:-50% -25%}._6OYnma_max:after{background:radial-gradient(ellipse, #d6a2ff, var(--codex-max-glow) 20%, transparent 55%);animation:4.2s linear -1.65s infinite _6OYnma_codex-max-bloom;inset:-40% -30%}._6OYnma_codex[data-max] ._6OYnma_max:before,._6OYnma_codex[data-max] ._6OYnma_max:after{animation-play-state:running}._6OYnma_stars{opacity:0;pointer-events:none;transition:opacity .18s;position:absolute;inset:0}._6OYnma_codex[data-max] ._6OYnma_stars{opacity:1}._6OYnma_stars i{animation:_6OYnma_codex-star-drift var(--pdur) linear var(--pdelay) infinite;background:#fff;border-radius:50%;animation-play-state:paused;display:block;position:absolute;box-shadow:0 0 3px #e0d6ff8c}._6OYnma_codex[data-max] ._6OYnma_stars i{animation-play-state:running}._6OYnma_ticks{pointer-events:none;position:absolute;inset:0}._6OYnma_tick{pointer-events:auto;width:24px;height:24px;transition:opacity .15s;position:absolute;top:50%;transform:translate(-50%,-50%)}._6OYnma_tick:after{content:\"\";background:var(--codex-tick);pointer-events:none;border-radius:50%;width:5px;height:5px;transition:transform .12s,background-color .12s;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}._6OYnma_tickOn:after{background:var(--codex-tick-on)}._6OYnma_slider:not([aria-disabled=true]) ._6OYnma_tick:hover:after{background:var(--codex-tick-hover);transform:translate(-50%,-50%)scale(1.6)}._6OYnma_slider:not([aria-disabled=true]) ._6OYnma_tickOn:hover:after{background:var(--codex-tick-hover-on)}._6OYnma_codex[data-max] ._6OYnma_tick{opacity:0;pointer-events:none}._6OYnma_thumbPosition{pointer-events:none;transition:transform .14s var(--codex-ease-scroll);position:absolute;inset:0}._6OYnma_thumb{z-index:1;background:var(--codex-knob);width:28px;height:28px;box-shadow:var(--codex-knob-shadow);pointer-events:auto;transition:transform .14s var(--codex-ease-out), box-shadow .14s var(--codex-ease);display:block;position:absolute;top:50%;left:14px;transform:translate(-50%,-50%);border-radius:50%!important}._6OYnma_thumb:hover{box-shadow:var(--codex-knob-hover-shadow);transform:translate(-50%,-50%)scale(1.1)}._6OYnma_burst{pointer-events:none;position:absolute;top:50%;left:14px}._6OYnma_burst i{background:#b98cff;border-radius:50%;width:3px;height:3px;animation:.28s ease-out .14s both _6OYnma_codex-burst;position:absolute;box-shadow:0 0 3px #b98cff40}._6OYnma_srOnly{white-space:nowrap;clip-path:inset(50%);border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}._6OYnma_empty{color:var(--codex-muted);text-align:center;padding:4px 7px 1px;font-size:12px;line-height:1.45}._6OYnma_emptyHint{overflow-wrap:anywhere;margin-top:4px;font-size:10px;line-height:1.45}._6OYnma_retry{border:1px solid var(--codex-border);color:var(--codex-text);font:inherit;cursor:pointer;background:0 0;border-radius:7px;margin-top:4px;padding:2px 12px;font-size:11px}._6OYnma_retry:hover{background:var(--codex-hover)}@keyframes _6OYnma_codex-fade-in{0%{opacity:0}to{opacity:1}}@keyframes _6OYnma_codex-max-flow{0%{opacity:0;transform:translate(65%)scaleX(.82)}12%{opacity:.95}88%{opacity:.8}to{opacity:0;transform:translate(-65%)scaleX(1.02)}}@keyframes _6OYnma_codex-max-bloom{0%{opacity:0;transform:translate(65%)scaleX(.7)}12%{opacity:.9}88%{opacity:1}to{opacity:0;transform:translate(-65%)scale(1)}}@keyframes _6OYnma_codex-star-drift{0%{transform:translate(-50%, -50%) translate(calc(var(--dx) * .5), calc(var(--dy) * -.5));opacity:0}20%{opacity:.7}80%{opacity:.8}to{transform:translate(-50%, -50%) translate(calc(var(--dx) * -.5), calc(var(--dy) * .5));opacity:0}}@keyframes _6OYnma_codex-burst{0%{transform:translate(-50%, -50%) translate(calc(var(--bx) * .45), calc(var(--by) * .45)) scale(.5);opacity:0}18%{transform:translate(-50%, -50%) translate(calc(var(--bx) * .72), calc(var(--by) * .72)) scale(1);opacity:.65}to{transform:translate(-50%, -50%) translate(var(--bx), var(--by)) scale(.5);opacity:0}}@media (prefers-reduced-motion:reduce){._6OYnma_card,._6OYnma_card *,._6OYnma_card :before,._6OYnma_card :after{transition:none!important;animation:none!important}._6OYnma_burst{display:none}}";
		const tagId$1 = "@txc2768651338/dsh-effort-slider/codex.module.css";
		if (typeof document !== "undefined") {
			let tag = document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$1) + "]");
			if (tag === null) {
				tag = document.createElement("style");
				tag.dataset.plugin = "@txc2768651338/dsh-effort-slider";
				tag.dataset.pluginCss = tagId$1;
				document.head.appendChild(tag);
			}
			if (tag.textContent !== css$1) tag.textContent = css$1;
		}
		var codex_module_css_default = {
			"burst": "_6OYnma_burst",
			"card": "_6OYnma_card",
			"codex": "_6OYnma_codex",
			"codex-burst": "_6OYnma_codex-burst",
			"codex-fade-in": "_6OYnma_codex-fade-in",
			"codex-max-bloom": "_6OYnma_codex-max-bloom",
			"codex-max-flow": "_6OYnma_codex-max-flow",
			"codex-star-drift": "_6OYnma_codex-star-drift",
			"empty": "_6OYnma_empty",
			"emptyHint": "_6OYnma_emptyHint",
			"fill": "_6OYnma_fill",
			"heading": "_6OYnma_heading",
			"max": "_6OYnma_max",
			"model": "_6OYnma_model",
			"modelName": "_6OYnma_modelName",
			"reset": "_6OYnma_reset",
			"retry": "_6OYnma_retry",
			"slider": "_6OYnma_slider",
			"srOnly": "_6OYnma_srOnly",
			"stars": "_6OYnma_stars",
			"thumb": "_6OYnma_thumb",
			"thumbPosition": "_6OYnma_thumbPosition",
			"tick": "_6OYnma_tick",
			"tickOn": "_6OYnma_tickOn",
			"ticks": "_6OYnma_ticks",
			"title": "_6OYnma_title",
			"track": "_6OYnma_track"
		};
		//#endregion
		//#region src/client/effort/codex-slider.tsx
		/**
		* Codex-style reasoning slider.
		*
		* The surface, colours and motion follow the MIT-licensed effort picker in
		* xinxing1708/DSH-Codex-Style: a compact rounded card, a blue fill with a white
		* circular knob, and a blue-to-violet ribbon with drifting stars at maximum.
		* Persistence, catalog loading and default-restore semantics stay owned by
		* EffortPanel; this component only previews a level and asks to commit it.
		*/
		const clampIndex = (index, count) => Math.max(0, Math.min(Math.max(0, count - 1), index));
		/** Avoid division by zero and missing Rect implementations in DOM smoke tests. */
		const pointerIndex = (event, element, count, fallback) => {
			if (element === null || typeof element.getBoundingClientRect !== "function") return fallback;
			const box = element.getBoundingClientRect();
			if (!(box.width > 0)) return fallback;
			const ratio = Math.max(0, Math.min(1, (event.clientX - box.left - 14) / Math.max(1, box.width - 28)));
			return Math.round(ratio * Math.max(0, count - 1));
		};
		function CodexSlider(props) {
			const { levels, appliedIndex, resetIndex, contextKey, modelName, disabled, writeError, labels, emptyState, onCommit, onReset, onSelectModel, onGestureStart, onGestureEnd } = props;
			const count = levels.length;
			const safeApplied = clampIndex(appliedIndex, count);
			const [preview, setPreview] = (0, react.useState)(safeApplied);
			const previewRef = (0, react.useRef)(safeApplied);
			const appliedRef = (0, react.useRef)(safeApplied);
			const targetRef = (0, react.useRef)(null);
			const draggingRef = (0, react.useRef)(false);
			const pointerRef = (0, react.useRef)(null);
			const aliveRef = (0, react.useRef)(true);
			const sliderRef = (0, react.useRef)(null);
			const [dragging, setDragging] = (0, react.useState)(false);
			const [burst, setBurst] = (0, react.useState)(0);
			(0, react.useEffect)(() => {
				aliveRef.current = true;
				return () => {
					aliveRef.current = false;
				};
			}, []);
			(0, react.useEffect)(() => {
				if (draggingRef.current) onGestureEnd?.();
				draggingRef.current = false;
				pointerRef.current = null;
				targetRef.current = null;
				setDragging(false);
				const next = clampIndex(appliedIndex, count);
				appliedRef.current = next;
				if (previewRef.current !== next) {
					previewRef.current = next;
					setPreview(next);
				}
			}, [contextKey]);
			(0, react.useEffect)(() => {
				const next = safeApplied;
				const previous = appliedRef.current;
				appliedRef.current = next;
				if (draggingRef.current) return;
				const target = targetRef.current;
				if (target !== null) {
					if (next === target) {
						targetRef.current = null;
						previewRef.current = next;
						setPreview(next);
					} else if (next !== previous) {
						targetRef.current = null;
						previewRef.current = next;
						setPreview(next);
					}
					return;
				}
				if (previewRef.current !== next) {
					previewRef.current = next;
					setPreview(next);
				}
			}, [safeApplied, contextKey]);
			const movePreview = (next, allowBurst = true) => {
				const clamped = clampIndex(next, count);
				if (clamped === previewRef.current) return clamped;
				const previous = levels[clampIndex(previewRef.current, count)];
				const chosen = levels[clamped];
				if (allowBurst && chosen?.id === "max" && previous?.id !== "max") setBurst((value) => value + 1);
				previewRef.current = clamped;
				setPreview(clamped);
				return clamped;
			};
			const submit = async (next) => {
				if (disabled) return;
				const target = targetRef.current;
				if (target === next || target === null && appliedRef.current === next) return;
				const chosen = levels[next];
				if (chosen === void 0) return;
				targetRef.current = next;
				let ok = false;
				try {
					ok = await onCommit(next, chosen);
				} catch (error) {
					console.warn("[effort-slider] codex effort write failed:", error);
				}
				if (!aliveRef.current || targetRef.current !== next) return;
				if (ok) {
					if (appliedRef.current === next) {
						targetRef.current = null;
						previewRef.current = next;
						setPreview(next);
					}
					return;
				}
				targetRef.current = null;
				previewRef.current = appliedRef.current;
				setPreview(appliedRef.current);
			};
			const handleReset = async () => {
				if (disabled || resetIndex === null) return;
				if (targetRef.current === null && appliedRef.current === resetIndex && previewRef.current === resetIndex) return;
				targetRef.current = resetIndex;
				movePreview(resetIndex, false);
				let ok = false;
				try {
					ok = await onReset();
				} catch (error) {
					console.warn("[effort-slider] codex reset failed:", error);
				}
				if (!aliveRef.current || targetRef.current !== resetIndex) return;
				if (ok) {
					if (appliedRef.current === resetIndex) targetRef.current = null;
					return;
				}
				targetRef.current = null;
				previewRef.current = appliedRef.current;
				setPreview(appliedRef.current);
			};
			const endPointer = (event, cancelled) => {
				if (pointerRef.current !== event.pointerId) return;
				const element = event.currentTarget;
				pointerRef.current = null;
				draggingRef.current = false;
				setDragging(false);
				onGestureEnd?.();
				try {
					if (typeof element.releasePointerCapture === "function" && (typeof element.hasPointerCapture !== "function" || element.hasPointerCapture(event.pointerId))) element.releasePointerCapture(event.pointerId);
				} catch {}
				if (cancelled) {
					previewRef.current = appliedRef.current;
					setPreview(appliedRef.current);
					return;
				}
				const next = movePreview(pointerIndex(event, sliderRef.current, count, previewRef.current));
				submit(next);
			};
			const onPointerDown = (event) => {
				if (disabled || event.button !== 0 || count === 0) return;
				event.preventDefault();
				event.currentTarget.focus({ preventScroll: true });
				try {
					event.currentTarget.setPointerCapture(event.pointerId);
				} catch {}
				pointerRef.current = event.pointerId;
				draggingRef.current = true;
				setDragging(true);
				onGestureStart?.();
				movePreview(pointerIndex(event, sliderRef.current, count, previewRef.current));
			};
			const onPointerMove = (event) => {
				if (!draggingRef.current || pointerRef.current !== event.pointerId) return;
				const element = event.currentTarget;
				if (typeof element.hasPointerCapture === "function" && !element.hasPointerCapture(event.pointerId)) return;
				movePreview(pointerIndex(event, sliderRef.current, count, previewRef.current));
			};
			const onLostCapture = (event) => {
				if (pointerRef.current !== event.pointerId) return;
				pointerRef.current = null;
				draggingRef.current = false;
				setDragging(false);
				onGestureEnd?.();
				previewRef.current = appliedRef.current;
				setPreview(appliedRef.current);
			};
			const onKeyDown = (event) => {
				if (disabled) return;
				let next = null;
				if (event.key === "Home") next = 0;
				else if (event.key === "End") next = count - 1;
				else if ([
					"ArrowRight",
					"ArrowUp",
					"PageUp"
				].includes(event.key)) next = previewRef.current + 1;
				else if ([
					"ArrowLeft",
					"ArrowDown",
					"PageDown"
				].includes(event.key)) next = previewRef.current - 1;
				if (next === null) return;
				event.preventDefault();
				event.stopPropagation();
				const clamped = movePreview(next);
				submit(clamped);
			};
			const ratio = count > 1 ? preview / (count - 1) : 0;
			const level = levels[clampIndex(preview, count)];
			const isMax = level?.id === "max";
			const displayedTitle = writeError ? labels.writeFailed : disabled ? "—" : level?.name ?? "—";
			const stars = Array.from({ length: 18 }, (_, index) => ({
				left: `${8 + index * 37 % 85}%`,
				top: `${22 + index * 29 % 57}%`,
				width: `${1.2 + index % 5 * .24}px`,
				height: `${1.2 + index % 5 * .24}px`,
				"--dx": `${12 + index % 13}px`,
				"--dy": `${2 + index % 5}px`,
				"--pdur": `${2.6 + index % 9 * .2}s`,
				"--pdelay": `${-(index % 6) * .7}s`
			}));
			const burstParticles = burst > 0 && isMax ? Array.from({ length: 12 }, (_, index) => ({
				"--bx": `${Math.cos(index * Math.PI / 6) * 27}px`,
				"--by": `${Math.sin(index * Math.PI / 6) * 27}px`
			})) : [];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: codex_module_css_default.card,
				"data-effort-surface": "true",
				"data-effort-codex-card": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: codex_module_css_default.codex,
					"data-effort-codex": "true",
					"data-level": level?.id ?? "default",
					"data-max": isMax || void 0,
					"data-dragging": dragging || void 0,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: codex_module_css_default.reset,
							disabled: disabled || resetIndex === null,
							onClick: () => {
								handleReset();
							},
							title: labels.reset,
							"aria-label": labels.reset,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
								viewBox: "0 0 16 16",
								width: "15",
								height: "15",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "1.4",
								strokeLinecap: "round",
								strokeLinejoin: "round",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M13.2 8a5.2 5.2 0 1 1-1.6-3.7M13.4 2.7v2.9h-2.9" })
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: codex_module_css_default.heading,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
								className: codex_module_css_default.title,
								"data-effort-value": "true",
								"data-error": writeError || void 0,
								children: displayedTitle
							}), modelName.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: codex_module_css_default.model,
								disabled,
								onClick: onSelectModel,
								title: labels.chooseModel,
								"aria-label": `${labels.chooseModel}: ${modelName}`,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: codex_module_css_default.modelName,
									children: modelName
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 12 12",
									width: "11",
									height: "11",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.4",
									strokeLinecap: "round",
									strokeLinejoin: "round",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4.5 2.7 7.8 6 4.5 9.3" })
								})]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							ref: sliderRef,
							role: "slider",
							tabIndex: disabled ? -1 : 0,
							className: codex_module_css_default.slider,
							"data-effort-slider": "true",
							"data-level": level?.id ?? "default",
							"aria-label": labels.slider,
							"aria-orientation": "horizontal",
							"aria-valuemin": 0,
							"aria-valuemax": Math.max(0, count - 1),
							"aria-valuenow": preview,
							"aria-valuetext": level?.name ?? "",
							"aria-disabled": disabled,
							onPointerDown,
							onPointerMove,
							onPointerUp: (event) => {
								endPointer(event, false);
							},
							onPointerCancel: (event) => {
								endPointer(event, true);
							},
							onLostPointerCapture: onLostCapture,
							onKeyDown,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: codex_module_css_default.track,
									"data-effort-codex-track": "true",
									"aria-hidden": "true",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: codex_module_css_default.fill,
											"data-effort-fill": "true",
											style: { transform: `scaleX(${(.061 + .939 * ratio).toFixed(4)})` }
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: codex_module_css_default.max,
											"data-effort-codex-max": "true"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: codex_module_css_default.stars,
											"data-effort-stars": "true",
											children: stars.map((style, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { style }, index))
										})
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: codex_module_css_default.ticks,
									"aria-hidden": "true",
									children: levels.map((entry, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: `${codex_module_css_default.tick}${index <= preview ? ` ${codex_module_css_default.tickOn}` : ""}`,
										style: { left: `calc(14px + (100% - 28px) * ${(count > 1 ? index / (count - 1) : 0).toFixed(4)})` }
									}, entry.id ?? "default"))
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: codex_module_css_default.thumbPosition,
									style: { transform: `translateX(calc((100% - 28px) * ${ratio.toFixed(4)}))` },
									"aria-hidden": "true",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: codex_module_css_default.thumb,
										"data-effort-knob": "true"
									}), burstParticles.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: codex_module_css_default.burst,
										"data-effort-burst": "true",
										children: burstParticles.map((style, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { style }, index))
									}, burst)]
								})
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: codex_module_css_default.srOnly,
							role: "status",
							"aria-live": "polite",
							children: writeError ? labels.writeFailed : ""
						}),
						emptyState !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: codex_module_css_default.empty,
							role: emptyState.kind === "failed" ? "alert" : "status",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: emptyState.message }),
								emptyState.kind === "failed" && emptyState.onRetry !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: codex_module_css_default.retry,
									onClick: emptyState.onRetry,
									children: emptyState.retryLabel
								}),
								emptyState.hint !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: codex_module_css_default.emptyHint,
									children: emptyState.hint
								})
							]
						})
					]
				})
			});
		}
		//#endregion
		//#region src/client/effort/ripple-fx.ts
		/**
		* Effort id to strength, larger being stronger; `none` and `off` rank lowest.
		* Matches dsh-claude-style packages/client/src/features/effort/ladder.ts.
		*/
		const EFFORT_STRENGTH = Object.freeze({
			none: 0,
			off: 0,
			minimal: 1,
			light: 2,
			low: 3,
			medium: 4,
			high: 5,
			on: 5,
			xhigh: 6,
			max: 7,
			ultra: 8
		});
		/**
		* Resolve the ripple tier for a rung in local ladder order.
		*
		* The strongest rung is apex only on a multi-rung ladder and only when it is
		* the last rung (`count > 1 && index === count - 1`); no reordering is done
		* here. Unknown ids fall back to their share of the ladder.
		*/
		function rippleTier(efforts, index) {
			const count = efforts.length;
			if (!Number.isInteger(index) || index < 0 || index >= count) return "rest";
			if (count > 1 && index === count - 1) return "apex";
			const id = efforts[index]?.id;
			if (typeof id !== "string") return "rest";
			if (Object.prototype.hasOwnProperty.call(EFFORT_STRENGTH, id)) {
				const strength = EFFORT_STRENGTH[id];
				if (strength === void 0 || strength === 0) return "rest";
				if (strength <= 3) return "spark";
				if (strength === 4) return "pulse";
				return "surge";
			}
			const share = count < 2 ? 1 : index / (count - 1);
			if (share <= .34) return "spark";
			if (share <= .67) return "pulse";
			return "surge";
		}
		/** Upstream timing values from theme/tokens.json, inlined as numbers. */
		const DURATION_FLIGHT_MS = 400;
		const DURATION_STEP_MS = 500;
		const DURATION_FADE_MS = 300;
		const DURATION_SWAP_GAP_MS = 50;
		const DURATION_INSTANT_MS = 80;
		const TIER_FX_CLEAR_MS = 1e3;
		const EASE_SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";
		const EASE_GLIDE = "cubic-bezier(0.22, 0.61, 0.36, 1)";
		const SPARK_ANGLES_DEG = [
			-145,
			-108,
			-72,
			-35,
			35,
			72,
			108,
			145
		];
		const TIER_FX_CSS = `
:host {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: visible;
  z-index: 6;
  --bx: 50%;
}
.stage {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: visible;
}
.groove {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 26px;
  margin-top: -13px;
  border-radius: 8px;
  overflow: hidden;
}
.beam {
  position: absolute;
  top: -15%;
  left: -40%;
  width: 58%;
  height: 130%;
  opacity: 0;
  transform: translate3d(-25%, 0, 0) skewX(-18deg);
}
.beam2 {
  position: absolute;
  top: -15%;
  left: -40%;
  width: 44%;
  height: 130%;
  opacity: 0;
  transform: translate3d(-30%, 0, 0) skewX(-18deg);
}
.wash {
  position: absolute;
  inset: 0;
  opacity: 0;
}
.halo,
.halo2 {
  position: absolute;
  left: var(--bx);
  top: 50%;
  width: 30px;
  height: 30px;
  margin-left: -15px;
  margin-top: -15px;
  border-radius: 50%;
  box-sizing: border-box;
  opacity: 0;
  transform: scale(0.35);
}
.spark {
  position: absolute;
  left: var(--bx);
  top: 50%;
  width: 4px;
  height: 4px;
  margin-left: -2px;
  margin-top: -2px;
  border-radius: 1px;
  background: var(--effort-ripple-high, currentColor);
  box-shadow: 0 0 6px var(--effort-ripple-low, currentColor);
  opacity: 0;
  transform: translate3d(0, 0, 0) scale(0.3);
}
/* Promote FX layers only while a tier burst plays so idle/closed popovers hold zero GPU layers. */
.stage[data-play] .beam,
.stage[data-play] .beam2,
.stage[data-play] .halo,
.stage[data-play] .halo2,
.stage[data-play] .spark {
  will-change: transform, opacity;
}
.stage[data-play] .wash {
  will-change: opacity;
}

/* REST: calm inward settle ring */
.stage[data-play="rest"] .halo {
  border: 2px solid color-mix(in srgb, currentColor 68%, transparent);
  animation: fx-rest-in ${DURATION_FLIGHT_MS}ms ${EASE_SETTLE} forwards;
}
.stage[data-play="rest"] .wash {
  background: color-mix(in srgb, currentColor 18%, transparent);
  animation: fx-flash ${DURATION_FADE_MS}ms ease-out forwards;
}

/* SPARK: brisk luminous beam + single ring + 4 corner sparks */
.stage[data-play="spark"] .beam {
  background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--effort-ripple-low, currentColor) 60%, var(--effort-ripple-surface, var(--dsw-alias-bg-overlay, currentColor))) 50%, transparent 100%);
  animation: fx-beam ${DURATION_FLIGHT_MS}ms ${EASE_GLIDE} forwards;
}
.stage[data-play="spark"] .halo {
  border: 2px solid var(--effort-ripple-low, currentColor);
  box-shadow: 0 0 10px color-mix(in srgb, var(--effort-ripple-low, currentColor) 55%, transparent);
  animation: fx-ring-sm ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}
.stage[data-play="spark"] .spark[data-group="a"] {
  background: var(--effort-ripple-low, currentColor);
  animation: fx-spark ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}

/* PULSE: warm glow wave + dual staggered rings + 6 radial sparks */
.stage[data-play="pulse"] .wash {
  background: linear-gradient(90deg, color-mix(in srgb, var(--effort-ripple-low, currentColor) 36%, transparent), color-mix(in srgb, var(--effort-ripple-high, currentColor) 48%, transparent));
  animation: fx-flash ${DURATION_STEP_MS}ms ease-out forwards;
}
.stage[data-play="pulse"] .beam {
  background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--effort-ripple-high, currentColor) 70%, var(--effort-ripple-surface, var(--dsw-alias-bg-overlay, currentColor))) 50%, transparent 100%);
  animation: fx-beam ${DURATION_STEP_MS}ms ${EASE_GLIDE} forwards;
}
.stage[data-play="pulse"] .halo {
  border: 2.5px solid var(--effort-ripple-high, currentColor);
  box-shadow: 0 0 12px color-mix(in srgb, var(--effort-ripple-low, currentColor) 65%, transparent);
  animation: fx-ring-md ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}
.stage[data-play="pulse"] .halo2 {
  border: 2px solid var(--effort-ripple-low, currentColor);
  animation: fx-ring-lg ${DURATION_STEP_MS}ms ${EASE_SETTLE} ${DURATION_SWAP_GAP_MS}ms forwards;
}
.stage[data-play="pulse"] .spark[data-group="a"],
.stage[data-play="pulse"] .spark[data-group="b"] {
  background: var(--effort-ripple-high, currentColor);
  animation: fx-spark ${DURATION_STEP_MS}ms ${EASE_SETTLE} ${DURATION_INSTANT_MS}ms forwards;
}

/* SURGE: plasma double-beam sweep + radiant ring + 8 high-energy sparks */
.stage[data-play="surge"] .wash {
  background: linear-gradient(90deg, color-mix(in srgb, var(--effort-ripple-low, currentColor) 46%, transparent), color-mix(in srgb, var(--claude-apex-flash, currentColor) 62%, transparent));
  animation: fx-flash ${DURATION_STEP_MS}ms ease-out forwards;
}
.stage[data-play="surge"] .beam {
  background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--claude-apex-flash, currentColor) 85%, var(--effort-ripple-surface, var(--dsw-alias-bg-overlay, currentColor))) 50%, transparent 100%);
  animation: fx-beam ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}
.stage[data-play="surge"] .beam2 {
  background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--effort-ripple-high, currentColor) 78%, transparent) 50%, transparent 100%);
  animation: fx-beam ${DURATION_STEP_MS}ms ${EASE_SETTLE} ${DURATION_SWAP_GAP_MS}ms forwards;
}
.stage[data-play="surge"] .halo {
  border: 2.5px solid var(--claude-apex-flash, currentColor);
  box-shadow: 0 0 16px var(--effort-ripple-high, currentColor);
  animation: fx-ring-lg ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}
.stage[data-play="surge"] .halo2 {
  border: 2px solid var(--effort-ripple-high, currentColor);
  animation: fx-ring-lg ${DURATION_STEP_MS}ms ${EASE_SETTLE} ${DURATION_INSTANT_MS}ms forwards;
}
.stage[data-play="surge"] .spark {
  background: var(--claude-apex-flash, currentColor);
  box-shadow: 0 0 8px var(--effort-ripple-high, currentColor);
  animation: fx-spark ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}

/* APEX: top-rung dual radiant ring + crown sparks (slider-local, pairs with dot matrix) */
.stage[data-play="apex"] .halo {
  border: 2.5px solid var(--claude-apex, currentColor);
  box-shadow: 0 0 18px color-mix(in srgb, var(--claude-apex, currentColor) 78%, transparent), 0 0 6px var(--claude-apex-flash, currentColor);
  animation: fx-ring-lg ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}
.stage[data-play="apex"] .halo2 {
  border: 2px solid var(--claude-apex-flash, currentColor);
  box-shadow: 0 0 12px color-mix(in srgb, var(--claude-apex, currentColor) 52%, transparent);
  animation: fx-ring-lg ${DURATION_STEP_MS}ms ${EASE_SETTLE} ${DURATION_SWAP_GAP_MS}ms forwards;
}
.stage[data-play="apex"] .spark {
  background: var(--claude-apex-flash, currentColor);
  box-shadow: 0 0 9px var(--claude-apex, currentColor);
  animation: fx-spark ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}

@keyframes fx-rest-in {
  0% { opacity: 0.72; transform: scale(1.65); }
  100% { opacity: 0; transform: scale(0.45); }
}
@keyframes fx-flash {
  0% { opacity: 0; }
  18% { opacity: 0.85; }
  100% { opacity: 0; }
}
@keyframes fx-beam {
  0% { opacity: 0; transform: translate3d(-25%, 0, 0) skewX(-18deg); }
  22% { opacity: 0.95; }
  100% { opacity: 0; transform: translate3d(280%, 0, 0) skewX(-18deg); }
}
@keyframes fx-ring-sm {
  0% { opacity: 0.95; transform: scale(0.45); }
  100% { opacity: 0; transform: scale(1.9); }
}
@keyframes fx-ring-md {
  0% { opacity: 0.98; transform: scale(0.42); }
  100% { opacity: 0; transform: scale(2.35); }
}
@keyframes fx-ring-lg {
  0% { opacity: 1; transform: scale(0.4); }
  100% { opacity: 0; transform: scale(2.9); }
}
@keyframes fx-spark {
  0% { opacity: 0; transform: translate3d(0, 0, 0) scale(0.5); }
  20% { opacity: 1; transform: translate3d(calc(var(--dx) * 0.35), calc(var(--dy) * 0.35), 0) scale(1.3); }
  100% { opacity: 0; transform: translate3d(var(--dx), var(--dy), 0) scale(0.25); }
}
`;
		/**
		* Build one isolated tier-FX overlay. Burst DOM and CSS live in an open
		* ShadowRoot above the knob; `clear()` and `dispose()` cancel pending frames,
		* timers, listeners, and active attributes.
		*/
		function createRippleFx() {
			const host = document.createElement("div");
			host.className = "effort-ripple-fx";
			host.setAttribute("data-effort-ripple", "true");
			host.setAttribute("aria-hidden", "true");
			const shadow = host.attachShadow({ mode: "open" });
			const style = document.createElement("style");
			style.textContent = TIER_FX_CSS;
			shadow.appendChild(style);
			const stage = document.createElement("div");
			stage.className = "stage";
			const groove = document.createElement("div");
			groove.className = "groove";
			const wash = document.createElement("div");
			wash.className = "wash";
			const beam = document.createElement("div");
			beam.className = "beam";
			const beam2 = document.createElement("div");
			beam2.className = "beam2";
			groove.appendChild(wash);
			groove.appendChild(beam);
			groove.appendChild(beam2);
			stage.appendChild(groove);
			const halo = document.createElement("div");
			halo.className = "halo";
			const halo2 = document.createElement("div");
			halo2.className = "halo2";
			stage.appendChild(halo);
			stage.appendChild(halo2);
			SPARK_ANGLES_DEG.forEach((deg, idx) => {
				const spark = document.createElement("span");
				spark.className = "spark";
				spark.setAttribute("data-group", idx < 4 ? "a" : idx < 6 ? "b" : "c");
				const rad = deg * Math.PI / 180;
				const dist = 24 + idx % 3 * 10;
				spark.style.setProperty("--dx", `${Math.round(Math.cos(rad) * dist)}px`);
				spark.style.setProperty("--dy", `${Math.round(Math.sin(rad) * dist)}px`);
				stage.appendChild(spark);
			});
			shadow.appendChild(stage);
			const win = typeof window !== "undefined" ? window : null;
			const doc = typeof document !== "undefined" ? document : null;
			const motionQuery = win !== null && typeof win.matchMedia === "function" ? win.matchMedia("(prefers-reduced-motion: reduce)") : null;
			let startFrame = null;
			let clearTimer = null;
			let generation = 0;
			let disposed = false;
			let stopMotion = null;
			let stopVisibility = null;
			function motionReduced() {
				return motionQuery !== null && motionQuery.matches;
			}
			function pageHidden() {
				return doc !== null && doc.visibilityState === "hidden";
			}
			function clear() {
				generation += 1;
				if (startFrame !== null) {
					if (win !== null && typeof win.cancelAnimationFrame === "function") win.cancelAnimationFrame(startFrame);
					startFrame = null;
				}
				if (clearTimer !== null) {
					clearTimeout(clearTimer);
					clearTimer = null;
				}
				stage.removeAttribute("data-play");
				host.removeAttribute("data-effort-fx");
			}
			function play(tier, centerX) {
				clear();
				if (disposed || motionReduced() || pageHidden()) return;
				const frameWindow = win;
				if (frameWindow === null || typeof frameWindow.requestAnimationFrame !== "function" || typeof frameWindow.cancelAnimationFrame !== "function") return;
				host.style.setProperty("--bx", `${Math.round(centerX)}px`);
				host.setAttribute("data-effort-fx", tier);
				const run = generation;
				startFrame = frameWindow.requestAnimationFrame(() => {
					startFrame = null;
					if (disposed || run !== generation) return;
					if (motionReduced() || pageHidden()) {
						clear();
						return;
					}
					stage.setAttribute("data-play", tier);
				});
				clearTimer = setTimeout(() => {
					clearTimer = null;
					clear();
				}, TIER_FX_CLEAR_MS);
			}
			function onMotionPreferenceChange() {
				if (motionReduced()) clear();
			}
			function onVisibilityChange() {
				if (pageHidden()) clear();
			}
			if (motionQuery !== null) {
				if (typeof motionQuery.addEventListener === "function") {
					motionQuery.addEventListener("change", onMotionPreferenceChange);
					stopMotion = () => motionQuery.removeEventListener("change", onMotionPreferenceChange);
				} else {
					motionQuery.addListener(onMotionPreferenceChange);
					stopMotion = () => motionQuery.removeListener(onMotionPreferenceChange);
				}
			}
			if (doc !== null) {
				doc.addEventListener("visibilitychange", onVisibilityChange);
				stopVisibility = () => doc.removeEventListener("visibilitychange", onVisibilityChange);
			}
			function dispose() {
				if (disposed) return;
				disposed = true;
				clear();
				if (stopMotion !== null) {
					stopMotion();
					stopMotion = null;
				}
				if (stopVisibility !== null) {
					stopVisibility();
					stopVisibility = null;
				}
			}
			return {
				el: host,
				play,
				clear,
				dispose
			};
		}
		//#endregion
		//#region src/client/effort/RippleRange.tsx
		/** Pointer controller for the high-fidelity style. The existing range stays native in other styles. */
		const KNOB_WIDTH = 16;
		const DRAG_THRESHOLD = 3;
		const DETENT = .8;
		/** A native accessible range with one pointer owner and commit-only tier feedback. */
		function RippleRange(props) {
			const inputRef = (0, react.useRef)(null);
			const fxHostRef = (0, react.useRef)(null);
			const fxRef = (0, react.useRef)(null);
			const latest = (0, react.useRef)(props);
			latest.current = props;
			const committedIndex = (0, react.useRef)(props.appliedIndex);
			const commitSequence = (0, react.useRef)(0);
			const gesture = (0, react.useRef)(null);
			const frame = (0, react.useRef)(0);
			const pendingX = (0, react.useRef)(null);
			const stopRelease = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				if (gesture.current !== null) return;
				committedIndex.current = props.appliedIndex;
				commitSequence.current += 1;
			}, [props.appliedIndex, props.modelKey]);
			const previewAt = (clientX) => {
				const held = gesture.current;
				const current = latest.current;
				if (held === null || held.modelKey !== current.modelKey) return;
				const x = Math.max(0, Math.min(held.span, (clientX - held.left) / held.scale - KNOB_WIDTH / 2));
				held.raw = held.span > 0 ? x / held.span * 100 : 0;
				const stops = current.efforts.length - 1;
				if (stops < 1) {
					current.onPreview(0);
					return;
				}
				const position = held.raw / 100 * stops;
				const index = Math.min(stops, Math.floor(position));
				const t = position - index;
				const damped = index + t - DETENT * Math.sin(2 * Math.PI * t) / (2 * Math.PI);
				current.onPreview(damped / stops * 100);
			};
			const cancelFrame = () => {
				if (frame.current !== 0) cancelAnimationFrame(frame.current);
				frame.current = 0;
				pendingX.current = null;
			};
			const play = (index) => {
				const current = latest.current;
				const input = inputRef.current;
				if (input === null) return;
				const width = input.clientWidth || input.getBoundingClientRect().width;
				const center = KNOB_WIDTH / 2 + Math.max(0, width - KNOB_WIDTH) * index / Math.max(1, current.efforts.length - 1);
				fxRef.current?.play(rippleTier(current.efforts, index), center);
			};
			/** Roll back a rejected preview to the applied rung; the same rung remains keyboard/pointer-retryable. */
			const commit = (index, value, previousIndex, modelKey) => {
				const sequence = ++commitSequence.current;
				committedIndex.current = index;
				const rollback = () => {
					if (sequence !== commitSequence.current || latest.current.modelKey !== modelKey) return;
					committedIndex.current = previousIndex;
					const stops = Math.max(1, latest.current.efforts.length - 1);
					latest.current.onPreview(previousIndex * 100 / stops);
					fxRef.current?.clear();
				};
				try {
					Promise.resolve(latest.current.onCommit(value)).then((saved) => {
						if (saved === false) rollback();
					}, rollback);
				} catch {
					rollback();
				}
			};
			const finish = (event) => {
				const held = gesture.current;
				if (held === null || event !== void 0 && event.pointerId !== held.id) return;
				const canceled = event?.type === "pointercancel";
				if (!canceled && event !== void 0 && Number.isFinite(event.clientX)) previewAt(event.clientX);
				else if (!canceled && pendingX.current !== null) previewAt(pendingX.current);
				gesture.current = null;
				cancelFrame();
				stopRelease.current?.();
				stopRelease.current = null;
				const input = inputRef.current;
				try {
					if (input?.hasPointerCapture?.(held.id)) input.releasePointerCapture(held.id);
				} catch {}
				const current = latest.current;
				current.onHold(false);
				current.onDrag(false);
				if (current.disabled || held.modelKey !== current.modelKey) {
					current.onCancel();
					return;
				}
				if (canceled) {
					current.onCancel();
					return;
				}
				const index = Math.round(held.raw / 100 * Math.max(0, current.efforts.length - 1));
				const value = index * 100 / Math.max(1, current.efforts.length - 1);
				current.onPreview(value);
				if (index !== held.from) {
					commit(index, value, held.from, held.modelKey);
					if (event?.type !== "pointercancel") play(index);
				}
			};
			(0, react.useEffect)(() => {
				const fx = createRippleFx();
				fxRef.current = fx;
				fxHostRef.current?.appendChild(fx.el);
				const input = inputRef.current;
				return () => {
					fxRef.current = null;
					fx.dispose();
					fx.el.remove();
					cancelFrame();
					stopRelease.current?.();
					stopRelease.current = null;
					const held = gesture.current;
					gesture.current = null;
					if (held !== null) {
						latest.current.onHold(false);
						latest.current.onDrag(false);
						latest.current.onKeyboard(false);
					}
					try {
						if (held !== null && input?.hasPointerCapture?.(held.id)) input.releasePointerCapture(held.id);
					} catch {}
				};
			}, []);
			(0, react.useEffect)(() => {
				const held = gesture.current;
				if (held === null || !props.disabled && held.modelKey === props.modelKey) return;
				gesture.current = null;
				commitSequence.current += 1;
				committedIndex.current = props.appliedIndex;
				cancelFrame();
				stopRelease.current?.();
				stopRelease.current = null;
				try {
					if (inputRef.current?.hasPointerCapture?.(held.id)) inputRef.current.releasePointerCapture(held.id);
				} catch {}
				latest.current.onHold(false);
				latest.current.onDrag(false);
				latest.current.onCancel();
				fxRef.current?.clear();
			}, [
				props.appliedIndex,
				props.disabled,
				props.modelKey
			]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
				ref: inputRef,
				type: "range",
				min: 0,
				max: 100,
				step: 1,
				value: props.value,
				disabled: props.disabled,
				"aria-label": props.label,
				"aria-valuetext": props.valueText,
				className: props.className,
				onPointerDown: (event) => {
					if (props.disabled || event.button !== 0 || gesture.current !== null || event.isPrimary === false) return;
					event.preventDefault();
					const input = event.currentTarget;
					input.focus({ preventScroll: true });
					const rect = input.getBoundingClientRect();
					const width = input.clientWidth || rect.width;
					if (width <= 0 || rect.width <= 0) return;
					const id = event.pointerId;
					gesture.current = {
						id,
						startX: event.clientX,
						startY: event.clientY,
						raw: props.value,
						from: committedIndex.current,
						modelKey: props.modelKey,
						dragging: false,
						left: rect.left,
						span: Math.max(0, width - KNOB_WIDTH),
						scale: rect.width / width
					};
					props.onHold(true);
					props.onDrag(false);
					try {
						input.setPointerCapture?.(id);
					} catch {}
					const onRelease = (release) => finish(release);
					document.addEventListener("pointerup", onRelease, true);
					document.addEventListener("pointercancel", onRelease, true);
					stopRelease.current = () => {
						document.removeEventListener("pointerup", onRelease, true);
						document.removeEventListener("pointercancel", onRelease, true);
					};
					previewAt(event.clientX);
				},
				onPointerMove: (event) => {
					const held = gesture.current;
					if (held === null || held.id !== event.pointerId) return;
					if (!held.dragging && Math.hypot(event.clientX - held.startX, event.clientY - held.startY) / held.scale >= DRAG_THRESHOLD) {
						held.dragging = true;
						props.onDrag(true);
					}
					pendingX.current = event.clientX;
					if (frame.current !== 0) return;
					frame.current = requestAnimationFrame(() => {
						frame.current = 0;
						const x = pendingX.current;
						pendingX.current = null;
						if (x !== null) previewAt(x);
					});
				},
				onPointerUp: (event) => finish(event),
				onPointerCancel: (event) => finish(event),
				onLostPointerCapture: () => finish(),
				onInput: (event) => {
					if (gesture.current !== null || props.disabled) return;
					const index = Math.round(Number(event.currentTarget.value) / 100 * Math.max(0, props.efforts.length - 1));
					const value = index * 100 / Math.max(1, props.efforts.length - 1);
					props.onPreview(value);
					const previousIndex = committedIndex.current;
					if (index !== previousIndex) {
						commit(index, value, previousIndex, props.modelKey);
						play(index);
					}
				},
				onKeyDown: (event) => {
					const last = props.efforts.length - 1;
					if (props.disabled || last < 0 || gesture.current !== null) return;
					const at = committedIndex.current;
					const next = event.key === "Home" ? 0 : event.key === "End" ? last : [
						"ArrowRight",
						"ArrowUp",
						"PageUp"
					].includes(event.key) ? Math.min(last, Math.max(0, at + 1)) : [
						"ArrowLeft",
						"ArrowDown",
						"PageDown"
					].includes(event.key) ? Math.max(0, at - 1) : null;
					if (next === null) return;
					event.preventDefault();
					props.onKeyboard(true);
					const value = next * 100 / Math.max(1, last);
					props.onPreview(value);
					if (next !== at) {
						commit(next, value, at, props.modelKey);
						play(next);
					}
				},
				onKeyUp: () => props.onKeyboard(false),
				onBlur: () => {
					finish();
					props.onKeyboard(false);
				}
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				ref: fxHostRef,
				"aria-hidden": "true",
				style: {
					position: "absolute",
					inset: 0,
					pointerEvents: "none",
					zIndex: 6
				}
			})] });
		}
		//#endregion
		//#region src/client/effort/shaders.ts
		/** WebGL2 fire shaders (ported from the reference effort-card demo). */
		const VERT = `#version 300 es
  layout(location=0) in vec2 a_pos;
  out vec2 v_uv;
  void main(){ v_uv=a_pos*0.5+0.5; gl_Position=vec4(a_pos,0.0,1.0); }
`;
		const FRAG_SIM = `#version 300 es
  precision highp float;
  in vec2 v_uv; out vec4 fc;
  uniform float u_time, u_slider, u_elapsed;
  uniform sampler2D u_back;
  float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  void main(){
    vec2 uv=v_uv;
    vec2 g=uv*vec2(72.0,6.0);
    vec2 id=floor(g);
    vec2 cf=fract(g);
    float h=hash(id);
    vec2 ap=abs(cf-0.5);
    float cell=smoothstep(0.34,0.22,max(ap.x*0.9,ap.y));
    vec3 prev=texture(u_back,uv).rgb;
    float fade_mask = smoothstep(0.0, 0.4, uv.x);
    vec3 decay = prev * 0.90 * fade_mask;
    float intensity = smoothstep(0.0, 0.2, u_slider) * mix(0.08, 1.0, pow(u_slider, 0.55));
    float t=u_time;
    float cellDelay = h * 1.2;
    float cellAge   = max(u_elapsed - cellDelay, 0.0);
    float ignited   = step(0.001, cellAge);
    float cellSpd   = 0.85 + h * 0.30;
    float eased = 1.0 - pow(1.0 - clamp(cellAge / 2.5, 0.0, 1.0), 3.0);
    float dist  = eased * u_slider * cellSpd * ignited;
    float cellOff = (h - 0.5) * 0.05;
    float front   = max(u_slider - dist - cellOff, 0.02);
    float tail    = max(u_slider - front, 0.001);
    float inZ   = step(front - 0.003, uv.x) * step(uv.x, u_slider + 0.003);
    float dn    = clamp(max(u_slider - uv.x, 0.0) / tail, 0.0, 1.0);
    float bright = pow(1.0 - dn, 0.65);
    bright = max(bright, 0.04 * ignited) * inZ;
    bright *= 1.0 - smoothstep(0.94, 1.05, dn);
    float es = mix(0.15, 0.5, min(u_elapsed / 1.0, 1.0));
    float vy = abs(uv.y - 0.5) * 2.0;
    float vf = pow(max(1.0 - vy * vy * 0.45, 0.0), 0.75);
    float ts = mix(0.85, 1.0, min(u_elapsed / 1.5, 1.0));
    float f1 = sin(uv.x * 30.0 + t * 15.0 * ts + h * 6.28);
    float f2 = sin(uv.x * 17.0 + t * 8.0 * ts + h * 3.14);
    float f3 = sin(uv.x * 52.0 + t * 25.0 * ts + h * 10.0);
    float flame = smoothstep(0.08, 0.92, (f1 + f2 * 0.5 + f3 * 0.25) * 0.35 + 0.5);
    float r1 = sin(dn * 16.0 - t * 5.0 * ts + h * 3.0);
    float r2 = sin(dn * 8.0 - t * 2.5 * ts + h * 5.0);
    float rhythm = smoothstep(-0.15, 0.55, r1) * (r2 * 0.5 + 0.5);
    rhythm = pow(max(rhythm, 0.0), 1.2);
    float avgSpd = dist / max(cellAge, 0.001);
    float age    = max(cellAge - max(u_slider - uv.x, 0.0) / max(avgSpd, 0.001), 0.0);
    float flash  = step(0.0, age) * exp(-age * 3.2);
    float sp  = fract(t * (0.38 + h * 0.15) + h * 7.0);
    float sX  = u_slider - sp * tail;
    float sY  = 0.5 + sin(sp * 11.0 + h * 6.28) * 0.28;
    float spark = smoothstep(0.014, 0.0, abs(uv.x - sX))
                * smoothstep(0.18, 0.0, abs(uv.y - sY))
                * (1.0 - sp) * (1.0 - sp) * es;
    float energy = bright * vf * (flame * 0.42 + rhythm * 0.38)
                 + flash * bright * vf * 0.55
                 + spark * 0.7 * inZ;
    energy *= es * intensity;
    float edgeBase = exp(-pow((uv.x - front) * 18.0, 2.0));
    float ef1 = sin(uv.x * 45.0 + t * 20.0 * ts + h * 6.28) * 0.5 + 0.5;
    float ef2 = sin(uv.x * 28.0 + t * 11.0 * ts + h * 3.14) * 0.5 + 0.5;
    float edge = edgeBase * (0.25 + ef1 * ef2 * 1.5) * 1.6 * intensity * es;
    float leadD    = front - uv.x;
    float leadZone = smoothstep(0.07, 0.0, leadD) * step(0.0, leadD) * vf;
    float h2       = hash(id + vec2(99.0, 33.0));
    float leadF    = sin(leadD * 100.0 + t * 20.0 * ts + h2 * 6.28) * 0.5 + 0.5;
    float leadSpark = leadZone * step(0.6, h2) * leadF * intensity * es * 0.5;
    float total = energy + edge + leadSpark;
    vec3 ember = vec3(0.28, 0.10, 0.58);
    vec3 wpur  = vec3(0.62, 0.32, 1.0);
    vec3 wht   = vec3(1.0, 0.94, 0.98);
    float temp = 1.0 - dn;
    vec3 col   = mix(ember, wpur, temp);
    col        = mix(col, wht, pow(temp, 4.5));
    col       *= total;
    float pulse = sin(t * 2.8) * 0.15 + 1.0;
    float core  = exp(-pow((uv.x - u_slider) * 16.0, 2.0));
    col += wht * core * 2.2 * pulse * intensity * es;
    col += wpur * exp(-pow((uv.x - u_slider) * 3.5, 2.0)) * 0.12 * intensity * es;
    col *= cell;
    col *= fade_mask;
    fc = vec4(min(decay + col, vec3(1.5)), 1.0);
  }
`;
		const FRAG_BLUR = `#version 300 es
  precision highp float;
  in vec2 v_uv; out vec4 fc;
  uniform sampler2D u_tex;
  uniform vec2 u_dir, u_res;
  uniform float u_ext;
  vec3 s(vec2 uv){
    vec3 c=texture(u_tex,uv).rgb;
    return u_ext>0.5 && dot(c,vec3(0.2126,0.7152,0.0722))<0.3 ? vec3(0.0) : c;
  }
  void main(){
    vec2 o=u_dir*1.8/u_res;
    vec3 r=s(v_uv)*0.227027;
    r+=s(v_uv+o)*0.194595;    r+=s(v_uv-o)*0.194595;
    r+=s(v_uv+o*2.0)*0.121622;r+=s(v_uv-o*2.0)*0.121622;
    r+=s(v_uv+o*3.0)*0.054054;r+=s(v_uv-o*3.0)*0.054054;
    fc=vec4(r,1.0);
  }
`;
		const FRAG_COMP = `#version 300 es
  precision highp float;
  in vec2 v_uv; out vec4 fc;
  uniform sampler2D u_scene, u_glow;
  void main(){
    vec3 s=texture(u_scene,v_uv).rgb;
    vec3 g=texture(u_glow,v_uv).rgb;
    fc=vec4(1.0-exp(-(s+g*1.2+s*g*0.35)*1.15),1.0);
  }
`;
		//#endregion
		//#region src/client/effort/useWebglFire.ts
		/**
		* WebGL2 fire effect for the effort slider track (adapted from the aurora
		* effort-card demo in the community dsh-ui-web project): a three-pass
		* simulation (ignition -> blur -> composite)
		* whose front edge follows the slider value. React adaptation: the slider and
		* active flags are read through refs that render keeps fresh, so the effect
		* runs a single mount-time loop without re-initialising on value changes.
		*/
		/**
		* Start the fire loop on the given canvas.
		* @param canvasRef - the track canvas.
		* @param getSlider - returns the current slider position in 0..1.
		* @param getActive - whether the fire should burn (slider usable — the track
		*   is hidden otherwise, so the loop sleeps after MAX_IDLE idle frames and is
		*   re-ignited by the per-render kick once it becomes usable again).
		*/
		function useWebglFire(canvasRef, getSlider, getActive) {
			const sliderRef = (0, react.useRef)(0);
			const activeRef = (0, react.useRef)(false);
			sliderRef.current = getSlider();
			activeRef.current = getActive();
			const ensureLoopRef = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				const canvasElement = canvasRef.current;
				if (canvasElement === null) {
					console.warn("[effort-slider] fire: canvas not found");
					return;
				}
				const glContext = canvasElement.getContext("webgl2", {
					preserveDrawingBuffer: false,
					antialias: false
				});
				if (glContext === null) {
					console.warn("[effort-slider] fire: webgl2 context unavailable (browser GPU/hardware acceleration off?)");
					return;
				}
				const gl = glContext;
				const canvas = canvasElement;
				let rafId = null;
				let resizeObserver = null;
				let resizeDebounce;
				let loopRunning = false;
				let idleFrames = 0;
				let startTime = null;
				let springValue = .7;
				let springVelocity = 0;
				let lastSpringTime = 0;
				const MAX_IDLE = 180;
				const SPRING_STIFFNESS = 7;
				const SPRING_DAMP = .55;
				let simProg = null;
				let blurProg = null;
				let compProg = null;
				let vao = null;
				let vbo = null;
				let programsReady = false;
				let simA = null;
				let simB = null;
				let blurH = null;
				let blurV = null;
				const U = {
					simTime: null,
					simSlider: null,
					simElapsed: null,
					simBack: null,
					blurDir: null,
					blurExt: null,
					blurTex: null,
					blurRes: null,
					compScene: null,
					compGlow: null
				};
				const onContextLost = (e) => e.preventDefault();
				const onContextRestored = () => {
					programsReady = false;
					compilePrograms();
					if (programsReady) {
						resize();
						if (sliderRef.current > 0) ensureLoop();
					}
				};
				function compileShader(type, src) {
					const sh = gl.createShader(type);
					if (sh === null) return null;
					gl.shaderSource(sh, src);
					gl.compileShader(sh);
					if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
						gl.deleteShader(sh);
						return null;
					}
					return sh;
				}
				function linkProgram(vsSrc, fsSrc) {
					const v = compileShader(gl.VERTEX_SHADER, vsSrc);
					const f = compileShader(gl.FRAGMENT_SHADER, fsSrc);
					if (v === null || f === null) return null;
					const p = gl.createProgram();
					if (p === null) return null;
					gl.attachShader(p, v);
					gl.attachShader(p, f);
					gl.bindAttribLocation(p, 0, "a_pos");
					gl.linkProgram(p);
					gl.deleteShader(v);
					gl.deleteShader(f);
					if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
					return p;
				}
				function compilePrograms() {
					simProg = linkProgram(VERT, FRAG_SIM);
					blurProg = linkProgram(VERT, FRAG_BLUR);
					compProg = linkProgram(VERT, FRAG_COMP);
					if (simProg === null || blurProg === null || compProg === null) return;
					vao = gl.createVertexArray();
					gl.bindVertexArray(vao);
					vbo = gl.createBuffer();
					gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
					gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
						-1,
						-1,
						1,
						-1,
						-1,
						1,
						-1,
						1,
						1,
						-1,
						1,
						1
					]), gl.STATIC_DRAW);
					gl.enableVertexAttribArray(0);
					gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
					U.simTime = gl.getUniformLocation(simProg, "u_time");
					U.simSlider = gl.getUniformLocation(simProg, "u_slider");
					U.simElapsed = gl.getUniformLocation(simProg, "u_elapsed");
					U.simBack = gl.getUniformLocation(simProg, "u_back");
					U.blurDir = gl.getUniformLocation(blurProg, "u_dir");
					U.blurExt = gl.getUniformLocation(blurProg, "u_ext");
					U.blurTex = gl.getUniformLocation(blurProg, "u_tex");
					U.blurRes = gl.getUniformLocation(blurProg, "u_res");
					U.compScene = gl.getUniformLocation(compProg, "u_scene");
					U.compGlow = gl.getUniformLocation(compProg, "u_glow");
					programsReady = true;
				}
				function makeFBO() {
					const fbo = gl.createFramebuffer();
					const tex = gl.createTexture();
					if (fbo === null || tex === null) return null;
					gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
					gl.bindTexture(gl.TEXTURE_2D, tex);
					gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
					gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
					gl.clearColor(0, 0, 0, 1);
					gl.clear(gl.COLOR_BUFFER_BIT);
					return {
						fbo,
						tex
					};
				}
				function createFBOs() {
					simA = makeFBO();
					simB = makeFBO();
					blurH = makeFBO();
					blurV = makeFBO();
				}
				function destroyFBO(entry) {
					if (entry === null) return;
					gl.deleteFramebuffer(entry.fbo);
					gl.deleteTexture(entry.tex);
				}
				function destroyFBOs() {
					destroyFBO(simA);
					simA = null;
					destroyFBO(simB);
					simB = null;
					destroyFBO(blurH);
					blurH = null;
					destroyFBO(blurV);
					blurV = null;
				}
				function destroyPrograms() {
					if (simProg !== null) gl.deleteProgram(simProg);
					if (blurProg !== null) gl.deleteProgram(blurProg);
					if (compProg !== null) gl.deleteProgram(compProg);
					if (vao !== null) gl.deleteVertexArray(vao);
					if (vbo !== null) gl.deleteBuffer(vbo);
					simProg = blurProg = compProg = null;
					vao = null;
					vbo = null;
					programsReady = false;
				}
				function resize() {
					const rect = canvas.getBoundingClientRect();
					const w = rect.width || canvas.clientWidth || 132;
					const h = rect.height || canvas.clientHeight || 30;
					if (!w || !h) return;
					const dpr = window.devicePixelRatio || 1;
					canvas.width = Math.round(w * dpr);
					canvas.height = Math.round(h * dpr);
					destroyFBOs();
					createFBOs();
				}
				function ensureLoop() {
					if (simA === null || simB === null) {
						resize();
						if (simA === null || simB === null) return;
					}
					if (loopRunning) {
						idleFrames = 0;
						return;
					}
					loopRunning = true;
					idleFrames = 0;
					startTime = performance.now();
					lastSpringTime = performance.now();
					springValue = sliderRef.current;
					springVelocity = 0;
					gl.bindFramebuffer(gl.FRAMEBUFFER, simA.fbo);
					gl.clear(gl.COLOR_BUFFER_BIT);
					gl.bindFramebuffer(gl.FRAMEBUFFER, simB.fbo);
					gl.clear(gl.COLOR_BUFFER_BIT);
					rafId = requestAnimationFrame(render);
				}
				ensureLoopRef.current = ensureLoop;
				function renderFrame(t) {
					const now = performance.now();
					const dt = Math.min((now - lastSpringTime) / 1e3, .05);
					lastSpringTime = now;
					const target = sliderRef.current;
					if (springValue < target) {
						const force = (target - springValue) * SPRING_STIFFNESS;
						springVelocity += force * dt;
						springVelocity *= 1 - SPRING_DAMP * dt * 6;
						springValue += springVelocity * dt;
						if (springValue > target) {
							springValue = target;
							springVelocity = 0;
						}
					} else {
						springValue = target;
						springVelocity = 0;
					}
					if (sliderRef.current <= 0 && !activeRef.current) {
						if (++idleFrames > MAX_IDLE) {
							loopRunning = false;
							rafId = null;
							return;
						}
						return;
					}
					idleFrames = 0;
					const elapsed = startTime !== null ? (now - startTime) / 1e3 : 0;
					gl.viewport(0, 0, canvas.width, canvas.height);
					if (simB !== null && simProg !== null && blurProg !== null && compProg !== null && blurH !== null && blurV !== null && simA !== null) {
						gl.bindFramebuffer(gl.FRAMEBUFFER, simB.fbo);
						gl.useProgram(simProg);
						gl.uniform1f(U.simTime, t * .001);
						gl.uniform1f(U.simSlider, springValue);
						gl.uniform1f(U.simElapsed, elapsed);
						gl.activeTexture(gl.TEXTURE0);
						gl.bindTexture(gl.TEXTURE_2D, simA.tex);
						gl.uniform1i(U.simBack, 0);
						gl.drawArrays(gl.TRIANGLES, 0, 6);
						gl.useProgram(blurProg);
						gl.uniform2f(U.blurRes, canvas.width, canvas.height);
						gl.bindFramebuffer(gl.FRAMEBUFFER, blurH.fbo);
						gl.uniform2f(U.blurDir, 1, 0);
						gl.uniform1f(U.blurExt, 1);
						gl.bindTexture(gl.TEXTURE_2D, simB.tex);
						gl.uniform1i(U.blurTex, 0);
						gl.drawArrays(gl.TRIANGLES, 0, 6);
						gl.bindFramebuffer(gl.FRAMEBUFFER, blurV.fbo);
						gl.uniform2f(U.blurDir, 0, 1);
						gl.uniform1f(U.blurExt, 0);
						gl.bindTexture(gl.TEXTURE_2D, blurH.tex);
						gl.drawArrays(gl.TRIANGLES, 0, 6);
						gl.bindFramebuffer(gl.FRAMEBUFFER, null);
						gl.useProgram(compProg);
						gl.activeTexture(gl.TEXTURE0);
						gl.bindTexture(gl.TEXTURE_2D, simB.tex);
						gl.uniform1i(U.compScene, 0);
						gl.activeTexture(gl.TEXTURE1);
						gl.bindTexture(gl.TEXTURE_2D, blurV.tex);
						gl.uniform1i(U.compGlow, 1);
						gl.drawArrays(gl.TRIANGLES, 0, 6);
						const tmp = simA;
						simA = simB;
						simB = tmp;
					}
				}
				function render(t) {
					renderFrame(t);
					if (loopRunning) rafId = requestAnimationFrame(render);
				}
				canvas.addEventListener("webglcontextlost", onContextLost);
				canvas.addEventListener("webglcontextrestored", onContextRestored);
				compilePrograms();
				if (programsReady) {
					resizeObserver = new ResizeObserver(() => {
						window.clearTimeout(resizeDebounce);
						resizeDebounce = window.setTimeout(resize, 80);
					});
					resizeObserver.observe(canvas);
					resize();
					if (sliderRef.current > 0) ensureLoop();
					else console.warn("[effort-slider] fire: skipped start, slider=0");
				} else console.warn("[effort-slider] fire: shader/program compile failed");
				return () => {
					if (rafId !== null) cancelAnimationFrame(rafId);
					resizeObserver?.disconnect();
					window.clearTimeout(resizeDebounce);
					loopRunning = false;
					destroyFBOs();
					destroyPrograms();
					canvas.removeEventListener("webglcontextlost", onContextLost);
					canvas.removeEventListener("webglcontextrestored", onContextRestored);
					ensureLoopRef.current = null;
				};
			}, [canvasRef]);
			(0, react.useEffect)(() => {
				if (sliderRef.current > 0) ensureLoopRef.current?.();
			});
		}
		//#endregion
		//#region src/client/effort/directory.ts
		/** 兼容旧版 rejection 与 0.2.1 的 RemoteResult，且接住同步抛错。 */
		async function selectEffort(directory, selection) {
			const result = await directory.select(selection);
			if (result?.ok === false) throw new Error(`${result.error.code}: ${result.error.message ?? "unknown error"}`);
		}
		/** Wait for a real catalog refresh without submitting against an unknown model. */
		function readyForSelection(directory) {
			return new Promise((resolve, reject) => {
				let stop;
				let settled = false;
				const finish = (error, state) => {
					if (settled) return;
					settled = true;
					clearTimeout(timeout);
					stop?.();
					if (error !== void 0) reject(error);
					else resolve(state);
				};
				const read = () => {
					const state = snapshotOf(directory);
					if (state !== null && state.current !== null && state.routable !== null && (state.status !== "error" || state.routable === true) && state.status !== "loading" && state.status !== "idle") finish(void 0, state);
					else if (state?.status === "error") finish(new Error(state.error ?? "Model directory refresh failed"));
				};
				const timeout = setTimeout(() => finish(/* @__PURE__ */ new Error("Model directory refresh timed out")), 1e4);
				stop = directory.store.subscribe(read);
				if (settled) stop();
				else read();
			});
		}
		/**
		* One active selection plus the latest requested value. Settings updates can
		* refresh the whole DSH catalog mid-drag; wait for it, then validate the actual
		* model again. Never replay a backlog of obsolete intermediate effort levels.
		* A committed request can finish after its panel closes, in its owning Session.
		*/
		function effortWriter(directory) {
			let pending;
			let active;
			const drain = async () => {
				while (pending !== void 0) {
					let submitted = false;
					try {
						const state = await readyForSelection(directory);
						const selection = pending;
						pending = void 0;
						submitted = true;
						if (state.current?.provider !== selection.provider || state.current.model !== selection.model || state.routable === false) throw new Error("The selected model changed before the effort could be saved");
						await selectEffort(directory, selection);
					} catch (error) {
						if (!submitted) {
							pending = void 0;
							throw error;
						}
						if (pending === void 0) throw error;
					}
				}
			};
			return (selection) => {
				pending = selection;
				active ??= drain().finally(() => {
					active = void 0;
				});
				return active;
			};
		}
		/**
		* 解析当前主视图会话 id。0.1.x 直接读 `list.current`；0.2.0 该字段移除
		* （「导航归视图所有」），官方 uiSession 以 `retainedBy.mainView > 0`
		* 判定当前会话，这里跟随同一判定，并保留旧字段兜底。
		*/
		function currentSessionId(sessions) {
			let snapshot;
			try {
				snapshot = sessions.list.getSnapshot();
			} catch {
				return;
			}
			const direct = snapshot.current;
			if (typeof direct === "string" && direct.length > 0) return direct;
			for (const [key, row] of Object.entries(snapshot.byId ?? {})) if ((row?.retainedBy?.mainView ?? 0) > 0) return typeof row?.id === "string" && row.id.length > 0 ? row.id : key;
		}
		/** 安全读取目录快照：目录可能尚未装配完整。 */
		function snapshotOf(directory) {
			try {
				return directory.store.getSnapshot() ?? null;
			} catch {
				return null;
			}
		}
		//#endregion
		//#region src/client/effort/EffortPanel.tsx
		/**
		* Effort 面板：fire 保留辉光与 WebGL 火焰；Claude 使用独立的紧凑中性卡片。
		* 点击官方模型菜单的「推理等级」行时弹出本面板（替代官方档位列表）；
		* 拖动过程连续无级，松手时吸附到最近的档位。
		*/
		/** 通用兜底刻度（与宿主侧 effort-core 的 universalReasoning 保持一致）。 */
		const UNIVERSAL_EFFORTS = [
			{
				id: "off",
				name: "OFF"
			},
			{
				id: "low",
				name: "Low"
			},
			{
				id: "medium",
				name: "Medium"
			},
			{
				id: "high",
				name: "High"
			},
			{
				id: "max",
				name: "Ultracode"
			}
		];
		/** 档位显示名：off → OFF、max → Ultracode，其余用目录名。 */
		const displayName = (level) => level.id === "off" ? "OFF" : level.id === "max" ? "Ultracode" : level.name;
		/** 写入失败态在 header 状态文字上的停留时长（之后自动恢复常规档位文字）。 */
		const WRITE_ERROR_VISIBLE_MS = 2e3;
		/**
		* 面板用户可见文案（最小双语文案表）。菜单行识别对中英文都兼容，但面板自己的
		* 提示必须二选一渲染：按 DSH 界面语言（<html lang>，退回 navigator）取一套，
		* 不引入 i18n 框架——对插件体量是过度设计。
		*/
		const STRINGS$1 = {
			zh: {
				claudeLabel: "思考强度",
				faster: "更快",
				stronger: "更强",
				defaultLabel: "默认",
				close: "关闭",
				writeFailed: "写入失败",
				loadFailed: "模型目录加载失败",
				retry: "重试",
				loading: "模型目录加载中…",
				unsupported: "当前模型不支持思考强度调节",
				unsupportedHint: "若为自定义模型：请检查插件的 enabled 与方言配置；开启 debugReport 可在宿主日志查看供给明细",
				slider: "思考强度",
				help: "排查帮助",
				reset: "重置为默认推理强度",
				chooseModel: "更改模型",
				helpHint: "拖动了但模型思考行为没变？可能是线方言没配对：在插件设置检查 {route} 或 defaultDialect（对照 README 方言表）；开启 debugReport 可在宿主日志核对插件写入了什么、请求携带了哪档。"
			},
			en: {
				claudeLabel: "Reasoning effort",
				faster: "Faster",
				stronger: "Stronger",
				defaultLabel: "Default",
				close: "Close",
				writeFailed: "Write failed",
				loadFailed: "Failed to load model directory",
				retry: "Retry",
				loading: "Loading model directory…",
				unsupported: "This model doesn’t support effort adjustment",
				unsupportedHint: "For a custom model, check the plugin’s enabled & dialect config; enable debugReport for a provisioning report in the host log",
				slider: "Reasoning effort",
				help: "Troubleshooting",
				reset: "Reset to default reasoning effort",
				chooseModel: "Change model",
				helpHint: "Dragged but the model’s thinking didn’t change? The wire dialect may be wrong: check {route} or defaultDialect in the plugin settings (see the README dialect table); enable debugReport to verify in the host log what the plugin wrote and which effort requests carry."
			}
		};
		/** 界面语言探测：文档语言优先（DSH 在 <html lang> 带界面语言），退回 navigator。 */
		const isZhUi$1 = () => {
			const lang = (document.documentElement?.lang || navigator.language || "").trim();
			return /^zh([_-]|$)/i.test(lang);
		};
		function usePrefersReducedMotion() {
			const [reduced, setReduced] = (0, react.useState)(() => typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
			(0, react.useEffect)(() => {
				if (typeof window.matchMedia !== "function") return;
				const query = window.matchMedia("(prefers-reduced-motion: reduce)");
				const update = () => setReduced(query.matches);
				update();
				if (typeof query.addEventListener === "function") {
					query.addEventListener("change", update);
					return () => query.removeEventListener("change", update);
				}
				query.addListener(update);
				return () => query.removeListener(update);
			}, []);
			return reduced;
		}
		/**
		* 订阅会话共享目录（与 /model 弹层、模型座位同一份状态）。
		* 打开面板时先读一次快照，再订阅后续变化，并触发一次 load()。
		* load() 被拒时记录到面板本地（宿主 store 未必会把失败上抛到快照里，
		* 必须独立兜底），reload() 重新发起一次 load()。
		* @param directory - 会话的共享目录。
		* @returns 目录快照、面板自身的 load 失败标记与重试入口。
		*/
		function useDirectory(directory) {
			const [state, setState] = (0, react.useState)(() => snapshotOf(directory));
			const [loadFailed, setLoadFailed] = (0, react.useState)(false);
			const [attempt, setAttempt] = (0, react.useState)(0);
			(0, react.useEffect)(() => {
				let alive = true;
				const read = () => {
					if (alive) setState(snapshotOf(directory));
				};
				read();
				setLoadFailed(false);
				const stop = directory.store.subscribe(read);
				let pending;
				try {
					pending = Promise.resolve(directory.load());
				} catch (error) {
					pending = Promise.reject(error);
				}
				pending.then(read, (error) => {
					console.warn("[effort-slider] directory load failed:", error);
					if (alive) setLoadFailed(true);
				});
				return () => {
					alive = false;
					stop();
				};
			}, [directory, attempt]);
			return {
				state,
				loadFailed,
				reload: (0, react.useCallback)(() => setAttempt((n) => n + 1), [])
			};
		}
		/**
		* The floating effort card.
		* @param props - session + shared directory + close verb.
		*/
		function EffortPanel(props) {
			const { sessionId, directory, onClose, onEffortChange, sliderStyle = "fire" } = props;
			const ripple = sliderStyle === "ripple";
			const visualCompact = sliderStyle === "aurora" || sliderStyle === "pixel" || sliderStyle === "coral" || sliderStyle === "inset" || sliderStyle === "orbit" || sliderStyle === "glass" || sliderStyle === "vinyl" || sliderStyle === "ink" || sliderStyle === "tide" || sliderStyle === "origami";
			const claude = sliderStyle === "claude" || ripple;
			const codex = sliderStyle === "codex";
			const thumbWidth = claude ? 16 : 28;
			const prefersReducedMotion = usePrefersReducedMotion();
			const [keyboardInput, setKeyboardInput] = (0, react.useState)(false);
			const [rippleHeld, setRippleHeld] = (0, react.useState)(false);
			const t = STRINGS$1[isZhUi$1() ? "zh" : "en"];
			const { state: liveState, loadFailed, reload } = useDirectory(directory);
			const [dragging, setDragging] = (0, react.useState)(false);
			const draggingRef = (0, react.useRef)(false);
			const pointerStartRef = (0, react.useRef)(null);
			const pointerIdRef = (0, react.useRef)(null);
			const claudeTrackRef = (0, react.useRef)(null);
			const [claudeTrackWidth, setClaudeTrackWidth] = (0, react.useState)(0);
			const pendingInputRef = (0, react.useRef)(null);
			const inputFrameRef = (0, react.useRef)(null);
			const gestureModel = (0, react.useRef)(null);
			const saveEffort = (0, react.useMemo)(() => effortWriter(directory), [directory]);
			const lastReadyState = (0, react.useRef)(null);
			if (liveState?.current !== null && liveState?.current !== void 0 && liveState.routable !== false && liveState.routable !== null && liveState.status !== "idle" && liveState.status !== "loading" && liveState.status !== "error") lastReadyState.current = liveState;
			const retained = lastReadyState.current;
			const retainedModel = retained?.current;
			const live = liveState;
			const sameModel = (selection) => retainedModel != null && selection.provider === retainedModel.provider && selection.model === retainedModel.model;
			const pendingSameModel = live?.pending == null || sameModel(live.pending);
			const currentSameModel = live?.current != null ? sameModel(live.current) : live?.pending != null && sameModel(live.pending);
			const liveRefreshing = live !== null && (live.status === "loading" || live.status === "idle" || live.routable === null || live.status === void 0 && live.groups.length === 0);
			const gestureMatches = !draggingRef.current || gestureModel.current?.provider === retainedModel?.provider && gestureModel.current?.model === retainedModel?.model;
			const state = !loadFailed && retainedModel != null && liveRefreshing && live.status !== "error" && live.routable !== false && pendingSameModel && currentSameModel && gestureMatches ? retained : liveState;
			const [helpOpen, setHelpOpen] = (0, react.useState)(false);
			const [writeError, setWriteError] = (0, react.useState)(false);
			const writeSeqRef = (0, react.useRef)(0);
			const writeErrorTimerRef = (0, react.useRef)(null);
			(0, react.useEffect)(() => () => {
				writeSeqRef.current += 1;
				if (writeErrorTimerRef.current !== null) clearTimeout(writeErrorTimerRef.current);
			}, []);
			const [rawValue, setRawValue] = (0, react.useState)(0);
			const current = state?.current ?? null;
			const model = (current === null ? void 0 : state?.groups.find((entry) => entry.id === current.provider))?.models.find((entry) => entry.id === current?.model);
			const declaredEfforts = model?.reasoning?.efforts;
			const efforts = declaredEfforts !== void 0 && declaredEfforts.length > 0 ? declaredEfforts : UNIVERSAL_EFFORTS;
			const dirStatus = state?.status;
			const dirErrored = loadFailed || dirStatus === "error";
			const dirLoading = !dirErrored && (state === null || dirStatus === "loading" || dirStatus === "idle" || state.routable === null || dirStatus === void 0 && (state?.groups.length ?? 0) === 0);
			const usable = !loadFailed && !dirLoading && current !== null && model !== void 0 && state?.routable !== false && efforts.length >= 2 && (!draggingRef.current || gestureModel.current?.provider === current.provider && gestureModel.current.model === current.model);
			const storeError = state?.status === "error" ? state.error ?? "(no message)" : null;
			(0, react.useEffect)(() => {
				if (storeError !== null) console.warn("[effort-slider] directory error:", storeError);
			}, [storeError]);
			const currentEffortId = current?.reasoningEffort ?? model?.reasoning?.defaultEffort;
			const hasDefaultChoice = model !== void 0 && model.reasoning?.defaultEffort === void 0 && efforts.length > 0;
			const isDefaultChoice = usable && hasDefaultChoice && current?.reasoningEffort === void 0;
			const rawIndex = isDefaultChoice || currentEffortId === void 0 ? -1 : efforts.findIndex((level) => level.id === currentEffortId);
			const step100 = efforts.length > 1 ? 100 / (efforts.length - 1) : 100;
			const initialRaw = usable && rawIndex >= 0 ? rawIndex * step100 : 0;
			(0, react.useEffect)(() => {
				if (!claude) return;
				const track = claudeTrackRef.current;
				if (track === null) return;
				const measure = () => setClaudeTrackWidth(track.getBoundingClientRect().width);
				measure();
				if (typeof ResizeObserver === "function") {
					const observer = new ResizeObserver(measure);
					observer.observe(track);
					return () => observer.disconnect();
				}
				window.addEventListener("resize", measure);
				return () => window.removeEventListener("resize", measure);
			}, [claude]);
			(0, react.useEffect)(() => () => {
				if (inputFrameRef.current !== null && typeof cancelAnimationFrame === "function") cancelAnimationFrame(inputFrameRef.current);
			}, []);
			const writtenEffortRef = (0, react.useRef)(null);
			const syncedEffortRef = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				if (!usable || currentEffortId === void 0) return;
				const projectionKey = `${current?.provider ?? ""}\0${current?.model ?? ""}\0${currentEffortId}\0${efforts.map((entry) => entry.id).join("\0")}`;
				if (draggingRef.current) return;
				onEffortChange?.(currentEffortId);
				if (writtenEffortRef.current !== null && writtenEffortRef.current !== currentEffortId) return;
				writtenEffortRef.current = null;
				if (syncedEffortRef.current === projectionKey) return;
				syncedEffortRef.current = projectionKey;
				setRawValue(initialRaw);
			}, [
				state,
				usable,
				currentEffortId,
				initialRaw,
				writeError
			]);
			/** A cancelled ripple gesture snaps back to the applied tier; invalidating the
			* projection key also makes a later catalog/availability recovery resync it. */
			const cancelRipplePreview = () => {
				syncedEffortRef.current = null;
				setRawValue(initialRaw);
			};
			const displayDefault = isDefaultChoice && !(ripple && (rippleHeld || writtenEffortRef.current !== null));
			const displayIndex = usable && !displayDefault ? Math.round(rawValue / step100) : 0;
			const level = efforts[displayIndex];
			const slider100 = usable ? rawValue : 0;
			const slider01 = usable ? .15 + rawValue / 100 * .85 : 0;
			const maskP = Math.max(slider100 - 1.5, 0);
			const maskFade = Math.min(slider100 + 1.5, 100);
			const fireStyle = usable ? {
				maskImage: `linear-gradient(to right, black 0%, black ${maskP}%, transparent ${maskFade}%)`,
				WebkitMaskImage: `linear-gradient(to right, black 0%, black ${maskP}%, transparent ${maskFade}%)`,
				opacity: 1
			} : { opacity: 0 };
			const pointLightStyle = {
				left: `${22 + slider100 / 100 * 236}px`,
				top: "76px"
			};
			/** 写入当前档位到会话（供拖动中节流调用）；涟漪滑块用结果解锁失败档位的重试。 */
			const writeEffort = async (v) => {
				if (!usable || current === null) return false;
				const latest = snapshotOf(directory);
				if (latest?.current != null && (latest.current.provider !== current.provider || latest.current.model !== current.model)) return false;
				const idx = Math.round(v / step100);
				const effort = efforts[idx];
				if (effort === void 0) return false;
				writtenEffortRef.current = effort.id;
				onEffortChange?.(effort.id);
				const seq = ++writeSeqRef.current;
				setWriteError(false);
				if (writeErrorTimerRef.current !== null) {
					clearTimeout(writeErrorTimerRef.current);
					writeErrorTimerRef.current = null;
				}
				try {
					await saveEffort({
						provider: current.provider,
						model: current.model,
						reasoningEffort: effort.id
					});
					return true;
				} catch (error) {
					console.warn("[effort-slider] selectModel failed:", error);
					if (seq !== writeSeqRef.current) return false;
					writtenEffortRef.current = null;
					setWriteError(true);
					writeErrorTimerRef.current = setTimeout(() => {
						writeErrorTimerRef.current = null;
						setWriteError(false);
					}, WRITE_ERROR_VISIBLE_MS);
					return false;
				}
			};
			const lastWriteRef = (0, react.useRef)(0);
			const onInput = (event) => {
				if (!usable) return;
				pendingInputRef.current = Number(event.target.value);
				if (inputFrameRef.current !== null) return;
				if (typeof requestAnimationFrame !== "function") {
					const v = pendingInputRef.current;
					pendingInputRef.current = null;
					if (v !== null) {
						setRawValue(v);
						const now = performance.now();
						if (now - lastWriteRef.current >= 16) {
							lastWriteRef.current = now;
							writeEffort(v);
						}
					}
					return;
				}
				inputFrameRef.current = requestAnimationFrame(() => {
					inputFrameRef.current = null;
					const v = pendingInputRef.current;
					pendingInputRef.current = null;
					if (v === null) return;
					setRawValue(v);
					const now = performance.now();
					if (now - lastWriteRef.current >= 16) {
						lastWriteRef.current = now;
						writeEffort(v);
					}
				});
			};
			/** 松手/失焦/键盘结束时吸附到最近档位并补发一次确认。 */
			const commit = (event) => {
				const input = event.currentTarget;
				if (inputFrameRef.current !== null && typeof cancelAnimationFrame === "function") {
					cancelAnimationFrame(inputFrameRef.current);
					inputFrameRef.current = null;
				}
				pendingInputRef.current = null;
				const pointerId = pointerIdRef.current;
				if (pointerId !== null && typeof input.releasePointerCapture === "function") try {
					if (typeof input.hasPointerCapture !== "function" || input.hasPointerCapture(pointerId)) input.releasePointerCapture(pointerId);
				} catch {}
				pointerIdRef.current = null;
				draggingRef.current = false;
				pointerStartRef.current = null;
				setDragging(false);
				setKeyboardInput(false);
				if (!usable) return;
				const v = Number(input.value);
				const idx = Math.round(v / step100);
				setRawValue(idx * step100);
				writeEffort(v);
			};
			const restoreProviderDefault = async () => {
				if (!usable || !hasDefaultChoice || current === null || isDefaultChoice) return false;
				const latest = snapshotOf(directory);
				if (latest?.current != null && (latest.current.provider !== current.provider || latest.current.model !== current.model)) return false;
				writtenEffortRef.current = null;
				syncedEffortRef.current = null;
				onEffortChange?.(null);
				setRawValue(0);
				const seq = ++writeSeqRef.current;
				setWriteError(false);
				if (writeErrorTimerRef.current !== null) {
					clearTimeout(writeErrorTimerRef.current);
					writeErrorTimerRef.current = null;
				}
				try {
					await saveEffort({
						provider: current.provider,
						model: current.model
					});
					return true;
				} catch (error) {
					console.warn("[effort-slider] selectModel failed:", error);
					if (seq !== writeSeqRef.current) return false;
					setWriteError(true);
					writeErrorTimerRef.current = setTimeout(() => {
						writeErrorTimerRef.current = null;
						setWriteError(false);
					}, WRITE_ERROR_VISIBLE_MS);
					return false;
				}
			};
			if (codex) {
				const codexName = (entry) => entry.id === "off" ? "OFF" : entry.id === "max" ? "Max" : entry.name;
				const codexLevels = [...hasDefaultChoice ? [{
					id: null,
					name: t.defaultLabel
				}] : [], ...efforts.map((entry) => ({
					id: entry.id,
					name: codexName(entry)
				}))];
				const codexOffset = hasDefaultChoice ? 1 : 0;
				const codexAppliedIndex = usable && !isDefaultChoice && rawIndex >= 0 ? rawIndex + codexOffset : 0;
				const declaredDefault = model?.reasoning?.defaultEffort;
				const defaultIndex = declaredDefault === void 0 ? -1 : efforts.findIndex((entry) => entry.id === declaredDefault);
				const codexResetIndex = hasDefaultChoice ? 0 : defaultIndex >= 0 ? defaultIndex : null;
				const codexContext = `${current?.provider ?? ""}\0${current?.model ?? ""}\0${usable ? "ready" : "not-ready"}\0${hasDefaultChoice ? "default" : "declared"}\0${efforts.map((entry) => entry.id).join("\0")}`;
				const codexModelName = model?.name ?? current?.model ?? "";
				const codexEmpty = usable ? void 0 : dirErrored ? {
					kind: "failed",
					message: t.loadFailed,
					retryLabel: t.retry,
					onRetry: reload
				} : dirLoading ? {
					kind: "loading",
					message: t.loading
				} : {
					kind: "unsupported",
					message: t.unsupported,
					hint: t.unsupportedHint
				};
				const codexReset = async () => {
					if (!usable || current === null) return false;
					if (hasDefaultChoice) return isDefaultChoice || await restoreProviderDefault();
					if (defaultIndex < 0 || defaultIndex >= efforts.length) return false;
					if (current.reasoningEffort === efforts[defaultIndex]?.id) return true;
					return writeEffort(defaultIndex * step100);
				};
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: effort_module_css_default.panel,
					style: { "--effort-panel-w": `255px` },
					"data-effort-panel": "true",
					"data-session": sessionId,
					"data-slider-style": sliderStyle,
					"data-codex-panel": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CodexSlider, {
						levels: codexLevels,
						appliedIndex: codexAppliedIndex,
						resetIndex: codexResetIndex,
						contextKey: codexContext,
						modelName: codexModelName,
						disabled: !usable,
						writeError: usable && writeError,
						labels: {
							slider: t.slider,
							reset: t.reset,
							chooseModel: t.chooseModel,
							writeFailed: t.writeFailed
						},
						emptyState: codexEmpty,
						onCommit: async (index, chosen) => {
							if (hasDefaultChoice && chosen.id === null) return restoreProviderDefault();
							const effortIndex = index - codexOffset;
							if (effortIndex < 0 || effortIndex >= efforts.length) return false;
							return writeEffort(effortIndex * step100);
						},
						onReset: codexReset,
						onSelectModel: onClose,
						onGestureStart: () => {
							draggingRef.current = true;
							gestureModel.current = current === null ? null : {
								provider: current.provider,
								model: current.model
							};
						},
						onGestureEnd: () => {
							draggingRef.current = false;
							gestureModel.current = null;
						}
					})
				});
			}
			const panelVars = { "--effort-panel-w": `280px` };
			const trackVars = { "--effort-thumb-w": `${thumbWidth}px` };
			const routeRef = current !== null && current.provider.length > 0 ? `routes.${current.provider}` : "routes";
			const helpHintText = t.helpHint.replace("{route}", routeRef);
			/**
			* 刻度点/标签布点：原生 thumb 的行程是「半 thumb 宽 → 容器宽 - 半 thumb 宽」，
			* 两端各缩进 THUMB_W/2——按行程布点才能与滑块的实际吸附位置对齐，
			* 否则首尾档偏差约半个 thumb（P2-5）。
			*/
			const levelPos = (index) => {
				const ratio = index / Math.max(efforts.length - 1, 1);
				return `calc(${thumbWidth / 2}px + ${ratio.toFixed(4)} * (100% - ${thumbWidth}px))`;
			};
			const thumbPosition = `calc(${thumbWidth / 2}px + ${(slider100 / 100).toFixed(4)} * (100% - ${thumbWidth}px))`;
			const apex = claude && usable && displayIndex === efforts.length - 1 && (!ripple || efforts.length > 1 && !displayDefault);
			const variantLevel = visualCompact && usable && !displayDefault ? displayIndex : -1;
			const variantApex = visualCompact && usable && !displayDefault && efforts.length > 1 && displayIndex === efforts.length - 1;
			const variantStage = variantApex ? "apex" : variantLevel >= 2 ? "high" : variantLevel >= 1 ? "mid" : variantLevel >= 0 ? "low" : "idle";
			const variantFillWidth = `calc(${(slider100 / 100).toFixed(4)} * (100% - ${thumbWidth}px))`;
			const tier = ripple ? usable && !displayDefault ? rippleTier(efforts, displayIndex) : void 0 : !claude || !usable || displayIndex === 0 ? void 0 : apex ? "apex" : displayIndex === efforts.length - 2 ? "surge" : displayIndex > 1 ? "pulse" : "spark";
			const valuePosition = Math.min(efforts.length - 1, Math.max(0, slider100 / step100));
			const valueFrom = Math.floor(valuePosition);
			const valueTo = Math.min(valueFrom + 1, efforts.length - 1);
			const valueProgress = valuePosition - valueFrom;
			const valueLayer = (incoming) => ({
				opacity: incoming ? valueProgress : 1 - valueProgress,
				translate: `0 ${(incoming ? 1 - valueProgress : -valueProgress) * 4}px`,
				filter: `blur(${(incoming ? 1 - valueProgress : valueProgress) * 2}px)`
			});
			const sliderTravel = Math.max(0, claudeTrackWidth - thumbWidth) * slider100 / 100;
			const thumbStyle = claude ? { "--claude-knob-x": `${sliderTravel}px` } : { left: thumbPosition };
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: `${effort_module_css_default.panel}${claude ? ` ${effort_module_css_default.claude}` : ""}${ripple ? ` ${effort_module_css_default.ripple}` : ""}`,
				style: panelVars,
				"data-effort-panel": "true",
				"data-session": sessionId,
				"data-slider-style": sliderStyle,
				"data-effort-visual-variant": visualCompact ? sliderStyle : void 0,
				"data-effort-level": variantLevel >= 0 ? variantLevel : void 0,
				"data-effort-stage": visualCompact ? variantStage : void 0,
				"data-effort-tier": tier,
				"data-apex": apex || void 0,
				"data-empty": claude && !usable || void 0,
				"data-default": displayDefault || void 0,
				"data-dragging": dragging || void 0,
				"data-keyboard": keyboardInput || void 0,
				children: [!claude && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: effort_module_css_default.glow }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: claude ? effort_module_css_default.claudeCard : effort_module_css_default.inner,
					"data-effort-surface": "true",
					"data-effort-visual": visualCompact ? sliderStyle : void 0,
					children: [
						claude ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: effort_module_css_default.claudeHead,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: effort_module_css_default.claudeLabel,
									"data-effort-label": "true",
									children: t.claudeLabel
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: effort_module_css_default.claudeValue,
									"data-effort-value": "true",
									"data-error": writeError || void 0,
									"aria-label": writeError ? t.writeFailed : usable && displayDefault ? t.defaultLabel : usable && level !== void 0 ? displayName(level) : "—",
									children: usable && !displayDefault && !writeError ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: effort_module_css_default.claudeValueLayer,
										style: valueLayer(false),
										"aria-hidden": "true",
										children: displayName(efforts[valueFrom])
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: effort_module_css_default.claudeValueLayer,
										style: valueLayer(true),
										"aria-hidden": "true",
										children: displayName(efforts[valueTo])
									})] }) : writeError ? t.writeFailed : "—"
								}),
								hasDefaultChoice && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: effort_module_css_default.claudeDefault,
									"aria-pressed": isDefaultChoice,
									onClick: () => {
										restoreProviderDefault();
									},
									children: t.defaultLabel
								})
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: effort_module_css_default.claudeEnds,
							"data-effort-ends": "true",
							"aria-hidden": "true",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t.faster }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t.stronger })]
						})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: effort_module_css_default.head,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: effort_module_css_default.headLeft,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: effort_module_css_default.labelText,
										children: "Effort"
									}), usable && writeError ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: `${effort_module_css_default.status} ${effort_module_css_default.statusError}`,
										children: t.writeFailed
									}) : usable && level !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: `${effort_module_css_default.status} ${effort_module_css_default[`level${displayIndex}`] ?? ""} ${displayIndex === efforts.length - 1 ? effort_module_css_default.statusGlow : ""}`,
										children: displayName(level)
									}, level.name) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: effort_module_css_default.status,
										children: "—"
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: effort_module_css_default.headActions,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: `${effort_module_css_default.help}${helpOpen ? ` ${effort_module_css_default.helpExpanded}` : ""}`,
										onClick: () => setHelpOpen((open) => !open),
										"aria-label": t.help,
										"aria-expanded": helpOpen,
										...helpOpen ? { "aria-controls": "effort-help-hint" } : {},
										children: "?"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: effort_module_css_default.close,
										onClick: onClose,
										"aria-label": t.close,
										children: "×"
									})]
								})]
							}),
							helpOpen && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								id: "effort-help-hint",
								role: "tooltip",
								className: effort_module_css_default.helpHint,
								children: helpHintText
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: effort_module_css_default.levelLabels,
								children: efforts.map((entry, labelIndex) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: `${effort_module_css_default.levelLabel}${labelIndex === displayIndex ? ` ${effort_module_css_default.levelLabelActive}` : ""}`,
									style: { left: levelPos(labelIndex) },
									children: labelIndex === 0 ? "OFF" : labelIndex === efforts.length - 1 ? "MAX" : displayName(entry)
								}, entry.id))
							})
						] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							ref: claude ? claudeTrackRef : void 0,
							className: claude ? effort_module_css_default.claudeTrack : effort_module_css_default.trackWrapper,
							style: trackVars,
							"data-effort-track": "true",
							children: [
								claude ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: effort_module_css_default.claudeGroove,
									"data-effort-groove": "true",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: effort_module_css_default.trackBg }),
								claude && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: effort_module_css_default.trackFill,
									"data-effort-fill": "true",
									style: { width: thumbPosition },
									"aria-hidden": "true"
								}),
								visualCompact && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: effort_module_css_default.variantFill,
									"data-effort-variant-fill": "true",
									style: { width: variantFillWidth },
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: effort_module_css_default.variantDecor,
									"data-effort-variant-decor": "true",
									style: { "--effort-thumb-x": thumbPosition },
									"aria-hidden": "true",
									children: [
										(sliderStyle === "aurora" || sliderStyle === "origami") && variantApex && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: effort_module_css_default.variantSweep,
											"data-effort-variant": "sweep"
										}, `${sliderStyle}-${displayIndex}`),
										sliderStyle === "coral" && usable && !displayDefault && !dragging && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: effort_module_css_default.variantWave,
											"data-effort-variant": "wave",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {})]
										}, `coral-${displayIndex}`),
										sliderStyle === "orbit" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: effort_module_css_default.variantOrbit,
											"data-effort-variant": "orbit",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {})
										}),
										sliderStyle === "ink" && usable && !displayDefault && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: effort_module_css_default.variantInk,
											"data-effort-variant": "ink"
										}),
										sliderStyle === "tide" && usable && !displayDefault && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: effort_module_css_default.variantTide,
											"data-effort-variant": "tide",
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {})
											]
										})
									]
								})] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: effort_module_css_default.dotsLayer,
									"aria-hidden": "true",
									children: efforts.map((_, dotIndex) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: `${effort_module_css_default.dot}${dotIndex === displayIndex ? ` ${effort_module_css_default.dotActive}` : ""}`,
										style: { left: levelPos(dotIndex) }
									}, dotIndex))
								}),
								apex && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ClaudeMatrix, {}),
								claude ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: effort_module_css_default.claudeKnob,
									"data-effort-knob": "true",
									style: thumbStyle,
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [!visualCompact && !prefersReducedMotion && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FireCanvas, {
									slider01,
									usable,
									style: fireStyle
								}), !visualCompact && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: `${effort_module_css_default.pointLight}${dragging ? ` ${effort_module_css_default.pointLightOn}` : ""}`,
									style: pointLightStyle
								})] }),
								ripple ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RippleRange, {
									value: usable ? rawValue : 0,
									appliedIndex: usable ? rawIndex : -1,
									efforts,
									disabled: !usable,
									modelKey: `${current?.provider ?? ""}\0${current?.model ?? ""}\0${efforts.map((effort) => effort.id).join("\0")}`,
									label: t.slider,
									valueText: usable ? displayDefault ? t.defaultLabel : level === void 0 ? void 0 : displayName(level) : void 0,
									className: effort_module_css_default.range,
									onPreview: setRawValue,
									onCommit: writeEffort,
									onCancel: cancelRipplePreview,
									onHold: (held) => {
										draggingRef.current = held;
										gestureModel.current = held && current !== null ? {
											provider: current.provider,
											model: current.model
										} : null;
										setRippleHeld(held);
										setKeyboardInput(false);
									},
									onDrag: setDragging,
									onKeyboard: setKeyboardInput
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									type: "range",
									min: 0,
									max: 100,
									step: 1,
									value: usable ? rawValue : 0,
									disabled: !usable,
									"aria-label": t.slider,
									"aria-valuetext": usable ? isDefaultChoice ? t.defaultLabel : level !== void 0 ? displayName(level) : void 0 : void 0,
									className: `${effort_module_css_default.range}${dragging ? ` ${effort_module_css_default.rangeGlow}` : ""}`,
									onInput,
									onPointerDown: () => {
										setKeyboardInput(false);
										gestureModel.current = current === null ? null : {
											provider: current.provider,
											model: current.model
										};
										draggingRef.current = true;
									},
									onPointerDownCapture: (event) => {
										pointerStartRef.current = {
											x: event.clientX,
											y: event.clientY
										};
										if (Number.isFinite(event.pointerId)) {
											pointerIdRef.current = event.pointerId;
											if (typeof event.currentTarget.setPointerCapture === "function") try {
												event.currentTarget.setPointerCapture(event.pointerId);
											} catch {}
										}
									},
									onPointerMove: (event) => {
										const start = pointerStartRef.current;
										if (!draggingRef.current || dragging || start === null) return;
										if (Math.hypot(event.clientX - start.x, event.clientY - start.y) >= 3) setDragging(true);
									},
									onPointerUp: commit,
									onPointerCancel: commit,
									onBlur: commit,
									onKeyDown: (event) => {
										setKeyboardInput(false);
										if (!usable) return;
										const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? efforts.length - 1 : [
											"ArrowRight",
											"ArrowUp",
											"PageUp"
										].includes(event.key) ? Math.min(displayIndex + 1, efforts.length - 1) : [
											"ArrowLeft",
											"ArrowDown",
											"PageDown"
										].includes(event.key) ? Math.max(displayIndex - 1, 0) : null;
										if (nextIndex === null) return;
										event.preventDefault();
										const next = nextIndex * step100;
										setRawValue(next);
										writeEffort(next);
									}
								})
							]
						}),
						!usable && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: effort_module_css_default.emptyOverlay,
							children: dirErrored ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: t.loadFailed }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: effort_module_css_default.retry,
								onClick: reload,
								children: t.retry
							})] }) : dirLoading ? t.loading : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: t.unsupported }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: effort_module_css_default.overlayHint,
								children: t.unsupportedHint
							})] })
						})
					]
				})]
			});
		}
		/** A separate component releases all GL resources when switching to Claude. */
		function FireCanvas({ slider01, usable, style }) {
			const fireRef = (0, react.useRef)(null);
			useWebglFire(fireRef, () => slider01, () => usable);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
				ref: fireRef,
				className: effort_module_css_default.fire,
				style,
				"aria-hidden": "true"
			});
		}
		//#endregion
		//#region src/client/effort/effortColors.ts
		const EFFORT_COLORS = {
			off: { color: "#c882a0" },
			low: { color: "#c8aa82" },
			medium: { color: "#82aac8" },
			high: {
				color: "#c084fc",
				glow: "0 0 10px #a855f7b3"
			},
			max: {
				color: "#d8b4fe",
				glow: "0 0 12px #a855f7"
			}
		};
		/** 常见第三方档位别名 → 高阶色。 */
		const ALIASES = {
			ultra: "max",
			xhigh: "max",
			maximum: "max"
		};
		/** 未知档位：高亮紫（表示档位由本插件控制）。 */
		const UNKNOWN = { color: "#c084fc" };
		/** 解析档位颜色：id（或别名）→ 色值；未知档位返回高亮紫。 */
		const effortColorFor = (effortId) => EFFORT_COLORS[ALIASES[effortId] ?? effortId] ?? UNKNOWN;
		/** 档位显示名 → 颜色推断（面板尚未上报档位 id 时，从官方菜单行的档位文本反查）。 */
		const LABEL_ALIASES = {
			off: "off",
			low: "low",
			medium: "medium",
			med: "medium",
			high: "high",
			max: "max",
			ultra: "max",
			xhigh: "max",
			ultracode: "max",
			maximum: "max"
		};
		/** id 别名 → 规范 id（ultra/xhigh/maximum 都按 max 处理）。 */
		const canonicalEffortId = (effortId) => ALIASES[effortId] ?? effortId;
		/** 档位显示名 → 规范 id；无法识别返回 null。 */
		const effortIdFromLabel = (label) => {
			const key = label.trim().toLowerCase();
			return LABEL_ALIASES[key] ?? null;
		};
		/** 由显示名推断档位颜色；无法识别时返回 null（保持官方原色）。 */
		const effortColorFromLabel = (label) => {
			const id = effortIdFromLabel(label);
			if (id === null) return null;
			return EFFORT_COLORS[id] ?? null;
		};
		//#endregion
		//#region src/slider-style.ts
		/** Public, persisted appearance values. Keep the existing fire card as the default. */
		const SLIDER_STYLES = [
			"fire",
			"native",
			"claude",
			"ripple",
			"codex",
			"aurora",
			"pixel",
			"coral",
			"inset",
			"orbit",
			"glass",
			"vinyl",
			"ink",
			"tide",
			"origami"
		];
		const DEFAULT_SLIDER_STYLE = "fire";
		/** Styles that render a compact host-themed card instead of the wide fire panel. */
		function isCompactSliderStyle(style) {
			return style === "claude" || style === "ripple" || style === "codex" || style === "aurora" || style === "pixel" || style === "coral" || style === "inset" || style === "orbit" || style === "glass" || style === "vinyl" || style === "ink" || style === "tide" || style === "origami";
		}
		function normalizeSliderStyle(value) {
			return SLIDER_STYLES.find((style) => style === value) ?? "fire";
		}
		//#endregion
		//#region \0dsh-effort-css:src/client/settings/settings.module.css.mjs
		const css = ".IIfOLG_page{--effort-settings-accent:var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary,#4d6bfe));width:100%;max-width:640px;color:var(--dsw-alias-label-primary);box-sizing:border-box;padding:4px 0 32px;font-family:inherit}.IIfOLG_header{margin-bottom:20px}.IIfOLG_eyebrow{letter-spacing:.08em;color:var(--dsw-alias-label-tertiary);font-size:11px;font-weight:600;line-height:16px}.IIfOLG_title{letter-spacing:-.01em;margin:4px 0 8px;font-size:20px;font-weight:600;line-height:28px}.IIfOLG_description{color:var(--dsw-alias-label-secondary);max-width:560px;margin:0;font-size:13px;line-height:1.6}.IIfOLG_card{background:var(--dsw-alias-bg-module-platform);border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg,12px);padding:16px}.IIfOLG_fieldset{border:0;min-inline-size:0;margin:0;padding:0}.IIfOLG_legend{color:var(--dsw-alias-label-primary);margin:0 0 10px;padding:0;font-size:13px;font-weight:500;line-height:20px}.IIfOLG_options{grid-template-columns:1fr;gap:8px;display:grid}.IIfOLG_option{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);cursor:pointer;background:0 0;align-items:center;gap:12px;min-width:0;padding:12px;transition:background-color .14s,border-color .14s;display:flex}.IIfOLG_radio{appearance:auto;accent-color:var(--effort-settings-accent);cursor:pointer;flex:none;width:16px;height:16px;margin:0}.IIfOLG_radio:focus-visible{outline:2px solid var(--effort-settings-accent);outline-offset:3px}.IIfOLG_option[data-selected]{border-color:var(--effort-settings-accent);background:color-mix(in srgb,var(--effort-settings-accent) 7%,transparent)}.IIfOLG_fieldset:disabled .IIfOLG_option{cursor:default;opacity:.58}.IIfOLG_fieldset:disabled .IIfOLG_radio{cursor:default}@media (hover:hover){.IIfOLG_option:hover{border-color:var(--dsw-alias-border-l3,var(--dsw-alias-border-l2));background:var(--dsw-alias-interactive-bg-hover)}.IIfOLG_fieldset:disabled .IIfOLG_option:hover{border-color:var(--dsw-alias-border-l2);background:0 0}.IIfOLG_option[data-selected]:hover{border-color:var(--effort-settings-accent);background:color-mix(in srgb,var(--effort-settings-accent) 7%,transparent)}}.IIfOLG_copy{flex-direction:column;gap:2px;min-width:0;display:flex}.IIfOLG_optionName{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500;line-height:20px}.IIfOLG_optionDetail{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:1.5}.IIfOLG_message{min-height:18px;color:var(--dsw-alias-label-tertiary);margin:10px 0 0;font-size:12px;line-height:18px}.IIfOLG_messageError{color:var(--dsw-alias-state-error-primary)}.IIfOLG_preview{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);isolation:isolate;border-radius:8px;flex:none;width:54px;height:28px;position:relative;overflow:hidden}.IIfOLG_preview:before,.IIfOLG_preview:after{content:\"\";display:block;position:absolute}.IIfOLG_previewFire{background:radial-gradient(circle at 38% 58%,#d477ff47,#0000 36%),linear-gradient(135deg,#1f1631,#140e20 55%,#2b1b31);border-color:#3f2859}.IIfOLG_previewFire:before{background:linear-gradient(90deg,#a855f729,#e879f94d,#fb923c52);border-radius:4px;height:10px;top:9px;left:4px;right:3px;box-shadow:0 0 8px #c084fc59}.IIfOLG_previewFire:after{background:linear-gradient(145deg,#f0e7ff,#bba8d6);border-radius:6px;width:19px;height:19px;top:4px;right:4px;box-shadow:0 1px 3px #0000004d}.IIfOLG_previewClaude{background:var(--dsw-alias-bg-layer-2)}.IIfOLG_previewClaude:before{background:color-mix(in srgb,var(--dsw-alias-label-primary) 11%,transparent);border-radius:5px;width:32px;height:12px;top:8px;left:4px}.IIfOLG_previewClaude:after{background:var(--dsw-alias-bg-layer-1);width:8px;height:16px;box-shadow:0 1px 2px color-mix(in srgb,var(--dsw-alias-label-primary) 22%,transparent),0 0 0 1px var(--dsw-alias-border-l2);border-radius:4px;top:6px;left:26px}.IIfOLG_previewRipple{--preview-ripple-accent:#b2644b;--preview-ripple-surface:#f6f3f1;--preview-ripple-border:#e9e9e9;border-color:color-mix(in srgb,var(--preview-ripple-accent) 36%,var(--preview-ripple-border));background:radial-gradient(circle at 68% 50%,var(--preview-ripple-accent) 0 1.5px,transparent 2px),radial-gradient(circle at 68% 50%,transparent 0 4px,color-mix(in srgb,var(--preview-ripple-accent) 68%,transparent) 4.5px 5.5px,transparent 6px),radial-gradient(circle at 68% 50%,transparent 0 8px,color-mix(in srgb,var(--preview-ripple-accent) 38%,transparent) 8.5px 9.5px,transparent 10px),linear-gradient(135deg,color-mix(in srgb,var(--preview-ripple-accent) 14%,var(--preview-ripple-surface)),var(--preview-ripple-surface))}.IIfOLG_previewRipple:before{background-image:radial-gradient(circle,color-mix(in srgb,var(--preview-ripple-accent) 58%,#161616) 0 1px,transparent 1.4px);opacity:.88;background-position:1px 1px;background-size:5px 5px;width:13px;height:14px;top:7px;left:5px}.IIfOLG_previewRipple:after{border:1px solid color-mix(in srgb,var(--preview-ripple-accent) 66%,transparent);width:13px;height:13px;box-shadow:0 0 7px color-mix(in srgb,var(--preview-ripple-accent) 44%,transparent),inset 0 0 5px color-mix(in srgb,var(--preview-ripple-accent) 22%,transparent);border-radius:50%;top:50%;left:68%;transform:translate(-50%,-50%)}body[data-ds-dark-theme] .IIfOLG_previewRipple{--preview-ripple-accent:#e29075;--preview-ripple-surface:#232323;--preview-ripple-border:#ffffff17}.IIfOLG_previewCodex{background:linear-gradient(90deg,#3a4ebd,#844fcc 52%,#5134ad);border-color:#0000;border-radius:9px}.IIfOLG_previewCodex:before{opacity:.72;background-image:radial-gradient(circle,#fff9 0 1px,#0000 1.3px);background-position:2px 1px;background-size:8px 7px;inset:6px 7px 6px 8px}.IIfOLG_previewCodex:after{background:#fff;width:14px;height:14px;top:50%;left:38px;transform:translate(-50%,-50%);box-shadow:0 1px 3px #0005;border-radius:50%!important}.IIfOLG_previewNative{background:var(--dsw-alias-bg-layer-2)}.IIfOLG_previewNative:before{background:var(--dsw-alias-label-secondary);height:2px;box-shadow:0 5px 0 var(--dsw-alias-border-l3,var(--dsw-alias-label-tertiary)),0 10px 0 var(--dsw-alias-border-l3,var(--dsw-alias-label-tertiary));border-radius:1px;top:6px;left:8px;right:8px}.IIfOLG_previewAurora{background:linear-gradient(135deg,#f8fbff,#eef2ff 52%,#effbff);border-color:#c5cff6;box-shadow:inset 0 1px #fff}.IIfOLG_previewAurora:before{background:linear-gradient(90deg,#38bdf8,#6366f1 52%,#a855f7);border-radius:999px;height:6px;top:11px;left:5px;right:5px;box-shadow:0 0 7px #818cf8aa}.IIfOLG_previewAurora:after{background:radial-gradient(circle at 35% 30%,#fff,#e0e7ff 45%,#818cf8);border-radius:50%;width:14px;height:14px;top:7px;left:36px;box-shadow:0 1px 3px #4338ca45,0 0 7px #818cf8aa}.IIfOLG_previewPixel{background-color:#e8edf5;background-image:linear-gradient(#47556915 1px,#0000 1px),linear-gradient(90deg,#47556915 1px,#0000 1px);background-size:5px 5px;border-color:#b6c3d7;border-radius:7px}.IIfOLG_previewPixel:before{background:repeating-linear-gradient(90deg,#1d4ed8 0 4px,#60a5fa 4px 6px);border-radius:1px;height:6px;top:11px;left:5px;right:5px;box-shadow:1px 1px #1e40af38}.IIfOLG_previewPixel:after{background:linear-gradient(135deg,#fff,#93c5fd);border-radius:3px;width:14px;height:14px;top:7px;left:36px;box-shadow:2px 2px #0f172ab8,0 0 0 1px #2563eb52}.IIfOLG_previewCoral{background:linear-gradient(135deg,#fffaf7,#fff3ec 52%,#fcebe4);border-color:#efc4b4}.IIfOLG_previewCoral:before{background:linear-gradient(90deg,#ffb48f,#ff8f6b 52%,#e35d44);border-radius:999px;height:6px;top:11px;left:5px;right:5px;box-shadow:0 0 7px #ef6f504d}.IIfOLG_previewCoral:after{background:radial-gradient(circle at 38% 34%,#fffaf4 0%,#ffe0cf 42%,#f39a79 68%,#0000 69.5%),repeating-conic-gradient(#a84a36 0deg 14deg,#0000 14deg 45deg),radial-gradient(circle at 38% 34%,#ffd9c6,#f59d7b 48%,#c6543b);border-radius:50%;width:16px;height:16px;top:6px;left:36px;box-shadow:0 1px 3px #78350f38,0 0 0 1px #c4553b38,0 0 6px #ef6f504d}.IIfOLG_previewInset{border-color:var(--dsw-alias-border-l2);background:linear-gradient(160deg,var(--dsw-alias-bg-layer-2),var(--dsw-alias-bg-layer-1));box-shadow:inset 0 1px #fff3,inset 0 -2px 4px #0002,0 1px 2px #0002}.IIfOLG_previewInset:before{background:var(--dsw-alias-bg-layer-1);border-radius:5px;height:8px;top:10px;left:5px;right:5px;box-shadow:inset 0 2px 4px #0005,inset 0 1px 1px #0003,0 1px #fff3}.IIfOLG_previewInset:after{background:linear-gradient(145deg,var(--dsw-alias-bg-layer-1),var(--dsw-alias-bg-layer-2));width:15px;height:15px;box-shadow:inset 0 2px 1px #fff5,inset 0 -2px 3px #0004,0 2px 3px #0005,0 0 0 1px var(--dsw-alias-border-l2);border-radius:5px;top:6px;left:35px}.IIfOLG_previewOrbit{background:radial-gradient(circle at 68%,#e0e7ff 0 2px,#0000 2.5px),linear-gradient(135deg,#0f172a,#18183a 55%,#11122b);border-color:#656ddba8}.IIfOLG_previewOrbit:before{border:1px solid #a5b4fc75;border-radius:50%;height:10px;top:9px;left:6px;right:6px;transform:rotate(-12deg);box-shadow:0 0 6px #6366f180,inset 0 0 4px #38bdf829}.IIfOLG_previewOrbit:after{background:radial-gradient(circle at 35% 30%,#fff,#bae6fd 30%,#818cf8 64%,#4f46e5);border-radius:50%;width:14px;height:14px;top:7px;left:36px;box-shadow:0 0 6px #818cf8,0 0 11px #38bdf899}.IIfOLG_previewGlass{background:linear-gradient(135deg,#ffffffa3,#bfdbfe80 48%,#f5d0fe7d);border-color:#fff9;box-shadow:inset 0 1px #fff,0 1px 4px #47556926,0 0 7px #8b5cf626}.IIfOLG_previewGlass:before{background:linear-gradient(90deg,#60a5fa,#8b5cf6 52%,#f0abfc);border-radius:999px;height:10px;top:9px;left:5px;right:5px;box-shadow:0 0 7px #8b5cf673,inset 0 1px #ffffff8c}.IIfOLG_previewGlass:after{background:radial-gradient(circle at 34% 26%,#fff 0%,#ffffffad 30%,#cbd5e180 64%,#94a3b894 100%);border:1px solid #ffffffd9;border-radius:50%;width:14px;height:14px;top:7px;left:36px;box-shadow:0 1px 3px #1e293b47,0 0 7px #8b5cf659,inset 0 1px 2px #fff}.IIfOLG_previewVinyl{background:linear-gradient(135deg,#fbf5eb,#ecdcc6);border-color:#d4b995;box-shadow:inset 0 1px #fff,0 1px 3px #81502122}.IIfOLG_previewVinyl:before{background:linear-gradient(90deg,#8a4a1e,#d89645 30%,#ffe2a1 54%,#d99a4b 76%,#b97431);border-radius:999px;height:10px;top:9px;left:4px;right:4px;box-shadow:inset 0 1px #fff6d688,0 0 6px #f59e0b44}.IIfOLG_previewVinyl:after{background:radial-gradient(circle,#ffe6a3 0 12%,#b26528 13% 19%,#432616 20% 25%,#0000 26%),repeating-radial-gradient(circle,#ffffff29 0 .5px,#0000 .8px 1.9px),conic-gradient(from 205deg,#111318,#363740 25%,#141318 48%,#42362d 67%,#0e1015 86%,#111318);border-radius:50%;width:15px;height:15px;top:6px;left:35px;box-shadow:0 1px 3px #30190b80,0 0 0 1px #d39a56aa,0 0 5px #f59e0b66}.IIfOLG_previewInk{background:radial-gradient(circle at 20% 30%,#75604620 0 1px,#0000 1.3px) 0 0/7px 7px,radial-gradient(circle at 80% 70%,#75604614 0 1px,#0000 1.3px) 0 0/9px 9px,linear-gradient(135deg,#fbf5e8,#f0e2cb);border-color:#d5c2a5;box-shadow:inset 0 1px #fff9}.IIfOLG_previewInk:before{background:linear-gradient(90deg,#89847824,#555b61 20%,#252b33 54%,#0e1218);border-radius:999px;height:8px;top:10px;left:4px;right:4px;box-shadow:inset 0 1px #ffffff29,0 1px 1px #4a35202e}.IIfOLG_previewInk:after{background:radial-gradient(circle at 30% 31%,#ffe9c9 0 1px,#0000 1.3px),radial-gradient(circle at 70% 31%,#ffe9c9 0 1px,#0000 1.3px),radial-gradient(circle,#ffe9c9 0 1px,#0000 1.3px),radial-gradient(circle at 30% 69%,#ffe9c9 0 1px,#0000 1.3px),radial-gradient(circle at 70% 69%,#ffe9c9 0 1px,#0000 1.3px),linear-gradient(135deg,#f47a5d,#cb4435 48%,#93231d);border-radius:4px;width:15px;height:15px;top:6px;left:35px;box-shadow:0 1px 3px #701a1b59,inset 0 0 0 1px #ffe5c24d}.IIfOLG_previewTide{background:radial-gradient(at 10% 0,#7dd3fc38,#0000 45%),linear-gradient(135deg,#f3fdfb,#e2f7f4 55%,#ddf5fb);border-color:#a7dad7;box-shadow:inset 0 1px #fff,0 0 6px #22d3ee24}.IIfOLG_previewTide:before{background:radial-gradient(at 50% 140%,#0000 52%,#ffffff70 55% 61%,#0000 64%) 0 0/10px 100% repeat-x,linear-gradient(90deg,#0d9488,#22d3c5 42%,#67e8f9 72%,#d5fff7);border-radius:999px;height:10px;top:9px;left:4px;right:4px;box-shadow:inset 0 1px #ffffffa6,0 0 6px #22d3ee66}.IIfOLG_previewTide:after{background:radial-gradient(circle at 34% 28%,#fff 0%,#d5fff8 24%,#7deeea 55%,#10a7b8);border:1px solid #ffffffd9;border-radius:56% 44% 52% 48%/60% 56% 44% 40%;width:15px;height:15px;top:6px;left:35px;box-shadow:0 1px 3px #08586966,0 0 6px #22d3ee80,inset 0 1px 2px #fff}.IIfOLG_previewOrigami{background:linear-gradient(128deg,#fff 0 27%,#0000 27.3% 100%),linear-gradient(232deg,#e0e7ff8c 0 34%,#0000 34.3% 100%),linear-gradient(145deg,#fbfaff,#eef1ff 55%,#f1fbff);border-color:#cbccf1;box-shadow:inset 0 1px #fff,0 2px 3px #4f46e51c}.IIfOLG_previewOrigami:before{background:repeating-linear-gradient(115deg,#0000 0 7px,#ffffff59 7px 8px,#0000 8px 15px,#2b2f6624 15px 16px),linear-gradient(118deg,#38bdf8,#60a5fa 16%,#818cf8 34%,#c084fc 58%,#f0abfc 78%,#fda4af);border-radius:3px;height:9px;top:9px;left:4px;right:4px;box-shadow:0 1px #ffffff80,0 1px 3px #6366f140}.IIfOLG_previewOrigami:after{background:radial-gradient(circle at 28% 22%,#ffffffeb,transparent 43%),conic-gradient(from 130deg at 50% 50%,#fff 0 18%,#bfdbfe 18% 40%,#c7d2fe 40% 58%,#f5d0fe 58% 78%,#e0e7ff 78% 100%);border:1px solid #fffffff0;border-radius:3px 9px;width:15px;height:15px;top:6px;left:35px;box-shadow:0 1px #4338ca59,0 2px 3px #4338ca3d,0 0 0 1px #818cf84d}@media (width<=420px){.IIfOLG_option{gap:10px;padding:10px}.IIfOLG_preview{width:46px;height:26px}.IIfOLG_previewClaude:before{width:25px}.IIfOLG_previewClaude:after{left:19px}.IIfOLG_previewCodex:after{left:32px}.IIfOLG_previewAurora:after,.IIfOLG_previewPixel:after,.IIfOLG_previewCoral:after,.IIfOLG_previewOrbit:after,.IIfOLG_previewGlass:after,.IIfOLG_previewVinyl:after,.IIfOLG_previewInk:after,.IIfOLG_previewTide:after,.IIfOLG_previewOrigami:after{left:30px}.IIfOLG_previewInset:after{left:29px}}@media (prefers-reduced-motion:reduce){.IIfOLG_option{transition:none}}";
		const tagId = "@txc2768651338/dsh-effort-slider/settings.module.css";
		if (typeof document !== "undefined") {
			let tag = document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]");
			if (tag === null) {
				tag = document.createElement("style");
				tag.dataset.plugin = "@txc2768651338/dsh-effort-slider";
				tag.dataset.pluginCss = tagId;
				document.head.appendChild(tag);
			}
			if (tag.textContent !== css) tag.textContent = css;
		}
		var settings_module_css_default = {
			"card": "IIfOLG_card",
			"copy": "IIfOLG_copy",
			"description": "IIfOLG_description",
			"eyebrow": "IIfOLG_eyebrow",
			"fieldset": "IIfOLG_fieldset",
			"header": "IIfOLG_header",
			"legend": "IIfOLG_legend",
			"message": "IIfOLG_message",
			"messageError": "IIfOLG_messageError",
			"option": "IIfOLG_option",
			"optionDetail": "IIfOLG_optionDetail",
			"optionName": "IIfOLG_optionName",
			"options": "IIfOLG_options",
			"page": "IIfOLG_page",
			"preview": "IIfOLG_preview",
			"previewAurora": "IIfOLG_previewAurora",
			"previewClaude": "IIfOLG_previewClaude",
			"previewCodex": "IIfOLG_previewCodex",
			"previewCoral": "IIfOLG_previewCoral",
			"previewFire": "IIfOLG_previewFire",
			"previewGlass": "IIfOLG_previewGlass",
			"previewInk": "IIfOLG_previewInk",
			"previewInset": "IIfOLG_previewInset",
			"previewNative": "IIfOLG_previewNative",
			"previewOrbit": "IIfOLG_previewOrbit",
			"previewOrigami": "IIfOLG_previewOrigami",
			"previewPixel": "IIfOLG_previewPixel",
			"previewRipple": "IIfOLG_previewRipple",
			"previewTide": "IIfOLG_previewTide",
			"previewVinyl": "IIfOLG_previewVinyl",
			"radio": "IIfOLG_radio",
			"title": "IIfOLG_title"
		};
		//#endregion
		//#region src/client/settings/EffortStyleSettings.tsx
		/**
		* DSH 设置界面的 Effort 滑块样式页。
		*
		* Host 的 Config 已经会同步并持久化 sliderStyle；这里补齐用户真正能看见、
		* 能操作、能用键盘选择的入口。写入走 DSH 自带的 configForms：保存后由宿主
		* 校验、落盘并通知 Host/Client，不在浏览器里私造第二份设置。
		*/
		const STRINGS = {
			zh: {
				eyebrow: "EFFORT SLIDER",
				title: "滑块样式",
				description: "选择模型菜单里的「推理等级」打开后使用的样式。更改会立即生效，并保存在 DSH 的设置中。",
				legend: "选择推理等级控件的样式",
				loading: "正在读取设置…",
				unavailable: "暂时无法读取滑块设置。请确认插件仍处于当前配置中。",
				readOnly: "当前设置为只读，暂时无法保存更改。",
				saving: "正在保存…",
				saveFailed: "没有保存成功，请重试。"
			},
			en: {
				eyebrow: "EFFORT SLIDER",
				title: "Slider style",
				description: "Choose how the reasoning effort level opens from the model menu. Changes apply immediately and are saved in DSH settings.",
				legend: "Choose the reasoning effort control",
				loading: "Loading settings…",
				unavailable: "Slider settings are unavailable. Make sure the plugin is still active in this profile.",
				readOnly: "These settings are currently read-only.",
				saving: "Saving…",
				saveFailed: "Could not save that change. Try again."
			}
		};
		const isZhUi = () => {
			const lang = (document.documentElement?.lang || navigator.language || "").trim();
			return /^zh([_-]|$)/i.test(lang);
		};
		const OPTIONS = [
			{
				id: "fire",
				preview: settings_module_css_default.previewFire,
				zhName: "火焰滑块",
				enName: "Fire slider",
				zhDetail: "原版样式 · 紫色辉光、WebGL 火焰与无级拖动",
				enDetail: "Original look · purple glow, WebGL fire and continuous drag"
			},
			{
				id: "claude",
				preview: settings_module_css_default.previewClaude,
				zhName: "矩阵滑块",
				enName: "Matrix slider",
				zhDetail: "点阵刻度 · 简洁轨道、填充与胶囊形滑块",
				enDetail: "Luminous matrix · quiet track, fill and pill-shaped knob"
			},
			{
				id: "native",
				preview: settings_module_css_default.previewNative,
				zhName: "DSH 原生",
				enName: "DSH native",
				zhDetail: "不接管菜单 · 使用 DSH 自带的推理等级选项",
				enDetail: "No menu takeover · DSH’s own reasoning effort choices"
			},
			{
				id: "ripple",
				preview: settings_module_css_default.previewRipple,
				zhName: "涟漪矩阵",
				enName: "Ripple matrix",
				zhDetail: "确认新档时释放分级涟漪 · 光环、火花与扫光逐级增强，最高档展开能量矩阵",
				enDetail: "Tiered ripple on confirming a new level · halos, sparks and sweeps grow stronger up to an apex energy matrix"
			},
			{
				id: "codex",
				preview: settings_module_css_default.previewCodex,
				zhName: "Codex 流光",
				enName: "Codex glow",
				zhDetail: "蓝紫渐变轨道 · 白色圆钮、星点流动与最高档绽光",
				enDetail: "Blue–purple gradient track · white round knob, drifting stars and a max-level glow"
			},
			{
				id: "aurora",
				preview: settings_module_css_default.previewAurora,
				zhName: "极光流线",
				enName: "Aurora flow",
				zhDetail: "青蓝到靛紫的极光轨道 · 柔光填充与最高档短促扫光",
				enDetail: "Cyan-to-violet aurora rail · luminous fill with a short apex sweep"
			},
			{
				id: "pixel",
				preview: settings_module_css_default.previewPixel,
				zhName: "像素刻度",
				enName: "Pixel scale",
				zhDetail: "像素网格 · 分段填充、方形旋钮与随档位加速的扫描线",
				enDetail: "Pixel grid · stepped fill, square knob and a scanline that speeds up with effort"
			},
			{
				id: "coral",
				preview: settings_module_css_default.previewCoral,
				zhName: "珊瑚暖光",
				enName: "Coral warmth",
				zhDetail: "带刻度的珊瑚圆钮 · 暖色渐变轨道与切档扩散波纹",
				enDetail: "Ticked coral knob · warm gradient rail with a ripple when a tier is committed"
			},
			{
				id: "inset",
				preview: settings_module_css_default.previewInset,
				zhName: "嵌入凹槽",
				enName: "Inset groove",
				zhDetail: "内嵌凹槽 · 凸起按键、按压反馈与亮暗主题适配",
				enDetail: "Recessed groove · convex key with pressed feedback for light and dark themes"
			},
			{
				id: "orbit",
				preview: settings_module_css_default.previewOrbit,
				zhName: "轨道环",
				enName: "Orbit ring",
				zhDetail: "蓝紫轨道节点 · 随旋钮移动的光环与最高档双环",
				enDetail: "Blue-violet node · orbit ring follows the knob, with a second orbit at max"
			},
			{
				id: "glass",
				preview: settings_module_css_default.previewGlass,
				zhName: "玻璃透镜",
				enName: "Glass lens",
				zhDetail: "磨砂玻璃胶囊 · 蓝紫粉渐变光轨与折射高光",
				enDetail: "Frosted capsule · blue-violet-pink light rail with glass highlights"
			},
			{
				id: "vinyl",
				preview: settings_module_css_default.previewVinyl,
				zhName: "黑胶唱片",
				enName: "Vinyl record",
				zhDetail: "琥珀金沟槽与暖色封套 · 随档位加快扫光的黑胶旋钮",
				enDetail: "Brushed amber grooves on a warm sleeve · a miniature vinyl knob with faster glints at higher levels"
			},
			{
				id: "ink",
				preview: settings_module_css_default.previewInk,
				zhName: "水墨朱印",
				enName: "Ink seal",
				zhDetail: "宣纸纹理 · 墨迹渐变轨道、朱砂印章方钮与柔和呼吸的墨晕",
				enDetail: "Xuan-paper grain · ink-wash rail, carved cinnabar seal knob and a softly breathing ink halo"
			},
			{
				id: "tide",
				preview: settings_module_css_default.previewTide,
				zhName: "潮汐波光",
				enName: "Ocean tide",
				zhDetail: "深海青碧轨道 · 流动浪花高光、海玻璃卵石与随旋钮上浮的气泡",
				enDetail: "Deep-sea teal rail · flowing foam highlights, a sea-glass pebble and bubbles rising around the knob"
			},
			{
				id: "origami",
				preview: settings_module_css_default.previewOrigami,
				zhName: "折纸棱光",
				enName: "Origami facets",
				zhDetail: "和纸折面 · 彩纸渐变轨道、风筝形切面旋钮与最高档棱光",
				enDetail: "Layered paper planes · faceted ribbon rail, gem-cut kite knob and an iridescent apex sweep"
			}
		];
		/**
		* Render the Effort slider appearance form in DSH Settings and on the plugin page.
		* @param props.form - shared ConfigForm for this plugin's Host entry.
		*/
		function EffortSettingsPage({ form }) {
			const t = STRINGS[isZhUi() ? "zh" : "en"];
			const uid = (0, react.useId)();
			const descriptionId = `${uid}-description`;
			const messageId = `${uid}-message`;
			const groupName = `${uid}-style`;
			const subscribe = (0, react.useCallback)((listener) => form.subscribe(listener), [form]);
			const getSnapshot = (0, react.useCallback)(() => form.getSnapshot(), [form]);
			const snapshot = (0, react.useSyncExternalStore)(subscribe, getSnapshot, getSnapshot);
			const [pendingStyle, setPendingStyle] = (0, react.useState)(null);
			const [saveFailed, setSaveFailed] = (0, react.useState)(false);
			const alive = (0, react.useRef)(true);
			(0, react.useEffect)(() => () => {
				alive.current = false;
			}, []);
			const ready = snapshot.status === "ready";
			const writable = ready && snapshot.writable === true;
			const record = typeof snapshot.value === "object" && snapshot.value !== null ? snapshot.value : void 0;
			const currentStyle = ready ? normalizeSliderStyle(record?.sliderStyle) : void 0;
			const busy = pendingStyle !== null;
			const disabled = !writable || busy;
			const selectedStyle = pendingStyle ?? currentStyle;
			let message = "";
			if (snapshot.status === "loading") message = t.loading;
			else if (snapshot.status === "unavailable") message = t.unavailable;
			else if (!writable) message = t.readOnly;
			else if (busy) message = t.saving;
			else if (saveFailed) message = t.saveFailed;
			const choose = async (style) => {
				if (disabled || style === currentStyle) return;
				setPendingStyle(style);
				setSaveFailed(false);
				try {
					const accepted = await form.set("sliderStyle", style);
					if (alive.current && !accepted) setSaveFailed(true);
				} catch (error) {
					console.warn("[effort-slider] slider style save failed:", error);
					if (alive.current) setSaveFailed(true);
				} finally {
					if (alive.current) setPendingStyle(null);
				}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: settings_module_css_default.page,
				"data-effort-settings": "true",
				"data-current-style": currentStyle ?? "",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
					className: settings_module_css_default.header,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: settings_module_css_default.eyebrow,
							children: t.eyebrow
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
							className: settings_module_css_default.title,
							children: t.title
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							id: descriptionId,
							className: settings_module_css_default.description,
							children: t.description
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: settings_module_css_default.card,
					"aria-busy": busy || snapshot.status === "loading",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("fieldset", {
						className: settings_module_css_default.fieldset,
						disabled,
						"aria-describedby": descriptionId,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("legend", {
							className: settings_module_css_default.legend,
							children: t.legend
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: settings_module_css_default.options,
							children: OPTIONS.map((option) => {
								const selected = selectedStyle === option.id;
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
									className: settings_module_css_default.option,
									"data-effort-style-option": option.id,
									"data-selected": selected || void 0,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "radio",
											className: settings_module_css_default.radio,
											name: groupName,
											value: option.id,
											checked: selected,
											onChange: () => {
												choose(option.id);
											}
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: `${settings_module_css_default.preview} ${option.preview}`,
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: settings_module_css_default.copy,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: settings_module_css_default.optionName,
												children: t === STRINGS.zh ? option.zhName : option.enName
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: settings_module_css_default.optionDetail,
												children: t === STRINGS.zh ? option.zhDetail : option.enDetail
											})]
										})
									]
								}, option.id);
							})
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						id: messageId,
						className: `${settings_module_css_default.message}${saveFailed ? ` ${settings_module_css_default.messageError}` : ""}`,
						role: saveFailed ? "alert" : "status",
						"aria-live": saveFailed ? "assertive" : "polite",
						children: message
					})]
				})]
			});
		}
		//#endregion
		//#region src/client/index.ts
		const SETTINGS_NAMESPACE = "ui-effort-slider";
		const SETTINGS_MODULE = "@txc2768651338/dsh-effort-slider";
		function settingsLabel() {
			const lang = (document.documentElement?.lang || navigator.language || "").trim();
			return /^zh([_-]|$)/i.test(lang) ? "滑块样式" : "Effort slider";
		}
		/**
		* 在 DSH Settings 的「常规」侧栏注册可见的样式页。
		* 动态 inject 让底层旧版 DSH 仍可使用基础面板：只有 settings/configForms
		* 两项服务都可用时，才用标准 Slot + ConfigForm 接入；Host 负责校验与持久化。
		*/
		function registerStyleSettings(ctx) {
			const host = ctx;
			if (typeof host.inject !== "function") return;
			host.inject(["slots", "configForms"], (scope) => {
				const slots = scope.get("slots");
				const configForms = scope.get("configForms");
				if (typeof slots?.inject !== "function" || typeof slots.register !== "function" || typeof configForms?.get !== "function" || typeof configForms.whileServed !== "function") {
					console.warn("[effort-slider] settings services unavailable — style settings page disabled");
					return;
				}
				const readySlots = slots;
				const readyForms = configForms;
				scope.effect(() => readyForms.whileServed([SETTINGS_NAMESPACE], (served) => {
					if (!served.has(SETTINGS_NAMESPACE)) return () => {};
					const form = readyForms.get(SETTINGS_NAMESPACE);
					return readySlots.inject("settings.section", () => readySlots.register({
						name: "settings.section",
						id: "effort-slider",
						order: 40,
						module: SETTINGS_MODULE,
						label: settingsLabel,
						inject: () => ({ form })
					}, EffortSettingsPage));
				}), "ui-effort-slider: style settings page");
			});
		}
		/** 需要的客户端服务：sessions（当前会话）与 modelDirectories（每会话共享模型目录）。 */
		const inject = ["sessions", "modelDirectories"];
		/**
		* 最近一次面板设置的档位（面板关闭后仍用于给菜单行着色）。
		* 用对象属性而非模块级 let：某些 bundler 会把「let x = null」+「if (x !== null)」
		* 误判为恒假分支并整体删除；对象属性写入无法静态折叠，不会被误删。
		*/
		const uiState = {
			lastEffortId: null,
			sliderStyle: DEFAULT_SLIDER_STYLE
		};
		const paintedValues = /* @__PURE__ */ new Map();
		function clearEffortTone(value) {
			const old = paintedValues.get(value);
			if (old === void 0) return;
			if (value.style.color === old.paintedColor) value.style.color = old.color;
			if (value.style.textShadow === old.paintedShadow) value.style.textShadow = old.shadow;
			paintedValues.delete(value);
		}
		function setEffortTone(value, tone) {
			const old = paintedValues.get(value) ?? {
				color: value.style.color,
				shadow: value.style.textShadow,
				paintedColor: "",
				paintedShadow: ""
			};
			const compact = isCompactSliderStyle(uiState.sliderStyle);
			value.style.color = compact ? "var(--dsw-alias-label-primary)" : tone.color;
			value.style.textShadow = compact ? "none" : tone.glow ?? "none";
			old.paintedColor = value.style.color;
			old.paintedShadow = value.style.textShadow;
			paintedValues.set(value, old);
		}
		function clearEffortTones() {
			for (const value of paintedValues.keys()) clearEffortTone(value);
		}
		/** 任意一次扫描命中过 Effort 入口（菜单行或触发按钮）。 */
		let effortUiDetected = false;
		/** 「从未识别到入口却发生菜单行点击」的一次性诊断 warn 只发一次。 */
		let unrecognizedMenuWarned = false;
		/**
		* 官方 Effort 入口识别文案（中/英两套语言包）。DSH 新增界面语言或官方改措辞时
		* 在这两张表里追加即可；识别失败不再静默——见 onDocClick 的一次性诊断 warn。
		*/
		const EFFORT_LABELS = ["推理等级", "Effort"];
		const EFFORT_LABEL_TEXTS = new Set(EFFORT_LABELS);
		/** 触发按钮（模型座位）aria-label 里的 Effort 片段（includes 匹配）。 */
		const EFFORT_TRIGGER_ARIA = ["推理等级", "reasoning effort"];
		/** 菜单行按前缀匹配（label 在行文本开头）。 */
		const matchesEffortRowText = (text) => EFFORT_LABELS.some((label) => text.startsWith(label));
		/** 触发按钮 aria-label 按片段匹配。 */
		const matchesEffortTriggerAria = (aria) => EFFORT_TRIGGER_ARIA.some((fragment) => aria.includes(fragment));
		/**
		* 官方菜单行的档位值 span：行内除了 label 与 chevron svg 外，
		* 剩下的文本 span 就是当前档位值（label 的相邻 span 优先）。
		*/
		function effortValueSpan(row) {
			const spans = Array.from(row.querySelectorAll("span"));
			const labelIndex = spans.findIndex((span) => EFFORT_LABEL_TEXTS.has((span.textContent ?? "").trim()));
			if (labelIndex >= 0) {
				const next = spans[labelIndex + 1];
				if (next !== void 0 && !EFFORT_LABEL_TEXTS.has((next.textContent ?? "").trim())) return next;
			}
			for (const span of spans) {
				const text = (span.textContent ?? "").trim();
				if (text.length > 0 && !EFFORT_LABEL_TEXTS.has(text)) return span;
			}
			return null;
		}
		/** 给菜单行档位值着色（inline style，官方样式不会覆盖）。 */
		function paintEffortRow(row, effortId) {
			const value = effortValueSpan(row);
			if (value === null) return;
			setEffortTone(value, effortColorFor(effortId));
		}
		/**
		* 面板上报的 lastEffortId 与行内档位文本是否仍然一致。面板用过的档位可能已被
		* 用户从官方入口（/model 弹层）改掉——行内文本才是用户眼前的现实，颜色必须
		* 跟着文本走，否则「行上写着 Low、颜色还停在 High 的紫」两个信号打架。
		*/
		function lastEffortMatchesText(valueText) {
			const last = uiState.lastEffortId;
			if (last === null || valueText.length === 0) return false;
			const textId = effortIdFromLabel(valueText);
			if (textId !== null) return textId === canonicalEffortId(last);
			return last.toLowerCase() === valueText.trim().toLowerCase();
		}
		/**
		* 全量扫描文档里的「推理等级」菜单行并涂色。
		* 不依赖任何单节点引用或 mutation 粒度：官方重开菜单（整树原子挂载）、
		* 复用节点改文本、字符数据原地更新，都会在下一次扫描时被覆盖。
		* 着色依据：行内文本与 lastEffortId 一致时按 lastEffortId；不一致回退文本反推；
		* 文本也认不出（自定义命名）时清除 inline 色、回退官方原色——宁可失去着色，
		* 也不沿用可能过期的颜色。
		*/
		function paintAllEffortRows() {
			for (const value of paintedValues.keys()) if (!value.isConnected) clearEffortTone(value);
			if (uiState.sliderStyle === "native") return;
			for (const row of Array.from(document.querySelectorAll("button[role=\"menuitem\"]"))) {
				const text = (row.textContent ?? "").trim();
				if (!matchesEffortRowText(text)) continue;
				effortUiDetected = true;
				const value = effortValueSpan(row);
				const valueText = (value?.textContent ?? "").trim();
				if (uiState.lastEffortId !== null && lastEffortMatchesText(valueText)) paintEffortRow(row, uiState.lastEffortId);
				else if (value !== null) {
					const inferred = effortColorFromLabel(valueText);
					if (inferred !== null) setEffortTone(value, inferred);
					else clearEffortTone(value);
				}
			}
			paintTriggerEffort();
		}
		/**
		* 模型菜单的入口触发按钮（输入框上方的模型座位，aria-haspopup="menu"）：
		* 0.2/0.3 结构为 [模型名, 档位名] 两个直接子 span；0.4 起在模型名槽前增加
		* 图标 span、模型名改为嵌套 span 的槽位，直接子 span 变成 [图标, 模型名槽, 档位名]。
		* 两种结构里档位名都是最后一个有文本的直接子 span；只有模型名一个非空 span
		* （例如模型不提供推理档位）时不涂色，避免把模型名当档位名。
		* 这里给档位名涂上与菜单行一致的颜色（菜单关闭后触发按钮常驻可见）。
		*/
		function effortTriggerValueSpan(trigger) {
			const spans = Array.from(trigger.children).filter((child) => child.tagName === "SPAN").filter((span) => (span.textContent ?? "").trim().length > 0);
			return spans.length >= 2 ? spans[spans.length - 1] ?? null : null;
		}
		function paintTriggerEffort() {
			for (const trigger of Array.from(document.querySelectorAll("button[aria-haspopup=\"menu\"]"))) {
				const aria = trigger.getAttribute("aria-label") ?? "";
				if (!matchesEffortTriggerAria(aria)) continue;
				effortUiDetected = true;
				const value = effortTriggerValueSpan(trigger);
				if (value === null) continue;
				const valueText = (value.textContent ?? "").trim();
				if (uiState.lastEffortId !== null && lastEffortMatchesText(valueText)) {
					setEffortTone(value, effortColorFor(uiState.lastEffortId));
					continue;
				}
				const inferred = effortColorFromLabel(valueText);
				if (inferred !== null) setEffortTone(value, inferred);
				else clearEffortTone(value);
			}
		}
		/**
		* 应用 Effort 滑块：挂载固定锚点容器 + 捕获阶段拦截模型菜单「推理等级」行。
		* @param ctx - 宿主上下文（effect 生命周期负责回收）。
		*/
		function apply(ctx, config) {
			const body = document.body;
			const styleRef = config?.sliderStyle;
			const readStyle = () => normalizeSliderStyle(typeof styleRef === "object" && styleRef !== null ? styleRef.get() : styleRef);
			uiState.sliderStyle = readStyle();
			effortUiDetected = false;
			unrecognizedMenuWarned = false;
			registerStyleSettings(ctx);
			const sessions = ctx.get("sessions");
			const directories = ctx.get("modelDirectories");
			if (sessions === void 0 || directories === void 0) {
				console.warn("[effort-slider] sessions/modelDirectories service unavailable — panel disabled");
				return;
			}
			const host = document.createElement("div");
			host.dataset.effortSliderHost = "";
			host.dataset.sliderStyle = uiState.sliderStyle;
			host.style.cssText = "position: fixed; z-index: 10000; top: 0; left: 0; width: 0; height: 0; pointer-events: none;";
			body.appendChild(host);
			for (const type of [
				"pointerdown",
				"pointerup",
				"mousedown",
				"mouseup",
				"click"
			]) host.addEventListener(type, (event) => event.stopPropagation(), false);
			let root = null;
			let anchorRef = null;
			let panelSession = null;
			let panelDirectory = null;
			let panelSizeObserver = null;
			let disposed = false;
			let paintQueued = false;
			let paintFrame = null;
			let paintFrameIsRaf = false;
			const schedulePaintAll = () => {
				if (disposed || paintQueued) return;
				paintQueued = true;
				const run = () => {
					paintFrame = null;
					paintQueued = false;
					if (disposed) return;
					paintAllEffortRows();
				};
				if (typeof requestAnimationFrame === "function") {
					paintFrameIsRaf = true;
					paintFrame = requestAnimationFrame(run);
				} else {
					paintFrameIsRaf = false;
					paintFrame = window.setTimeout(run, 16);
				}
			};
			const hidePanel = (restoreFocus = false) => {
				const focusTarget = restoreFocus ? anchorRef : null;
				anchorRef = null;
				panelSession = null;
				panelDirectory = null;
				panelSizeObserver?.disconnect();
				root?.unmount();
				root = null;
				if (focusTarget?.isConnected && typeof focusTarget.focus === "function") focusTarget.focus({ preventScroll: true });
				if (!disposed) schedulePaintAll();
			};
			/** 按锚点矩形把面板摆进视口（下方不够时弹到锚点上方）。 */
			const placePanelAt = (rect) => {
				const style = uiState.sliderStyle;
				const compact = isCompactSliderStyle(style);
				const preferredWidth = Math.min(style === "codex" ? 255 : compact ? 264 : 280, Math.max(0, window.innerWidth - 16));
				const renderedPanel = host.firstElementChild;
				const measuredWidth = renderedPanel instanceof HTMLElement ? renderedPanel.getBoundingClientRect().width : 0;
				const panelWidth = measuredWidth > 0 ? Math.min(measuredWidth, Math.max(0, window.innerWidth - 16)) : preferredWidth;
				const left = window.innerWidth <= 16 ? 0 : Math.max(8, Math.min(rect.right - panelWidth, window.innerWidth - panelWidth - 8));
				const spaceBelow = window.innerHeight - rect.bottom;
				const panelHeight = style === "codex" ? 110 : compact ? 88 : 150;
				const top = spaceBelow >= panelHeight + 16 ? rect.bottom + 8 : Math.max(8, rect.top - panelHeight - 8);
				host.style.left = `${left}px`;
				host.style.top = `${top}px`;
			};
			/**
			* scroll/resize 时的跟随重定位。锚点已卸载（官方菜单关闭即卸载行）或被隐藏
			* （getBoundingClientRect 全 0，如 display:none）时「重算」没有意义，
			* 唯一正确行为是直接关面板——这个检查也是跟随逻辑天然要求实现的部分。
			*/
			const repositionPanel = () => {
				const anchor = anchorRef;
				if (anchor === null || root === null) return;
				if (!anchor.isConnected) {
					hidePanel();
					return;
				}
				const rect = anchor.getBoundingClientRect();
				if (rect.top === 0 && rect.left === 0 && rect.width === 0 && rect.height === 0) {
					hidePanel();
					return;
				}
				placePanelAt(rect);
			};
			panelSizeObserver = typeof ResizeObserver === "function" ? new ResizeObserver(() => repositionPanel()) : null;
			const observePanelSize = () => {
				const afterLayout = () => {
					const panel = host.firstElementChild;
					if (panel instanceof HTMLElement) panelSizeObserver?.observe(panel);
					const anchor = anchorRef;
					if (anchor !== null && anchor.isConnected) {
						const rect = anchor.getBoundingClientRect();
						if (rect.width === 0 && rect.height === 0) return;
					}
					repositionPanel();
				};
				if (typeof requestAnimationFrame === "function") requestAnimationFrame(afterLayout);
				else afterLayout();
			};
			const renderPanel = () => {
				if (root === null || panelSession === null || panelDirectory === null || uiState.sliderStyle === "native") return;
				root.render((0, react.createElement)(EffortPanel, {
					sessionId: panelSession,
					directory: panelDirectory,
					sliderStyle: uiState.sliderStyle,
					onClose: () => hidePanel(true),
					onEffortChange
				}));
				observePanelSize();
			};
			const showPanel = (sessionId, anchor) => {
				let directory;
				try {
					directory = directories.directoryFor(sessionId);
				} catch (error) {
					console.warn("[effort-slider] model directory unavailable:", error);
					return false;
				}
				anchorRef = anchor;
				panelSession = sessionId;
				panelDirectory = directory;
				placePanelAt(anchor.getBoundingClientRect());
				if (root === null) root = (0, react_dom_client.createRoot)(host);
				renderPanel();
				return true;
			};
			/** 面板档位变化：记住当前档位，并给仍开着的菜单行即时涂色。 */
			const onEffortChange = (effortId) => {
				uiState.lastEffortId = effortId;
				paintAllEffortRows();
			};
			const stopStyleWatch = typeof styleRef === "object" && styleRef !== null ? styleRef.subscribe(() => {
				if (disposed) return;
				const next = readStyle();
				if (next === uiState.sliderStyle) return;
				clearEffortTones();
				uiState.sliderStyle = next;
				host.dataset.sliderStyle = next;
				if (next === "native") hidePanel();
				else {
					renderPanel();
					if (anchorRef !== null) placePanelAt(anchorRef.getBoundingClientRect());
				}
				paintAllEffortRows();
			}) : void 0;
			paintAllEffortRows();
			const paintObserver = typeof MutationObserver === "undefined" ? null : new MutationObserver(() => {
				if (anchorRef !== null && !anchorRef.isConnected) hidePanel();
				schedulePaintAll();
			});
			if (paintObserver !== null) paintObserver.observe(document.body, {
				childList: true,
				subtree: true,
				characterData: true
			});
			const onDocClick = (event) => {
				if (uiState.sliderStyle === "native") return;
				const target = event.target;
				if (target !== null && host.contains(target)) return;
				const row = target?.closest?.("button[role=\"menuitem\"]");
				if (row instanceof HTMLElement) {
					const text = (row.textContent ?? "").trim();
					if (matchesEffortRowText(text)) {
						if (row.matches(":disabled, [aria-disabled=\"true\"]")) return;
						if (root !== null && anchorRef === row) {
							event.preventDefault();
							event.stopPropagation();
							hidePanel();
							return;
						}
						paintAllEffortRows();
						const current = currentSessionId(sessions);
						if (current === void 0) {
							console.warn("[effort-slider] no session id");
							return;
						}
						if (showPanel(current, row)) {
							event.preventDefault();
							event.stopPropagation();
						}
						return;
					}
					if (!effortUiDetected && !unrecognizedMenuWarned) {
						unrecognizedMenuWarned = true;
						console.warn("[effort-slider] a menu item was clicked but the effort row/trigger has never been recognized — official wording or UI language may have changed and interception/coloring are inactive (known labels: 推理等级 / Effort)");
					}
				}
				hidePanel();
			};
			document.addEventListener("click", onDocClick, true);
			const onPanelMouseDown = (event) => event.stopPropagation();
			host.addEventListener("mousedown", onPanelMouseDown);
			const onFocusOut = (event) => {
				const fromPanel = event.target instanceof window.Node && host.contains(event.target);
				if (root !== null && !fromPanel && event.relatedTarget instanceof window.Node && host.contains(event.relatedTarget)) event.stopPropagation();
			};
			document.addEventListener("focusout", onFocusOut, true);
			const stopSessionWatch = sessions.list.subscribe?.(() => {
				if (panelSession !== null && currentSessionId(sessions) !== panelSession) hidePanel();
			});
			const onKeyDown = (event) => {
				if (event.key === "Escape" && root !== null) hidePanel(true);
			};
			document.addEventListener("keydown", onKeyDown, true);
			window.addEventListener("scroll", repositionPanel, true);
			window.addEventListener("resize", repositionPanel);
			ctx.effect(() => () => {
				disposed = true;
				if (paintFrame !== null) {
					if (paintFrameIsRaf && typeof cancelAnimationFrame === "function") cancelAnimationFrame(paintFrame);
					else window.clearTimeout(paintFrame);
					paintFrame = null;
				}
				paintQueued = false;
				document.removeEventListener("click", onDocClick, true);
				document.removeEventListener("focusout", onFocusOut, true);
				host.removeEventListener("mousedown", onPanelMouseDown);
				document.removeEventListener("keydown", onKeyDown, true);
				window.removeEventListener("scroll", repositionPanel, true);
				window.removeEventListener("resize", repositionPanel);
				paintObserver?.disconnect();
				stopSessionWatch?.();
				stopStyleWatch?.();
				panelSizeObserver?.disconnect();
				clearEffortTones();
				uiState.lastEffortId = null;
				hidePanel();
				host.remove();
			}, "ui-effort-slider: effort panel");
		}
		//#endregion
		exports.apply = apply;
		exports.effortColorFor = effortColorFor;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map