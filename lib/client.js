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
		const css$4 = ".jVj4Ka_panel{user-select:none;z-index:10;pointer-events:auto;width:min(var(--effort-panel-w,280px),calc(100vw - 16px));position:absolute;top:0;left:0}.jVj4Ka_glow{opacity:.6;filter:blur(8px);z-index:0;pointer-events:none;background:linear-gradient(135deg,#a855f74d,#3b82f626,#a855f733);border-radius:18px;position:absolute;inset:-3px}.jVj4Ka_inner{z-index:1;background:linear-gradient(160deg,#0e0a16 0%,#140e20 50%,#0c0818 100%);border:1px solid #a855f71f;border-radius:13px;padding:14px 16px 12px;position:relative;box-shadow:0 8px 32px #00000080,inset 0 1px #ffffff0a}.jVj4Ka_head{justify-content:space-between;align-items:center;margin-bottom:2px;display:flex}.jVj4Ka_headLeft{align-items:center;gap:7px;font-size:14px;font-weight:500;display:inline-flex;overflow:hidden}.jVj4Ka_labelText{color:#8880a0;letter-spacing:.03em;font-weight:600}.jVj4Ka_status{color:#aaa0c0;text-transform:uppercase;will-change:transform, opacity, filter;vertical-align:middle;font-family:Georgia,Palatino Linotype,serif;font-style:italic;font-weight:700;transition:color .4s cubic-bezier(.25,.46,.45,.94),text-shadow .4s cubic-bezier(.25,.46,.45,.94);display:inline-block}.jVj4Ka_statusGlow{color:#c084fc;text-shadow:0 0 14px #a855f7b3}.jVj4Ka_statusError{color:#f87171}.jVj4Ka_level0{color:#c882a0bf}.jVj4Ka_level1{color:#c8aa82bf}.jVj4Ka_level2{color:#82aac8bf}.jVj4Ka_level3{color:#c084fcf2;text-shadow:0 0 10px #a855f7b3}.jVj4Ka_level4{color:#d8b4fe;text-shadow:0 0 12px #a855f7}.jVj4Ka_close{color:#8880a0;cursor:pointer;background:#a855f714;border:1px solid #a855f72e;border-radius:7px;justify-content:center;align-items:center;width:24px;height:24px;font-size:13px;line-height:1;display:inline-flex}.jVj4Ka_close:hover{color:#e8e0f0;background:#a855f729;border-color:#a855f766}.jVj4Ka_headActions{align-items:center;gap:6px;display:inline-flex}.jVj4Ka_memoryChip{box-sizing:border-box;color:#d7c5f2;width:100%;max-width:100%;font:inherit;letter-spacing:.01em;white-space:nowrap;text-overflow:ellipsis;cursor:pointer;background:#a855f71f;border:1px solid #a855f73d;border-radius:6px;margin:4px 0 2px;padding:3px 8px;font-size:11px;font-weight:500;line-height:15px;transition:background-color .14s,border-color .14s,color .14s;display:block;overflow:hidden}.jVj4Ka_memoryChip:hover{color:#efe7fb;background:#a855f733;border-color:#a855f766}.jVj4Ka_memoryChip:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#a855f7);outline-offset:2px}.jVj4Ka_help{color:#8880a0;cursor:pointer;background:#a855f714;border:1px solid #a855f72e;border-radius:50%;justify-content:center;align-items:center;width:24px;height:24px;padding:0;font-size:12px;font-weight:700;line-height:1;display:inline-flex}.jVj4Ka_help:hover,.jVj4Ka_helpExpanded{color:#e8e0f0;background:#a855f729;border-color:#a855f766}.jVj4Ka_helpHint{color:#aaa0c0;letter-spacing:.01em;z-index:3;background:#0c0818;border:1px solid #a855f72e;border-radius:8px;padding:8px 10px;font-size:11px;font-weight:500;line-height:1.7;position:absolute;top:40px;left:12px;right:12px;box-shadow:0 6px 18px #00000080}.jVj4Ka_levelLabels{height:15px;margin-bottom:4px;position:relative}.jVj4Ka_levelLabel{color:#6a6080;letter-spacing:.04em;text-transform:uppercase;font-size:10px;font-weight:700;transition:color .15s;position:absolute;top:0;transform:translate(-50%)}.jVj4Ka_levelLabelActive{color:#c084fc}.jVj4Ka_trackWrapper{isolation:isolate;background:#08050e;border:1px solid #a855f714;border-radius:8px;height:32px;position:relative;overflow:hidden}.jVj4Ka_trackBg{z-index:0;background:linear-gradient(135deg,#0c0518,#06030c);position:absolute;inset:0}.jVj4Ka_dotsLayer{pointer-events:none;z-index:1;position:absolute;inset:0}.jVj4Ka_dot{background:#a855f740;border-radius:50%;width:4px;height:4px;transition:background .15s,box-shadow .15s;position:absolute;top:50%;transform:translate(-50%,-50%)}.jVj4Ka_dotActive{background:#c084fc;box-shadow:0 0 8px #a855f7e6}.jVj4Ka_fire{pointer-events:none;mix-blend-mode:screen;z-index:2;width:100%;height:100%;position:absolute;inset:0}.jVj4Ka_range{-webkit-appearance:none;appearance:none;cursor:pointer;z-index:5;background:0 0;outline:none;width:100%;height:100%;margin:0;padding:0;position:absolute;inset:0}.jVj4Ka_range::-webkit-slider-thumb{-webkit-appearance:none;cursor:grab;width:var(--effort-thumb-w,28px);height:var(--effort-thumb-w,28px);background:linear-gradient(145deg,#e8e0f0 0%,#c8b8e0 50%,#b8a8d8 100%);border:none;border-radius:8px;transition:box-shadow .5s cubic-bezier(.25,.46,.45,.94),transform .35s cubic-bezier(.34,1.56,.64,1);box-shadow:0 2px 8px #0006,0 0 0 1px #a855f726,inset 0 1px #ffffff80}.jVj4Ka_range::-webkit-slider-thumb:active{cursor:grabbing;transform:scale(.92);box-shadow:0 1px 4px #00000080,0 0 0 1px #a855f740}.jVj4Ka_rangeGlow::-webkit-slider-thumb{box-shadow:0 2px 8px #0006,0 0 0 1px #a855f74d,0 0 20px #a855f759,0 0 40px #a855f726,inset 0 1px #ffffff80}.jVj4Ka_rangeGlow::-webkit-slider-thumb:active{box-shadow:0 1px 4px #00000080,0 0 0 1px #a855f766,0 0 24px #a855f766,0 0 48px #a855f733}.jVj4Ka_range::-moz-range-thumb{cursor:grab;width:var(--effort-thumb-w,28px);height:var(--effort-thumb-w,28px);background:linear-gradient(145deg,#e8e0f0 0%,#c8b8e0 50%,#b8a8d8 100%);border:none;border-radius:7px;box-shadow:0 2px 8px #0006,0 0 0 1px #a855f726}.jVj4Ka_range::-moz-range-thumb:active{cursor:grabbing;transform:scale(.95)}.jVj4Ka_range::-moz-range-track{background:0 0;border:none;height:32px}.jVj4Ka_pointLight{pointer-events:none;z-index:3;opacity:0;background:radial-gradient(circle,#a855f733 0%,#a855f70f 30%,#a855f704 55%,#0000 70%);border-radius:50%;width:150px;height:150px;transition:opacity .25s cubic-bezier(.25,.46,.45,.94);position:absolute;transform:translate(-50%,-50%)}.jVj4Ka_pointLightOn{opacity:1}.jVj4Ka_emptyOverlay{color:#6a6080;letter-spacing:.02em;text-align:center;padding:10px 0 2px;font-size:13px;font-weight:600}.jVj4Ka_overlayHint{color:#6a6080;letter-spacing:.01em;margin-top:7px;font-size:11px;font-weight:500;line-height:1.6}.jVj4Ka_retry{color:#c8b8e0;cursor:pointer;letter-spacing:.02em;background:#a855f714;border:1px solid #a855f72e;border-radius:7px;margin-top:7px;padding:2px 14px;font-family:inherit;font-size:12px;font-weight:600}.jVj4Ka_retry:hover{color:#e8e0f0;background:#a855f729;border-color:#a855f766}.jVj4Ka_statusEnterActive{transition:opacity .4s cubic-bezier(.25,.46,.45,.94),filter .4s cubic-bezier(.25,.46,.45,.94),transform .4s cubic-bezier(.25,.46,.45,.94)}.jVj4Ka_statusEnterFrom{opacity:0;filter:blur(10px);transform:translateY(8px)}.jVj4Ka_panel.jVj4Ka_claude{width:max-content;min-width:min(264px,100vw - 16px);max-width:min(320px,100vw - 16px)}.jVj4Ka_claude{--claude-apex:color-mix(in oklch,var(--dsw-alias-brand-primary) 82%,var(--dsw-alias-label-primary));--claude-apex-flash:color-mix(in srgb,var(--dsw-alias-brand-primary) 52%,var(--dsw-static-neutral-bluish-00,#fff));color:var(--dsw-alias-label-primary);font-family:var(--dsw-font-family,inherit);transform-origin:100% 100%}.jVj4Ka_claudeCard{background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l1);box-sizing:border-box;border-radius:12px;flex-direction:column;gap:3px;min-width:0;padding:9px 13px 10px;display:flex;position:relative;box-shadow:0 10px 32px #14141329,0 2px 8px #14141314}.jVj4Ka_claudeHead{align-items:baseline;gap:6px;min-width:0;min-height:16px;display:flex}.jVj4Ka_claudeLabel{color:var(--dsw-alias-label-secondary);white-space:nowrap;flex:none;font-size:13px;font-weight:400;line-height:16px}.jVj4Ka_claudeValue{color:var(--dsw-alias-label-primary);white-space:nowrap;min-width:0;font-size:13px;font-weight:400;line-height:16px;display:inline-grid;overflow:hidden}.jVj4Ka_claudeValueLayer{text-overflow:ellipsis;grid-area:1/1;min-width:0;transition:opacity .2s cubic-bezier(.22,.61,.36,1),translate .2s cubic-bezier(.22,.61,.36,1),filter .2s cubic-bezier(.22,.61,.36,1);overflow:hidden}.jVj4Ka_claudeValue[data-error]{color:var(--dsw-alias-state-error-primary,#ef4444)}.jVj4Ka_claudeDefault{border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font:inherit;cursor:pointer;background:0 0;border-radius:999px;flex:none;margin-left:auto;padding:1px 7px;font-size:11px;line-height:15px;transition:background-color .15s,color .15s,border-color .15s}.jVj4Ka_claudeDefault:hover{background:var(--dsw-alias-interactive-bg-hover,#0000000f);color:var(--dsw-alias-label-primary)}.jVj4Ka_claudeDefault[aria-pressed=true]{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 48%,transparent);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,transparent);color:var(--dsw-alias-brand-primary)}.jVj4Ka_claudeMemoryChip{border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 36%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,transparent);color:var(--dsw-alias-brand-primary);font:inherit;cursor:pointer;border-radius:999px;flex:none;align-self:flex-start;padding:1px 7px;font-size:11px;line-height:15px;transition:background-color .15s}.jVj4Ka_claudeMemoryChip:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,transparent)}.jVj4Ka_claudeMemoryChip:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}.jVj4Ka_claudeEnds{color:var(--dsw-alias-label-caption,var(--dsw-alias-label-tertiary));justify-content:space-between;align-items:center;gap:8px;font-size:11px;font-weight:400;line-height:14px;display:flex}.jVj4Ka_claudeTrack{touch-action:none;height:30px;margin-top:1px;position:relative;overflow:visible}.jVj4Ka_claudeGroove{background:var(--dsw-alias-interactive-bg-hover,color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent));pointer-events:none;border-radius:8px;position:absolute;inset:2px 0}.jVj4Ka_trackFill{z-index:1;background:color-mix(in srgb,var(--dsw-alias-label-primary) 26%,transparent);pointer-events:none;border-radius:8px 0 0 8px;transition:width .2s cubic-bezier(.22,.61,.36,1),opacity .2s;position:absolute;top:2px;bottom:2px;left:0}.jVj4Ka_claude .jVj4Ka_dotsLayer{z-index:2;inset:0}.jVj4Ka_claude .jVj4Ka_dot,.jVj4Ka_claude .jVj4Ka_dotActive{background:color-mix(in srgb,var(--dsw-alias-label-primary) 26%,transparent);box-shadow:none;width:4px;height:4px}.jVj4Ka_claudeMatrix{z-index:3;color:var(--claude-apex);pointer-events:none;border-radius:8px;position:absolute;inset:2px 0;overflow:hidden}.jVj4Ka_claudeMatrix canvas{width:100%;height:100%;color:var(--claude-apex-flash);display:block}.jVj4Ka_claudeKnob{z-index:4;width:16px;height:30px;translate:var(--claude-knob-x,0px) -50%;background:var(--dsw-static-neutral-bluish-00,#fff);pointer-events:none;border-radius:5px;transition:translate .2s cubic-bezier(.22,.61,.36,1),scale .12s ease-out,background-color .2s,box-shadow .2s;position:absolute;top:50%;left:0;scale:1;box-shadow:0 1px 3px #14141347,0 0 0 1px #1414130f}.jVj4Ka_claude[data-effort-tier=spark] .jVj4Ka_trackFill{background:linear-gradient(90deg,color-mix(in srgb,var(--dsw-alias-label-primary) 18%,transparent),color-mix(in srgb,var(--dsw-alias-brand-primary) 34%,transparent))}.jVj4Ka_claude[data-effort-tier=pulse] .jVj4Ka_trackFill{background:linear-gradient(90deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 34%,transparent),color-mix(in srgb,var(--dsw-alias-brand-primary) 46%,transparent));animation:2.4s ease-in-out infinite jVj4Ka_claude-effort-pulse}.jVj4Ka_claude[data-effort-tier=surge] .jVj4Ka_trackFill{background:linear-gradient(110deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 44%,transparent),color-mix(in srgb,var(--claude-apex) 62%,transparent),color-mix(in srgb,var(--dsw-alias-brand-primary) 44%,transparent));background-size:200% 100%;animation:4s infinite jVj4Ka_claude-effort-surge}.jVj4Ka_claude[data-effort-tier=surge] .jVj4Ka_dot{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 55%,transparent)}.jVj4Ka_claude[data-effort-tier=spark] .jVj4Ka_claudeKnob{box-shadow:0 1px 4px #14141342,0 0 0 1px color-mix(in srgb,var(--dsw-alias-brand-primary) 36%,transparent)}.jVj4Ka_claude[data-effort-tier=pulse] .jVj4Ka_claudeKnob{box-shadow:0 1px 4px #14141347,0 0 8px color-mix(in srgb,var(--dsw-alias-brand-primary) 48%,transparent)}.jVj4Ka_claude[data-effort-tier=surge] .jVj4Ka_claudeKnob{box-shadow:0 1px 6px #1414134d,0 0 12px color-mix(in srgb,var(--dsw-alias-brand-primary) 64%,transparent),0 0 0 1px color-mix(in srgb,var(--claude-apex) 45%,transparent)}.jVj4Ka_claude[data-apex] .jVj4Ka_trackFill,.jVj4Ka_claude[data-apex] .jVj4Ka_dotsLayer{opacity:0}.jVj4Ka_claude[data-apex] .jVj4Ka_claudeKnob{background:color-mix(in srgb,var(--claude-apex) 22%,#fff);box-shadow:0 0 10px color-mix(in srgb,var(--claude-apex) 80%,transparent),0 0 0 1px color-mix(in srgb,var(--claude-apex) 35%,transparent)}.jVj4Ka_claude[data-default] .jVj4Ka_trackFill,.jVj4Ka_claude[data-default] .jVj4Ka_claudeKnob{opacity:0}.jVj4Ka_claude[data-dragging] .jVj4Ka_claudeKnob{transition:scale .12s ease-out,background-color .2s,box-shadow .2s;scale:1.1}.jVj4Ka_claude[data-dragging] .jVj4Ka_trackFill,.jVj4Ka_claude[data-dragging] .jVj4Ka_claudeValueLayer{transition:none}.jVj4Ka_claude[data-apex] .jVj4Ka_trackFill,.jVj4Ka_claude[data-apex] .jVj4Ka_claudeKnob{animation:none}@keyframes jVj4Ka_claude-effort-pulse{0%,to{filter:brightness(.95)}50%{filter:brightness(1.16)}}@keyframes jVj4Ka_claude-effort-surge{0%{background-position:100%}to{background-position:-100%}}.jVj4Ka_claude .jVj4Ka_range{cursor:pointer;opacity:0;z-index:5;height:30px}.jVj4Ka_claude .jVj4Ka_range::-webkit-slider-thumb{opacity:0;width:16px;height:30px}.jVj4Ka_claude .jVj4Ka_range::-moz-range-thumb{opacity:0;width:16px;height:30px}.jVj4Ka_claude .jVj4Ka_range::-webkit-slider-runnable-track{background:0 0;border:0;height:30px}.jVj4Ka_claude .jVj4Ka_range::-moz-range-track{background:0 0;border:0;height:30px}.jVj4Ka_claudeTrack:has(.jVj4Ka_range:focus-visible){outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px;border-radius:10px}.jVj4Ka_claude .jVj4Ka_range:disabled{cursor:not-allowed}.jVj4Ka_claude[data-empty] .jVj4Ka_claudeGroove{opacity:.55}.jVj4Ka_claude[data-empty] .jVj4Ka_claudeValue{color:var(--dsw-alias-label-caption,var(--dsw-alias-label-tertiary))}.jVj4Ka_claude .jVj4Ka_emptyOverlay{color:var(--dsw-alias-label-secondary);text-align:center;padding:4px 7px 1px;font-size:12px;line-height:1.45}.jVj4Ka_claude .jVj4Ka_overlayHint{color:var(--dsw-alias-label-secondary);margin-top:4px;font-size:10px;line-height:1.45}.jVj4Ka_claude .jVj4Ka_retry{color:var(--dsw-alias-label-primary);cursor:pointer;border:1px solid var(--dsw-alias-border-l1);font:inherit;background:0 0;border-radius:7px;margin-top:4px;padding:2px 12px;font-size:11px}.jVj4Ka_claude .jVj4Ka_retry:hover{background:var(--dsw-alias-bg-layer-2,transparent);border-color:var(--dsw-alias-border-l2)}.jVj4Ka_claude.jVj4Ka_ripple{--effort-ripple-surface:#fff;--effort-ripple-hover-surface:#f6f3f1;--effort-ripple-border:#e9e9e9;--effort-ripple-groove:#ebebeb;--effort-ripple-text:#161616;--effort-ripple-label:#70696b;--effort-ripple-caption:#70696b;--effort-ripple-accent:#d97757;--effort-ripple-low:#e9a38d;--effort-ripple-high:#b2644b;--effort-ripple-apex-ink:#9f4a34;--effort-ripple-knob:#f9e7e1;--effort-ripple-knob-shadow:0 1px 3px #0002,0 0 0 1px #0001;--claude-apex:#b2644b;--claude-apex-flash:#ebb8a8;--dsw-alias-bg-overlay:var(--effort-ripple-surface);--dsw-alias-bg-layer-2:var(--effort-ripple-hover-surface);--dsw-alias-border-l1:var(--effort-ripple-border);--dsw-alias-border-l2:var(--effort-ripple-border);--dsw-alias-label-primary:var(--effort-ripple-text);--dsw-alias-label-secondary:var(--effort-ripple-label);--dsw-alias-label-tertiary:var(--effort-ripple-caption);--dsw-alias-label-caption:var(--effort-ripple-caption);--dsw-alias-interactive-bg-hover:var(--effort-ripple-groove);--dsw-alias-brand-primary:var(--effort-ripple-accent);--dsw-static-neutral-bluish-00:var(--effort-ripple-knob)}body[data-ds-dark-theme] .jVj4Ka_claude.jVj4Ka_ripple{--effort-ripple-surface:#232323;--effort-ripple-hover-surface:#343434;--effort-ripple-border:#ffffff17;--effort-ripple-groove:#343434;--effort-ripple-text:#fdfdfd;--effort-ripple-label:#beb6b8;--effort-ripple-caption:#beb6b8;--effort-ripple-accent:#d97757;--effort-ripple-low:#e39e87;--effort-ripple-high:#ffb99d;--effort-ripple-apex-ink:#ffb29d;--effort-ripple-knob:#f9e7e1;--effort-ripple-knob-shadow:0 1px 3px #0000008c,0 0 0 1px #0006;--claude-apex:#e29075;--claude-apex-flash:#ebb8a8}.jVj4Ka_claude.jVj4Ka_ripple .jVj4Ka_claudeKnob{background:var(--effort-ripple-knob);box-shadow:var(--effort-ripple-knob-shadow)}.jVj4Ka_claude.jVj4Ka_ripple .jVj4Ka_claudeDefault[aria-pressed=true]{border-color:color-mix(in srgb,var(--effort-ripple-apex-ink) 48%,transparent);background:color-mix(in srgb,var(--effort-ripple-apex-ink) 14%,transparent);color:var(--effort-ripple-apex-ink)}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier=spark] .jVj4Ka_claudeKnob{box-shadow:0 1px 4px #14141342,0 0 0 1px color-mix(in srgb,var(--effort-ripple-low) 36%,transparent)}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier=pulse] .jVj4Ka_claudeKnob{box-shadow:0 1px 4px #14141347,0 0 8px color-mix(in srgb,var(--effort-ripple-low) 48%,transparent),0 0 0 1px color-mix(in srgb,var(--effort-ripple-high) 32%,transparent)}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier=surge] .jVj4Ka_claudeKnob{box-shadow:0 1px 6px #1414134d,0 0 12px color-mix(in srgb,var(--effort-ripple-high) 64%,transparent),0 0 0 1px color-mix(in srgb,var(--claude-apex) 45%,transparent)}.jVj4Ka_claude.jVj4Ka_ripple[data-apex] .jVj4Ka_claudeKnob{background:var(--effort-ripple-knob);box-shadow:0 0 10px color-mix(in srgb,var(--claude-apex) 80%,transparent),0 0 0 1px color-mix(in srgb,var(--claude-apex) 35%,transparent)}.jVj4Ka_claude.jVj4Ka_ripple[data-apex] .jVj4Ka_claudeValue:not([data-error]){color:var(--effort-ripple-apex-ink)}.jVj4Ka_claude.jVj4Ka_ripple .jVj4Ka_claudeTrack:has(.jVj4Ka_range:focus-visible){outline-color:var(--effort-ripple-accent)}.jVj4Ka_claude.jVj4Ka_ripple .jVj4Ka_claudeDefault:focus-visible{outline:2px solid var(--effort-ripple-apex-ink);outline-offset:2px}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier=spark] .jVj4Ka_trackFill{background:linear-gradient(90deg,color-mix(in srgb,var(--effort-ripple-text) 18%,transparent),color-mix(in srgb,var(--effort-ripple-low) 34%,transparent))}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier=pulse] .jVj4Ka_trackFill{background:linear-gradient(90deg,color-mix(in srgb,var(--effort-ripple-low) 34%,transparent),color-mix(in srgb,var(--effort-ripple-high) 46%,transparent))}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier=surge] .jVj4Ka_trackFill{background:linear-gradient(110deg,color-mix(in srgb,var(--effort-ripple-high) 44%,transparent),color-mix(in srgb,var(--claude-apex) 62%,transparent),color-mix(in srgb,var(--effort-ripple-high) 44%,transparent));background-size:200% 100%}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier=surge] .jVj4Ka_dot{background:color-mix(in srgb,var(--effort-ripple-high) 55%,transparent)}.jVj4Ka_claude.jVj4Ka_ripple[data-effort-tier] .jVj4Ka_trackFill{animation:none}.jVj4Ka_ripple[data-keyboard] .jVj4Ka_claudeKnob,.jVj4Ka_ripple[data-keyboard] .jVj4Ka_trackFill,.jVj4Ka_ripple[data-keyboard] .jVj4Ka_claudeValueLayer{transition:none}.jVj4Ka_close:focus-visible,.jVj4Ka_help:focus-visible,.jVj4Ka_retry:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#a855f7);outline-offset:2px}@media (prefers-reduced-motion:reduce){.jVj4Ka_panel *,.jVj4Ka_panel :before,.jVj4Ka_panel :after{transition:none!important;animation:none!important}.jVj4Ka_fire,.jVj4Ka_pointLight{display:none}}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant]{--v-ease:cubic-bezier(.22,.61,.36,1);color:var(--v-text,#1f2937)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_inner{background:var(--v-surface);border:1px solid var(--v-border);border-radius:var(--v-radius,14px);box-shadow:var(--v-shadow);backdrop-filter:var(--v-backdrop,none);padding:14px 16px 12px;transition:background-color .25s,border-color .25s,box-shadow .25s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_glow{background:var(--v-glow);opacity:var(--v-glow-opacity,.4);filter:blur(var(--v-glow-blur,10px))}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_labelText{color:var(--v-label);letter-spacing:var(--v-label-tracking,.03em)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_status{color:var(--v-status);text-shadow:none;font-family:var(--v-status-font,\"Segoe UI\",ui-sans-serif,sans-serif);font-style:var(--v-status-style,normal);font-weight:var(--v-status-weight,600);letter-spacing:var(--v-status-tracking,.02em)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_statusGlow{color:var(--v-status-strong,var(--v-status));text-shadow:var(--v-status-glow,none)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_statusError{color:var(--v-error,#dc2626);text-shadow:none}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_levelLabel{color:var(--v-caption);font-family:var(--v-small-font,inherit)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_levelLabelActive{color:var(--v-active)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_close,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_help{color:var(--v-label);background:var(--v-control-bg);border-color:var(--v-control-border)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_close:hover,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_help:hover,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_helpExpanded{color:var(--v-text);background:var(--v-control-hover);border-color:var(--v-control-border-hover,var(--v-border))}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_memoryChip{color:var(--v-text);background:var(--v-control-bg);border-color:var(--v-control-border)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_memoryChip:hover{color:var(--v-text);background:var(--v-control-hover);border-color:var(--v-control-border-hover,var(--v-border))}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_helpHint{color:var(--v-text);background:var(--v-popover,var(--v-surface));border-color:var(--v-border);box-shadow:var(--v-popover-shadow,0 8px 22px #0f172a29)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_emptyOverlay,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_overlayHint{color:var(--v-label)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_retry{color:var(--v-text);background:var(--v-control-bg);border-color:var(--v-border)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_retry:hover{background:var(--v-control-hover);border-color:var(--v-control-border-hover,var(--v-border))}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_trackWrapper{background:var(--v-track);border:1px solid var(--v-track-border);border-radius:var(--v-track-radius,999px);box-shadow:var(--v-track-shadow);transition:box-shadow .25s,border-color .25s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_trackBg{background:var(--v-track-bg,transparent)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_dotsLayer{z-index:2}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_dot{background:var(--v-dot);box-shadow:var(--v-dot-shadow,none);transition:background-color .2s,box-shadow .2s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_dotActive{background:var(--v-dot-active);box-shadow:var(--v-dot-glow,none)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_variantFill{pointer-events:none;left:calc(var(--effort-thumb-w,28px) / 2);z-index:1;height:var(--v-fill-height,5px);border-radius:var(--v-fill-radius,999px);background:var(--v-fill-bg);box-shadow:var(--v-fill-shadow,none);opacity:.96;transition:opacity .25s,box-shadow .3s,height .25s;position:absolute;top:50%;overflow:hidden;translate:0 -50%}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant][data-effort-stage=idle] .jVj4Ka_variantFill{opacity:.22}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant][data-effort-stage=apex] .jVj4Ka_variantFill{height:var(--v-fill-height-apex,var(--v-fill-height,5px));box-shadow:var(--v-fill-shadow-apex,var(--v-fill-shadow,none))}.jVj4Ka_variantDecor{pointer-events:none;z-index:3;position:absolute;inset:0}.jVj4Ka_variantSweep{pointer-events:none;opacity:0;background:linear-gradient(90deg,#0000,#fffffff2 45%,#e0e7ff 62%,#0000);border-radius:999px;width:28%;height:2px;animation:1.15s cubic-bezier(.22,.61,.36,1) both jVj4Ka_effort-aurora-sweep;position:absolute;top:calc(50% - 1px);left:-35%;box-shadow:0 0 10px #c4b5fdf2,0 0 18px #38bdf88c}.jVj4Ka_variantWave{pointer-events:none;left:var(--effort-thumb-x,14px);width:24px;height:24px;position:absolute;top:50%;translate:-50% -50%}.jVj4Ka_variantWave i{border:1.5px solid var(--v-wave,#d96b50);opacity:0;border-radius:50%;animation:.66s cubic-bezier(.22,.61,.36,1) both jVj4Ka_effort-coral-ripple;position:absolute;inset:0}.jVj4Ka_variantWave i:last-child{animation-duration:.74s;animation-delay:90ms}.jVj4Ka_variantOrbit{pointer-events:none;left:var(--effort-thumb-x,14px);border:1.5px solid #a5b4fc99;border-radius:50%;width:38px;height:38px;animation:7s linear infinite jVj4Ka_effort-orbit-spin;position:absolute;top:50%;translate:-50% -50%;box-shadow:0 0 12px #6366f16b,inset 0 0 8px #38bdf82e}.jVj4Ka_variantOrbit:before{content:\"\";background:#7dd3fc;border-radius:50%;width:6px;height:6px;margin-left:-3px;position:absolute;top:-3px;left:50%;box-shadow:0 0 8px #38bdf8,0 0 14px #7dd3fcb3}.jVj4Ka_variantOrbit i{background:radial-gradient(circle at 35% 30%,#fff 0%,#bae6fd 30%,#818cf8 64%,#4f46e5 100%);border-radius:50%;width:14px;height:14px;position:absolute;top:50%;left:50%;translate:-50% -50%;box-shadow:0 0 10px #818cf8e6,0 0 18px #38bdf873,inset 0 1px #fffc}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_range::-webkit-slider-thumb{cursor:grab;box-sizing:border-box;width:var(--effort-thumb-w,28px);height:var(--effort-thumb-w,28px);background:var(--v-knob-bg);border:var(--v-knob-border,1px solid #ffffffc7);border-radius:var(--v-knob-radius,50%);box-shadow:var(--v-knob-shadow);transition:box-shadow .25s ease,transform .25s var(--v-ease),background-color .25s ease}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_range::-moz-range-thumb{cursor:grab;box-sizing:border-box;width:var(--effort-thumb-w,28px);height:var(--effort-thumb-w,28px);background:var(--v-knob-bg);border:var(--v-knob-border,1px solid #ffffffc7);border-radius:var(--v-knob-radius,50%);box-shadow:var(--v-knob-shadow);transition:box-shadow .25s ease,transform .25s var(--v-ease),background-color .25s ease}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_rangeGlow::-webkit-slider-thumb,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_rangeGlow::-moz-range-thumb{box-shadow:var(--v-knob-shadow-glow,var(--v-knob-shadow))}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_range:disabled{cursor:not-allowed}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_trackWrapper:has(.jVj4Ka_range:focus-visible){outline:2px solid var(--v-focus,var(--v-active));outline-offset:2px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=aurora]{--v-text:#1f2a44;--v-label:#586981;--v-status:#4f46e5;--v-status-strong:#7c3aed;--v-status-glow:0 0 14px #8b5cf652;--v-caption:#7a89a3;--v-active:#4338ca;--v-focus:#6366f1;--v-surface:linear-gradient(150deg,#fff 0%,#f4f6ff 56%,#eefbff 100%);--v-border:#d5dcf5;--v-shadow:0 12px 34px #4338ca29,0 2px 6px #3b82f614,inset 0 1px #ffffffe6;--v-glow:linear-gradient(135deg,#60a5fa57,#8b5cf638 52%,#22d3ee3d);--v-glow-opacity:.5;--v-control-bg:#6366f114;--v-control-hover:#6366f129;--v-control-border:#6366f12e;--v-popover:#f7f8ff;--v-popover-shadow:0 8px 24px #4338ca2e;--v-track:linear-gradient(180deg,#edf1ff,#e8eafb);--v-track-border:#cdd5f3;--v-track-shadow:inset 0 1px 2px #1e293b1f,0 1px 0 #ffffffd9;--v-dot:#6366f157;--v-dot-active:#fff;--v-dot-glow:0 0 0 1px #6366f161,0 0 8px #6366f18c;--v-fill-bg:linear-gradient(90deg,#38bdf8 0%,#6366f1 52%,#a855f7 100%);--v-fill-height:6px;--v-fill-shadow:0 0 12px #6366f16b;--v-fill-shadow-apex:0 0 14px #6366f19e,0 0 24px #22d3ee47;--v-knob-bg:radial-gradient(circle at 35% 30%,#fff 0%,#e0e7ff 45%,#818cf8 100%);--v-knob-border:1px solid #ffffffe6;--v-knob-shadow:0 3px 10px #4338ca4d,0 0 0 1px #818cf847,0 0 14px #6366f142,inset 0 1px 1px #fffffff2;--v-knob-shadow-glow:0 3px 12px #4338ca52,0 0 0 2px #818cf861,0 0 20px #6366f18c,0 0 34px #22d3ee40,inset 0 1px 1px #fff}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=aurora]{--v-text:#eef2ff;--v-label:#a7b4d0;--v-status:#a5b4fc;--v-status-strong:#e0e7ff;--v-status-glow:0 0 14px #818cf873;--v-caption:#8796b5;--v-active:#c4b5fd;--v-focus:#a5b4fc;--v-surface:linear-gradient(150deg,#10162b 0%,#141631 54%,#0b1c2c 100%);--v-border:#818cf847;--v-shadow:0 14px 36px #0206178c,0 2px 8px #00000040,inset 0 1px #ffffff17;--v-control-bg:#818cf821;--v-control-hover:#818cf83d;--v-control-border:#818cf838;--v-popover:#151a33;--v-popover-shadow:0 10px 28px #0000008c;--v-track:linear-gradient(180deg,#0b1124,#151a35);--v-track-border:#818cf842;--v-track-shadow:inset 0 1px 2px #00000073,0 1px 0 #ffffff0f;--v-dot:#a5b4fc5c;--v-dot-active:#eef2ff;--v-dot-glow:0 0 0 1px #818cf873,0 0 9px #818cf8e6}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=aurora] .jVj4Ka_levelLabelActive{color:#e0e7ff}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=aurora] .jVj4Ka_levelLabel{color:#8796b5}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel]{--v-radius:10px;--v-text:#1e293b;--v-label:#475569;--v-status:#2563eb;--v-status-strong:#1d4ed8;--v-status-glow:0 0 10px #2563eb38;--v-caption:#64748b;--v-active:#1d4ed8;--v-focus:#2563eb;--v-status-font:ui-monospace,\"Cascadia Mono\",Consolas,monospace;--v-status-weight:700;--v-status-tracking:.07em;--v-label-tracking:.07em;--v-small-font:ui-monospace,\"Cascadia Mono\",Consolas,monospace;--v-surface:linear-gradient(155deg,#f8fafc,#eef2f8 55%,#f4f7fb);--v-border:#cbd5e1;--v-shadow:4px 4px 0 #33415529,0 12px 26px #0f172a1f,inset 0 1px #fff;--v-glow:linear-gradient(135deg,#60a5fa47,#94a3b829,#818cf833);--v-glow-opacity:.3;--v-glow-blur:12px;--v-control-bg:#e2e8f0;--v-control-hover:#dbe3ef;--v-control-border:#cbd5e1;--v-popover:#f8fafc;--v-popover-shadow:4px 4px 0 #33415526,0 8px 22px #0f172a1f;--v-track:#e8edf5;--v-track-border:#bac5d6;--v-track-radius:5px;--v-track-shadow:inset 0 2px 4px #0f172a1f,inset 0 0 0 1px #ffffff80;--v-dot:#94a3b8;--v-dot-active:#1d4ed8;--v-dot-glow:0 0 0 2px #3b82f633,0 0 7px #2563eb73;--v-fill-bg:repeating-linear-gradient(90deg,#1d4ed8 0 6px,#60a5fa 6px 8px);--v-fill-height:8px;--v-fill-radius:1px;--v-fill-shadow:2px 2px 0 #1e40af38;--v-fill-shadow-apex:2px 2px 0 #1e40af47,0 0 14px #2563eb8c,0 0 22px #38bdf852;--v-knob-bg:linear-gradient(135deg,#fff 0%,#e8eef8 45%,#93c5fd 100%);--v-knob-border:1px solid #ffffffd9;--v-knob-radius:3px;--v-knob-shadow:3px 3px 0 #0f172ab8,0 0 0 1px #2563eb5c,inset 2px 2px 0 #ffffffe6;--v-knob-shadow-glow:3px 3px 0 #0f172acc,0 0 0 2px #2563eb61,0 0 16px #38bdf885,inset 2px 2px 0 #fff}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel]{--v-text:#f1f5f9;--v-label:#94a3b8;--v-status:#60a5fa;--v-status-strong:#bfdbfe;--v-status-glow:0 0 11px #60a5fa57;--v-caption:#7c8da6;--v-active:#bfdbfe;--v-focus:#60a5fa;--v-surface:linear-gradient(155deg,#111827,#172033 54%,#0b1220);--v-border:#334155;--v-shadow:4px 4px 0 #0006,0 12px 30px #00000080,inset 0 1px #ffffff12;--v-control-bg:#1e293b;--v-control-hover:#293548;--v-control-border:#334155;--v-popover:#111827;--v-popover-shadow:4px 4px 0 #0006,0 10px 26px #00000080;--v-track:#0b1220;--v-track-border:#3b4b63;--v-track-shadow:inset 0 2px 5px #0000007a,inset 0 0 0 1px #ffffff08;--v-dot:#64748b;--v-dot-active:#93c5fd;--v-dot-glow:0 0 0 2px #3b82f640,0 0 8px #60a5faa6}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel] .jVj4Ka_trackBg{background-image:linear-gradient(#4755691a 1px,#0000 1px),linear-gradient(90deg,#4755691a 1px,#0000 1px);background-size:8px 8px}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel] .jVj4Ka_trackBg{background-image:linear-gradient(#94a3b813 1px,#0000 1px),linear-gradient(90deg,#94a3b813 1px,#0000 1px)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel] .jVj4Ka_dot{border-radius:1px;width:4px;height:8px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel] .jVj4Ka_variantFill:before{content:\"\";pointer-events:none;background:linear-gradient(90deg,#0000,#ffffffc7,#0000);width:28%;animation:1.8s steps(8,end) infinite jVj4Ka_effort-pixel-scan;position:absolute;top:0;bottom:0;left:-32%}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel] .jVj4Ka_variantFill:after{content:\"\";pointer-events:none;background:repeating-linear-gradient(#ffffff42 0 1px,#0000 1px 3px);position:absolute;inset:0}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel][data-effort-stage=high] .jVj4Ka_variantFill:before{animation-duration:.9s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel][data-effort-stage=apex] .jVj4Ka_variantFill:before{animation-duration:.55s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=pixel] .jVj4Ka_levelLabelActive{text-shadow:0 0 10px #2563eb42}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=coral]{--v-radius:15px;--v-text:#3e2924;--v-label:#805a50;--v-status:#c4553b;--v-status-strong:#a9442e;--v-status-glow:0 0 12px #ef6f5047;--v-caption:#96756b;--v-active:#b5472e;--v-focus:#d96b50;--v-status-font:Georgia,\"Times New Roman\",serif;--v-status-style:italic;--v-status-weight:700;--v-status-tracking:.01em;--v-label-tracking:.02em;--v-surface:linear-gradient(155deg,#fffaf7 0%,#fff3ec 52%,#fbeee9 100%);--v-border:#f3cfc1;--v-shadow:0 12px 34px #b4530921,0 2px 6px #78350f14,inset 0 1px #fffc;--v-glow:linear-gradient(135deg,#fb923c47,#f472b629,#fb718533);--v-glow-opacity:.42;--v-control-bg:#d96b5017;--v-control-hover:#d96b502b;--v-control-border:#d96b5033;--v-popover:#fff8f4;--v-popover-shadow:0 8px 24px #b453092b;--v-track:linear-gradient(180deg,#f8e5dc,#f4d9cd);--v-track-border:#e9c0b1;--v-track-radius:12px;--v-track-shadow:inset 0 2px 4px #78350f24,0 1px 0 #ffffffa6;--v-dot:#b4604b61;--v-dot-active:#c4553b;--v-dot-glow:0 0 0 1px #d96b504d,0 0 8px #ef6f5080;--v-fill-bg:linear-gradient(90deg,#ffb48f 0%,#ff8f6b 52%,#e35d44 100%);--v-fill-height:6px;--v-fill-shadow:0 0 10px #ef6f5052;--v-fill-shadow-apex:0 0 14px #ef6f508c,0 0 24px #ff8c6947;--v-knob-bg:radial-gradient(circle at 38% 34%,#fffaf4 0%,#ffe0cf 42%,#f39a79 68%,transparent 69.5%),repeating-conic-gradient(from 0deg,#a84a36 0deg 5deg,transparent 5deg 30deg),radial-gradient(circle at 38% 34%,#ffd9c6 0%,#f59d7b 48%,#c6543b 100%);--v-knob-border:1px solid #fffc;--v-knob-shadow:0 3px 9px #78350f3d,0 0 0 1px #c4553b47,0 0 14px #ef6f5047,inset 0 1px 2px #ffffffe6;--v-knob-shadow-glow:0 3px 10px #78350f42,0 0 0 2px #e06b4c61,0 0 18px #ef6f5080,0 0 30px #ff9e7c40,inset 0 1px 2px #fff;--v-wave:#d96b50}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=coral]{--v-text:#fff1e8;--v-label:#d3aa9d;--v-status:#ffb69e;--v-status-strong:#ffcab6;--v-caption:#b89287;--v-active:#ffd0bd;--v-focus:#ff9a7b;--v-surface:linear-gradient(155deg,#2a1813 0%,#211310 52%,#1a100e 100%);--v-border:#ff9a7a42;--v-shadow:0 14px 36px #0c050499,0 2px 8px #00000047,inset 0 1px #ffe9df17;--v-control-bg:#ff9a7a1a;--v-control-hover:#ff9a7a30;--v-control-border:#ff9a7a38;--v-popover:#251612;--v-popover-shadow:0 10px 28px #0000008c;--v-track:linear-gradient(180deg,#241310,#321b16 55%,#21120f);--v-track-border:#ff9a7a38;--v-track-shadow:inset 0 2px 4px #00000059,0 1px 0 #ffffff0f;--v-dot:#ffb49757;--v-dot-active:#ffd0bd;--v-dot-glow:0 0 0 1px #ff9a7a57,0 0 9px #ff9a7aad;--v-wave:#ffab8c}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=coral] .jVj4Ka_levelLabelActive{color:#ffd0bd}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=inset]{--v-text:#2b2f36;--v-label:#626874;--v-status:#3f4652;--v-status-strong:#1f2937;--v-status-glow:0 0 10px #0f172a1f;--v-caption:#7d8490;--v-active:#1f2937;--v-focus:#475569;--v-surface:linear-gradient(160deg,#f4f4f6 0%,#e9e9ed 58%,#f7f7f8 100%);--v-border:#ffffffb3;--v-shadow:0 10px 26px #0f172a1f,inset 0 1px 0 #fff,inset 0 -1px 0 #0f172a14;--v-glow:linear-gradient(135deg,#94a3b833,#ffffff1f,#64748b24);--v-glow-opacity:.35;--v-glow-blur:12px;--v-control-bg:#0f172a0b;--v-control-hover:#0f172a14;--v-control-border:#0f172a12;--v-popover:#f6f6f8;--v-popover-shadow:0 8px 22px #0f172a2e,0 1px 0 #fff;--v-track:linear-gradient(180deg,#d4d7de,#eef0f4 55%,#dce0e6);--v-track-border:#0f172a1c;--v-track-radius:9px;--v-track-shadow:inset 0 3px 8px #0f172a45,inset 0 1px 2px #0f172a33,0 1px 0 #ffffffd6;--v-dot:#3341558c;--v-dot-active:#3f4652;--v-dot-shadow:0 1px 0 #ffffffa6;--v-dot-glow:0 0 0 1.5px #ffffff6b,0 1px 2px #0f172a52;--v-fill-bg:linear-gradient(180deg,#fff,#cbd2dd);--v-fill-height:3px;--v-fill-shadow:0 1px 2px #0f172a33,inset 0 1px #fff;--v-knob-bg:linear-gradient(145deg,#fff 0%,#e3e5ea 45%,#a9adb7 78%,#858a95 100%);--v-knob-border:1px solid #ffffffd9;--v-knob-radius:8px;--v-knob-shadow:0 2px 3px #00000047,0 5px 10px #0f172a26,inset 0 2px 2px #ffffffe6,inset 0 -2px 3px #0f172a40;--v-knob-shadow-glow:0 1px 1px #0000004d,0 0 0 1px #ffffff73,inset 0 2px 5px #0f172a47,inset 0 1px 1px #ffffff80}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=inset]{--v-text:#edf0f4;--v-label:#a4acb9;--v-status:#cbd2dd;--v-status-strong:#f3f5f8;--v-status-glow:0 0 11px #cbd2dd2e;--v-caption:#8b93a1;--v-active:#f3f5f8;--v-focus:#cbd2dd;--v-surface:linear-gradient(160deg,#20232a,#15171d 58%,#1c1f26);--v-border:#ffffff17;--v-shadow:0 12px 30px #00000080,inset 0 1px #ffffff14,inset 0 -1px #0000008c;--v-control-bg:#ffffff0f;--v-control-hover:#ffffff1c;--v-control-border:#ffffff14;--v-popover:#1b1e25;--v-popover-shadow:0 10px 26px #0000008c,0 1px 0 #ffffff0f;--v-track:linear-gradient(180deg,#0e1014,#1c2027 55%,#121419);--v-track-border:#ffffff12;--v-track-shadow:inset 0 3px 8px #000000bf,inset 0 1px 2px #000c,0 1px 0 #ffffff12;--v-dot:#ffffff4d;--v-dot-active:#e2e5ec;--v-dot-shadow:0 1px 0 #000000a6;--v-dot-glow:0 0 0 1.5px #00000073,0 0 6px #e2e8f042;--v-fill-bg:linear-gradient(180deg,#f2f4f8,#87909f);--v-fill-shadow:0 1px 4px #00000073,inset 0 1px #fffc;--v-knob-bg:linear-gradient(145deg,#f1f3f7 0%,#cdd2dc 44%,#828a99 78%,#5d6472 100%);--v-knob-border:1px solid #ffffff4d;--v-knob-shadow:0 2px 4px #0000008c,0 6px 12px #00000047,inset 0 2px 2px #ffffffa8,inset 0 -2px 3px #0000007a;--v-knob-shadow-glow:0 1px 2px #0000008c,0 0 0 1px #ffffff2b,0 0 12px #e2e8f026,inset 0 2px 5px #00000075,inset 0 1px 1px #ffffff47}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=inset] .jVj4Ka_dot{width:3px;height:3px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit]{--v-radius:16px;--v-text:#eef0ff;--v-label:#aab4df;--v-status:#c4b5fd;--v-status-strong:#e0e7ff;--v-status-glow:0 0 14px #818cf880;--v-caption:#8290c4;--v-active:#e0e7ff;--v-focus:#a5b4fc;--v-label-tracking:.04em;--v-status-tracking:.03em;--v-surface:linear-gradient(155deg,#0f172a 0%,#18183a 52%,#11122b 100%);--v-border:#8b9bff52;--v-shadow:0 14px 36px #0a0e2a73,0 2px 8px #0a0e2a40,inset 0 1px #ffffff1a;--v-glow:linear-gradient(135deg,#38bdf861,#6366f157,#a855f74d);--v-glow-opacity:.55;--v-glow-blur:16px;--v-control-bg:#818cf821;--v-control-hover:#818cf83d;--v-control-border:#818cf838;--v-popover:#151735;--v-popover-shadow:0 10px 28px #0206178c;--v-track:linear-gradient(90deg,#0b1027,#1c2054 50%,#0d1238);--v-track-border:#8b9bff59;--v-track-shadow:inset 0 1px #ffffff14,0 0 22px #6366f138;--v-dot:#a5b4fc73;--v-dot-active:#fff;--v-dot-glow:0 0 10px #818cf8e6,0 0 18px #38bdf873;--v-fill-bg:linear-gradient(90deg,#38bdf8 0%,#6366f1 46%,#c084fc 100%);--v-fill-height:4px;--v-fill-shadow:0 0 10px #6366f18c;--v-fill-shadow-apex:0 0 12px #6366f1b8,0 0 24px #38bdf852;--v-knob-bg:transparent;--v-knob-border:0 solid transparent;--v-knob-shadow:none;--v-knob-shadow-glow:none}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit] .jVj4Ka_trackWrapper{overflow:visible}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit] .jVj4Ka_trackBg:before{content:\"\";pointer-events:none;border:1px solid #a5b4fc29;border-radius:999px;position:absolute;inset:7px 8%}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit] .jVj4Ka_dot{width:3px;height:3px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit] .jVj4Ka_range::-webkit-slider-thumb,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit] .jVj4Ka_range::-moz-range-thumb{box-shadow:none;transform:none}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit] .jVj4Ka_range::-webkit-slider-thumb:active,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit] .jVj4Ka_range::-moz-range-thumb:active{box-shadow:none;transform:none}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit][data-effort-stage=high] .jVj4Ka_variantOrbit{animation-duration:3.8s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit][data-effort-stage=apex] .jVj4Ka_variantOrbit{border-color:#a5b4fc;animation-duration:2.1s;box-shadow:0 0 16px #818cf8c7,0 0 28px #38bdf84d,inset 0 0 8px #38bdf842}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=orbit][data-effort-stage=apex] .jVj4Ka_variantOrbit:after{content:\"\";border:1px dashed #a5b4fc9e;border-radius:50%;animation:9s linear infinite reverse jVj4Ka_effort-orbit-spin;position:absolute;inset:-6px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=glass]{--v-text:#24304a;--v-label:#52617d;--v-status:#5b4fcf;--v-status-strong:#7c3aed;--v-status-glow:0 0 14px #8b5cf647;--v-caption:#6b7a96;--v-active:#4f46e5;--v-focus:#6366f1;--v-surface:#ffffff8f;--v-border:#ffffffb8;--v-shadow:0 14px 36px #47556929,0 2px 6px #47556914,inset 0 1px #ffffffd9;--v-backdrop:blur(18px) saturate(165%);--v-glow:linear-gradient(135deg,#60a5fa61,#a855f742 52%,#f472b64d);--v-glow-opacity:.55;--v-glow-blur:16px;--v-control-bg:#ffffff61;--v-control-hover:#ffffff9e;--v-control-border:#ffffff94;--v-popover:#f4f6ff;--v-popover-shadow:0 10px 26px #4755692e;--v-track:#ffffff3d;--v-track-border:#ffffff94;--v-track-shadow:inset 0 1px 2px #fff6,inset 0 -1px 2px #64748b29,0 1px 0 #ffffff59;--v-dot:#64748b5c;--v-dot-active:#fff;--v-dot-glow:0 0 0 1px #8b5cf63d,0 0 8px #f472b68c;--v-fill-bg:linear-gradient(90deg,#60a5fa 0%,#8b5cf6 52%,#f0abfc 100%);--v-fill-height:10px;--v-fill-shadow:0 0 14px #8b5cf67a;--v-fill-shadow-apex:0 0 18px #8b5cf6ad,0 0 28px #f472b657;--v-knob-bg:radial-gradient(circle at 34% 26%,#fffffffa 0%,#ffffff9e 30%,#cbd5e180 64%,#94a3b894 100%);--v-knob-border:1px solid #ffffffd6;--v-knob-shadow:0 4px 12px #1e293b42,0 0 0 1px #ffffff38,inset 0 1px 2px #fffffff2,inset 0 -2px 4px #6366f13d,0 0 16px #8b5cf652;--v-knob-shadow-glow:0 4px 14px #1e293b47,0 0 0 2px #fff6,0 0 22px #8b5cf699,0 0 34px #f472b647,inset 0 1px 2px #fff}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=glass]{--v-text:#f6f7ff;--v-label:#bdc8e0;--v-status:#c4b5fd;--v-status-strong:#e9d5ff;--v-status-glow:0 0 14px #8b5cf680;--v-caption:#96a4c2;--v-active:#e9d5ff;--v-focus:#c4b5fd;--v-surface:#13172694;--v-border:#ffffff29;--v-shadow:0 14px 38px #02061775,0 2px 8px #02061740,inset 0 1px #ffffff29;--v-control-bg:#ffffff12;--v-control-hover:#ffffff24;--v-control-border:#ffffff24;--v-popover:#171c30;--v-popover-shadow:0 10px 28px #0206178c;--v-track:#0f172a38;--v-track-border:#ffffff29;--v-track-shadow:inset 0 1px 2px #ffffff1a,inset 0 -1px 2px #00000040,0 1px 0 #ffffff0d;--v-dot:#e2e8f05c;--v-dot-active:#fff;--v-dot-glow:0 0 0 1px #c4b5fd42,0 0 9px #c4b5fdb3;--v-knob-bg:radial-gradient(circle at 34% 26%,#fffffff5 0%,#e0e7ff8f 32%,#94a3b86b 64%,#6366f17a 100%);--v-knob-border:1px solid #ffffff94;--v-knob-shadow:0 4px 14px #0206177a,0 0 0 1px #ffffff29,inset 0 1px 2px #fffc,inset 0 -2px 4px #4f46e55c,0 0 18px #8b5cf666;--v-knob-shadow-glow:0 4px 16px #0206177a,0 0 0 2px #ffffff3d,0 0 24px #8b5cf6a3,0 0 36px #38bdf84d,inset 0 1px 2px #fff}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=glass] .jVj4Ka_trackWrapper{backdrop-filter:blur(10px)saturate(150%)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=glass] .jVj4Ka_trackBg{background:linear-gradient(105deg,#ffffff29,#bfdbfe33 48%,#f5d0fe29)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=glass] .jVj4Ka_variantFill:after{content:\"\";pointer-events:none;background:linear-gradient(90deg,#ffffff40,#ffffffc7 48%,#ffffff3d);border-radius:999px;height:3px;position:absolute;top:1px;left:2px;right:2px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=glass] .jVj4Ka_range::-webkit-slider-thumb{backdrop-filter:blur(8px)saturate(140%)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl]{--v-radius:16px;--v-text:#332218;--v-label:#74533e;--v-status:#a5551b;--v-status-strong:#7e3e11;--v-status-glow:0 0 14px #d9770642;--v-caption:#896b55;--v-active:#7e3e11;--v-focus:#b3692d;--v-status-font:Georgia,\"Times New Roman\",serif;--v-status-weight:700;--v-status-tracking:.045em;--v-label-tracking:.13em;--v-surface:radial-gradient(ellipse at 88% 8%,#fff7dea6,transparent 44%),linear-gradient(148deg,#fbf5e9 0%,#f1e1c9 54%,#e7cfb1 100%);--v-border:#7e522a3d;--v-shadow:0 14px 36px #5130152e,0 2px 6px #5130151a,inset 0 1px #ffffffdb;--v-glow:linear-gradient(135deg,#f59e0b4d,#92400e38 55%,#fbbf2433);--v-glow-opacity:.44;--v-control-bg:#7e492014;--v-control-hover:#7e492026;--v-control-border:#7e49202b;--v-popover:#faefd9;--v-popover-shadow:0 8px 24px #51301538;--v-track:linear-gradient(180deg,#211918 0%,#2e2420 50%,#171211 100%);--v-track-border:#e8b87466;--v-track-shadow:inset 0 1px 3px #000c,0 1px 0 #ffffffb3,0 3px 8px #51301533;--v-dot:#f4d29a57;--v-dot-active:#ffe8b0;--v-dot-glow:0 0 0 1px #ffe2a852,0 0 8px #f59e0bb3;--v-fill-bg:linear-gradient(90deg,#8a4a1e 0%,#d89645 30%,#ffe2a1 54%,#d99a4b 76%,#b97431 100%);--v-fill-height:8px;--v-fill-shadow:0 0 10px #f59e0b57,inset 0 1px #fff6d68c;--v-fill-shadow-apex:0 0 15px #f59e0b99,0 0 24px #fbbf243d,inset 0 1px #fffbe7c2;--v-knob-bg:radial-gradient(circle at 50% 50%,#ffe6a3 0 11%,#b86d2b 12% 17%,#432616 18% 23%,transparent 24%),radial-gradient(circle at 34% 28%,#ffffff47 0%,transparent 28%),repeating-radial-gradient(circle at 50% 50%,#ffffff24 0 .6px,transparent .8px 2.4px),conic-gradient(from 205deg,#1a1b20 0 20deg,#3c3e45 30deg,#101115 58deg,#332d2b 120deg,#0e0f12 190deg,#3c3d43 275deg,#121317 325deg,#1a1b20);--v-knob-border:1px solid #ffe0a6a8;--v-knob-radius:14px;--v-knob-shadow:0 3px 8px #2613077a,0 0 0 1px #dfa35370,0 0 14px #f59e0b5c,inset 0 1px #ffffff38;--v-knob-shadow-glow:0 3px 9px #2613077a,0 0 0 2px #ffda927a,0 0 20px #f59e0ba3,0 0 32px #fbbf2442,inset 0 1px #ffffff4d}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl]{--v-text:#fff1dc;--v-label:#d8bfa5;--v-status:#f4c177;--v-status-strong:#ffe1ac;--v-status-glow:0 0 14px #f59e0b5c;--v-caption:#b59b84;--v-active:#ffe0a3;--v-focus:#f4c177;--v-surface:radial-gradient(ellipse at 88% 8%,#f59e0b21,transparent 44%),linear-gradient(148deg,#2b211c 0%,#1f1714 54%,#15100e 100%);--v-border:#f4c47c3b;--v-shadow:0 14px 36px #00000094,0 2px 8px #00000047,inset 0 1px #ffe8c517;--v-control-bg:#f4c47c1a;--v-control-hover:#f4c47c2e;--v-control-border:#f4c47c33;--v-popover:#211815;--v-popover-shadow:0 10px 28px #00000094;--v-track:linear-gradient(180deg,#080606,#1d1614 52%,#0a0807);--v-track-border:#f4c47c47;--v-track-shadow:inset 0 1px 3px #000000db,0 1px 0 #ffffff12,0 3px 10px #00000052;--v-dot:#ffdea64d;--v-dot-active:#fff0c9;--v-dot-glow:0 0 0 1px #ffe1aa52,0 0 9px #f59e0bdb;--v-knob-border:1px solid #ffe2b194;--v-knob-shadow:0 3px 9px #0009,0 0 0 1px #f0b26280,0 0 17px #f59e0b7a,inset 0 1px #ffffff47;--v-knob-shadow-glow:0 3px 9px #0009,0 0 0 2px #ffe2b194,0 0 24px #f59e0bbd,0 0 36px #fbbf2447,inset 0 1px #ffffff52}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl] .jVj4Ka_trackBg{background:repeating-linear-gradient(90deg,#0000 0 9px,#ffffff09 9px 10px)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl] .jVj4Ka_dot{width:3px;height:3px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl] .jVj4Ka_variantFill:before{content:\"\";pointer-events:none;background:linear-gradient(90deg,#0000,#fffbe7c7 48%,#0000);border-radius:999px;height:1.5px;position:absolute;top:1px;left:2px;right:2px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl] .jVj4Ka_variantFill:after{content:\"\";pointer-events:none;opacity:0;background:linear-gradient(90deg,#0000,#fff8dee0,#0000);width:22%;animation:3.6s cubic-bezier(.22,.61,.36,1) infinite jVj4Ka_effort-vinyl-glint;position:absolute;top:-2px;bottom:-2px;left:-24%;transform:skew(-24deg)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl][data-effort-stage=high] .jVj4Ka_variantFill:after{animation-duration:2.7s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl][data-effort-stage=apex] .jVj4Ka_variantFill:after{animation-duration:1.9s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl][data-effort-stage=idle] .jVj4Ka_variantFill:after{opacity:0;animation:none}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=ink]{--v-radius:14px;--v-text:#2d211e;--v-label:#6d5b51;--v-status:#a33328;--v-status-strong:#83241c;--v-status-glow:0 0 12px #b331272e;--v-caption:#887367;--v-active:#9c2f24;--v-focus:#b03a2e;--v-status-font:\"Palatino Linotype\",\"Book Antiqua\",Georgia,serif;--v-status-weight:700;--v-status-tracking:.045em;--v-label-tracking:.13em;--v-surface:radial-gradient(circle at 50% 50%,#755b3f1d 0 1px,transparent 1.5px),radial-gradient(circle at 50% 50%,#755b3f13 0 1px,transparent 1.5px),linear-gradient(150deg,#faf5e8 0%,#f2e8d4 54%,#ede0c9 100%);--v-border:#68503b38;--v-shadow:0 12px 34px #563d2626,0 2px 6px #563d2614,inset 0 1px #ffffffbd;--v-glow:linear-gradient(135deg,#c49a683d,#a42e271f 48%,#64706d2e);--v-glow-opacity:.34;--v-control-bg:#503e3011;--v-control-hover:#503e3021;--v-control-border:#503e3026;--v-popover:#f6efdf;--v-popover-shadow:0 8px 24px #42302333;--v-track:linear-gradient(180deg,#d7ccb8,#e8dfce 55%,#d3c7ae);--v-track-border:#bbaa90;--v-track-shadow:inset 0 2px 4px #4b392a33,0 1px 0 #ffffffa3;--v-dot:#4e3f3457;--v-dot-active:#9c2f24;--v-dot-glow:0 0 0 1px #b331272e,0 0 6px #b331274d;--v-fill-bg:linear-gradient(90deg,#272d3542 0%,#565b60 20%,#252b33 54%,#0e1218 100%);--v-fill-height:7px;--v-fill-shadow:0 1px 2px #11182747,inset 0 1px #ffffff24;--v-fill-shadow-apex:0 1px 2px #11182747,0 0 10px #0f172a29,inset 0 1px #fff3;--v-knob-bg:radial-gradient(circle at 30% 32%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 70% 32%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 50% 51%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 30% 69%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 70% 69%,#ffe9c9 0 1.3px,transparent 1.7px),linear-gradient(135deg,#f47a5d 0%,#cb4435 48%,#93231d 100%);--v-knob-border:1px solid #ffe8c675;--v-knob-radius:6px;--v-knob-shadow:0 2px 5px #701a1357,0 0 0 1px #ffe8c666,inset 0 0 0 2px #ffddba2e,inset 0 1px #ffffff38;--v-knob-shadow-glow:0 2px 6px #701a1357,0 0 0 2px #ffe6c075,0 0 15px #be3a2761,inset 0 0 0 2px #ffe1c33d,inset 0 1px #ffffff4d;--v-ink-aura:#181f2759;--v-ink-streak:#ffffff1c;--v-ink-edge:#fff3}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=ink]{--v-text:#f4e9d9;--v-label:#cbb9a4;--v-status:#ff9b82;--v-status-strong:#ffc1a8;--v-status-glow:0 0 12px #ff826938;--v-caption:#ac9886;--v-active:#ffd0bb;--v-focus:#ff9b82;--v-surface:radial-gradient(circle at 50% 50%,#ffefd413 0 1px,transparent 1.5px),radial-gradient(circle at 50% 50%,#ffefd40b 0 1px,transparent 1.5px),radial-gradient(circle at 82% 0%,#c448371a,transparent 46%),linear-gradient(150deg,#282227 0%,#1e1a20 54%,#17151b 100%);--v-border:#f5e1c624;--v-shadow:0 14px 36px #0000008f,0 2px 8px #00000042,inset 0 1px #fff2dc17;--v-control-bg:#fff0d611;--v-control-hover:#fff0d61f;--v-control-border:#fff0d621;--v-popover:#262028;--v-popover-shadow:0 10px 28px #00000094;--v-track:linear-gradient(180deg,#121016,#26222b 55%,#141217);--v-track-border:#efdcc22b;--v-track-shadow:inset 0 2px 4px #0000008a,0 1px 0 #ffffff0e;--v-dot:#f4e4cd47;--v-dot-active:#ffb7a1;--v-dot-glow:0 0 0 1px #ff9e8b42,0 0 7px #ff82696b;--v-fill-bg:linear-gradient(90deg,#e5cea83d 0%,#cbb994 20%,#f5ead4 54%,#e9d6ad 100%);--v-fill-shadow:0 1px 2px #0006,inset 0 1px #ffffff6b;--v-fill-shadow-apex:0 1px 3px #00000061,0 0 12px #ffcc8c4d,inset 0 1px #ffffffa3;--v-knob-bg:radial-gradient(circle at 30% 32%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 70% 32%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 50% 51%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 30% 69%,#ffe9c9 0 1.3px,transparent 1.7px),radial-gradient(circle at 70% 69%,#ffe9c9 0 1.3px,transparent 1.7px),linear-gradient(135deg,#ff8a6c 0%,#db4d39 48%,#9c2820 100%);--v-knob-border:1px solid #ffe9cd8f;--v-knob-shadow:0 2px 6px #0000007a,0 0 0 1px #ffe6c470,0 0 14px #ff775a3d,inset 0 0 0 2px #ffe1c333,inset 0 1px #ffffff47;--v-knob-shadow-glow:0 2px 6px #0000007a,0 0 0 2px #ffe9cb8f,0 0 17px #ff775a75,0 0 26px #ffc48c2e,inset 0 0 0 2px #ffe1c342,inset 0 1px #ffffff57;--v-ink-aura:#fae0b64d;--v-ink-streak:#49341c30;--v-ink-edge:#fff6d657}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=ink] .jVj4Ka_inner{background-position:0 0,11px 7px,0 0;background-size:23px 19px,37px 29px,auto}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=ink] .jVj4Ka_variantFill:before{content:\"\";pointer-events:none;background:repeating-linear-gradient(104deg,transparent 0 5px,var(--v-ink-streak) 5px 6px,transparent 6px 11px);border-radius:999px;position:absolute;inset:1px 3px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=ink] .jVj4Ka_variantFill:after{content:\"\";pointer-events:none;background:linear-gradient(90deg,transparent,var(--v-ink-edge));border-radius:0 999px 999px 0;width:12px;position:absolute;top:0;bottom:0;right:0}.jVj4Ka_variantInk{pointer-events:none;left:var(--effort-thumb-x,14px);background:radial-gradient(ellipse at 50% 50%,var(--v-ink-aura,#1f2937) 0%,transparent 68%);filter:blur(2px);opacity:.46;border-radius:50%;width:42px;height:32px;animation:5.6s ease-in-out infinite jVj4Ka_effort-ink-breathe;position:absolute;top:50%;translate:-50% -50%}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide]{--v-radius:16px;--v-text:#123f47;--v-label:#3e6d75;--v-status:#087f8c;--v-status-strong:#0d6875;--v-status-glow:0 0 14px #22d3ee38;--v-caption:#608a92;--v-active:#0e7490;--v-focus:#0891b2;--v-status-tracking:.035em;--v-label-tracking:.1em;--v-surface:radial-gradient(ellipse at 12% 0%,#7dd3fc3b,transparent 46%),linear-gradient(150deg,#f3fdfb 0%,#e5f8f6 48%,#def3f1 100%);--v-border:#bce4e1;--v-shadow:0 14px 34px #0865742b,0 2px 6px #0e749014,inset 0 1px #ffffffe6;--v-glow:linear-gradient(135deg,#2dd4bf57,#38bdf838 50%,#14b8a640);--v-glow-opacity:.48;--v-control-bg:#0891b214;--v-control-hover:#0891b226;--v-control-border:#0891b22e;--v-popover:#edfaf9;--v-popover-shadow:0 8px 24px #08526430;--v-track:linear-gradient(180deg,#083d49 0%,#0b606c 48%,#083c48 100%);--v-track-border:#7bcfcc;--v-track-shadow:inset 0 2px 5px #021b258f,0 1px 0 #ffffffbd,0 0 12px #2dd4bf29;--v-dot:#b7f1ec66;--v-dot-active:#fff;--v-dot-glow:0 0 0 1px #67e8f957,0 0 8px #22d3eec7;--v-fill-bg:linear-gradient(90deg,#0d9488 0%,#22d3c5 38%,#67e8f9 68%,#d5fff7 100%);--v-fill-height:11px;--v-fill-shadow:0 0 12px #22d3ee85,inset 0 1px #ffffffb8;--v-fill-shadow-apex:0 0 18px #22d3eeb8,0 0 28px #2dd4bf57,inset 0 1px #ffffffd1;--v-knob-bg:radial-gradient(circle at 34% 28%,#fff 0%,#d5fff8 24%,#7deeea 55%,#10a7b8 100%);--v-knob-border:1px solid #ffffffdb;--v-knob-radius:56% 44% 52% 48% / 60% 56% 44% 40%;--v-knob-shadow:0 3px 10px #0858695c,0 0 0 1px #7de8e361,0 0 15px #22d3ee70,inset 0 2px 3px #fffffff2,inset 0 -3px 5px #086c794d;--v-knob-shadow-glow:0 3px 12px #08586961,0 0 0 2px #bafaf47a,0 0 22px #22d3ee9e,0 0 32px #2dd4bf47,inset 0 2px 3px #fffffffa,inset 0 -3px 5px #086c7942}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide]{--v-text:#e1fffa;--v-label:#9bd2d3;--v-status:#67e8f9;--v-status-strong:#b6f6ff;--v-status-glow:0 0 14px #22d3ee61;--v-caption:#7eb8bd;--v-active:#ccfbf1;--v-focus:#67e8f9;--v-surface:radial-gradient(ellipse at 12% 0%,#22d3ee21,transparent 46%),linear-gradient(150deg,#092831 0%,#0a303a 48%,#082630 100%);--v-border:#67e8f938;--v-shadow:0 14px 36px #0000008f,0 2px 8px #00000047,inset 0 1px #cffafe17;--v-control-bg:#67e8f917;--v-control-hover:#67e8f92b;--v-control-border:#67e8f930;--v-popover:#0a2b34;--v-popover-shadow:0 10px 28px #00000094;--v-track:linear-gradient(180deg,#03161d,#08313b 52%,#04212b);--v-track-border:#67e8f94d;--v-track-shadow:inset 0 2px 5px #0000009e,0 1px 0 #ffffff12,0 0 14px #22d3ee1a;--v-dot:#a5f3fc57;--v-dot-active:#fff;--v-dot-glow:0 0 0 1px #67e8f957,0 0 9px #22d3eee6;--v-fill-bg:linear-gradient(90deg,#0b9b94 0%,#2dd4bf 34%,#67e8f9 66%,#d1fff6 100%);--v-knob-border:1px solid #e0fffd9e;--v-knob-shadow:0 3px 12px #0000008a,0 0 0 1px #7de8f06b,0 0 18px #22d3ee7a,inset 0 2px 3px #fffffff2,inset 0 -3px 5px #045c6c61;--v-knob-shadow-glow:0 3px 12px #0000008a,0 0 0 2px #cbfbf785,0 0 24px #22d3eeb8,0 0 36px #2dd4bf4d,inset 0 2px 3px #fffffffa,inset 0 -3px 5px #045c6c52}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide] .jVj4Ka_trackBg{background:radial-gradient(at 72% 28%,#ffffff1a,#0000 38%)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide] .jVj4Ka_variantFill{overflow:hidden}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide] .jVj4Ka_variantFill:before{content:\"\";pointer-events:none;opacity:.78;background:radial-gradient(at 50% 140%,#0000 52%,#ffffff7a 55% 61%,#0000 64%) 0 0/18px 100% repeat-x;animation:3.2s linear infinite jVj4Ka_effort-tide-wave;position:absolute;inset:0 -24px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide] .jVj4Ka_variantFill:after{content:\"\";pointer-events:none;background:linear-gradient(90deg,#0000,#ffffffc7 46%,#0000);border-radius:999px;height:2px;position:absolute;top:1px;left:3px;right:3px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide][data-effort-stage=high] .jVj4Ka_variantFill:before{animation-duration:2.2s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide][data-effort-stage=apex] .jVj4Ka_variantFill:before{animation-duration:1.45s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide][data-effort-stage=idle] .jVj4Ka_variantFill:before{animation:none}.jVj4Ka_variantTide{pointer-events:none;left:var(--effort-thumb-x,14px);z-index:0;width:42px;height:32px;position:absolute;top:50%;translate:-50% -50%}.jVj4Ka_variantTide i{opacity:0;background:radial-gradient(circle at 34% 28%,#fffffff5,#a5f3fc4d 50%,#0000 78%);border:1px solid #ffffffa8;border-radius:50%;width:5px;height:5px;margin-left:-2.5px;animation:3.6s cubic-bezier(.25,.46,.45,.94) infinite jVj4Ka_effort-tide-bubble;position:absolute;top:67%;left:50%;box-shadow:0 0 4px #a5f3fc5c}.jVj4Ka_variantTide i:first-child{--tide-drift:5px;width:5px;height:5px;margin-left:5px}.jVj4Ka_variantTide i:nth-child(2){--tide-drift:-4px;width:4px;height:4px;margin-left:-11px;animation-delay:1.2s}.jVj4Ka_variantTide i:nth-child(3){--tide-drift:2px;width:3px;height:3px;margin-left:1px;animation-delay:2.35s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami]{--v-radius:13px;--v-text:#2a294a;--v-label:#636386;--v-status:#5546c9;--v-status-strong:#4338ca;--v-status-glow:0 0 12px #818cf84d;--v-caption:#8180a0;--v-active:#4338ca;--v-focus:#6366f1;--v-status-weight:700;--v-status-tracking:.045em;--v-label-tracking:.12em;--v-surface:linear-gradient(128deg,#ffffffa8 0 28%,transparent 28.2% 100%),linear-gradient(232deg,#c4b5fd33 0 32%,transparent 32.2% 100%),linear-gradient(152deg,#f9f8ff 0%,#eef0ff 55%,#edf9ff 100%);--v-border:#d2d3f2;--v-shadow:0 3px 0 #6366f11f,0 14px 30px #4338ca21,inset 0 1px #fffffff2;--v-glow:linear-gradient(135deg,#60a5fa47,#a78bfa38 52%,#f472b62e);--v-glow-opacity:.4;--v-glow-blur:14px;--v-control-bg:#6366f112;--v-control-hover:#6366f124;--v-control-border:#6366f12b;--v-popover:#f6f5ff;--v-popover-shadow:0 8px 24px #4338ca2e;--v-track:linear-gradient(135deg,#d9e4ff 0%,#e3ddff 38%,#f3e5ff 68%,#dceeff 100%);--v-track-border:#c2c8ef;--v-track-radius:6px;--v-track-shadow:inset 0 1px 2px #1e293b29,0 1px 0 #ffffffeb,0 2px 4px #4338ca14;--v-dot:#4f46e547;--v-dot-active:#4f46e5;--v-dot-glow:0 0 0 1px #4f46e53d,0 0 7px #818cf87a;--v-fill-bg:linear-gradient(118deg,#38bdf8 0%,#60a5fa 16%,#818cf8 34%,#c084fc 58%,#f0abfc 78%,#fda4af 100%);--v-fill-height:9px;--v-fill-radius:3px;--v-fill-shadow:0 1px 0 #ffffff9e,0 2px 5px #6366f13d;--v-fill-shadow-apex:0 1px 0 #ffffffb8,0 3px 8px #6366f147,0 0 15px #a78bfa75;--v-knob-bg:radial-gradient(circle at 28% 22%,#fffffff5,transparent 42%),conic-gradient(from 130deg at 50% 50%,#fff 0 18%,#bfdbfe 18% 40%,#c7d2fe 40% 58%,#f5d0fe 58% 78%,#e0e7ff 78% 100%);--v-knob-border:1px solid #fffffff0;--v-knob-radius:4px 15px 4px 15px;--v-knob-shadow:0 2px 0 #4338ca52,0 5px 10px #4338ca3d,0 0 0 1px #818cf847,inset 0 2px 2px #fffffff5;--v-knob-shadow-glow:0 2px 0 #4338ca57,0 5px 11px #4338ca42,0 0 0 2px #a5b4fc70,0 0 17px #a78bfa8a,0 0 26px #f472b638,inset 0 2px 2px #fff}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami]{--v-text:#f2efff;--v-label:#bab6df;--v-status:#c4b5fd;--v-status-strong:#ede9fe;--v-status-glow:0 0 13px #a78bfa61;--v-caption:#918fbd;--v-active:#ede9fe;--v-focus:#a5b4fc;--v-surface:linear-gradient(128deg,#818cf824 0 28%,transparent 28.2% 100%),linear-gradient(232deg,#c084fc1f 0 32%,transparent 32.2% 100%),linear-gradient(152deg,#1b1932 0%,#1b2340 55%,#23203c 100%);--v-border:#a5b4fc40;--v-shadow:0 3px 0 #00000047,0 14px 34px #00000085,inset 0 1px #e0e7ff1f;--v-control-bg:#a5b4fc1a;--v-control-hover:#a5b4fc2e;--v-control-border:#a5b4fc36;--v-popover:#201d3d;--v-popover-shadow:0 10px 28px #00000094;--v-track:linear-gradient(135deg,#10132a 0%,#1c1b3f 38%,#252044 68%,#101c31 100%);--v-track-border:#a5b4fc47;--v-track-shadow:inset 0 1px 2px #0000007a,0 1px 0 #ffffff14,0 2px 8px #0000003d;--v-dot:#c4b5fd5c;--v-dot-active:#fff;--v-dot-glow:0 0 0 1px #c4b5fd57,0 0 9px #a78bfacc;--v-knob-bg:radial-gradient(circle at 28% 22%,#fffffff0,transparent 42%),conic-gradient(from 130deg at 50% 50%,#fff 0 16%,#93c5fd 16% 38%,#a5b4fc 38% 57%,#f0abfc 57% 77%,#c4b5fd 77% 100%);--v-knob-border:1px solid #ffffffb3;--v-knob-shadow:0 2px 0 #1e1b4b8f,0 5px 12px #0006,0 0 0 1px #a5b4fc70,0 0 15px #818cf85c,inset 0 2px 2px #ffffffdb;--v-knob-shadow-glow:0 2px 0 #1e1b4b94,0 5px 13px #0000006b,0 0 0 2px #c4b5fd9e,0 0 22px #a78bfab8,0 0 32px #f472b647,inset 0 2px 2px #ffffffeb}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami] .jVj4Ka_trackBg{background:linear-gradient(120deg,#0000 0 23%,#ffffff57 23.2% 24%,#0000 24.2% 100%),linear-gradient(60deg,#0000 0 61%,#6366f11a 61.2% 62%,#0000 62.2% 100%)}body[data-ds-dark-theme] .jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami] .jVj4Ka_trackBg{background:linear-gradient(120deg,#0000 0 23%,#e0e7ff17 23.2% 24%,#0000 24.2% 100%),linear-gradient(60deg,#0000 0 61%,#c4b5fd13 61.2% 62%,#0000 62.2% 100%)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami] .jVj4Ka_variantFill:before{content:\"\";pointer-events:none;background:repeating-linear-gradient(116deg,#0000 0 11px,#ffffff52 11px 12px,#0000 12px 24px,#2b2f6621 24px 25px);position:absolute;inset:0}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami] .jVj4Ka_variantFill:after{content:\"\";pointer-events:none;opacity:0;background:linear-gradient(90deg,#0000,#ffffffd1,#0000);width:20%;animation:4.2s cubic-bezier(.22,.61,.36,1) infinite jVj4Ka_effort-origami-glint;position:absolute;top:-3px;bottom:-3px;left:-26%;transform:skew(28deg)}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami][data-effort-stage=high] .jVj4Ka_variantFill:after{animation-duration:3s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami][data-effort-stage=apex] .jVj4Ka_variantFill:after{animation-duration:2.1s}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami][data-effort-stage=idle] .jVj4Ka_variantFill:after{opacity:0;animation:none}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami] .jVj4Ka_variantSweep{background:linear-gradient(90deg,#0000,#fffffff5 44%,#dbeafe 62%,#0000);box-shadow:0 0 10px #a5b4fcd9,0 0 18px #f472b661}@keyframes jVj4Ka_effort-aurora-sweep{0%{opacity:0;left:-35%}12%{opacity:1}72%{opacity:.8}to{opacity:0;left:125%}}@keyframes jVj4Ka_effort-pixel-scan{0%{left:-32%}to{left:108%}}@keyframes jVj4Ka_effort-coral-ripple{0%{opacity:.8;transform:scale(.9)}65%{opacity:.38}to{opacity:0;transform:scale(2.4)}}@keyframes jVj4Ka_effort-orbit-spin{to{rotate:360deg}}@keyframes jVj4Ka_effort-vinyl-glint{0%{opacity:0;transform:translate(0)skew(-24deg)}12%{opacity:1}62%{opacity:.78}to{opacity:0;transform:translate(520%)skew(-24deg)}}@keyframes jVj4Ka_effort-ink-breathe{0%,to{opacity:.28;scale:.92}50%{opacity:.58;scale:1.1}}@keyframes jVj4Ka_effort-tide-wave{0%{transform:translate(0)}to{transform:translate(-18px)}}@keyframes jVj4Ka_effort-tide-bubble{0%{opacity:0;transform:translateY(3px)scale(.65)}14%{opacity:.8}66%{opacity:.55}to{opacity:0;transform:translate(var(--tide-drift,0px),-15px) scale(1.12)}}@keyframes jVj4Ka_effort-origami-glint{0%{opacity:0;transform:translate(0)skew(28deg)}14%{opacity:1}64%{opacity:.72}to{opacity:0;transform:translate(530%)skew(28deg)}}@media (width<=420px){.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_inner{padding:12px 12px 10px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_trackWrapper{height:30px}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-effort-visual-variant] .jVj4Ka_levelLabel{font-size:9px}}@media (prefers-reduced-motion:reduce){.jVj4Ka_variantSweep,.jVj4Ka_variantWave i{opacity:0}.jVj4Ka_variantOrbit{animation:none;rotate:0deg}.jVj4Ka_variantInk{opacity:.36;animation:none}.jVj4Ka_variantTide i,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=vinyl] .jVj4Ka_variantFill:after,.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=origami] .jVj4Ka_variantFill:after{opacity:0;animation:none}.jVj4Ka_panel:not(.jVj4Ka_claude)[data-slider-style=tide] .jVj4Ka_variantFill:before{animation:none;transform:none}}.jVj4Ka_shortcutToast{z-index:10001;box-sizing:border-box;pointer-events:none;user-select:none;background:var(--dsw-alias-bg-overlay,#1f1f22);max-width:calc(100vw - 32px);color:var(--dsw-alias-label-primary,#fff);letter-spacing:.01em;white-space:nowrap;text-overflow:ellipsis;border-radius:999px;align-items:center;gap:6px;padding:8px 14px;font-family:inherit;font-size:12px;font-weight:500;line-height:18px;animation:.16s cubic-bezier(.22,.61,.36,1) jVj4Ka_effortShortcutToastIn;display:inline-flex;position:fixed;bottom:32px;left:50%;overflow:hidden;transform:translate(-50%);box-shadow:0 8px 24px #00000029,0 1px 2px #0000001a}.jVj4Ka_shortcutToastIcon{color:var(--dsw-alias-state-success-primary,#16a34a);font-size:12px;font-weight:700;line-height:18px}@keyframes jVj4Ka_effortShortcutToastIn{0%{opacity:0;transform:translate(-50%,6px)}to{opacity:1;transform:translate(-50%)}}@media (prefers-reduced-motion:reduce){.jVj4Ka_shortcutToast{animation:none}}";
		const tagId$4 = "@txc2768651338/dsh-effort-slider/effort.module.css";
		if (typeof document !== "undefined") {
			let tag = document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$4) + "]");
			if (tag === null) {
				tag = document.createElement("style");
				tag.dataset.plugin = "@txc2768651338/dsh-effort-slider";
				tag.dataset.pluginCss = tagId$4;
				document.head.appendChild(tag);
			}
			if (tag.textContent !== css$4) tag.textContent = css$4;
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
			"claudeMemoryChip": "jVj4Ka_claudeMemoryChip",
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
			"effortShortcutToastIn": "jVj4Ka_effortShortcutToastIn",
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
			"memoryChip": "jVj4Ka_memoryChip",
			"overlayHint": "jVj4Ka_overlayHint",
			"panel": "jVj4Ka_panel",
			"pointLight": "jVj4Ka_pointLight",
			"pointLightOn": "jVj4Ka_pointLightOn",
			"range": "jVj4Ka_range",
			"rangeGlow": "jVj4Ka_rangeGlow",
			"retry": "jVj4Ka_retry",
			"ripple": "jVj4Ka_ripple",
			"shortcutToast": "jVj4Ka_shortcutToast",
			"shortcutToastIcon": "jVj4Ka_shortcutToastIcon",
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
		const css$3 = "._6OYnma_card{--codex-surface:#fff;--codex-border:#0000001f;--codex-text:#0d0d0d;--codex-muted:#898989;--codex-hover:#0000000b;--codex-error:#c93634;--codex-focus:#2b68cb;--codex-ease:ease;--codex-ease-out:cubic-bezier(.2, .8, .2, 1);--codex-ease-scroll:cubic-bezier(.22, 1, .36, 1);--codex-title:#2b68cb;--codex-blue:#2b68cb;--codex-track:#e5e4e4;--codex-max-text:#7744c4;--codex-max-blue:#3a4ebd;--codex-purple:#844fcc;--codex-violet:#5134ad;--codex-max-glow:#bd8dff;--codex-max-ice:#adaaff;--codex-model:#777;--codex-model-hover-bg:#eee;--codex-model-hover-text:#303030;--codex-tick:#adadad;--codex-tick-on:#ffffff4d;--codex-tick-hover:#7f7f7f;--codex-tick-hover-on:#ffffff73;--codex-knob:#fff;--codex-knob-shadow:0 1px 4px #00000078, 0 0 0 1px #0000000f;--codex-knob-hover-shadow:0 1px 6px #00000087, 0 0 0 1px #0000000f;--codex-shadow:0 8px 24px #0000001a;box-sizing:border-box;border:1px solid var(--codex-border);background:var(--codex-surface);width:100%;min-width:0;box-shadow:var(--codex-shadow);color:var(--codex-text);font-family:var(--dsw-font-family,inherit);border-radius:16px;padding:12px;animation:.13s both _6OYnma_codex-fade-in;position:relative;overflow:hidden}body[data-ds-dark-theme] ._6OYnma_card{--codex-surface:#2d2d2d;--codex-border:#ffffff14;--codex-text:#fcfcfc;--codex-muted:#ffffff80;--codex-hover:#ffffff0b;--codex-error:#ff6764;--codex-focus:#339cff;--codex-title:#4c9bfe;--codex-blue:#4c9bfe;--codex-track:#3e3e3e;--codex-max-text:#b98cff;--codex-model:#ffffff9e;--codex-model-hover-bg:#3c3b3b;--codex-model-hover-text:#fff;--codex-tick:#ffffff38;--codex-tick-on:#ffffff4d;--codex-tick-hover:#ffffff73;--codex-tick-hover-on:#ffffff73;--codex-shadow:0 16px 32px -8px #00000030}._6OYnma_codex{corner-shape:round;min-width:0;position:relative}._6OYnma_heading{text-align:center;flex-direction:column;align-items:center;gap:2px;padding:0 20px 10px;display:flex}._6OYnma_title{max-width:100%;color:var(--codex-title);text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:600;line-height:18px;transition:color .15s;overflow:hidden}._6OYnma_title[data-error]{color:var(--codex-error)}._6OYnma_codex[data-max] ._6OYnma_title{color:var(--codex-max-text)}._6OYnma_codex[data-max] ._6OYnma_title[data-error]{color:var(--codex-error)}._6OYnma_model{corner-shape:round;min-width:0;max-width:100%;color:var(--codex-model);font:inherit;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:999px;justify-content:center;align-items:center;gap:2px;margin:0;padding:4px 10px;font-size:12px;line-height:16px;transition:background-color .12s,color .12s;display:inline-flex}._6OYnma_modelName{text-overflow:ellipsis;min-width:0;overflow:hidden}._6OYnma_model svg{flex:none}._6OYnma_model:hover:not(:disabled){background:var(--codex-model-hover-bg);color:var(--codex-model-hover-text)}._6OYnma_model:disabled,._6OYnma_reset:disabled{cursor:default}._6OYnma_memoryChip{border:1px solid var(--codex-tick);min-width:0;max-width:100%;color:var(--codex-model);font:inherit;white-space:nowrap;text-overflow:ellipsis;cursor:pointer;background:0 0;border-radius:999px;justify-content:center;align-items:center;margin:0;padding:2px 8px;font-size:11px;line-height:15px;transition:background-color .12s,color .12s;display:inline-flex;overflow:hidden}._6OYnma_memoryChip:hover{background:var(--codex-model-hover-bg);color:var(--codex-model-hover-text)}._6OYnma_memoryChip:focus-visible{outline:2px solid var(--codex-focus);outline-offset:2px}._6OYnma_reset{z-index:2;width:22px;height:22px;color:var(--codex-muted);cursor:pointer;background:0 0;border:0;border-radius:6px;justify-content:center;align-items:center;margin:0;padding:0;display:inline-flex;position:absolute;top:-4px;right:-4px}._6OYnma_reset:hover:not(:disabled){background:var(--codex-hover);color:var(--codex-text)}._6OYnma_slider{corner-shape:round;cursor:pointer;touch-action:none;user-select:none;border-radius:999px;outline:none;height:32px;margin:0 2px;position:relative}._6OYnma_slider:focus-visible,._6OYnma_model:focus-visible,._6OYnma_reset:focus-visible,._6OYnma_retry:focus-visible{outline:2px solid var(--codex-focus);outline-offset:2px}._6OYnma_slider[aria-disabled=true]{cursor:default;opacity:1}._6OYnma_slider[aria-disabled=true] ._6OYnma_thumb{pointer-events:none}._6OYnma_track{corner-shape:round;background:var(--codex-track);border-radius:999px;height:24px;position:absolute;inset:4px 0;overflow:hidden}._6OYnma_fill,._6OYnma_max,._6OYnma_stars,._6OYnma_stars i,._6OYnma_thumb,._6OYnma_tick:after,._6OYnma_burst i{corner-shape:round}._6OYnma_fill{border-radius:inherit;background:var(--codex-blue);transform-origin:0;transition:transform .14s var(--codex-ease-scroll);position:absolute;inset:0}._6OYnma_max{border-radius:inherit;background:linear-gradient(90deg, var(--codex-max-blue), var(--codex-purple) 52%, var(--codex-violet));opacity:0;transition:opacity .18s;position:absolute;inset:0}._6OYnma_codex[data-max] ._6OYnma_max{opacity:1}._6OYnma_max:before,._6OYnma_max:after{content:\"\";animation-play-state:paused;position:absolute}._6OYnma_max:before{background:radial-gradient(ellipse, var(--codex-max-ice), #a095ffd9 22%, transparent 58%);animation:2.8s linear -.45s infinite _6OYnma_codex-max-flow;inset:-50% -25%}._6OYnma_max:after{background:radial-gradient(ellipse, #d6a2ff, var(--codex-max-glow) 20%, transparent 55%);animation:4.2s linear -1.65s infinite _6OYnma_codex-max-bloom;inset:-40% -30%}._6OYnma_codex[data-max] ._6OYnma_max:before,._6OYnma_codex[data-max] ._6OYnma_max:after{animation-play-state:running}._6OYnma_stars{opacity:0;pointer-events:none;transition:opacity .18s;position:absolute;inset:0}._6OYnma_codex[data-max] ._6OYnma_stars{opacity:1}._6OYnma_stars i{animation:_6OYnma_codex-star-drift var(--pdur) linear var(--pdelay) infinite;background:#fff;border-radius:50%;animation-play-state:paused;display:block;position:absolute;box-shadow:0 0 3px #e0d6ff8c}._6OYnma_codex[data-max] ._6OYnma_stars i{animation-play-state:running}._6OYnma_ticks{pointer-events:none;position:absolute;inset:0}._6OYnma_tick{pointer-events:auto;width:24px;height:24px;transition:opacity .15s;position:absolute;top:50%;transform:translate(-50%,-50%)}._6OYnma_tick:after{content:\"\";background:var(--codex-tick);pointer-events:none;border-radius:50%;width:5px;height:5px;transition:transform .12s,background-color .12s;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}._6OYnma_tickOn:after{background:var(--codex-tick-on)}._6OYnma_slider:not([aria-disabled=true]) ._6OYnma_tick:hover:after{background:var(--codex-tick-hover);transform:translate(-50%,-50%)scale(1.6)}._6OYnma_slider:not([aria-disabled=true]) ._6OYnma_tickOn:hover:after{background:var(--codex-tick-hover-on)}._6OYnma_codex[data-max] ._6OYnma_tick{opacity:0;pointer-events:none}._6OYnma_thumbPosition{pointer-events:none;transition:transform .14s var(--codex-ease-scroll);position:absolute;inset:0}._6OYnma_thumb{z-index:1;background:var(--codex-knob);width:28px;height:28px;box-shadow:var(--codex-knob-shadow);pointer-events:auto;transition:transform .14s var(--codex-ease-out), box-shadow .14s var(--codex-ease);display:block;position:absolute;top:50%;left:14px;transform:translate(-50%,-50%);border-radius:50%!important}._6OYnma_thumb:hover{box-shadow:var(--codex-knob-hover-shadow);transform:translate(-50%,-50%)scale(1.1)}._6OYnma_burst{pointer-events:none;position:absolute;top:50%;left:14px}._6OYnma_burst i{background:#b98cff;border-radius:50%;width:3px;height:3px;animation:.28s ease-out .14s both _6OYnma_codex-burst;position:absolute;box-shadow:0 0 3px #b98cff40}._6OYnma_srOnly{white-space:nowrap;clip-path:inset(50%);border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}._6OYnma_empty{color:var(--codex-muted);text-align:center;padding:4px 7px 1px;font-size:12px;line-height:1.45}._6OYnma_emptyHint{overflow-wrap:anywhere;margin-top:4px;font-size:10px;line-height:1.45}._6OYnma_retry{border:1px solid var(--codex-border);color:var(--codex-text);font:inherit;cursor:pointer;background:0 0;border-radius:7px;margin-top:4px;padding:2px 12px;font-size:11px}._6OYnma_retry:hover{background:var(--codex-hover)}@keyframes _6OYnma_codex-fade-in{0%{opacity:0}to{opacity:1}}@keyframes _6OYnma_codex-max-flow{0%{opacity:0;transform:translate(65%)scaleX(.82)}12%{opacity:.95}88%{opacity:.8}to{opacity:0;transform:translate(-65%)scaleX(1.02)}}@keyframes _6OYnma_codex-max-bloom{0%{opacity:0;transform:translate(65%)scaleX(.7)}12%{opacity:.9}88%{opacity:1}to{opacity:0;transform:translate(-65%)scale(1)}}@keyframes _6OYnma_codex-star-drift{0%{transform:translate(-50%, -50%) translate(calc(var(--dx) * .5), calc(var(--dy) * -.5));opacity:0}20%{opacity:.7}80%{opacity:.8}to{transform:translate(-50%, -50%) translate(calc(var(--dx) * -.5), calc(var(--dy) * .5));opacity:0}}@keyframes _6OYnma_codex-burst{0%{transform:translate(-50%, -50%) translate(calc(var(--bx) * .45), calc(var(--by) * .45)) scale(.5);opacity:0}18%{transform:translate(-50%, -50%) translate(calc(var(--bx) * .72), calc(var(--by) * .72)) scale(1);opacity:.65}to{transform:translate(-50%, -50%) translate(var(--bx), var(--by)) scale(.5);opacity:0}}@media (prefers-reduced-motion:reduce){._6OYnma_card,._6OYnma_card *,._6OYnma_card :before,._6OYnma_card :after{transition:none!important;animation:none!important}._6OYnma_burst{display:none}}";
		const tagId$3 = "@txc2768651338/dsh-effort-slider/codex.module.css";
		if (typeof document !== "undefined") {
			let tag = document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$3) + "]");
			if (tag === null) {
				tag = document.createElement("style");
				tag.dataset.plugin = "@txc2768651338/dsh-effort-slider";
				tag.dataset.pluginCss = tagId$3;
				document.head.appendChild(tag);
			}
			if (tag.textContent !== css$3) tag.textContent = css$3;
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
			"memoryChip": "_6OYnma_memoryChip",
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
		const clampIndex$2 = (index, count) => Math.max(0, Math.min(Math.max(0, count - 1), index));
		/** Avoid division by zero and missing Rect implementations in DOM smoke tests. */
		const pointerIndex = (event, element, count, fallback) => {
			if (element === null || typeof element.getBoundingClientRect !== "function") return fallback;
			const box = element.getBoundingClientRect();
			if (!(box.width > 0)) return fallback;
			const ratio = Math.max(0, Math.min(1, (event.clientX - box.left - 14) / Math.max(1, box.width - 28)));
			return Math.round(ratio * Math.max(0, count - 1));
		};
		function CodexSlider(props) {
			const { levels, appliedIndex, resetIndex, contextKey, modelName, disabled, writeError, memorySuggestion, labels, emptyState, onCommit, onReset, onSelectModel, onGestureStart, onGestureEnd } = props;
			const count = levels.length;
			const safeApplied = clampIndex$2(appliedIndex, count);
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
				const next = clampIndex$2(appliedIndex, count);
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
				const clamped = clampIndex$2(next, count);
				if (clamped === previewRef.current) return clamped;
				const previous = levels[clampIndex$2(previewRef.current, count)];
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
			const level = levels[clampIndex$2(preview, count)];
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
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									className: codex_module_css_default.title,
									"data-effort-value": "true",
									"data-error": writeError || void 0,
									children: displayedTitle
								}),
								modelName.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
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
								}),
								memorySuggestion !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: codex_module_css_default.memoryChip,
									"data-effort-memory-suggestion": "true",
									title: memorySuggestion.title,
									onClick: memorySuggestion.onApply,
									children: memorySuggestion.label
								})
							]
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
		//#region \0dsh-effort-image:assets/fish/fish-idle.webp.mjs
		var fish_idle_webp_default = "data:image/webp;base64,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";
		//#endregion
		//#region \0dsh-effort-image:assets/fish/fish-grabbed-strip.webp.mjs
		var fish_grabbed_strip_webp_default = "data:image/webp;base64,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";
		//#endregion
		//#region \0dsh-effort-image:assets/fish/fish-sparks.webp.mjs
		var fish_sparks_webp_default = "data:image/webp;base64,UklGRpQFAABXRUJQVlA4WAoAAAAQAAAANgAANQAAQUxQSCQBAAABcBxJUhyJwAIxHoD/Fu3gwUgWEEjag2l6r29EMJAkJc4qxS6luSG8YfnqEVcRWSOfFTUzLWQSs+7tOI62c0nI9cGOZ5J5M+nDXknNgeXLdhzDqYnm+xjHVgLNO+iaaN4bJhSIHQBIGgFJI2B5YAnN+wf6Z572ifkJ9AZ99JoDRwOxuFA0FONpt6JwtL8oUiqwGLCIU4HF/EVTFThHFB1ZFIcVuOY4CnsxYFlt0GsKZXNi0DLw2SVt4xiwDMiS0d9jFAMMyUngDd0SYlBSAt9DQI4PlQD/P4wdn1A5wGWYeIsdJgSj6/Bkb9BJcWuaqJV32EzM+Y5afbQuPLh9C1PQuiQxmM0DYqSWyme8Bm7itU0nEK/tc9PVjNmdOpn/3Av/gLEAVlA4IEoEAADwFwCdASo3ADYAPiEMhEIhhv/UBgCBLYAZa/5IE/Rvyg9lSu/zH7y5O/zx/uelt9gHqJ/5TqReYD9qvR0/YD3h+gB/Vf9V1ivoAftH6av7VfB1+1v7ke1xmAHZr/MPxd6Is/XQFY8K2bY2fOpzuPPHsBfxr+kf7j+zcK5+0BQPnO6pMb3kPdltdLkZnD0vLJ4zJB4NOvNZlDrTyQmXz/f4M8jPjRtFpL7Gs07sCjQXRl14sgzfyKg5RizueXM9Jw6zfdo/VPyQAAD+/+Wmyq/iX7CYiVP865VAZ0U0jAzv1ZRZrff7kGCuR7aGK7u8+kFE2mvSx7afzyqXnivwepKE0+HABpbC2C1l2CiU/u+cRlJ3Qfj9lFf4vadt8gKg8PhuArSP/aAZAYXr4ed3hTrMmr8o+Yrjd800SdCNgmybn+JhWXrNnkpyJrS1u7T2jZJ+GFuka3OM85XLp4jQIG7AhXledy1GEH29sdw5isben4FR2rAd1lVCtv3xNGNu/5/RT/+XkuV8IBE2MT/q5a9tT3YlEAY0imWkrxB95HnSuGNrYlpWZIjKJ/7WCJsKvb7Lhdqfp3/XpkACtEHffGX9+ABcgLyf2etVmZ0H25i/91b5GTQXqcVHnTjxjc9t/9uk3DyJSO5rFSY/G+DMIeZbbv5Z5XTcN6Zg25m8NRtJiMSNuGXVOnvWyX1uEdawMZD9KNhwydN6s7Hvk2l2vzhxhToN9V643AMRL+JJElaT+YjYPTLhV/ASwDz3SDEL8A7v7OuefrcGBvafEb5jYyN84/BLiwHXf2n7/xDX4BOk2FytO+DI1nrxQ9yyjxkfDoV3dP0Vp1g19iDnn4RJnF+d6EsYrP3X51Q/rSZf+GUguaccgzLnB/sX3jHUF1YMy9L5qgKjLz+jTepdM+ZlHFwLC8ofuOngadGfzPx5fdsvljDSWjYuIYGNquEm0deoas1qwpES7uRqRLbj647T8DQV24aGt1vTJtKGfQBX6st/SJXPGWXILJDfwOeIYD3bhaxpQ/DBqyE33bjK4s8/law/+c/ohXPVzP8z6vqy6OUX2fD5uutqlKIgzZfRS64KRnDQ2VrBYqx0qRrzDonIVaeKZhEVbb+PiM2E1nZnxvFfQlCNKjTLGdR5o+b1o5ccg3qfiZX6t862OT48eMwvZlq9N0Lbs1/lcCYIeyrYfnySOMOV+TnvV0jIWdT9PZTrTEhjxJjDban7SxmK4LTJEgqmM2y86bXnG0aUtLO5TUY6OKdBYUSOP7M04faj6xMWd8T8jigORm2joXrgplVxhfsYoOkXImpUMiJJKsRvBawJ5Kb/uw/ox0qJo/8F+UewH1fZDivo42T1t+eLN2wGfQKjrq5U+Ab/4IIQC8Epdv74eGtfnEAd5APvVjZXV1t0f9NIjjtmVuuV/ZpT+I/8e9dm7ee48jik7plgHxYX+LM8F1ZhbDPZl3EAAAA=";
		//#endregion
		//#region \0dsh-effort-image:assets/fish/fish-tail.webp.mjs
		var fish_tail_webp_default = "data:image/webp;base64,UklGRhILAABXRUJQVlA4WAoAAAAQAAAAswAARAAAQUxQSIUDAAABBlqQZJu2rfmubdu2bdu2bZv72rZt27Zt2+b4OGuvNdZ8e4/3PntGxATgP3a9ovKqQcAjIRSMp00XCthRAqkIeK5JXrL8IoEHFDCaDsPJqwTIel3J3G4UOUu2G/m/fF4sr9dmyfWanE72fxPsAXidxklRYtzFl+MOYbFf2OEIeBvL1lXivMg2kSz9wXEGYJEN4n3EFZisi/uBoyy45+Uh0zWuJn5kDQ8eWIwk5kNcG62uKz84hgnnFRCWuJdx3bZq5A/KcWGowl+2EVwrAzxopgAMuvf2+RJfBjZEDgL2blyhCNhcXQF4Q5b+CB/4onMhfN9aERWADmTdxIdt43NRuf7Fyw0flle/8+6Rdx8G/Uq699zLXl82VDvlfjEv8X0ZdMugAVpaNFU+vZ5eD5SenZcPjaJ8/FWtlBx1UpLUJ54o8F6TEEqY/XXYpgS6xa2NoZRMC67h+95OSTZSkUbXHb1oHU8J2JGS8W2R3RAZOa0nso8iauwIoSVEzk8IobwrXRiQTAbXi7pBrDL4cCkTW1hiLqpFpLxFcqX8x4d9/3QmPVNvYv/gUq4JL8jm9ip6JCpfp3B8vQh42oOjNrn6JDVbjfvkfIpbiaaS9/1ptAJ+nxma0FbWs+T+TI7Kl4j3TVI3hnwkh4dT6mT9ZmLt8qUwk7Rdk91W1uXk4vaQTKVvE+v8ZJr9O+9smztr5Sly/V0jZ+XOkosX+6bzcRp/HR3IRvPr5P75blEkYHlp6uilZ0nfu1tHFo8SMpTf0/3b+xcPb10+c3Tf9g3z2xdNJK+VC2dNHuPpUyK2xTGre/tXAytWbzLrt6/fvmX92oCrzGIsMHONMUvXYtV6s8msMouBBXMxGwCmTZw2cfJ4mCmYPc3MNphmYAzMeEzBmOHG0w+efoONZxTGjJ9opoydPn6SMQAwYrAHozyjxpqJYzF8zPDBfboA6Ah072P6DQQ8w40BADNqyhyzeN6ylTvs9O/RsVnR5KEVULx200Yok0CJNlSU6JGAaLHiIXb0qGECKSBJgyoVyxTPGk8yvBVNmYplTN4EskLG5jVQpWSRgqljSgpIVq5kcWOQN2v2FIICECZimChAtJjhwwQSlKB7iGzZLIlNnzCikrzIWmYA5okMwFCRATiRTmIBv/ZLJjDL8xNKqkDBbQUPikBSCALrQDHTIovJY4zJgkxpk8aOEiqQ+n8ZAFZQOCBmBwAAUCoAnQEqtABFAD4lEIVCIaENNXLyDAEiWQA0MoTXj5dfcfy0/Jn5mrK/ZPwX85OEX+1z9/t/uZ+b/+S/yXsM+7T3AP0i/ynrH/ED3efzb/efjN8DP1o/YD3oPxm9yv+W9QD+wf7vrD/Qo8sn90vhb/b79wPaP/92an9un+C/Hy4Ga4vkA9nZklx3+qcQGk+mbeOv6j9grpF+ir+0gbYMjlZBbxqwumlNj6MPN1qOPHkBGqbi3N2jxDsfMLja/G0Kz1ELaeFwAUN9AEI+jwGIT3KILpMJ14jDpt70N7lsQ45123bpH/kOyQwnq1VHbJls/9HDSG6YPRGLIlz1HfTATN5JPBF2AQbez6gGdPDHW7sdCUUM0qp/RM1eS17kFVKvBRtaFJuJ9ge4DW6WGebn0mXTPmvzyN9uxLmh+eCLWwn1rWnn5D7irpqBRTxw+CGiGH1TadWvpla+lAAA/e1/zkmQjOEJnlBGky7mMTWmm17MuyDv/+b9+8HLrzre/+b9sXqnSD//UssR/vmC2lgpvgG+E5waOOLGm0ZJSbJx9fp3oPoX+WZ6R2JTZ6+c4bpP87VqtGYktxmUe8uyh3PrECPPmVI1h/a8QzYOfQsdEdM3e7KswMtCmx2nQMw+4zQ4SYUcyJsmLI60PgUep9EiJ3igsMnMSbTnbeHePQg50Rt7oPMQwXlT3LLzN+P+Nii09vmA7tyg6I+N/nbz8aoI6FwoW65yGWxrYVntBtX7nYLKVPVM2+P72rvUQVOsqj5kB3hv3X82Gl+xCqXMS85gIfUmO8u2ZzMST+36f0HREVf2Uf0rOuZ+rr9SP0nbhhnGvfTXo8mdg8ooAPxyBvT8yDlrR1xTwwyIHBHdAhcsQfGUxrxSAZ+OUfdCTuXxoFyLPUhZianz9vPMXbnbSw6MIKnT1cPtJ4vckRkCw8gAAuPBtuaG/pkkJnIWGWd3VEdN4zg9qqlV0WsFVgrS0NVhWJGO0hFTthQ3jV9XyRGSeICpRYeLb9N1AS5Pi5BMucF6k6PZukUFgZuzcXD7lNew+rn7LMipPEyEK56vi31OlQ4JCj5G072FLJnupwmvnPuPsFqf26RRvINgmS08rI6hWYKb6xTmhP6CUwGbxtnooTv7mXE0jgCR+bmIhUpqvVYV4zz1uxCuO633mXqBoQm69kwAvwBAcqoMUib27dapGDwGj2yQkK+W1ALxL7875qKFqodIMpya6cs0g29e+QIvSFoIrcJQ8aMLZ5xNIysq5CET7ZRU/wYGIBD9gtuC9XG0vxeyID3WyArkwpeub17e416frVv0NGuqGrht9aMQ50V2zlnmHxRRz2QYVEdFzEn7lXSoZmu8q+oX+dTIUmNweo/VjfPZn7l99hw/k77793LmZ3GPfN5FM+uEd1LFaf0vWig5E17psnSNlKsZK5AjTWSwYFJd+kTWpbx9CKTrMzRMzzFR679lU8cBeb99lss/HTod9aqUTD0Yx7fax5L88nZZssydKyD4UIDhL/y7Ozh97+rCo8pXLfj0XcTtezIesng2MI2mT4XGWYZfkKqUPVXIiV5/7Z9gO8Z8VOUxAw0A7jaI69osTmzcXIKDANYfGgnyPayloaBRnOiglrpuvFy7NmjXjGnJvb8KygEdTbF31N4sdddwIpqQzJ0EfdHMO+uhudoxjtcEpuykPCs9LDipoUCGC/tBjL+9vuQmDZ+I5eC3vfrLz91ZBDQVAX13OTomD2SoCvYpr5tFNhRRXfSI9tWRQQQc//3SIxl5OQ8MbCF85pArocICPDwz7hy1SlRQgKx5AQl0Eoeta19CY8882oLtzwaI2MHu7KIbt0bAsOk6Jcp0BZDE+/oA1mDBmj47xBDmN7czwDnh32jeX+np2U5YUH4EqMQof5lHgBo2SnMUXZlTxLnT2QzjHoJhr2u0blis0iaCY39uTvdcdJcJ9cw603Iwt2jwPzg3Khzyapp6zYDA6vNPZztMl13nCt826uAPYU10ZrGpZ5ln03IjXxai39vgr+OTm+IawAVzSf9/8YXFx3AGf1qAfD2yd0CEeh0imtQnF9n/pJ7JVRrVoPvndb0CXMCIzUz6YHxp0mrxZG8OAAPyNhEe5tDAbiKpPEh7sltzJ4gExa0Mi7PM4G+p4LjgXyI465kQlB+N0HHrEj+7rvWl+E3R0dNFv7VanbZeYVK4qy+wDyTAt0I2fEtZHtRZPtHwL1Mk4gFEEMp5DdU01y3edtGmNo1+XZoowl5u/GtFe/pjbzuuwbZ3gOXVeK9Rl/vx6LacfWa16rob8YvlUSL78ivlUO/MAPwEKj+EemDHQbmMaSo586lg0ejhTHxFz9We+X05/a3B6LPf+fM1kRxvHC6t510HFSpW1+HWamEYClmVornIa9G+9DS57mnpcgySwV3HH/cf83KD2y0ECe54KA4XPLkAvjy0+OXXf3v62ZfgVxSDwxJzQhJsB11JPm2CQ2DybLy1uEZ0KECb1pckZ5kb4Le6HRfgftkuj325aNC45nCgBCjjQAAAAA==";
		//#endregion
		//#region \0dsh-effort-css:src/client/effort/fish.module.css.mjs
		const css$2 = ".C-U2za_card{--fish-text:#16324d;--fish-muted:#5f7b96;--fish-accent:#2c72c4;--fish-accent-strong:#0f6aa8;--fish-accent-bright:#0e7f9e;--fish-title-weight:600;--fish-surface:linear-gradient(155deg, #fcfdff 0%, #f2f9ff 52%, #e7f4fd 100%);--fish-border:#387aba1f;--fish-shadow:0 14px 32px #18407029, 0 2px 6px #18407014, inset 0 1px 0 #ffffffeb;--fish-hover:#2c72c414;--fish-track-top:#eef4ff;--fish-track-bottom:#e2e9f8;--fish-track-ring:#3f78e8;--fish-track-edge:#fffffff2;--fish-track-shadow:0 0 0 2px var(--fish-track-edge), 0 5px 14px #2d68eb29, 0 0 20px #5d98ff33, inset 0 2px 5px #3256a524, inset 0 -1px 0 #fffc;--fish-fill-a:#4584fd;--fish-fill-b:#4489fd;--fish-fill-c:#55a7ff;--fish-fill-gloss:linear-gradient(180deg, #ffffff47 0%, #ffffff17 36%, #fff0 58%, #082c7c24 100%);--fish-fill-shadow:inset 0 1px 0 #ffffff6b, inset 0 0 0 1.5px #ffffff3d, 0 0 10px #4488fd52;--fish-tail-shadow:drop-shadow(0 0 2px #ffffff52);--fish-spark-shadow:drop-shadow(0 1px 2px #2254be3d);--fish-glow:#4c92ff57;--fish-ring-track:#3f78e833;--fish-ring:#3f78e8;--fish-focus:#1f6fc7;--fish-error:#c93634;box-sizing:border-box;border:1px solid var(--fish-border);background:var(--fish-surface);width:100%;min-width:0;box-shadow:var(--fish-shadow);color:var(--fish-text);font-family:var(--dsw-font-family,inherit);border-radius:18px;padding:11px 14px 9px;animation:.16s both C-U2za_fish-card-in;position:relative;overflow:visible}body[data-ds-dark-theme] .C-U2za_card{--fish-text:#e9f4ff;--fish-muted:#92acc4;--fish-accent:#7ecbff;--fish-accent-strong:#a7dfff;--fish-accent-bright:#6ee6ff;--fish-title-weight:560;--fish-surface:linear-gradient(155deg, #15293b 0%, #0e1f30 56%, #0a1726 100%);--fish-border:#82c6ff24;--fish-shadow:0 18px 38px #00000070, 0 2px 6px #00000047, inset 0 1px 0 #ffffff12;--fish-hover:#78c8ff1a;--fish-track-top:#0e2138;--fish-track-bottom:#153451;--fish-track-ring:#3f7be8;--fish-track-edge:#0c1c32e6;--fish-track-shadow:0 0 0 2px var(--fish-track-edge), 0 6px 16px #00000080, 0 0 18px #468cff47, inset 0 2px 5px #00000073, inset 0 -1px 0 #8cc8ff1f;--fish-fill-a:#2e6ee2;--fish-fill-b:#2e79ea;--fish-fill-c:#3a91f5;--fish-fill-gloss:linear-gradient(180deg, #ffffff2e 0%, #ffffff0d 36%, #fff0 58%, #000a1e47 100%);--fish-fill-shadow:inset 0 1px 0 #ffffff38, inset 0 0 0 1.5px #ffffff29, 0 0 10px #3482ff4d;--fish-tail-shadow:drop-shadow(0 0 2px #b4e6ff47);--fish-spark-shadow:drop-shadow(0 1px 2px #00000052);--fish-glow:#4c9eff57;--fish-ring-track:#78b4fa3d;--fish-ring:#63b4ff;--fish-focus:#67bcff;--fish-error:#ff7a75}.C-U2za_fish{min-width:0;position:relative}.C-U2za_reset{z-index:3;width:26px;height:26px;color:var(--fish-muted);cursor:pointer;background:0 0;border:0;border-radius:8px;justify-content:center;align-items:center;margin:0;padding:0;transition:background-color .12s,color .12s;display:inline-flex;position:absolute;top:-3px;right:-4px}.C-U2za_reset:hover:not(:disabled){background:var(--fish-hover);color:var(--fish-text)}.C-U2za_reset:disabled,.C-U2za_model:disabled{cursor:default}.C-U2za_heading{text-align:left;flex-direction:column;gap:1px;min-width:0;padding-right:26px;display:flex}.C-U2za_titleRow{align-items:baseline;gap:6px;min-width:0;display:flex}.C-U2za_kicker{color:var(--fish-muted);letter-spacing:.03em;flex:none;font-size:12.5px;font-weight:600;line-height:18px}.C-U2za_title{min-width:0;color:var(--fish-accent);font-size:14px;font-weight:var(--fish-title-weight);letter-spacing:.01em;text-overflow:ellipsis;white-space:nowrap;font-variant-numeric:tabular-nums;line-height:18px;transition:color .15s;overflow:hidden}.C-U2za_title[data-error]{color:var(--fish-error)}.C-U2za_fish[data-max] .C-U2za_title{color:var(--fish-accent-bright)}.C-U2za_fish[data-max] .C-U2za_title[data-error]{color:var(--fish-error)}.C-U2za_subRow{align-items:center;gap:4px;min-width:0;margin-left:-6px;display:flex}.C-U2za_model{min-width:0;max-width:100%;color:var(--fish-muted);font:inherit;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:999px;align-items:center;gap:1px;margin:0;padding:2px 6px;font-size:11.5px;line-height:16px;transition:background-color .12s,color .12s;display:inline-flex}.C-U2za_modelName{text-overflow:ellipsis;min-width:0;overflow:hidden}.C-U2za_model svg{flex:none}.C-U2za_model:hover:not(:disabled){background:var(--fish-hover);color:var(--fish-text)}.C-U2za_memoryChip{border:1px solid var(--fish-border);min-width:0;max-width:100%;color:var(--fish-muted);font:inherit;white-space:nowrap;text-overflow:ellipsis;cursor:pointer;background:0 0;border-radius:999px;flex:none;justify-content:center;align-items:center;margin:0;padding:1px 7px;font-size:11px;line-height:15px;transition:background-color .12s,color .12s;display:inline-flex;overflow:hidden}.C-U2za_memoryChip:hover{background:var(--fish-hover);color:var(--fish-text)}.C-U2za_labels{pointer-events:none;height:13px;margin-top:3px;position:relative}.C-U2za_label{max-width:54px;color:var(--fish-muted);letter-spacing:.06em;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap;font-size:9px;font-weight:600;line-height:13px;transition:color .15s;position:absolute;top:0;overflow:hidden;transform:translate(-50%)}.C-U2za_labelOn{color:var(--fish-accent);font-weight:700}.C-U2za_fish[data-max] .C-U2za_labelOn{color:var(--fish-accent-bright)}.C-U2za_fish[data-disabled] .C-U2za_labels{opacity:.65}.C-U2za_slider{cursor:pointer;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;touch-action:none;-webkit-user-select:none;user-select:none;border-radius:999px;outline:none;height:68px;margin:20px 0 0;position:relative}.C-U2za_slider[data-keyboard-focus=true]:focus-visible,.C-U2za_slider[data-keyboard-focus=true]:focus{outline:2px solid var(--fish-focus);outline-offset:2px}.C-U2za_fish[data-disabled] .C-U2za_slider{cursor:not-allowed}.C-U2za_track{box-sizing:border-box;border:2px solid var(--fish-track-ring);background:linear-gradient(180deg, var(--fish-track-top), var(--fish-track-bottom));height:32px;box-shadow:var(--fish-track-shadow);background-clip:padding-box;border-radius:999px;position:absolute;top:18px;left:0;right:0;overflow:hidden}.C-U2za_fill{width:calc(var(--fish-ratio,0) * (100% - 42px));background:linear-gradient(90deg, var(--fish-fill-a) 0%, var(--fish-fill-b) 52%, var(--fish-fill-c) 100%);box-shadow:var(--fish-fill-shadow);will-change:width;border-radius:999px;transition:width .2s cubic-bezier(.22,1.2,.36,1),opacity .22s;position:absolute;top:0;bottom:0;left:0;overflow:hidden}.C-U2za_fill:before{content:\"\";background:var(--fish-fill-gloss);pointer-events:none;position:absolute;inset:0}.C-U2za_fill:after{content:\"\";z-index:2;filter:blur(2px);opacity:0;pointer-events:none;background:linear-gradient(100deg,#fff0 0%,#ffffff47 44%,#ffffff1a 60%,#fff0 100%);width:46%;position:absolute;top:-14px;bottom:-14px;left:0;transform:translate(0)skew(-14deg)}.C-U2za_fish[data-active=true] .C-U2za_fill:after{animation:5.2s cubic-bezier(.37,0,.63,1) infinite C-U2za_fish-sheen}.C-U2za_fish[data-max] .C-U2za_fill{box-shadow:var(--fish-fill-shadow), 0 0 10px var(--fish-glow)}.C-U2za_fish[data-max] .C-U2za_fill:after{animation-duration:3.4s}.C-U2za_watermark{z-index:1;pointer-events:none;opacity:0;transform-origin:15% 70%;will-change:transform;width:46px;height:18px;filter:var(--fish-tail-shadow);background-position:50%;background-repeat:no-repeat;background-size:contain;transition:opacity .2s;position:absolute;bottom:-1px;left:7px}.C-U2za_fish[data-active=true] .C-U2za_watermark{opacity:.96;animation:3.6s ease-in-out infinite C-U2za_fish-tail-drift}.C-U2za_fish[data-max] .C-U2za_watermark{animation-duration:2.4s}.C-U2za_bubbles{z-index:1;pointer-events:none;position:absolute;inset:0}.C-U2za_bubbles i{opacity:0;will-change:transform, opacity;background:radial-gradient(circle at 35% 30%,#fff 0%,#ffffffd1 46%,#bae6ff57 100%);border-radius:50%;display:block;position:absolute;bottom:6px;box-shadow:inset 0 0 0 1px #ffffff80,0 0 4px #d2f0ff8c}.C-U2za_bubbles i:first-child{width:5px;height:5px;left:15px}.C-U2za_bubbles i:nth-child(2){width:3px;height:3px;left:26px}.C-U2za_bubbles i:nth-child(3){width:4px;height:4px;left:35px}.C-U2za_fish[data-active=true] .C-U2za_bubbles i:first-child{animation:2.8s ease-in infinite C-U2za_fish-bubble-rise}.C-U2za_fish[data-active=true] .C-U2za_bubbles i:nth-child(2){animation:3.1s ease-in .9s infinite C-U2za_fish-bubble-rise}.C-U2za_fish[data-active=true] .C-U2za_bubbles i:nth-child(3){animation:2.6s ease-in 1.7s infinite C-U2za_fish-bubble-rise}.C-U2za_fish[data-disabled] .C-U2za_fill{opacity:.5}.C-U2za_thumbPosition{pointer-events:none;transform:translateX(calc(var(--fish-ratio,0) * (100% - 84px)));will-change:transform;transition:transform .2s cubic-bezier(.22,1.2,.36,1);position:absolute;inset:0}.C-U2za_slider[data-thumb-anim=false] .C-U2za_thumbPosition,.C-U2za_slider[data-thumb-anim=false] .C-U2za_fill{transition:none}.C-U2za_knob{z-index:2;pointer-events:none;width:84px;height:64px;position:absolute;top:50%;left:42px;transform:translate(-50%,-50%)}.C-U2za_holdRing{z-index:5;opacity:0;pointer-events:none;width:96px;height:76px;transition:opacity .11s;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}.C-U2za_holdTrack,.C-U2za_holdArc{fill:none}.C-U2za_holdTrack{stroke:var(--fish-ring-track);stroke-width:2px}.C-U2za_holdArc{stroke:var(--fish-ring);stroke-width:2.6px;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100px}.C-U2za_fish[data-fish-state=pressing] .C-U2za_holdRing{opacity:1}.C-U2za_fish[data-fish-state=pressing] .C-U2za_holdArc{animation:C-U2za_fish-hold-fill var(--fish-hold-ms,.42s) linear forwards}.C-U2za_fish[data-fish-state=grabbed] .C-U2za_holdRing{opacity:0}.C-U2za_tilt,.C-U2za_rig,.C-U2za_swing{transform-origin:50% 8%;display:block;position:absolute;inset:0}.C-U2za_tilt{z-index:2;transform:translateX(var(--grab-x,0px)) rotate(var(--grab-tilt,0deg));will-change:transform}.C-U2za_rig{will-change:transform;transition:transform .26s cubic-bezier(.3,1.35,.5,1);transform:none}.C-U2za_swing{display:block}.C-U2za_fishImg{object-fit:contain;pointer-events:none;-webkit-user-select:none;user-select:none;-webkit-user-drag:none;filter:drop-shadow(0 3px 4px #1854b42e);width:100%;height:100%;transition:filter .16s;display:block}.C-U2za_sparks{z-index:3;pointer-events:none;transform-origin:50% 75%;will-change:transform, opacity;width:21px;height:21px;filter:var(--fish-spark-shadow);background-position:50%;background-repeat:no-repeat;background-size:contain;position:absolute;top:-6px;right:5px}.C-U2za_fish[data-disabled] .C-U2za_tilt{filter:grayscale(.4);opacity:.62}.C-U2za_fish[data-fish-state=idle] .C-U2za_rig{animation:3.6s ease-in-out infinite C-U2za_fish-breathe}.C-U2za_fish[data-fish-state=idle] .C-U2za_sparks{animation:2.5s ease-in-out infinite C-U2za_fish-sparks-bob}.C-U2za_fish[data-fish-state=dragging] .C-U2za_rig{transform:translateY(-1px)rotate(1.5deg)scale(1.05)}.C-U2za_fish[data-fish-state=dragging] .C-U2za_sparks{animation:1.7s ease-in-out infinite C-U2za_fish-sparks-bob}.C-U2za_fish[data-fish-state=pressing] .C-U2za_rig{transition:transform .15s cubic-bezier(.3,1.2,.4,1);transform:translateY(2px)scale(1.04,.93)}.C-U2za_fish[data-fish-state=grabbed] .C-U2za_rig{opacity:0;transition:opacity .11s,transform .2s cubic-bezier(.3,1.2,.4,1);transform:translateY(-2px)scale(.55)}.C-U2za_fish[data-fish-state=grabbed] .C-U2za_swing{animation:none}.C-U2za_fish[data-fish-state=dropping] .C-U2za_rig{opacity:1;transition:opacity .14s .1s,transform .24s cubic-bezier(.34,1.35,.5,1);transform:none}.C-U2za_fish[data-fish-state=dropping] .C-U2za_swing{transform-origin:50% 92%;animation:C-U2za_fish-land var(--fish-drop-ms,.52s) cubic-bezier(.22, 1.25, .36, 1) both}.C-U2za_popWrap{z-index:3;pointer-events:none;opacity:0;transform-origin:50% 80%;width:80px;height:80px;margin:-40px 0 0 -40px;transition:opacity .11s,transform .19s cubic-bezier(.34,1.56,.64,1);position:absolute;top:50%;left:50%;transform:translateY(8px)scale(.42)}.C-U2za_popSwing{transform-origin:50% 18%;will-change:transform;display:block;position:absolute;inset:0}.C-U2za_grabPop{background-color:#fff;background-position:0 0;background-repeat:no-repeat;background-size:1280px 80px;border-radius:15px;width:80px;height:80px;display:block;overflow:hidden;box-shadow:0 10px 24px #0c2c544d,0 2px 6px #0c2c5433,0 0 0 1px #27304d1f}.C-U2za_fish[data-fish-state=grabbed] .C-U2za_popWrap{opacity:1;transform:translateY(-9px)scale(1)}.C-U2za_fish[data-fish-state=grabbed] .C-U2za_popSwing{animation:1.9s ease-in-out infinite C-U2za_fish-dangle}.C-U2za_fish[data-fish-state=grabbed] .C-U2za_grabPop{animation:1.6s steps(16,end) infinite C-U2za_fish-grab-play}.C-U2za_fish[data-fish-state=dropping] .C-U2za_popWrap{opacity:0;transition:opacity .13s,transform .2s cubic-bezier(.4,0,.7,.2);transform:translateY(6px)scale(.4)}@media (hover:hover) and (pointer:fine){.C-U2za_fish[data-fish-state=idle]:not([data-disabled]) .C-U2za_slider:hover .C-U2za_sparks{animation-duration:1.3s}.C-U2za_fish[data-fish-state=idle]:not([data-disabled]) .C-U2za_slider:hover .C-U2za_fishImg{filter:drop-shadow(0 3px 6px #1854b447)}}.C-U2za_hint{min-width:0;min-height:14px;color:var(--fish-muted);letter-spacing:.01em;justify-content:center;align-items:center;gap:5px;margin-top:6px;font-size:10px;font-weight:500;line-height:14px;transition:color .16s;display:flex}.C-U2za_hint[data-active]{color:var(--fish-accent-strong);font-weight:600}.C-U2za_fish[data-max] .C-U2za_hint[data-active]{color:var(--fish-accent-bright)}.C-U2za_hintDot{opacity:.62;width:5px;height:5px;box-shadow:0 0 0 2px var(--fish-glow);background:currentColor;border-radius:50%;flex:none}.C-U2za_hintText{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.C-U2za_empty{color:var(--fish-muted);text-align:center;margin-top:8px;padding:2px 4px 0;font-size:12px;line-height:1.45}.C-U2za_emptyHint{overflow-wrap:anywhere;margin-top:3px;font-size:10px;line-height:1.45}.C-U2za_retry{border:1px solid var(--fish-border);color:var(--fish-text);font:inherit;cursor:pointer;background:0 0;border-radius:999px;margin-top:4px;padding:2px 12px;font-size:11px}.C-U2za_retry:hover{background:var(--fish-hover)}.C-U2za_model:focus-visible,.C-U2za_reset:focus-visible,.C-U2za_memoryChip:focus-visible,.C-U2za_retry:focus-visible{outline:2px solid var(--fish-focus);outline-offset:2px}.C-U2za_srOnly{white-space:nowrap;clip-path:inset(50%);border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}@keyframes C-U2za_fish-card-in{0%{opacity:0}to{opacity:1}}@keyframes C-U2za_fish-hold-fill{0%{stroke-dashoffset:100px}to{stroke-dashoffset:0}}@keyframes C-U2za_fish-sheen{0%{opacity:0;transform:translate(0)skew(-14deg)}10%{opacity:.95}55%{opacity:.75}72%{opacity:0}to{opacity:0;transform:translate(340%)skew(-14deg)}}@keyframes C-U2za_fish-breathe{0%,to{transform:translateY(0)rotate(0)scale(1)}50%{transform:translateY(-1.4px)rotate(-.8deg)scale(1.02,1.035)}}@keyframes C-U2za_fish-sparks-bob{0%,to{opacity:.94;transform:translateY(0)rotate(0)scale(1)}35%{opacity:1;transform:translateY(-2px)rotate(4deg)scale(1.06)}65%{opacity:.9;transform:translateY(.6px)rotate(-2deg)scale(.97)}}@keyframes C-U2za_fish-tail-drift{0%,to{transform:translate(0)rotate(0)scale(1)}50%{transform:translate(2px)rotate(-2.5deg)scale(1.035)}}@keyframes C-U2za_fish-bubble-rise{0%{opacity:0;transform:translate(0)scale(.55)}16%{opacity:.9}75%{opacity:.65}to{opacity:0;transform:translate(3px,-18px)scale(1.05)}}@keyframes C-U2za_fish-dangle{0%,to{transform:rotate(0)}25%{transform:rotate(5deg)}55%{transform:rotate(-4.5deg)}80%{transform:rotate(2.5deg)}}@keyframes C-U2za_fish-land{0%{transform:translateY(-6px)scale(.98,1.04)}38%{transform:translateY(2px)scale(1.08,.88)}62%{transform:translateY(-2px)scale(.96,1.06)}82%{transform:translateY(1px)scale(1.03,.97)}to{transform:translateY(0)scale(1)}}@keyframes C-U2za_fish-grab-play{0%{background-position:0 0}to{background-position:-1280px 0}}@media (prefers-reduced-motion:reduce){.C-U2za_card,.C-U2za_card *,.C-U2za_card :before,.C-U2za_card :after{transition:none!important;animation:none!important}.C-U2za_fill:after{display:none}.C-U2za_fish[data-fish-state=idle] .C-U2za_rig,.C-U2za_fish[data-fish-state=grabbed] .C-U2za_popSwing{animation:none}.C-U2za_fish[data-fish-state=grabbed] .C-U2za_grabPop{background-position:0 0;animation:none}.C-U2za_fish[data-fish-state=pressing] .C-U2za_holdArc{stroke-dashoffset:35px}}";
		const tagId$2 = "@txc2768651338/dsh-effort-slider/fish.module.css";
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
		var fish_module_css_default = {
			"bubbles": "C-U2za_bubbles",
			"card": "C-U2za_card",
			"empty": "C-U2za_empty",
			"emptyHint": "C-U2za_emptyHint",
			"fill": "C-U2za_fill",
			"fish": "C-U2za_fish",
			"fish-breathe": "C-U2za_fish-breathe",
			"fish-bubble-rise": "C-U2za_fish-bubble-rise",
			"fish-card-in": "C-U2za_fish-card-in",
			"fish-dangle": "C-U2za_fish-dangle",
			"fish-grab-play": "C-U2za_fish-grab-play",
			"fish-hold-fill": "C-U2za_fish-hold-fill",
			"fish-land": "C-U2za_fish-land",
			"fish-sheen": "C-U2za_fish-sheen",
			"fish-sparks-bob": "C-U2za_fish-sparks-bob",
			"fish-tail-drift": "C-U2za_fish-tail-drift",
			"fishImg": "C-U2za_fishImg",
			"grabPop": "C-U2za_grabPop",
			"heading": "C-U2za_heading",
			"hint": "C-U2za_hint",
			"hintDot": "C-U2za_hintDot",
			"hintText": "C-U2za_hintText",
			"holdArc": "C-U2za_holdArc",
			"holdRing": "C-U2za_holdRing",
			"holdTrack": "C-U2za_holdTrack",
			"kicker": "C-U2za_kicker",
			"knob": "C-U2za_knob",
			"label": "C-U2za_label",
			"labelOn": "C-U2za_labelOn",
			"labels": "C-U2za_labels",
			"memoryChip": "C-U2za_memoryChip",
			"model": "C-U2za_model",
			"modelName": "C-U2za_modelName",
			"popSwing": "C-U2za_popSwing",
			"popWrap": "C-U2za_popWrap",
			"reset": "C-U2za_reset",
			"retry": "C-U2za_retry",
			"rig": "C-U2za_rig",
			"slider": "C-U2za_slider",
			"sparks": "C-U2za_sparks",
			"srOnly": "C-U2za_srOnly",
			"subRow": "C-U2za_subRow",
			"swing": "C-U2za_swing",
			"thumbPosition": "C-U2za_thumbPosition",
			"tilt": "C-U2za_tilt",
			"title": "C-U2za_title",
			"titleRow": "C-U2za_titleRow",
			"track": "C-U2za_track",
			"watermark": "C-U2za_watermark"
		};
		/** 判定「按在鱼贴纸上」的包围盒（比视觉贴纸略宽/略高，容错指针落点）。 */
		const FISH_HIT_HALF_WIDTH = 46;
		const FISH_HIT_HALF_HEIGHT = 38;
		const clampIndex$1 = (index, count) => Math.max(0, Math.min(Math.max(0, count - 1), index));
		const clamp01$1 = (value) => Math.max(0, Math.min(1, value));
		const isGrabKey = (key) => key === " " || key === "Spacebar" || key === "Enter";
		function FishSlider(props) {
			const { levels, appliedIndex, resetIndex, contextKey, modelName, disabled, writeError, memorySuggestion, labels, emptyState, onCommit, onReset, onSelectModel, onGestureStart, onGestureEnd } = props;
			const count = levels.length;
			const safeApplied = clampIndex$1(appliedIndex, count);
			const [preview, setPreview] = (0, react.useState)(safeApplied);
			const previewRef = (0, react.useRef)(safeApplied);
			const appliedRef = (0, react.useRef)(safeApplied);
			const targetRef = (0, react.useRef)(null);
			const modeRef = (0, react.useRef)("idle");
			const pointerRef = (0, react.useRef)(null);
			const pressRef = (0, react.useRef)(null);
			const dragBoxRef = (0, react.useRef)(null);
			const holdTimerRef = (0, react.useRef)(null);
			const dropTimerRef = (0, react.useRef)(null);
			const aliveRef = (0, react.useRef)(true);
			const gestureActiveRef = (0, react.useRef)(false);
			const grabHeldAtRef = (0, react.useRef)(0);
			const keyGrabRef = (0, react.useRef)(false);
			const sliderRef = (0, react.useRef)(null);
			const tiltRef = (0, react.useRef)(null);
			const cancelRef = (0, react.useRef)(() => {});
			const pointerFocusRef = (0, react.useRef)(false);
			const [dragging, setDragging] = (0, react.useState)(false);
			const [pressing, setPressing] = (0, react.useState)(false);
			const [grabbed, setGrabbed] = (0, react.useState)(false);
			const [dropping, setDropping] = (0, react.useState)(false);
			const [keyboardFocus, setKeyboardFocus] = (0, react.useState)(false);
			const hintId = (0, react.useId)();
			const ratioOfIndex = (index) => count > 1 ? clampIndex$1(index, count) / (count - 1) : 0;
			const applyRatio = (ratio, animate) => {
				const slider = sliderRef.current;
				if (slider === null) return;
				slider.dataset.thumbAnim = animate ? "true" : "false";
				slider.style.setProperty("--fish-ratio", clamp01$1(ratio).toFixed(4));
			};
			const clearHoldTimer = () => {
				if (holdTimerRef.current !== null) {
					clearTimeout(holdTimerRef.current);
					holdTimerRef.current = null;
				}
			};
			const clearDropTimer = () => {
				if (dropTimerRef.current !== null) {
					clearTimeout(dropTimerRef.current);
					dropTimerRef.current = null;
				}
			};
			const beginGesture = () => {
				if (gestureActiveRef.current) return;
				gestureActiveRef.current = true;
				onGestureStart?.();
			};
			const endGesture = () => {
				if (!gestureActiveRef.current) return;
				gestureActiveRef.current = false;
				onGestureEnd?.();
			};
			const resetTilt = () => {
				const tilt = tiltRef.current;
				if (tilt === null) return;
				tilt.style.setProperty("--grab-x", "0px");
				tilt.style.setProperty("--grab-tilt", "0deg");
			};
			const movePreview = (next) => {
				const clamped = clampIndex$1(next, count);
				if (clamped === previewRef.current) return clamped;
				previewRef.current = clamped;
				setPreview(clamped);
				return clamped;
			};
			const currentLevelId = () => levels[clampIndex$1(previewRef.current, count)]?.id ?? "default";
			const enterGrab = (source, startedAt) => {
				if (!aliveRef.current || disabled) return;
				clearHoldTimer();
				clearDropTimer();
				modeRef.current = "grabbed";
				grabHeldAtRef.current = performance.now();
				resetTilt();
				setPressing(false);
				setDropping(false);
				setGrabbed(true);
				console.info(`[effort-slider] fish knob grabbed via ${source}`, {
					level: currentLevelId(),
					holdMs: Math.max(0, Math.round(grabHeldAtRef.current - startedAt))
				});
			};
			const releaseGrab = (allowDrop) => {
				if (modeRef.current !== "grabbed") return;
				const heldMs = Math.max(0, Math.round(performance.now() - grabHeldAtRef.current));
				modeRef.current = "idle";
				keyGrabRef.current = false;
				resetTilt();
				setGrabbed(false);
				if (targetRef.current === null && previewRef.current !== appliedRef.current) {
					previewRef.current = appliedRef.current;
					setPreview(appliedRef.current);
				}
				applyRatio(ratioOfIndex(previewRef.current), true);
				if (allowDrop && aliveRef.current && !disabled) {
					clearDropTimer();
					setDropping(true);
					dropTimerRef.current = setTimeout(() => {
						dropTimerRef.current = null;
						if (aliveRef.current) setDropping(false);
					}, 520);
				}
				console.info("[effort-slider] fish knob released", {
					level: currentLevelId(),
					heldMs
				});
			};
			const cancelActive = (allowDrop) => {
				clearHoldTimer();
				const mode = modeRef.current;
				pointerRef.current = null;
				pressRef.current = null;
				keyGrabRef.current = false;
				dragBoxRef.current = null;
				if (mode === "idle") {
					setPressing(false);
					setDragging(false);
					endGesture();
					return;
				}
				if (mode === "grabbed") {
					releaseGrab(allowDrop);
					endGesture();
					return;
				}
				modeRef.current = "idle";
				setPressing(false);
				setDragging(false);
				clearDropTimer();
				setDropping(false);
				previewRef.current = appliedRef.current;
				setPreview(appliedRef.current);
				applyRatio(ratioOfIndex(appliedRef.current), true);
				endGesture();
			};
			cancelRef.current = cancelActive;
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
					console.warn("[effort-slider] fish effort write failed:", error);
				}
				if (!aliveRef.current || targetRef.current !== next) return;
				if (ok) {
					if (appliedRef.current === next) {
						targetRef.current = null;
						previewRef.current = next;
						setPreview(next);
						applyRatio(ratioOfIndex(next), true);
					}
					return;
				}
				targetRef.current = null;
				previewRef.current = appliedRef.current;
				setPreview(appliedRef.current);
				applyRatio(ratioOfIndex(appliedRef.current), true);
			};
			const handleReset = async () => {
				if (disabled || resetIndex === null) return;
				if (targetRef.current === null && appliedRef.current === resetIndex && previewRef.current === resetIndex) return;
				targetRef.current = resetIndex;
				const snapped = movePreview(resetIndex);
				applyRatio(ratioOfIndex(snapped), true);
				let ok = false;
				try {
					ok = await onReset();
				} catch (error) {
					console.warn("[effort-slider] fish reset failed:", error);
				}
				if (!aliveRef.current || targetRef.current !== resetIndex) return;
				if (ok) {
					if (appliedRef.current === resetIndex) {
						targetRef.current = null;
						previewRef.current = resetIndex;
						setPreview(resetIndex);
						applyRatio(ratioOfIndex(resetIndex), true);
					}
					return;
				}
				targetRef.current = null;
				previewRef.current = appliedRef.current;
				setPreview(appliedRef.current);
				applyRatio(ratioOfIndex(appliedRef.current), true);
			};
			const measureBox = () => {
				const element = sliderRef.current;
				if (element === null || typeof element.getBoundingClientRect !== "function") return null;
				const box = element.getBoundingClientRect();
				return {
					left: box.left,
					top: box.top,
					width: box.width,
					height: box.height
				};
			};
			const updateFromPointer = (clientX, offset) => {
				const box = dragBoxRef.current;
				if (box === null || !(box.width > 0)) return;
				const travel = Math.max(1, box.width - 84);
				const ratio = clamp01$1((clientX - offset - box.left - 42) / travel);
				applyRatio(ratio, false);
				movePreview(Math.round(ratio * Math.max(0, count - 1)));
			};
			const indexFromPointer = (clientX, offset, fallback) => {
				const box = dragBoxRef.current;
				if (box === null || !(box.width > 0)) return fallback;
				const travel = Math.max(1, box.width - 84);
				const ratio = clamp01$1((clientX - offset - box.left - 42) / travel);
				return Math.round(ratio * Math.max(0, count - 1));
			};
			const updateTilt = (clientX) => {
				const press = pressRef.current;
				const tilt = tiltRef.current;
				if (press === null || tilt === null) return;
				const dx = clientX - press.startX;
				const shift = Math.max(-12, Math.min(12, dx));
				const degrees = Math.max(-16, Math.min(16, dx * .8));
				tilt.style.setProperty("--grab-x", `${shift.toFixed(1)}px`);
				tilt.style.setProperty("--grab-tilt", `${degrees.toFixed(1)}deg`);
			};
			const onPointerDown = (event) => {
				if (disabled || event.button !== 0 || count === 0 || pointerRef.current !== null) return;
				event.preventDefault();
				pointerFocusRef.current = true;
				setKeyboardFocus(false);
				event.currentTarget.focus({ preventScroll: true });
				try {
					event.currentTarget.setPointerCapture(event.pointerId);
				} catch {}
				clearDropTimer();
				setDropping(false);
				const box = measureBox();
				dragBoxRef.current = box;
				const ratio = ratioOfIndex(previewRef.current);
				const travel = box !== null ? Math.max(0, box.width - 84) : 0;
				const centerX = box !== null ? box.left + 42 + travel * ratio : 42;
				const centerY = box !== null ? box.top + box.height / 2 : 0;
				const onKnob = Math.abs(event.clientX - centerX) <= FISH_HIT_HALF_WIDTH && Math.abs(event.clientY - centerY) <= FISH_HIT_HALF_HEIGHT;
				pointerRef.current = event.pointerId;
				pressRef.current = {
					pointerId: event.pointerId,
					startX: event.clientX,
					startY: event.clientY,
					grabOffset: onKnob ? event.clientX - centerX : 0,
					startedAt: performance.now(),
					pointerType: event.pointerType ?? "mouse"
				};
				beginGesture();
				if (onKnob) {
					modeRef.current = "pressing";
					setPressing(true);
					clearHoldTimer();
					holdTimerRef.current = setTimeout(() => {
						holdTimerRef.current = null;
						if (!aliveRef.current || modeRef.current !== "pressing") return;
						const press = pressRef.current;
						if (press === null) return;
						enterGrab("pointer", press.startedAt);
					}, 420);
					return;
				}
				modeRef.current = "dragging";
				setDragging(true);
				updateFromPointer(event.clientX, 0);
			};
			const onPointerMove = (event) => {
				if (pointerRef.current !== event.pointerId) return;
				const element = event.currentTarget;
				if (typeof element.hasPointerCapture === "function" && !element.hasPointerCapture(event.pointerId)) return;
				const mode = modeRef.current;
				if (mode === "grabbed") {
					updateTilt(event.clientX);
					return;
				}
				const press = pressRef.current;
				if (press === null) return;
				if (mode === "pressing") {
					const slop = press.pointerType === "touch" ? 9 : 6;
					if (Math.hypot(event.clientX - press.startX, event.clientY - press.startY) < slop) return;
					clearHoldTimer();
					setPressing(false);
					modeRef.current = "dragging";
					setDragging(true);
				}
				if (modeRef.current === "dragging") updateFromPointer(event.clientX, press.grabOffset);
			};
			const endPointer = (event, cancelled) => {
				if (pointerRef.current !== event.pointerId) return;
				const mode = modeRef.current;
				const press = pressRef.current;
				pointerRef.current = null;
				pressRef.current = null;
				const element = event.currentTarget;
				pointerFocusRef.current = false;
				try {
					if (typeof element.releasePointerCapture === "function" && (typeof element.hasPointerCapture !== "function" || element.hasPointerCapture(event.pointerId))) element.releasePointerCapture(event.pointerId);
				} catch {}
				if (mode === "grabbed") {
					releaseGrab(!cancelled);
					endGesture();
					return;
				}
				clearHoldTimer();
				clearDropTimer();
				dragBoxRef.current = null;
				if (mode === "pressing") {
					modeRef.current = "idle";
					setPressing(false);
					endGesture();
					return;
				}
				modeRef.current = "idle";
				setDragging(false);
				if (cancelled) {
					previewRef.current = appliedRef.current;
					setPreview(appliedRef.current);
					applyRatio(ratioOfIndex(appliedRef.current), true);
					endGesture();
					return;
				}
				const next = indexFromPointer(event.clientX, press?.grabOffset ?? 0, previewRef.current);
				movePreview(next);
				applyRatio(ratioOfIndex(next), true);
				endGesture();
				submit(next);
			};
			const onLostPointerCapture = (event) => {
				if (pointerRef.current !== event.pointerId) return;
				cancelActive(false);
			};
			const onBlur = () => {
				setKeyboardFocus(false);
				if (modeRef.current !== "idle" || keyGrabRef.current) cancelActive(true);
			};
			const onKeyDown = (event) => {
				if (disabled) return;
				pointerFocusRef.current = false;
				setKeyboardFocus(true);
				if (isGrabKey(event.key)) {
					event.preventDefault();
					event.stopPropagation();
					if (event.repeat || keyGrabRef.current || modeRef.current === "grabbed") return;
					keyGrabRef.current = true;
					clearDropTimer();
					setDropping(false);
					enterGrab("keyboard", performance.now());
					return;
				}
				if (event.key === "Escape" && modeRef.current === "grabbed") {
					event.preventDefault();
					event.stopPropagation();
					keyGrabRef.current = false;
					releaseGrab(true);
					return;
				}
				if (modeRef.current === "grabbed") return;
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
				const snapped = movePreview(next);
				applyRatio(ratioOfIndex(snapped), true);
				submit(snapped);
			};
			const onKeyUp = (event) => {
				if (!isGrabKey(event.key) || !keyGrabRef.current) return;
				event.preventDefault();
				event.stopPropagation();
				keyGrabRef.current = false;
				releaseGrab(true);
			};
			(0, react.useEffect)(() => {
				aliveRef.current = true;
				applyRatio(ratioOfIndex(previewRef.current), false);
				return () => {
					aliveRef.current = false;
					clearHoldTimer();
					clearDropTimer();
					if (gestureActiveRef.current) {
						gestureActiveRef.current = false;
						onGestureEnd?.();
					}
				};
			}, []);
			(0, react.useEffect)(() => {
				const onWindowBlur = () => {
					cancelRef.current(false);
				};
				const onVisibility = () => {
					if (document.visibilityState === "hidden") cancelRef.current(false);
				};
				window.addEventListener("blur", onWindowBlur);
				document.addEventListener("visibilitychange", onVisibility);
				return () => {
					window.removeEventListener("blur", onWindowBlur);
					document.removeEventListener("visibilitychange", onVisibility);
				};
			}, []);
			(0, react.useEffect)(() => {
				if (disabled) cancelRef.current(false);
			}, [disabled]);
			(0, react.useEffect)(() => {
				cancelActive(false);
				clearDropTimer();
				setDropping(false);
				const next = clampIndex$1(appliedIndex, count);
				appliedRef.current = next;
				targetRef.current = null;
				if (previewRef.current !== next) {
					previewRef.current = next;
					setPreview(next);
				}
				applyRatio(ratioOfIndex(next), false);
			}, [contextKey]);
			(0, react.useEffect)(() => {
				const next = safeApplied;
				const previous = appliedRef.current;
				appliedRef.current = next;
				if (modeRef.current !== "idle") return;
				const target = targetRef.current;
				if (target !== null) {
					if (next === target) {
						targetRef.current = null;
						previewRef.current = next;
						setPreview(next);
						applyRatio(ratioOfIndex(next), true);
					} else if (next !== previous) {
						targetRef.current = null;
						previewRef.current = next;
						setPreview(next);
						applyRatio(ratioOfIndex(next), true);
					}
					return;
				}
				if (previewRef.current !== next) {
					previewRef.current = next;
					setPreview(next);
					applyRatio(ratioOfIndex(next), true);
				}
			}, [
				safeApplied,
				contextKey,
				count
			]);
			const level = levels[clampIndex$1(preview, count)];
			const isMax = level?.id === "max";
			const state = grabbed ? "grabbed" : dropping ? "dropping" : pressing ? "pressing" : dragging ? "dragging" : "idle";
			const displayedTitle = writeError ? labels.writeFailed : disabled ? "—" : level?.name ?? "—";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: fish_module_css_default.card,
				"data-effort-surface": "true",
				"data-effort-fish-card": "true",
				style: {
					"--fish-hold-ms": `420ms`,
					"--fish-drop-ms": `520ms`
				},
				onContextMenu: (event) => {
					if (!disabled) event.preventDefault();
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: fish_module_css_default.fish,
					"data-effort-fish": "true",
					"data-level": level?.id ?? "default",
					"data-max": isMax || void 0,
					"data-fish-state": state,
					"data-dragging": dragging || void 0,
					"data-grabbed": grabbed || void 0,
					"data-disabled": disabled || void 0,
					"data-active": !disabled && preview > 0 ? "true" : void 0,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: fish_module_css_default.reset,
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
							className: fish_module_css_default.heading,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: fish_module_css_default.titleRow,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: fish_module_css_default.kicker,
									children: "Effort"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									className: fish_module_css_default.title,
									"data-effort-value": "true",
									"data-error": writeError || void 0,
									children: displayedTitle
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: fish_module_css_default.subRow,
								children: [modelName.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: fish_module_css_default.model,
									disabled,
									onClick: onSelectModel,
									title: labels.chooseModel,
									"aria-label": `${labels.chooseModel}: ${modelName}`,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: fish_module_css_default.modelName,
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
								}), memorySuggestion !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: fish_module_css_default.memoryChip,
									"data-effort-memory-suggestion": "true",
									title: memorySuggestion.title,
									onClick: memorySuggestion.onApply,
									children: memorySuggestion.label
								})]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: fish_module_css_default.labels,
							"aria-hidden": "true",
							children: levels.map((entry, index) => entry.id === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `${fish_module_css_default.label}${index === preview ? ` ${fish_module_css_default.labelOn}` : ""}`,
								"data-effort-fish-label": "true",
								style: { left: `calc(42px + ${ratioOfIndex(index).toFixed(4)} * (100% - 84px))` },
								children: entry.id === "off" ? "OFF" : entry.id === "max" ? "MAX" : entry.name
							}, entry.id))
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							ref: sliderRef,
							role: "slider",
							tabIndex: disabled ? -1 : 0,
							className: fish_module_css_default.slider,
							"data-effort-slider": "true",
							"data-effort-fish-slider": "true",
							"aria-label": labels.slider,
							"aria-orientation": "horizontal",
							"aria-valuemin": 0,
							"aria-valuemax": Math.max(0, count - 1),
							"aria-valuenow": preview,
							"aria-valuetext": level?.name ?? "",
							"aria-disabled": disabled,
							"aria-describedby": emptyState === void 0 ? hintId : void 0,
							"data-keyboard-focus": keyboardFocus || void 0,
							onPointerDown,
							onPointerMove,
							onPointerUp: (event) => {
								endPointer(event, false);
							},
							onPointerCancel: (event) => {
								endPointer(event, true);
							},
							onLostPointerCapture,
							onKeyDown,
							onKeyUp,
							onFocus: () => {
								setKeyboardFocus(!pointerFocusRef.current);
							},
							onBlur,
							onDragStart: (event) => {
								event.preventDefault();
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: fish_module_css_default.track,
								"data-effort-fish-track": "true",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: fish_module_css_default.fill,
									"data-effort-fill": "true",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: fish_module_css_default.watermark,
										"data-effort-fish-tail": "true",
										style: { backgroundImage: `url(${fish_tail_webp_default})` }
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: fish_module_css_default.bubbles,
										"data-effort-fish-bubbles": "true",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { "data-effort-fish-bubble": "true" }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { "data-effort-fish-bubble": "true" }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { "data-effort-fish-bubble": "true" })
										]
									})]
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: fish_module_css_default.thumbPosition,
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: fish_module_css_default.knob,
									"data-effort-knob": "true",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
										className: fish_module_css_default.holdRing,
										viewBox: "0 0 96 76",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
											className: fish_module_css_default.holdTrack,
											x: "4",
											y: "4",
											width: "88",
											height: "68",
											rx: "34"
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
											className: fish_module_css_default.holdArc,
											x: "4",
											y: "4",
											width: "88",
											height: "68",
											rx: "34",
											pathLength: "100"
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										ref: tiltRef,
										className: fish_module_css_default.tilt,
										"data-effort-fish-tilt": "true",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: fish_module_css_default.rig,
											"data-effort-fish-rig": "true",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: fish_module_css_default.swing,
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
													className: fish_module_css_default.fishImg,
													src: fish_idle_webp_default,
													alt: "",
													draggable: false
												})
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: fish_module_css_default.sparks,
												"data-effort-fish-sparks": "true",
												style: { backgroundImage: `url(${fish_sparks_webp_default})` }
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: fish_module_css_default.popWrap,
											"data-effort-fish-pop": "true",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: fish_module_css_default.popSwing,
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: fish_module_css_default.grabPop,
													"data-effort-fish-strip": "true",
													style: { backgroundImage: `url(${fish_grabbed_strip_webp_default})` }
												})
											})
										})]
									})]
								})
							})]
						}),
						emptyState !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: fish_module_css_default.empty,
							role: emptyState.kind === "failed" ? "alert" : "status",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: emptyState.message }),
								emptyState.kind === "failed" && emptyState.onRetry !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: fish_module_css_default.retry,
									onClick: emptyState.onRetry,
									children: emptyState.retryLabel
								}),
								emptyState.hint !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: fish_module_css_default.emptyHint,
									children: emptyState.hint
								})
							]
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							id: hintId,
							className: fish_module_css_default.hint,
							"data-effort-fish-hint": "true",
							"data-active": grabbed || pressing || void 0,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: fish_module_css_default.hintDot }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: fish_module_css_default.hintText,
								children: grabbed ? labels.holdActive : labels.holdHint
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: fish_module_css_default.srOnly,
							role: "status",
							"aria-live": "polite",
							"data-effort-fish-status": "true",
							children: grabbed ? labels.grabbed : dropping ? labels.released : writeError ? labels.writeFailed : ""
						})
					]
				})
			});
		}
		//#endregion
		//#region \0dsh-effort-image:assets/whale/whale-head.webp.mjs
		var whale_head_webp_default = "data:image/webp;base64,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";
		//#endregion
		//#region \0dsh-effort-image:assets/whale/whale-tail.webp.mjs
		var whale_tail_webp_default = "data:image/webp;base64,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";
		//#endregion
		//#region \0dsh-effort-image:assets/whale/whale-fill.webp.mjs
		var whale_fill_webp_default = "data:image/webp;base64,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";
		//#endregion
		//#region \0dsh-effort-css:src/client/effort/whale.module.css.mjs
		const css$1 = ".Q2lxRW_card{--whale-text:#17324e;--whale-muted:#637e99;--whale-accent:#2c72c4;--whale-accent-strong:#1569ae;--whale-accent-bright:#0c7db6;--whale-title-weight:600;--whale-surface:linear-gradient(155deg, #fbfdff 0%, #f1f8ff 52%, #e4f1fe 100%);--whale-shadow:0 14px 32px #18407029, 0 2px 6px #18407014, inset 0 1px 0 #fffffff0;--whale-hover:#2c72c414;--whale-glow:#4c92ff57;--whale-focus:#1f6fc7;--whale-error:#c93634;--whale-hint-dot:#4d8fe8;box-sizing:border-box;background:var(--whale-surface);width:100%;min-width:0;box-shadow:var(--whale-shadow);color:var(--whale-text);font-family:var(--dsw-font-family,inherit);border:0;border-radius:18px;padding:11px 10px 9px;animation:.16s both Q2lxRW_whale-card-in;position:relative;overflow:visible}body[data-ds-dark-theme] .Q2lxRW_card{--whale-text:#e9f4ff;--whale-muted:#92acc4;--whale-accent:#7ecbff;--whale-accent-strong:#a7dfff;--whale-accent-bright:#6ee6ff;--whale-title-weight:560;--whale-surface:linear-gradient(155deg, #162b3e 0%, #0f2032 56%, #0a1828 100%);--whale-shadow:0 18px 38px #00000070, 0 2px 6px #00000047, inset 0 1px 0 #ffffff12;--whale-hover:#78c8ff1a;--whale-glow:#4c9eff61;--whale-focus:#67bcff;--whale-error:#ff7a75;--whale-hint-dot:#7ecbff}.Q2lxRW_whale{min-width:0;position:relative}.Q2lxRW_reset{z-index:8;width:26px;height:26px;color:var(--whale-muted);cursor:pointer;background:0 0;border:0;border-radius:8px;justify-content:center;align-items:center;margin:0;padding:0;transition:background-color .12s,color .12s;display:inline-flex;position:absolute;top:-3px;right:0}.Q2lxRW_reset:hover:not(:disabled){background:var(--whale-hover);color:var(--whale-text)}.Q2lxRW_reset:disabled,.Q2lxRW_model:disabled{cursor:default}.Q2lxRW_heading{text-align:left;flex-direction:column;gap:1px;min-width:0;padding:0 30px 0 4px;display:flex}.Q2lxRW_titleRow{align-items:baseline;gap:6px;min-width:0;display:flex}.Q2lxRW_kicker{color:var(--whale-muted);letter-spacing:.03em;flex:none;font-size:12.5px;font-weight:600;line-height:18px}.Q2lxRW_title{min-width:0;color:var(--whale-accent);font-size:14px;font-weight:var(--whale-title-weight);letter-spacing:.01em;text-overflow:ellipsis;white-space:nowrap;font-variant-numeric:tabular-nums;line-height:18px;transition:color .15s;overflow:hidden}.Q2lxRW_title[data-error],.Q2lxRW_whale[data-max] .Q2lxRW_title[data-error]{color:var(--whale-error)}.Q2lxRW_whale[data-max] .Q2lxRW_title{color:var(--whale-accent-bright)}.Q2lxRW_subRow{align-items:center;gap:4px;min-width:0;margin-left:-2px;display:flex}.Q2lxRW_model{min-width:0;max-width:100%;color:var(--whale-muted);font:inherit;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:999px;align-items:center;gap:1px;margin:0;padding:2px 6px;font-size:11.5px;line-height:16px;transition:background-color .12s,color .12s;display:inline-flex}.Q2lxRW_modelName{text-overflow:ellipsis;min-width:0;overflow:hidden}.Q2lxRW_model svg{flex:none}.Q2lxRW_model:hover:not(:disabled){background:var(--whale-hover);color:var(--whale-text)}.Q2lxRW_memoryChip{border:1px solid color-mix(in srgb, var(--whale-accent) 16%, transparent);min-width:0;max-width:100%;color:var(--whale-muted);font:inherit;white-space:nowrap;text-overflow:ellipsis;cursor:pointer;background:0 0;border-radius:999px;flex:none;justify-content:center;align-items:center;margin:0;padding:1px 7px;font-size:11px;line-height:15px;transition:background-color .12s,color .12s;display:inline-flex;overflow:hidden}.Q2lxRW_memoryChip:hover{background:var(--whale-hover);color:var(--whale-text)}.Q2lxRW_labels{pointer-events:none;height:13px;margin-top:3px;position:relative}.Q2lxRW_label{max-width:54px;color:var(--whale-muted);letter-spacing:.06em;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap;font-size:9px;font-weight:600;line-height:13px;transition:color .15s;position:absolute;top:0;overflow:hidden;transform:translate(-50%)}.Q2lxRW_labelOn{color:var(--whale-accent);font-weight:700}.Q2lxRW_whale[data-max] .Q2lxRW_labelOn{color:var(--whale-accent-bright)}.Q2lxRW_whale[data-disabled] .Q2lxRW_labels{opacity:.65}.Q2lxRW_slider{aspect-ratio:1188/314;cursor:pointer;isolation:isolate;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;touch-action:none;-webkit-user-select:none;user-select:none;border-radius:16px;outline:none;width:100%;margin:1px 0 0;position:relative}.Q2lxRW_slider[data-keyboard-focus=true]:focus-visible,.Q2lxRW_slider[data-keyboard-focus=true]:focus{outline:2px solid var(--whale-focus);outline-offset:2px}.Q2lxRW_whale[data-disabled] .Q2lxRW_slider{cursor:not-allowed}.Q2lxRW_track{z-index:1;box-sizing:border-box;pointer-events:none;background:linear-gradient(#323b6c 0%,#96b6e7 4%,#5b74b7 9%,#6c85c7 14% 82%,#9ebce5 88%,#5f78b8 93%,#273561 100%);border-radius:999px;height:34.395%;position:absolute;top:47.134%;left:22.222%;right:11.195%;box-shadow:0 0 0 1px #fafcfff5,0 2px 6px #4565b24d,0 0 14px #6c9df13d}.Q2lxRW_track:before{content:\"\";background:linear-gradient(#202a4e 0%,#2c365c 28%,#3a466f 68%,#3d4872 100%);border-radius:999px;position:absolute;inset:14.8% 1.8%;box-shadow:inset 0 1px 1px #0b132ad1,inset 0 -1px 1px #aac0e63d}.Q2lxRW_fill{z-index:2;width:calc(var(--whale-ratio,0) * 97.218%);will-change:width;background:linear-gradient(#a8d9ff 0%,#94cbff 50%,#70acfa 100%);border-radius:999px;height:66.667%;transition:width .2s cubic-bezier(.22,1.2,.36,1),opacity .22s;position:absolute;top:16.667%;left:2.023%;overflow:hidden;box-shadow:inset 0 1px #ffffff9e,inset 0 0 0 1px #ffffff38,0 0 9px #68b2ff57}.Q2lxRW_fillArt{background-position:0;background-repeat:no-repeat;background-size:cover;display:block;position:absolute;inset:0}.Q2lxRW_fill:before{content:\"\";z-index:2;border-radius:inherit;pointer-events:none;background:linear-gradient(#ffffff42 0%,#ffffff0f 40%,#fff0 58%,#082c7c1f 100%);position:absolute;inset:0}.Q2lxRW_fill:after{content:\"\";z-index:3;filter:blur(1.5px);opacity:0;pointer-events:none;background:linear-gradient(100deg,#fff0 0%,#ffffff6b 45%,#ffffff1f 62%,#fff0 100%);width:36%;position:absolute;top:-20%;bottom:-20%;left:0;transform:translate(0)skew(-14deg)}.Q2lxRW_whale[data-active=true] .Q2lxRW_fill:after{animation:4.8s cubic-bezier(.37,0,.63,1) infinite Q2lxRW_whale-sheen}.Q2lxRW_whale[data-max] .Q2lxRW_fill{box-shadow:inset 0 1px 0 #ffffffa8, inset 0 0 0 1px #ffffff42, 0 0 13px var(--whale-glow)}.Q2lxRW_whale[data-max] .Q2lxRW_fill:after{animation-duration:3.3s}.Q2lxRW_whale[data-disabled] .Q2lxRW_fill{opacity:.5}.Q2lxRW_slider[data-thumb-anim=false] .Q2lxRW_fill{transition:none}.Q2lxRW_headFloat{z-index:5;pointer-events:none;transform-origin:54% 72%;will-change:transform;width:27.441%;height:80.255%;transition:transform .19s cubic-bezier(.3,1.3,.5,1);position:absolute;top:15.287%;left:1.515%}.Q2lxRW_head{object-fit:contain;pointer-events:none;-webkit-user-select:none;user-select:none;-webkit-user-drag:none;filter:drop-shadow(0 2px 3px #1854b429);width:100%;height:100%;transition:filter .16s;display:block}.Q2lxRW_tail{z-index:4;pointer-events:none;filter:drop-shadow(0 2px 3px #1854b424);background-position:50%;background-repeat:no-repeat;background-size:100% 100%;width:19.613%;height:76.433%;transition:filter .16s;position:absolute;top:19.108%;left:80.387%}.Q2lxRW_whale[data-disabled] .Q2lxRW_headFloat,.Q2lxRW_whale[data-disabled] .Q2lxRW_tail{filter:grayscale(.35);opacity:.58}.Q2lxRW_whale[data-whale-state=idle] .Q2lxRW_headFloat{animation:4.2s ease-in-out infinite Q2lxRW_whale-float}.Q2lxRW_whale[data-max] .Q2lxRW_headFloat{animation-duration:3s}.Q2lxRW_whale[data-max]:not([data-disabled]) .Q2lxRW_tail{filter:drop-shadow(0 2px 4px #1854b433) drop-shadow(0 0 4px var(--whale-glow))}.Q2lxRW_whale[data-whale-state=dragging] .Q2lxRW_headFloat{transition-duration:.15s;animation:none;transform:translateY(-2px)rotate(-2deg)scale(1.035)}.Q2lxRW_whale[data-whale-state=dragging] .Q2lxRW_head{filter:drop-shadow(0 4px 6px #1854b442)}@media (hover:hover) and (pointer:fine){.Q2lxRW_whale[data-whale-state=idle]:not([data-disabled]) .Q2lxRW_slider:hover .Q2lxRW_headFloat{animation-duration:2.7s}.Q2lxRW_whale[data-whale-state=idle]:not([data-disabled]) .Q2lxRW_slider:hover .Q2lxRW_head{filter:drop-shadow(0 3px 5px #1854b442)}}.Q2lxRW_hint{min-width:0;min-height:14px;color:var(--whale-muted);letter-spacing:.01em;text-wrap:pretty;justify-content:center;align-items:center;gap:5px;margin-top:3px;font-size:10px;font-weight:500;line-height:14px;transition:color .16s;display:flex}.Q2lxRW_whale[data-dragging] .Q2lxRW_hint{color:var(--whale-accent-strong);font-weight:600}.Q2lxRW_whale[data-max] .Q2lxRW_hint[data-active]{color:var(--whale-accent-bright)}.Q2lxRW_hintDot{background:var(--whale-hint-dot);opacity:.7;width:5px;height:5px;box-shadow:0 0 0 2px color-mix(in srgb, var(--whale-hint-dot) 22%, transparent);border-radius:50%;flex:none}.Q2lxRW_hintText{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.Q2lxRW_empty{color:var(--whale-muted);text-align:center;text-wrap:pretty;margin-top:6px;padding:2px 4px 0;font-size:12px;line-height:1.45}.Q2lxRW_emptyHint{overflow-wrap:anywhere;margin-top:3px;font-size:10px;line-height:1.45}.Q2lxRW_retry{border:1px solid color-mix(in srgb, var(--whale-accent) 18%, transparent);color:var(--whale-text);font:inherit;cursor:pointer;background:0 0;border-radius:999px;margin-top:4px;padding:2px 12px;font-size:11px}.Q2lxRW_retry:hover{background:var(--whale-hover)}.Q2lxRW_model:focus-visible,.Q2lxRW_reset:focus-visible,.Q2lxRW_memoryChip:focus-visible,.Q2lxRW_retry:focus-visible{outline:2px solid var(--whale-focus);outline-offset:2px}@keyframes Q2lxRW_whale-card-in{0%{opacity:0}to{opacity:1}}@keyframes Q2lxRW_whale-float{0%,to{transform:translateY(0)rotate(0)scale(1)}50%{transform:translateY(-1.5px)rotate(-.8deg)scale(1.012,1.02)}}@keyframes Q2lxRW_whale-sheen{0%{opacity:0;transform:translate(0)skew(-14deg)}10%{opacity:.95}55%{opacity:.72}72%{opacity:0}to{opacity:0;transform:translate(360%)skew(-14deg)}}@media (prefers-reduced-motion:reduce){.Q2lxRW_card,.Q2lxRW_card *,.Q2lxRW_card :before,.Q2lxRW_card :after{transition:none!important;animation:none!important}.Q2lxRW_fill:after{display:none}}";
		const tagId$1 = "@txc2768651338/dsh-effort-slider/whale.module.css";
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
		var whale_module_css_default = {
			"card": "Q2lxRW_card",
			"empty": "Q2lxRW_empty",
			"emptyHint": "Q2lxRW_emptyHint",
			"fill": "Q2lxRW_fill",
			"fillArt": "Q2lxRW_fillArt",
			"head": "Q2lxRW_head",
			"headFloat": "Q2lxRW_headFloat",
			"heading": "Q2lxRW_heading",
			"hint": "Q2lxRW_hint",
			"hintDot": "Q2lxRW_hintDot",
			"hintText": "Q2lxRW_hintText",
			"kicker": "Q2lxRW_kicker",
			"label": "Q2lxRW_label",
			"labelOn": "Q2lxRW_labelOn",
			"labels": "Q2lxRW_labels",
			"memoryChip": "Q2lxRW_memoryChip",
			"model": "Q2lxRW_model",
			"modelName": "Q2lxRW_modelName",
			"reset": "Q2lxRW_reset",
			"retry": "Q2lxRW_retry",
			"slider": "Q2lxRW_slider",
			"subRow": "Q2lxRW_subRow",
			"tail": "Q2lxRW_tail",
			"title": "Q2lxRW_title",
			"titleRow": "Q2lxRW_titleRow",
			"track": "Q2lxRW_track",
			"whale": "Q2lxRW_whale",
			"whale-card-in": "Q2lxRW_whale-card-in",
			"whale-float": "Q2lxRW_whale-float",
			"whale-sheen": "Q2lxRW_whale-sheen"
		};
		//#endregion
		//#region src/client/effort/whale-slider.tsx
		/**
		* Little Whale（小鲸鱼）reasoning slider.
		*
		* 参考图结构：小鲸鱼固定在轨道左端，系蝴蝶结的尾鳍与水滴固定在右端，中间是
		* 亮蓝浪花胶囊填充。指针在轨道上按下即可连续预览，松手吸附并提交一次；
		* 拖动进度通过 --whale-ratio 直接写 DOM，填充宽度与刻度同步，鲸鱼只做轻抬反馈。
		*/
		/** 轨道可拖动区间占舞台宽度的比例，与 CSS 中的填充左右端点保持一致。 */
		const TRACK_START_FRACTION = 279 / 1188;
		const TRACK_END_FRACTION = 1049 / 1188;
		const clampIndex = (index, count) => Math.max(0, Math.min(Math.max(0, count - 1), index));
		const clamp01 = (value) => Math.max(0, Math.min(1, value));
		function WhaleSlider(props) {
			const { levels, appliedIndex, resetIndex, contextKey, modelName, disabled, writeError, memorySuggestion, labels, emptyState, onCommit, onReset, onSelectModel, onGestureStart, onGestureEnd } = props;
			const count = levels.length;
			const safeApplied = clampIndex(appliedIndex, count);
			const [preview, setPreview] = (0, react.useState)(safeApplied);
			const previewRef = (0, react.useRef)(safeApplied);
			const appliedRef = (0, react.useRef)(safeApplied);
			const targetRef = (0, react.useRef)(null);
			const draggingRef = (0, react.useRef)(false);
			const pointerRef = (0, react.useRef)(null);
			const dragBoxRef = (0, react.useRef)(null);
			const aliveRef = (0, react.useRef)(true);
			const gestureActiveRef = (0, react.useRef)(false);
			const sliderRef = (0, react.useRef)(null);
			const pointerFocusRef = (0, react.useRef)(false);
			const cancelRef = (0, react.useRef)(() => {});
			const [dragging, setDragging] = (0, react.useState)(false);
			const [keyboardFocus, setKeyboardFocus] = (0, react.useState)(false);
			const hintId = (0, react.useId)();
			const ratioOfIndex = (index) => count > 1 ? clampIndex(index, count) / (count - 1) : 0;
			const applyRatio = (ratio, animate) => {
				const slider = sliderRef.current;
				if (slider === null) return;
				slider.dataset.thumbAnim = animate ? "true" : "false";
				slider.style.setProperty("--whale-ratio", clamp01(ratio).toFixed(4));
			};
			const beginGesture = () => {
				if (gestureActiveRef.current) return;
				gestureActiveRef.current = true;
				onGestureStart?.();
			};
			const endGesture = () => {
				if (!gestureActiveRef.current) return;
				gestureActiveRef.current = false;
				onGestureEnd?.();
			};
			const movePreview = (next) => {
				const clamped = clampIndex(next, count);
				if (clamped === previewRef.current) return clamped;
				previewRef.current = clamped;
				setPreview(clamped);
				return clamped;
			};
			const cancelActive = (animateBack) => {
				pointerRef.current = null;
				dragBoxRef.current = null;
				if (!draggingRef.current) {
					endGesture();
					return;
				}
				draggingRef.current = false;
				setDragging(false);
				previewRef.current = appliedRef.current;
				setPreview(appliedRef.current);
				applyRatio(ratioOfIndex(appliedRef.current), animateBack);
				endGesture();
			};
			cancelRef.current = cancelActive;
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
					console.warn("[effort-slider] whale effort write failed:", error);
				}
				if (!aliveRef.current || targetRef.current !== next) return;
				if (ok) {
					console.info("[effort-slider] whale level committed", {
						level: chosen.id ?? "default",
						index: next
					});
					if (appliedRef.current === next) {
						targetRef.current = null;
						previewRef.current = next;
						setPreview(next);
						applyRatio(ratioOfIndex(next), true);
					}
					return;
				}
				targetRef.current = null;
				previewRef.current = appliedRef.current;
				setPreview(appliedRef.current);
				applyRatio(ratioOfIndex(appliedRef.current), true);
			};
			const handleReset = async () => {
				if (disabled || resetIndex === null) return;
				if (targetRef.current === null && appliedRef.current === resetIndex && previewRef.current === resetIndex) return;
				targetRef.current = resetIndex;
				const snapped = movePreview(resetIndex);
				applyRatio(ratioOfIndex(snapped), true);
				let ok = false;
				try {
					ok = await onReset();
				} catch (error) {
					console.warn("[effort-slider] whale reset failed:", error);
				}
				if (!aliveRef.current || targetRef.current !== resetIndex) return;
				if (ok) {
					console.info("[effort-slider] whale reset to default", { level: levels[resetIndex]?.id ?? "default" });
					if (appliedRef.current === resetIndex) {
						targetRef.current = null;
						previewRef.current = resetIndex;
						setPreview(resetIndex);
						applyRatio(ratioOfIndex(resetIndex), true);
					}
					return;
				}
				targetRef.current = null;
				previewRef.current = appliedRef.current;
				setPreview(appliedRef.current);
				applyRatio(ratioOfIndex(appliedRef.current), true);
			};
			const measureBox = () => {
				const element = sliderRef.current;
				if (element === null || typeof element.getBoundingClientRect !== "function") return null;
				const box = element.getBoundingClientRect();
				return {
					left: box.left,
					width: box.width
				};
			};
			const ratioFromPointer = (clientX) => {
				const box = dragBoxRef.current;
				if (box === null || !(box.width > 0)) return ratioOfIndex(previewRef.current);
				const start = box.left + box.width * TRACK_START_FRACTION;
				const end = box.left + box.width * TRACK_END_FRACTION;
				return clamp01((clientX - start) / Math.max(1, end - start));
			};
			const updateFromPointer = (clientX) => {
				const ratio = ratioFromPointer(clientX);
				applyRatio(ratio, false);
				movePreview(Math.round(ratio * Math.max(0, count - 1)));
			};
			const onPointerDown = (event) => {
				if (disabled || event.button !== 0 || count === 0 || pointerRef.current !== null) return;
				event.preventDefault();
				pointerFocusRef.current = true;
				setKeyboardFocus(false);
				event.currentTarget.focus({ preventScroll: true });
				try {
					event.currentTarget.setPointerCapture(event.pointerId);
				} catch {}
				dragBoxRef.current = measureBox();
				pointerRef.current = event.pointerId;
				draggingRef.current = true;
				setDragging(true);
				beginGesture();
				updateFromPointer(event.clientX);
			};
			const onPointerMove = (event) => {
				if (pointerRef.current !== event.pointerId || !draggingRef.current) return;
				const element = event.currentTarget;
				if (typeof element.hasPointerCapture === "function" && !element.hasPointerCapture(event.pointerId)) return;
				updateFromPointer(event.clientX);
			};
			const endPointer = (event, cancelled) => {
				if (pointerRef.current !== event.pointerId) return;
				pointerRef.current = null;
				pointerFocusRef.current = false;
				const element = event.currentTarget;
				try {
					if (typeof element.releasePointerCapture === "function" && (typeof element.hasPointerCapture !== "function" || element.hasPointerCapture(event.pointerId))) element.releasePointerCapture(event.pointerId);
				} catch {}
				const ratio = cancelled ? ratioOfIndex(previewRef.current) : ratioFromPointer(event.clientX);
				dragBoxRef.current = null;
				draggingRef.current = false;
				setDragging(false);
				if (cancelled) {
					previewRef.current = appliedRef.current;
					setPreview(appliedRef.current);
					applyRatio(ratioOfIndex(appliedRef.current), true);
					endGesture();
					return;
				}
				const next = clampIndex(Math.round(ratio * Math.max(0, count - 1)), count);
				movePreview(next);
				applyRatio(ratioOfIndex(next), true);
				endGesture();
				submit(next);
			};
			const onLostPointerCapture = (event) => {
				if (pointerRef.current !== event.pointerId) return;
				cancelActive(false);
			};
			const onBlur = () => {
				setKeyboardFocus(false);
				if (draggingRef.current) cancelActive(true);
			};
			const onKeyDown = (event) => {
				if (disabled || draggingRef.current) return;
				pointerFocusRef.current = false;
				setKeyboardFocus(true);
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
				const snapped = movePreview(next);
				applyRatio(ratioOfIndex(snapped), true);
				submit(snapped);
			};
			(0, react.useEffect)(() => {
				aliveRef.current = true;
				applyRatio(ratioOfIndex(previewRef.current), false);
				return () => {
					aliveRef.current = false;
					if (gestureActiveRef.current) {
						gestureActiveRef.current = false;
						onGestureEnd?.();
					}
				};
			}, []);
			(0, react.useEffect)(() => {
				const onWindowBlur = () => {
					cancelRef.current(false);
				};
				const onVisibility = () => {
					if (document.visibilityState === "hidden") cancelRef.current(false);
				};
				window.addEventListener("blur", onWindowBlur);
				document.addEventListener("visibilitychange", onVisibility);
				return () => {
					window.removeEventListener("blur", onWindowBlur);
					document.removeEventListener("visibilitychange", onVisibility);
				};
			}, []);
			(0, react.useEffect)(() => {
				if (disabled) cancelRef.current(false);
			}, [disabled]);
			(0, react.useEffect)(() => {
				cancelActive(false);
				const next = clampIndex(appliedIndex, count);
				appliedRef.current = next;
				targetRef.current = null;
				if (previewRef.current !== next) {
					previewRef.current = next;
					setPreview(next);
				}
				applyRatio(ratioOfIndex(next), false);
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
						applyRatio(ratioOfIndex(next), true);
					} else if (next !== previous) {
						targetRef.current = null;
						previewRef.current = next;
						setPreview(next);
						applyRatio(ratioOfIndex(next), true);
					}
					return;
				}
				if (previewRef.current !== next) {
					previewRef.current = next;
					setPreview(next);
					applyRatio(ratioOfIndex(next), true);
				}
			}, [
				safeApplied,
				contextKey,
				count
			]);
			const level = levels[clampIndex(preview, count)];
			const isMax = level?.id === "max";
			const displayedTitle = writeError ? labels.writeFailed : disabled ? "—" : level?.name ?? "—";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: whale_module_css_default.card,
				"data-effort-surface": "true",
				"data-effort-whale-card": "true",
				onContextMenu: (event) => {
					if (!disabled) event.preventDefault();
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: whale_module_css_default.whale,
					"data-effort-whale": "true",
					"data-level": level?.id ?? "default",
					"data-max": isMax || void 0,
					"data-whale-state": dragging ? "dragging" : "idle",
					"data-dragging": dragging || void 0,
					"data-disabled": disabled || void 0,
					"data-active": !disabled && preview > 0 ? "true" : void 0,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: whale_module_css_default.reset,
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
							className: whale_module_css_default.heading,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: whale_module_css_default.titleRow,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: whale_module_css_default.kicker,
									children: "Effort"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									className: whale_module_css_default.title,
									"data-effort-value": "true",
									"data-error": writeError || void 0,
									children: displayedTitle
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: whale_module_css_default.subRow,
								children: [modelName.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: whale_module_css_default.model,
									disabled,
									onClick: onSelectModel,
									title: labels.chooseModel,
									"aria-label": `${labels.chooseModel}: ${modelName}`,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: whale_module_css_default.modelName,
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
								}), memorySuggestion !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: whale_module_css_default.memoryChip,
									"data-effort-memory-suggestion": "true",
									title: memorySuggestion.title,
									onClick: memorySuggestion.onApply,
									children: memorySuggestion.label
								})]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: whale_module_css_default.labels,
							"aria-hidden": "true",
							children: levels.map((entry, index) => entry.id === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `${whale_module_css_default.label}${index === preview ? ` ${whale_module_css_default.labelOn}` : ""}`,
								"data-effort-whale-label": "true",
								style: { left: `calc(${(TRACK_START_FRACTION * 100).toFixed(3)}% + ${ratioOfIndex(index).toFixed(4)} * ${64.81481481481481.toFixed(3)}%)` },
								children: entry.id === "off" ? "OFF" : entry.id === "max" ? "MAX" : entry.name
							}, entry.id))
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							ref: sliderRef,
							role: "slider",
							tabIndex: disabled ? -1 : 0,
							className: whale_module_css_default.slider,
							"data-effort-slider": "true",
							"data-effort-whale-slider": "true",
							"aria-label": labels.slider,
							"aria-orientation": "horizontal",
							"aria-valuemin": 0,
							"aria-valuemax": Math.max(0, count - 1),
							"aria-valuenow": preview,
							"aria-valuetext": level?.name ?? "",
							"aria-disabled": disabled,
							"aria-describedby": emptyState === void 0 ? hintId : void 0,
							"data-keyboard-focus": keyboardFocus || void 0,
							onPointerDown,
							onPointerMove,
							onPointerUp: (event) => {
								endPointer(event, false);
							},
							onPointerCancel: (event) => {
								endPointer(event, true);
							},
							onLostPointerCapture,
							onKeyDown,
							onFocus: () => {
								setKeyboardFocus(!pointerFocusRef.current);
							},
							onBlur,
							onDragStart: (event) => {
								event.preventDefault();
							},
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: whale_module_css_default.track,
									"data-effort-whale-track": "true",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: whale_module_css_default.fill,
										"data-effort-fill": "true",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: whale_module_css_default.fillArt,
											"data-effort-whale-fill": "true",
											style: { backgroundImage: `url(${whale_fill_webp_default})` }
										})
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: whale_module_css_default.headFloat,
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
										className: whale_module_css_default.head,
										"data-effort-whale-head": "true",
										src: whale_head_webp_default,
										alt: "",
										draggable: false
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: whale_module_css_default.tail,
									"data-effort-whale-tail": "true",
									style: { backgroundImage: `url(${whale_tail_webp_default})` },
									"aria-hidden": "true"
								})
							]
						}),
						emptyState !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: whale_module_css_default.empty,
							role: emptyState.kind === "failed" ? "alert" : "status",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: emptyState.message }),
								emptyState.kind === "failed" && emptyState.onRetry !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: whale_module_css_default.retry,
									onClick: emptyState.onRetry,
									children: emptyState.retryLabel
								}),
								emptyState.hint !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: whale_module_css_default.emptyHint,
									children: emptyState.hint
								})
							]
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							id: hintId,
							className: whale_module_css_default.hint,
							"data-effort-whale-hint": "true",
							"data-active": dragging || void 0,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: whale_module_css_default.hintDot }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: whale_module_css_default.hintText,
								children: labels.hint
							})]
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
		//#region src/effort-core.ts
		/**
		* dsh-effort-slider 宿主侧纯逻辑（无外部依赖，便于单测）。
		* 通用思考强度供给器：为任何缺少 reasoning 元数据的模型提供 5 档刻度，
		* 并按线方言生成 pi-ai 可消费的 reasoningEfforts / compat 配置。
		*/
		/** 支持的自定义端点线方言。 */
		const DIALECT_KEYS = [
			"effort",
			"deepseek",
			"openrouter",
			"together",
			"zai",
			"qwen",
			"string-thinking",
			"ant-ling"
		];
		/** 通用 5 档刻度 id（与客户端兜底刻度一致；pi-ai 原生词汇的子集）。 */
		const UNIVERSAL_EFFORT_IDS = [
			"off",
			"low",
			"medium",
			"high",
			"max"
		];
		//#endregion
		//#region src/client/effort/runtime-config.ts
		/**
		* 客户端可见的运行时配置（与 Host Config 的四个供给相关 volatile 字段一一对应）。
		* 设置页直接读取 ConfigForm 快照；面板读取 Client 配置引用。两处共用同一套
		* 归一化与方言解析，避免界面显示的「生效方言」与宿主实际计算口径不一致。
		*/
		const DEFAULT_RUNTIME_CONFIG = {
			enabled: true,
			defaultDialect: "effort",
			routes: {},
			debugReport: false
		};
		/** 是否为受支持的线方言键（未知值一律回退，不把非法配置带进界面）。 */
		function isWireDialect(value) {
			return typeof value === "string" && DIALECT_KEYS.includes(value);
		}
		function normalizeDialect(value, fallback = "effort") {
			return isWireDialect(value) ? value : fallback;
		}
		/**
		* 归一化路由覆盖表：保留原始路由名（宿主按精确名字查找），丢弃非字符串键
		* 与非法方言值。数组/null 等非对象输入退化为空表。
		*/
		function normalizeRoutes(value) {
			if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
			return Object.fromEntries(Object.entries(value).filter((entry) => entry[0].length > 0 && isWireDialect(entry[1])));
		}
		/** 从设置快照或等价结构读数，缺省与 Host Config 默认值保持一致。 */
		function normalizeRuntimeConfig(input) {
			const record = typeof input === "object" && input !== null && !Array.isArray(input) ? input : void 0;
			return {
				enabled: typeof record?.enabled === "boolean" ? record.enabled : DEFAULT_RUNTIME_CONFIG.enabled,
				defaultDialect: normalizeDialect(record?.defaultDialect, DEFAULT_RUNTIME_CONFIG.defaultDialect),
				routes: normalizeRoutes(record?.routes),
				debugReport: typeof record?.debugReport === "boolean" ? record.debugReport : DEFAULT_RUNTIME_CONFIG.debugReport
			};
		}
		/**
		* 当前路由的生效方言：routes 覆盖优先，否则回退 defaultDialect。
		* 与 Host 的 `routes[route] ?? defaultDialect` 判定一致；返回值附带来源，
		* 供诊断摘要如实区分「路由覆盖」与「默认方言」。
		*/
		function effectiveDialect(config, route) {
			if (route !== null && route !== void 0 && Object.prototype.hasOwnProperty.call(config.routes, route)) return {
				dialect: config.routes[route],
				source: "route"
			};
			return {
				dialect: config.defaultDialect,
				source: "default"
			};
		}
		/**
		* 归一化记忆表：保留精确的 provider / model 键，丢弃空键与非法值；
		* 用 Object.fromEntries 构造，避免 "__proto__" 之类键名改写原型。
		*/
		function normalizeRememberedEfforts(value) {
			if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
			const providers = [];
			let total = 0;
			for (const [provider, models] of Object.entries(value)) {
				if (provider.length === 0 || typeof models !== "object" || models === null || Array.isArray(models)) continue;
				const entries = [];
				for (const [model, effort] of Object.entries(models)) {
					if (total >= 200) break;
					if (model.length === 0 || typeof effort !== "string") continue;
					const id = effort.trim();
					if (id.length === 0 || id.length > 128) continue;
					entries.push([model, id]);
					total += 1;
				}
				if (entries.length > 0) providers.push([provider, Object.fromEntries(entries)]);
			}
			return Object.fromEntries(providers);
		}
		function rememberedEffortFor(remembered, provider, model) {
			const models = remembered[provider];
			if (models === void 0 || !Object.prototype.hasOwnProperty.call(models, model)) return void 0;
			return models[model];
		}
		/**
		* 返回记录/清除一个模型档位后的新记忆表；effortId 为 null 表示清除该模型。
		* 无有效变化或加入新条目会超过上限时返回 null（调用方据此决定是否写入）。
		*/
		function withRememberedEffort(remembered, provider, model, effortId) {
			if (provider.length === 0 || model.length === 0) return null;
			const next = normalizeRememberedEfforts(remembered);
			const existing = next[provider];
			const models = existing === void 0 ? {} : { ...existing };
			if (effortId === null) delete models[model];
			else {
				const id = effortId.trim();
				if (id.length === 0 || id.length > 128) return null;
				models[model] = id;
			}
			const entries = Object.entries(next).filter(([name]) => name !== provider);
			if (Object.keys(models).length > 0) entries.push([provider, models]);
			if (entries.reduce((count, [, modelMap]) => count + Object.keys(modelMap).length, 0) > 200) return null;
			return Object.fromEntries(entries);
		}
		/** 当前模型可用档位 id 列表：与面板同源（声明优先，否则通用 5 档）。 */
		function effortIdsForModel(model) {
			const declared = model?.reasoning?.efforts;
			if (declared !== void 0 && declared.length > 0) return declared.map((entry) => entry.id);
			return [...UNIVERSAL_EFFORT_IDS];
		}
		/**
		* 快捷键升/降一档的纯计算：
		* - 有显式档位：按声明顺序前进/后退，到边界返回 null（不写）；
		* - 无显式档位但有模型默认档位：从默认档位起步；
		* - 处于「默认」占位（无 defaultEffort）：升档从首个非 OFF 档起步，降档落到 OFF。
		*/
		function stepEffortId(currentEffortId, defaultEffortId, effortIds, direction) {
			if (effortIds.length < 2) return null;
			let index = currentEffortId === void 0 ? -1 : effortIds.indexOf(currentEffortId);
			if (index < 0) {
				if (currentEffortId !== void 0) return null;
				if (defaultEffortId !== void 0) {
					const defaultIndex = effortIds.indexOf(defaultEffortId);
					if (defaultIndex >= 0) index = defaultIndex;
				}
				if (index < 0) return effortIds[Math.min(direction > 0 ? 1 : 0, effortIds.length - 1)] ?? null;
			}
			const nextIndex = Math.max(0, Math.min(effortIds.length - 1, index + direction));
			if (nextIndex === index) return null;
			return effortIds[nextIndex] ?? null;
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
				helpHint: "拖动了但模型思考行为没变？可能是线方言没配对：在插件设置检查 {route} 或 defaultDialect（对照 README 方言表）；开启 debugReport 可在宿主日志核对插件写入了什么、请求携带了哪档。",
				helpStatus: "当前：路由 {route} · 生效方言 {dialect}（来源：{source}）· 推理供给{enabled} · 诊断报告{debug}。",
				sourceRoute: "路由覆盖",
				sourceDefault: "默认方言",
				switchOn: "已开启",
				switchOff: "已关闭",
				lastUsed: "上次：{level}",
				lastUsedTitle: "沿用上次档位：{level}",
				fishHoldHint: "长按大肥鱼，把它拎起来",
				fishHoldActive: "被拎起来啦 · 松手放回原位",
				fishGrabbed: "大肥鱼被拎起来了",
				fishReleased: "大肥鱼回到原位",
				whaleHint: "拖动小鲸鱼，让它向更高档位游动"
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
				helpHint: "Dragged but the model’s thinking didn’t change? The wire dialect may be wrong: check {route} or defaultDialect in the plugin settings (see the README dialect table); enable debugReport to verify in the host log what the plugin wrote and which effort requests carry.",
				helpStatus: "Now: route {route} · effective dialect {dialect} ({source}) · provisioning {enabled} · debugReport {debug}.",
				sourceRoute: "route override",
				sourceDefault: "default",
				switchOn: "on",
				switchOff: "off",
				lastUsed: "Last: {level}",
				lastUsedTitle: "Use last effort: {level}",
				fishHoldHint: "Press and hold the fish to pick it up",
				fishHoldActive: "Picked up! Release to put it back",
				fishGrabbed: "Big Fat Fish picked up",
				fishReleased: "Big Fat Fish put back",
				whaleHint: "Drag the little whale toward a higher level"
			}
		};
		/** 界面语言探测：文档语言优先（DSH 在 <html lang> 带界面语言），退回 navigator。 */
		const isZhUi$2 = () => {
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
			const { sessionId, directory, onClose, onEffortChange, sliderStyle = "fire", runtimeConfig = DEFAULT_RUNTIME_CONFIG, rememberedEfforts, onEffortMemory } = props;
			const ripple = sliderStyle === "ripple";
			const visualCompact = sliderStyle === "aurora" || sliderStyle === "pixel" || sliderStyle === "coral" || sliderStyle === "inset" || sliderStyle === "orbit" || sliderStyle === "glass" || sliderStyle === "vinyl" || sliderStyle === "ink" || sliderStyle === "tide" || sliderStyle === "origami";
			const claude = sliderStyle === "claude" || ripple;
			const codex = sliderStyle === "codex";
			const fish = sliderStyle === "fish";
			const whale = sliderStyle === "whale";
			const thumbWidth = claude ? 16 : 28;
			const prefersReducedMotion = usePrefersReducedMotion();
			const [keyboardInput, setKeyboardInput] = (0, react.useState)(false);
			const [rippleHeld, setRippleHeld] = (0, react.useState)(false);
			const t = STRINGS$1[isZhUi$2() ? "zh" : "en"];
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
			const declaredDefaultId = model?.reasoning?.defaultEffort;
			const rememberedId = usable && current !== null && current.reasoningEffort === void 0 ? rememberedEffortFor(rememberedEfforts ?? {}, current.provider, current.model) : void 0;
			const rememberedLevel = rememberedId === void 0 ? void 0 : efforts.find((entry) => entry.id === rememberedId);
			const showRemembered = rememberedLevel !== void 0 && (declaredDefaultId === void 0 || rememberedLevel.id !== declaredDefaultId);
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
			const writeEffort = async (v, options) => {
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
					if (seq === writeSeqRef.current && options?.commit !== false) onEffortMemory?.(current.provider, current.model, options?.forget ? null : effort.id);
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
							writeEffort(v, { commit: false });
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
						writeEffort(v, { commit: false });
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
				if (!usable || !hasDefaultChoice || current === null) return false;
				if (isDefaultChoice) {
					onEffortMemory?.(current.provider, current.model, null);
					return true;
				}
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
					if (seq === writeSeqRef.current) onEffortMemory?.(current.provider, current.model, null);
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
			const applyRemembered = () => {
				if (rememberedLevel === void 0) return;
				const index = efforts.findIndex((entry) => entry.id === rememberedLevel.id);
				if (index < 0) return;
				writeEffort(index * step100);
			};
			const codexMemory = showRemembered && rememberedLevel !== void 0 ? {
				label: t.lastUsed.replace("{level}", displayName(rememberedLevel)),
				title: t.lastUsedTitle.replace("{level}", displayName(rememberedLevel)),
				onApply: applyRemembered
			} : void 0;
			const declaredDefault = model?.reasoning?.defaultEffort;
			const defaultIndex = declaredDefault === void 0 ? -1 : efforts.findIndex((entry) => entry.id === declaredDefault);
			const compactOffset = hasDefaultChoice ? 1 : 0;
			const compactAppliedIndex = usable && !isDefaultChoice && rawIndex >= 0 ? rawIndex + compactOffset : 0;
			const compactResetIndex = hasDefaultChoice ? 0 : defaultIndex >= 0 ? defaultIndex : null;
			const compactContext = `${current?.provider ?? ""}\0${current?.model ?? ""}\0${usable ? "ready" : "not-ready"}\0${hasDefaultChoice ? "default" : "declared"}\0${efforts.map((entry) => entry.id).join("\0")}`;
			const compactModelName = model?.name ?? current?.model ?? "";
			const compactEmpty = usable ? void 0 : dirErrored ? {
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
			const compactReset = async () => {
				if (!usable || current === null) return false;
				if (hasDefaultChoice) return restoreProviderDefault();
				if (defaultIndex < 0 || defaultIndex >= efforts.length) return false;
				if (current.reasoningEffort === efforts[defaultIndex]?.id) {
					onEffortMemory?.(current.provider, current.model, null);
					return true;
				}
				return writeEffort(defaultIndex * step100, { forget: true });
			};
			const compactCommit = async (index, chosen) => {
				if (hasDefaultChoice && chosen.id === null) return restoreProviderDefault();
				const effortIndex = index - compactOffset;
				if (effortIndex < 0 || effortIndex >= efforts.length) return false;
				return writeEffort(effortIndex * step100);
			};
			const compactGestureStart = () => {
				draggingRef.current = true;
				gestureModel.current = current === null ? null : {
					provider: current.provider,
					model: current.model
				};
			};
			const compactGestureEnd = () => {
				draggingRef.current = false;
				gestureModel.current = null;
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
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: effort_module_css_default.panel,
					style: { "--effort-panel-w": `255px` },
					"data-effort-panel": "true",
					"data-session": sessionId,
					"data-slider-style": sliderStyle,
					"data-codex-panel": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CodexSlider, {
						levels: codexLevels,
						appliedIndex: compactAppliedIndex,
						resetIndex: compactResetIndex,
						contextKey: compactContext,
						modelName: compactModelName,
						memorySuggestion: codexMemory,
						disabled: !usable,
						writeError: usable && writeError,
						labels: {
							slider: t.slider,
							reset: t.reset,
							chooseModel: t.chooseModel,
							writeFailed: t.writeFailed
						},
						emptyState: compactEmpty,
						onCommit: compactCommit,
						onReset: compactReset,
						onSelectModel: onClose,
						onGestureStart: compactGestureStart,
						onGestureEnd: compactGestureEnd
					})
				});
			}
			if (fish) {
				const fishLevels = [...hasDefaultChoice ? [{
					id: null,
					name: t.defaultLabel
				}] : [], ...efforts.map((entry) => ({
					id: entry.id,
					name: displayName(entry)
				}))];
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: effort_module_css_default.panel,
					style: { "--effort-panel-w": `288px` },
					"data-effort-panel": "true",
					"data-session": sessionId,
					"data-slider-style": sliderStyle,
					"data-fish-panel": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FishSlider, {
						levels: fishLevels,
						appliedIndex: compactAppliedIndex,
						resetIndex: compactResetIndex,
						contextKey: compactContext,
						modelName: compactModelName,
						memorySuggestion: codexMemory,
						disabled: !usable,
						writeError: usable && writeError,
						labels: {
							slider: t.slider,
							reset: t.reset,
							chooseModel: t.chooseModel,
							writeFailed: t.writeFailed,
							holdHint: t.fishHoldHint,
							holdActive: t.fishHoldActive,
							grabbed: t.fishGrabbed,
							released: t.fishReleased
						},
						emptyState: compactEmpty,
						onCommit: compactCommit,
						onReset: compactReset,
						onSelectModel: onClose,
						onGestureStart: compactGestureStart,
						onGestureEnd: compactGestureEnd
					})
				});
			}
			if (whale) {
				const whaleLevels = [...hasDefaultChoice ? [{
					id: null,
					name: t.defaultLabel
				}] : [], ...efforts.map((entry) => ({
					id: entry.id,
					name: displayName(entry)
				}))];
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: effort_module_css_default.panel,
					style: { "--effort-panel-w": `320px` },
					"data-effort-panel": "true",
					"data-session": sessionId,
					"data-slider-style": sliderStyle,
					"data-whale-panel": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WhaleSlider, {
						levels: whaleLevels,
						appliedIndex: compactAppliedIndex,
						resetIndex: compactResetIndex,
						contextKey: compactContext,
						modelName: compactModelName,
						memorySuggestion: codexMemory,
						disabled: !usable,
						writeError: usable && writeError,
						labels: {
							slider: t.slider,
							reset: t.reset,
							chooseModel: t.chooseModel,
							writeFailed: t.writeFailed,
							hint: t.whaleHint
						},
						emptyState: compactEmpty,
						onCommit: compactCommit,
						onReset: compactReset,
						onSelectModel: onClose,
						onGestureStart: compactGestureStart,
						onGestureEnd: compactGestureEnd
					})
				});
			}
			const panelVars = { "--effort-panel-w": `280px` };
			const trackVars = { "--effort-thumb-w": `${thumbWidth}px` };
			const routeRef = current !== null && current.provider.length > 0 ? `routes.${current.provider}` : "routes";
			const effective = effectiveDialect(runtimeConfig, current?.provider);
			const helpStatusText = t.helpStatus.replace("{route}", routeRef).replace("{dialect}", effective.dialect).replace("{source}", effective.source === "route" ? t.sourceRoute : t.sourceDefault).replace("{enabled}", runtimeConfig.enabled ? t.switchOn : t.switchOff).replace("{debug}", runtimeConfig.debugReport ? t.switchOn : t.switchOff);
			const helpHintText = `${t.helpHint.replace("{route}", routeRef)} ${helpStatusText}`;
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
						claude ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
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
							}),
							showRemembered && rememberedLevel !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: effort_module_css_default.claudeMemoryChip,
								"data-effort-memory-suggestion": "true",
								title: t.lastUsedTitle.replace("{level}", displayName(rememberedLevel)),
								onClick: applyRemembered,
								children: t.lastUsed.replace("{level}", displayName(rememberedLevel))
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: effort_module_css_default.claudeEnds,
								"data-effort-ends": "true",
								"aria-hidden": "true",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t.faster }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t.stronger })]
							})
						] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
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
							showRemembered && rememberedLevel !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: effort_module_css_default.memoryChip,
								"data-effort-memory-suggestion": "true",
								title: t.lastUsedTitle.replace("{level}", displayName(rememberedLevel)),
								onClick: applyRemembered,
								children: t.lastUsed.replace("{level}", displayName(rememberedLevel))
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
			"origami",
			"fish",
			"whale"
		];
		const DEFAULT_SLIDER_STYLE = "fire";
		/** Styles that render a compact host-themed card instead of the wide fire panel. */
		function isCompactSliderStyle(style) {
			return style === "claude" || style === "ripple" || style === "codex" || style === "aurora" || style === "pixel" || style === "coral" || style === "inset" || style === "orbit" || style === "glass" || style === "vinyl" || style === "ink" || style === "tide" || style === "origami" || style === "fish" || style === "whale";
		}
		function normalizeSliderStyle(value) {
			return SLIDER_STYLES.find((style) => style === value) ?? "fire";
		}
		/**
		* 快捷键循环切换顺序：与设置页样式卡片从上到下的顺序一致（含 native），
		* 用户在设置页看到的顺序与按键顺序一一对应。
		*/
		const SLIDER_STYLE_CYCLE_ORDER = [
			"fire",
			"claude",
			"native",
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
			"origami",
			"fish",
			"whale"
		];
		/** 与设置页卡片一致的双语样式显示名（供页脚/快捷键 Toast/设置页共用）。 */
		const SLIDER_STYLE_NAMES = {
			fire: {
				zh: "火焰滑块",
				en: "Fire slider"
			},
			claude: {
				zh: "矩阵滑块",
				en: "Matrix slider"
			},
			native: {
				zh: "DSH 原生",
				en: "DSH native"
			},
			ripple: {
				zh: "涟漪矩阵",
				en: "Ripple matrix"
			},
			codex: {
				zh: "Codex 流光",
				en: "Codex glow"
			},
			aurora: {
				zh: "极光流线",
				en: "Aurora flow"
			},
			pixel: {
				zh: "像素刻度",
				en: "Pixel scale"
			},
			coral: {
				zh: "珊瑚暖光",
				en: "Coral warmth"
			},
			inset: {
				zh: "嵌入凹槽",
				en: "Inset groove"
			},
			orbit: {
				zh: "轨道环",
				en: "Orbit ring"
			},
			glass: {
				zh: "玻璃透镜",
				en: "Glass lens"
			},
			vinyl: {
				zh: "黑胶唱片",
				en: "Vinyl record"
			},
			ink: {
				zh: "水墨朱印",
				en: "Ink seal"
			},
			tide: {
				zh: "潮汐波光",
				en: "Ocean tide"
			},
			origami: {
				zh: "折纸棱光",
				en: "Origami facets"
			},
			fish: {
				zh: "大肥鱼",
				en: "Big Fat Fish"
			},
			whale: {
				zh: "小鲸鱼",
				en: "Little Whale"
			}
		};
		/** 在 17 种样式中循环前进（+1）或后退（-1），首尾相接。 */
		function stepSliderStyle(style, direction) {
			const list = SLIDER_STYLE_CYCLE_ORDER;
			const index = list.indexOf(style);
			return list[((index === -1 ? 0 : index) + direction + list.length) % list.length] ?? "fire";
		}
		//#endregion
		//#region src/client/effort/shortcuts.ts
		const EFFORT_SHORTCUT_IDS = {
			open: "dsh-effort-slider.open",
			up: "dsh-effort-slider.effort-up",
			down: "dsh-effort-slider.effort-down",
			styleNext: "dsh-effort-slider.style-next",
			stylePrev: "dsh-effort-slider.style-prev"
		};
		/** 物理键位：主修饰键 + Alt；Web Linux 只允许宿主白名单组合，因此留空由用户自行绑定。 */
		function effortShortcutDefaults() {
			const primaryAlt = (code) => ({
				code,
				modifiers: ["primary", "alt"]
			});
			return {
				"desktop:macos": primaryAlt("KeyE"),
				"desktop:windows": primaryAlt("KeyE"),
				"desktop:linux": primaryAlt("KeyE"),
				"web:macos": primaryAlt("KeyE"),
				"web:windows": primaryAlt("KeyE")
			};
		}
		const PASS = { status: "pass" };
		function handled(run) {
			return run === null ? PASS : {
				status: "handled",
				run
			};
		}
		/**
		* 构造五个命令：打开/收起面板、升一档、降一档、下一种样式、上一种样式。
		* 只在 body 页面区域（非输入框/编辑器/终端）且没有模态层时解析目标；
		* 目标的实际写入/失败处理由 run 闭包负责，符合 DSH 的同步解析契约。
		*/
		function buildEffortShortcutCommands(handlers, zh) {
			const openDefaults = effortShortcutDefaults();
			const stepDefaults = (code) => {
				const binding = {
					code,
					modifiers: ["primary", "alt"]
				};
				return {
					"desktop:macos": binding,
					"desktop:windows": binding,
					"desktop:linux": binding,
					"web:macos": binding,
					"web:windows": binding
				};
			};
			const command = (id, label, aliases, commandDefaults, handler) => ({
				id,
				label: () => label,
				aliases,
				defaults: commandDefaults,
				regions: ["page", "editable"],
				modals: [],
				resolve: (context) => {
					if (context.modal !== null) return PASS;
					return handled(handler(context));
				}
			});
			return [
				command(EFFORT_SHORTCUT_IDS.open, zh ? "打开 / 收起推理强度面板" : "Open / toggle reasoning effort panel", ["Effort Slider: Open or toggle panel", "推理强度面板：打开或收起"], openDefaults, (context) => handlers.resolveOpen(context)),
				command(EFFORT_SHORTCUT_IDS.up, zh ? "推理强度升一档" : "Increase reasoning effort", ["Effort Slider: Increase effort", "推理强度：升一档"], stepDefaults("BracketRight"), (context) => handlers.resolveStep(1, context)),
				command(EFFORT_SHORTCUT_IDS.down, zh ? "推理强度降一档" : "Decrease reasoning effort", ["Effort Slider: Decrease effort", "推理强度：降一档"], stepDefaults("BracketLeft"), (context) => handlers.resolveStep(-1, context)),
				command(EFFORT_SHORTCUT_IDS.styleNext, zh ? "切换到下一种滑块样式" : "Switch to next slider style", ["Effort Slider: Next slider style", "滑块样式：切换到下一种"], stepDefaults("Period"), (context) => handlers.resolveStyleStep?.(1, context) ?? null),
				command(EFFORT_SHORTCUT_IDS.stylePrev, zh ? "切换到上一种滑块样式" : "Switch to previous slider style", ["Effort Slider: Previous slider style", "滑块样式：切换到上一种"], stepDefaults("Minus"), (context) => handlers.resolveStyleStep?.(-1, context) ?? null)
			];
		}
		/**
		* 注册全部命令；某个命令注册失败（例如与宿主默认快捷键冲突）只记录告警，
		* 不影响其它命令或插件本体。返回幂等清理器（重复调用只释放一次）。
		*/
		function registerEffortShortcuts(service, handlers, zh) {
			const stops = [];
			for (const command of buildEffortShortcutCommands(handlers, zh)) try {
				const stop = service.register(command);
				if (typeof stop === "function") stops.push(stop);
			} catch (error) {
				console.warn(`[effort-slider] shortcut registration failed for ${command.id}:`, error);
			}
			let disposed = false;
			return () => {
				if (disposed) return;
				disposed = true;
				for (const stop of stops.splice(0)) stop();
			};
		}
		const UNAVAILABLE_SHORTCUTS = {
			status: "unavailable",
			commands: [],
			canEdit: false,
			notice: null
		};
		function createShortcutsSettingsAdapter(getService, ids) {
			let attached = null;
			let unsubscribe = [];
			let snapshot = {
				status: "loading",
				commands: [],
				canEdit: false,
				notice: null
			};
			const listeners = /* @__PURE__ */ new Set();
			const emit = () => {
				for (const listener of [...listeners]) listener();
			};
			const attach = () => {
				const service = getService();
				if (service === attached) return;
				for (const off of unsubscribe) try {
					off();
				} catch {}
				unsubscribe = [];
				attached = service;
				if (service !== null) try {
					if (service.catalog !== void 0) unsubscribe.push(service.catalog.subscribe(() => {
						refresh();
					}));
					if (service.config !== void 0) unsubscribe.push(service.config.subscribe(() => {
						refresh();
					}));
				} catch (error) {
					console.warn("[effort-slider] shortcut catalog subscription unavailable:", error);
				}
			};
			const read = (service) => {
				if (service === null || service.catalog === void 0) return UNAVAILABLE_SHORTCUTS;
				let catalog;
				let config;
				try {
					catalog = service.catalog.getSnapshot();
					config = service.config?.getSnapshot();
				} catch (error) {
					console.warn("[effort-slider] shortcut snapshot unavailable:", error);
					return UNAVAILABLE_SHORTCUTS;
				}
				const commands = [];
				for (const id of ids) {
					const entry = catalog.find((row) => row.id === id);
					if (entry === void 0) continue;
					commands.push({
						id,
						label: entry.label,
						keys: [...entry.keys],
						modified: entry.modified,
						issue: entry.issue,
						conflicts: [...entry.conflicts],
						binding: entry.binding
					});
				}
				if (commands.length === 0) return config?.status === "loading" ? {
					status: "loading",
					commands: [],
					canEdit: false,
					notice: null
				} : UNAVAILABLE_SHORTCUTS;
				return {
					status: "ready",
					commands,
					canEdit: typeof service.edit === "function" && config?.status === "ready",
					notice: config?.status === "unreadable" ? "unreadable" : null
				};
			};
			const refresh = () => {
				attach();
				snapshot = read(attached);
				emit();
			};
			const runEdit = async (edit) => {
				const service = getService();
				const config = service?.config?.getSnapshot();
				if (service === null || typeof service.edit !== "function" || config === void 0) return {
					ok: false,
					status: "unavailable"
				};
				if (config.status !== "ready") return {
					ok: false,
					status: "not-ready"
				};
				try {
					const result = await service.edit(edit, config.revision);
					return {
						ok: result.status === "saved",
						status: result.status,
						issue: result.issue,
						conflicts: result.conflicts
					};
				} catch (error) {
					console.warn("[effort-slider] shortcut edit failed:", error);
					return {
						ok: false,
						status: "write-failed"
					};
				} finally {
					refresh();
				}
			};
			return {
				getSnapshot: () => {
					attach();
					return snapshot;
				},
				subscribe: (listener) => {
					listeners.add(listener);
					return () => {
						listeners.delete(listener);
					};
				},
				describeBinding: (binding) => {
					const service = getService();
					if (binding === null) return {
						binding: null,
						keys: [],
						issue: null,
						conflicts: []
					};
					if (service === null || typeof service.describeBinding !== "function") return {
						binding,
						keys: [],
						issue: "unsupported-key",
						conflicts: []
					};
					try {
						const result = service.describeBinding(binding);
						return {
							binding: result.binding ?? binding,
							keys: [...result.keys],
							issue: result.issue,
							conflicts: [...result.conflicts]
						};
					} catch {
						return {
							binding,
							keys: [],
							issue: "unsupported-key",
							conflicts: []
						};
					}
				},
				setBinding: (id, binding) => runEdit({
					type: "set",
					id,
					binding
				}),
				resetBinding: (id) => runEdit({
					type: "reset",
					id
				}),
				setRecording: (active) => {
					const service = getService();
					if (service?.runtime !== "desktop" || typeof service.recording !== "function") return;
					try {
						service.recording(active).catch((error) => {
							console.warn("[effort-slider] shortcut recording bridge failed:", error);
						});
					} catch (error) {
						console.warn("[effort-slider] shortcut recording bridge failed:", error);
					}
				},
				refresh
			};
		}
		//#endregion
		//#region \0dsh-effort-css:src/client/settings/settings.module.css.mjs
		const css = ".IIfOLG_page{--effort-settings-accent:var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary,#4d6bfe));width:100%;max-width:640px;color:var(--dsw-alias-label-primary);box-sizing:border-box;padding:4px 0 32px;font-family:inherit}.IIfOLG_header{margin-bottom:20px}.IIfOLG_eyebrow{letter-spacing:.08em;color:var(--dsw-alias-label-tertiary);font-size:11px;font-weight:600;line-height:16px}.IIfOLG_title{letter-spacing:-.01em;margin:4px 0 8px;font-size:20px;font-weight:600;line-height:28px}.IIfOLG_description{color:var(--dsw-alias-label-secondary);max-width:560px;margin:0;font-size:13px;line-height:1.6}.IIfOLG_card{background:var(--dsw-alias-bg-module-platform);border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg,12px);padding:16px}.IIfOLG_fieldset{border:0;min-inline-size:0;margin:0;padding:0}.IIfOLG_legend{color:var(--dsw-alias-label-primary);margin:0 0 10px;padding:0;font-size:13px;font-weight:500;line-height:20px}.IIfOLG_options{grid-template-columns:1fr;gap:8px;display:grid}.IIfOLG_option{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);cursor:pointer;background:0 0;align-items:center;gap:12px;min-width:0;padding:12px;transition:background-color .14s,border-color .14s;display:flex}.IIfOLG_radio{appearance:auto;accent-color:var(--effort-settings-accent);cursor:pointer;flex:none;width:16px;height:16px;margin:0}.IIfOLG_radio:focus-visible{outline:2px solid var(--effort-settings-accent);outline-offset:3px}.IIfOLG_option[data-selected]{border-color:var(--effort-settings-accent);background:color-mix(in srgb,var(--effort-settings-accent) 7%,transparent)}.IIfOLG_fieldset:disabled .IIfOLG_option{cursor:default;opacity:.58}.IIfOLG_fieldset:disabled .IIfOLG_radio{cursor:default}@media (hover:hover){.IIfOLG_option:hover{border-color:var(--dsw-alias-border-l3,var(--dsw-alias-border-l2));background:var(--dsw-alias-interactive-bg-hover)}.IIfOLG_fieldset:disabled .IIfOLG_option:hover{border-color:var(--dsw-alias-border-l2);background:0 0}.IIfOLG_option[data-selected]:hover{border-color:var(--effort-settings-accent);background:color-mix(in srgb,var(--effort-settings-accent) 7%,transparent)}}.IIfOLG_copy{flex-direction:column;gap:2px;min-width:0;display:flex}.IIfOLG_optionName{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500;line-height:20px}.IIfOLG_optionDetail{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:1.5}.IIfOLG_message{min-height:18px;color:var(--dsw-alias-label-tertiary);margin:10px 0 0;font-size:12px;line-height:18px}.IIfOLG_messageError{color:var(--dsw-alias-state-error-primary)}.IIfOLG_preview{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);isolation:isolate;border-radius:8px;flex:none;width:54px;height:28px;position:relative;overflow:hidden}.IIfOLG_preview:before,.IIfOLG_preview:after{content:\"\";display:block;position:absolute}.IIfOLG_previewFire{background:radial-gradient(circle at 38% 58%,#d477ff47,#0000 36%),linear-gradient(135deg,#1f1631,#140e20 55%,#2b1b31);border-color:#3f2859}.IIfOLG_previewFire:before{background:linear-gradient(90deg,#a855f729,#e879f94d,#fb923c52);border-radius:4px;height:10px;top:9px;left:4px;right:3px;box-shadow:0 0 8px #c084fc59}.IIfOLG_previewFire:after{background:linear-gradient(145deg,#f0e7ff,#bba8d6);border-radius:6px;width:19px;height:19px;top:4px;right:4px;box-shadow:0 1px 3px #0000004d}.IIfOLG_previewClaude{background:var(--dsw-alias-bg-layer-2)}.IIfOLG_previewClaude:before{background:color-mix(in srgb,var(--dsw-alias-label-primary) 11%,transparent);border-radius:5px;width:32px;height:12px;top:8px;left:4px}.IIfOLG_previewClaude:after{background:var(--dsw-alias-bg-layer-1);width:8px;height:16px;box-shadow:0 1px 2px color-mix(in srgb,var(--dsw-alias-label-primary) 22%,transparent),0 0 0 1px var(--dsw-alias-border-l2);border-radius:4px;top:6px;left:26px}.IIfOLG_previewRipple{--preview-ripple-accent:#b2644b;--preview-ripple-surface:#f6f3f1;--preview-ripple-border:#e9e9e9;border-color:color-mix(in srgb,var(--preview-ripple-accent) 36%,var(--preview-ripple-border));background:radial-gradient(circle at 68% 50%,var(--preview-ripple-accent) 0 1.5px,transparent 2px),radial-gradient(circle at 68% 50%,transparent 0 4px,color-mix(in srgb,var(--preview-ripple-accent) 68%,transparent) 4.5px 5.5px,transparent 6px),radial-gradient(circle at 68% 50%,transparent 0 8px,color-mix(in srgb,var(--preview-ripple-accent) 38%,transparent) 8.5px 9.5px,transparent 10px),linear-gradient(135deg,color-mix(in srgb,var(--preview-ripple-accent) 14%,var(--preview-ripple-surface)),var(--preview-ripple-surface))}.IIfOLG_previewRipple:before{background-image:radial-gradient(circle,color-mix(in srgb,var(--preview-ripple-accent) 58%,#161616) 0 1px,transparent 1.4px);opacity:.88;background-position:1px 1px;background-size:5px 5px;width:13px;height:14px;top:7px;left:5px}.IIfOLG_previewRipple:after{border:1px solid color-mix(in srgb,var(--preview-ripple-accent) 66%,transparent);width:13px;height:13px;box-shadow:0 0 7px color-mix(in srgb,var(--preview-ripple-accent) 44%,transparent),inset 0 0 5px color-mix(in srgb,var(--preview-ripple-accent) 22%,transparent);border-radius:50%;top:50%;left:68%;transform:translate(-50%,-50%)}body[data-ds-dark-theme] .IIfOLG_previewRipple{--preview-ripple-accent:#e29075;--preview-ripple-surface:#232323;--preview-ripple-border:#ffffff17}.IIfOLG_previewCodex{background:linear-gradient(90deg,#3a4ebd,#844fcc 52%,#5134ad);border-color:#0000;border-radius:9px}.IIfOLG_previewCodex:before{opacity:.72;background-image:radial-gradient(circle,#fff9 0 1px,#0000 1.3px);background-position:2px 1px;background-size:8px 7px;inset:6px 7px 6px 8px}.IIfOLG_previewCodex:after{background:#fff;width:14px;height:14px;top:50%;left:38px;transform:translate(-50%,-50%);box-shadow:0 1px 3px #0005;border-radius:50%!important}.IIfOLG_previewNative{background:var(--dsw-alias-bg-layer-2)}.IIfOLG_previewNative:before{background:var(--dsw-alias-label-secondary);height:2px;box-shadow:0 5px 0 var(--dsw-alias-border-l3,var(--dsw-alias-label-tertiary)),0 10px 0 var(--dsw-alias-border-l3,var(--dsw-alias-label-tertiary));border-radius:1px;top:6px;left:8px;right:8px}.IIfOLG_previewAurora{background:linear-gradient(135deg,#f8fbff,#eef2ff 52%,#effbff);border-color:#c5cff6;box-shadow:inset 0 1px #fff}.IIfOLG_previewAurora:before{background:linear-gradient(90deg,#38bdf8,#6366f1 52%,#a855f7);border-radius:999px;height:6px;top:11px;left:5px;right:5px;box-shadow:0 0 7px #818cf8aa}.IIfOLG_previewAurora:after{background:radial-gradient(circle at 35% 30%,#fff,#e0e7ff 45%,#818cf8);border-radius:50%;width:14px;height:14px;top:7px;left:36px;box-shadow:0 1px 3px #4338ca45,0 0 7px #818cf8aa}.IIfOLG_previewPixel{background-color:#e8edf5;background-image:linear-gradient(#47556915 1px,#0000 1px),linear-gradient(90deg,#47556915 1px,#0000 1px);background-size:5px 5px;border-color:#b6c3d7;border-radius:7px}.IIfOLG_previewPixel:before{background:repeating-linear-gradient(90deg,#1d4ed8 0 4px,#60a5fa 4px 6px);border-radius:1px;height:6px;top:11px;left:5px;right:5px;box-shadow:1px 1px #1e40af38}.IIfOLG_previewPixel:after{background:linear-gradient(135deg,#fff,#93c5fd);border-radius:3px;width:14px;height:14px;top:7px;left:36px;box-shadow:2px 2px #0f172ab8,0 0 0 1px #2563eb52}.IIfOLG_previewCoral{background:linear-gradient(135deg,#fffaf7,#fff3ec 52%,#fcebe4);border-color:#efc4b4}.IIfOLG_previewCoral:before{background:linear-gradient(90deg,#ffb48f,#ff8f6b 52%,#e35d44);border-radius:999px;height:6px;top:11px;left:5px;right:5px;box-shadow:0 0 7px #ef6f504d}.IIfOLG_previewCoral:after{background:radial-gradient(circle at 38% 34%,#fffaf4 0%,#ffe0cf 42%,#f39a79 68%,#0000 69.5%),repeating-conic-gradient(#a84a36 0deg 14deg,#0000 14deg 45deg),radial-gradient(circle at 38% 34%,#ffd9c6,#f59d7b 48%,#c6543b);border-radius:50%;width:16px;height:16px;top:6px;left:36px;box-shadow:0 1px 3px #78350f38,0 0 0 1px #c4553b38,0 0 6px #ef6f504d}.IIfOLG_previewInset{border-color:var(--dsw-alias-border-l2);background:linear-gradient(160deg,var(--dsw-alias-bg-layer-2),var(--dsw-alias-bg-layer-1));box-shadow:inset 0 1px #fff3,inset 0 -2px 4px #0002,0 1px 2px #0002}.IIfOLG_previewInset:before{background:var(--dsw-alias-bg-layer-1);border-radius:5px;height:8px;top:10px;left:5px;right:5px;box-shadow:inset 0 2px 4px #0005,inset 0 1px 1px #0003,0 1px #fff3}.IIfOLG_previewInset:after{background:linear-gradient(145deg,var(--dsw-alias-bg-layer-1),var(--dsw-alias-bg-layer-2));width:15px;height:15px;box-shadow:inset 0 2px 1px #fff5,inset 0 -2px 3px #0004,0 2px 3px #0005,0 0 0 1px var(--dsw-alias-border-l2);border-radius:5px;top:6px;left:35px}.IIfOLG_previewOrbit{background:radial-gradient(circle at 68%,#e0e7ff 0 2px,#0000 2.5px),linear-gradient(135deg,#0f172a,#18183a 55%,#11122b);border-color:#656ddba8}.IIfOLG_previewOrbit:before{border:1px solid #a5b4fc75;border-radius:50%;height:10px;top:9px;left:6px;right:6px;transform:rotate(-12deg);box-shadow:0 0 6px #6366f180,inset 0 0 4px #38bdf829}.IIfOLG_previewOrbit:after{background:radial-gradient(circle at 35% 30%,#fff,#bae6fd 30%,#818cf8 64%,#4f46e5);border-radius:50%;width:14px;height:14px;top:7px;left:36px;box-shadow:0 0 6px #818cf8,0 0 11px #38bdf899}.IIfOLG_previewGlass{background:linear-gradient(135deg,#ffffffa3,#bfdbfe80 48%,#f5d0fe7d);border-color:#fff9;box-shadow:inset 0 1px #fff,0 1px 4px #47556926,0 0 7px #8b5cf626}.IIfOLG_previewGlass:before{background:linear-gradient(90deg,#60a5fa,#8b5cf6 52%,#f0abfc);border-radius:999px;height:10px;top:9px;left:5px;right:5px;box-shadow:0 0 7px #8b5cf673,inset 0 1px #ffffff8c}.IIfOLG_previewGlass:after{background:radial-gradient(circle at 34% 26%,#fff 0%,#ffffffad 30%,#cbd5e180 64%,#94a3b894 100%);border:1px solid #ffffffd9;border-radius:50%;width:14px;height:14px;top:7px;left:36px;box-shadow:0 1px 3px #1e293b47,0 0 7px #8b5cf659,inset 0 1px 2px #fff}.IIfOLG_previewVinyl{background:linear-gradient(135deg,#fbf5eb,#ecdcc6);border-color:#d4b995;box-shadow:inset 0 1px #fff,0 1px 3px #81502122}.IIfOLG_previewVinyl:before{background:linear-gradient(90deg,#8a4a1e,#d89645 30%,#ffe2a1 54%,#d99a4b 76%,#b97431);border-radius:999px;height:10px;top:9px;left:4px;right:4px;box-shadow:inset 0 1px #fff6d688,0 0 6px #f59e0b44}.IIfOLG_previewVinyl:after{background:radial-gradient(circle,#ffe6a3 0 12%,#b26528 13% 19%,#432616 20% 25%,#0000 26%),repeating-radial-gradient(circle,#ffffff29 0 .5px,#0000 .8px 1.9px),conic-gradient(from 205deg,#111318,#363740 25%,#141318 48%,#42362d 67%,#0e1015 86%,#111318);border-radius:50%;width:15px;height:15px;top:6px;left:35px;box-shadow:0 1px 3px #30190b80,0 0 0 1px #d39a56aa,0 0 5px #f59e0b66}.IIfOLG_previewInk{background:radial-gradient(circle at 20% 30%,#75604620 0 1px,#0000 1.3px) 0 0/7px 7px,radial-gradient(circle at 80% 70%,#75604614 0 1px,#0000 1.3px) 0 0/9px 9px,linear-gradient(135deg,#fbf5e8,#f0e2cb);border-color:#d5c2a5;box-shadow:inset 0 1px #fff9}.IIfOLG_previewInk:before{background:linear-gradient(90deg,#89847824,#555b61 20%,#252b33 54%,#0e1218);border-radius:999px;height:8px;top:10px;left:4px;right:4px;box-shadow:inset 0 1px #ffffff29,0 1px 1px #4a35202e}.IIfOLG_previewInk:after{background:radial-gradient(circle at 30% 31%,#ffe9c9 0 1px,#0000 1.3px),radial-gradient(circle at 70% 31%,#ffe9c9 0 1px,#0000 1.3px),radial-gradient(circle,#ffe9c9 0 1px,#0000 1.3px),radial-gradient(circle at 30% 69%,#ffe9c9 0 1px,#0000 1.3px),radial-gradient(circle at 70% 69%,#ffe9c9 0 1px,#0000 1.3px),linear-gradient(135deg,#f47a5d,#cb4435 48%,#93231d);border-radius:4px;width:15px;height:15px;top:6px;left:35px;box-shadow:0 1px 3px #701a1b59,inset 0 0 0 1px #ffe5c24d}.IIfOLG_previewTide{background:radial-gradient(at 10% 0,#7dd3fc38,#0000 45%),linear-gradient(135deg,#f3fdfb,#e2f7f4 55%,#ddf5fb);border-color:#a7dad7;box-shadow:inset 0 1px #fff,0 0 6px #22d3ee24}.IIfOLG_previewTide:before{background:radial-gradient(at 50% 140%,#0000 52%,#ffffff70 55% 61%,#0000 64%) 0 0/10px 100% repeat-x,linear-gradient(90deg,#0d9488,#22d3c5 42%,#67e8f9 72%,#d5fff7);border-radius:999px;height:10px;top:9px;left:4px;right:4px;box-shadow:inset 0 1px #ffffffa6,0 0 6px #22d3ee66}.IIfOLG_previewTide:after{background:radial-gradient(circle at 34% 28%,#fff 0%,#d5fff8 24%,#7deeea 55%,#10a7b8);border:1px solid #ffffffd9;border-radius:56% 44% 52% 48%/60% 56% 44% 40%;width:15px;height:15px;top:6px;left:35px;box-shadow:0 1px 3px #08586966,0 0 6px #22d3ee80,inset 0 1px 2px #fff}.IIfOLG_previewOrigami{background:linear-gradient(128deg,#fff 0 27%,#0000 27.3% 100%),linear-gradient(232deg,#e0e7ff8c 0 34%,#0000 34.3% 100%),linear-gradient(145deg,#fbfaff,#eef1ff 55%,#f1fbff);border-color:#cbccf1;box-shadow:inset 0 1px #fff,0 2px 3px #4f46e51c}.IIfOLG_previewOrigami:before{background:repeating-linear-gradient(115deg,#0000 0 7px,#ffffff59 7px 8px,#0000 8px 15px,#2b2f6624 15px 16px),linear-gradient(118deg,#38bdf8,#60a5fa 16%,#818cf8 34%,#c084fc 58%,#f0abfc 78%,#fda4af);border-radius:3px;height:9px;top:9px;left:4px;right:4px;box-shadow:0 1px #ffffff80,0 1px 3px #6366f140}.IIfOLG_previewOrigami:after{background:radial-gradient(circle at 28% 22%,#ffffffeb,transparent 43%),conic-gradient(from 130deg at 50% 50%,#fff 0 18%,#bfdbfe 18% 40%,#c7d2fe 40% 58%,#f5d0fe 58% 78%,#e0e7ff 78% 100%);border:1px solid #fffffff0;border-radius:3px 9px;width:15px;height:15px;top:6px;left:35px;box-shadow:0 1px #4338ca59,0 2px 3px #4338ca3d,0 0 0 1px #818cf84d}.IIfOLG_previewFish{background:var(--fish-preview-sparks) right 1px top 0/9px 9px no-repeat,radial-gradient(circle at 72% 22%,#d9e9ff80,transparent 48%),linear-gradient(135deg,#f8fbff,#eaf2fd);border-color:#9dbcf0;border-radius:9px;box-shadow:inset 0 1px #fff,0 1px 3px #2f6fe622}.IIfOLG_previewFish:before{box-sizing:border-box;background:linear-gradient(90deg,#4584fd 0 57%,#0000 57%),linear-gradient(#f0f5ff,#e3eaf8);border:1px solid #4b80ec;border-radius:999px;height:8px;top:11px;left:4px;right:4px;box-shadow:0 0 0 1px #ffffffd9,0 0 5px #4b80ec55}.IIfOLG_previewFish:after{background:var(--fish-preview-idle) center/contain no-repeat;filter:drop-shadow(0 1px 1px #2f6fe044);width:26px;height:19px;top:6px;left:25px}.IIfOLG_previewWhale{background:var(--whale-preview-head) 2px center/18px 15px no-repeat,var(--whale-preview-tail) right 0 center/12px 12px no-repeat,radial-gradient(circle at 70% 22%,#d9e9ff80,transparent 48%),linear-gradient(135deg,#f8fbff,#eaf2fd);border-color:#9dbcf0;border-radius:9px;box-shadow:inset 0 1px #fff,0 1px 3px #2f6fe622}.IIfOLG_previewWhale:before{box-sizing:border-box;background:linear-gradient(#364271,#2b345f);border:1px solid #4b6fbc;border-radius:999px;height:9px;top:10px;left:15px;right:10px;box-shadow:0 0 0 1px #ffffffd9,inset 0 1px #9bb6e4,0 0 4px #4b80ec44}.IIfOLG_previewWhale:after{background:linear-gradient(#a8d9ff,#73b0ff);border-radius:999px;width:14px;height:7px;top:11px;left:16px;box-shadow:inset 0 1px #ffffff8c}@media (width<=420px){.IIfOLG_option{gap:10px;padding:10px}.IIfOLG_preview{width:46px;height:26px}.IIfOLG_previewClaude:before{width:25px}.IIfOLG_previewClaude:after{left:19px}.IIfOLG_previewCodex:after{left:32px}.IIfOLG_previewAurora:after,.IIfOLG_previewPixel:after,.IIfOLG_previewCoral:after,.IIfOLG_previewOrbit:after,.IIfOLG_previewGlass:after,.IIfOLG_previewVinyl:after,.IIfOLG_previewInk:after,.IIfOLG_previewTide:after,.IIfOLG_previewOrigami:after{left:30px}.IIfOLG_previewFish:before{height:7px;top:10px;left:3px;right:3px}.IIfOLG_previewFish:after{width:23px;height:17px;top:6px;left:21px}.IIfOLG_previewWhale{background-size:15px 13px,10px 10px,auto,auto}.IIfOLG_previewWhale:before{height:8px;top:9px;left:13px;right:9px}.IIfOLG_previewWhale:after{width:12px;height:6px;top:10px;left:14px}.IIfOLG_previewInset:after{left:29px}}@media (prefers-reduced-motion:reduce){.IIfOLG_option{transition:none}}.IIfOLG_section{margin-top:20px}.IIfOLG_sectionTitle{letter-spacing:-.005em;color:var(--dsw-alias-label-primary);margin:0 0 4px;font-size:15px;font-weight:600;line-height:22px}.IIfOLG_sectionDescription{color:var(--dsw-alias-label-secondary);max-width:560px;margin:0 0 10px;font-size:12px;line-height:1.6}.IIfOLG_cautionNotice{color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#d97706) 9%,transparent);text-wrap:pretty;border-radius:8px;max-width:560px;margin:0 0 10px;padding:8px 10px;font-size:12px;font-weight:500;line-height:1.6}.IIfOLG_rows{flex-direction:column;gap:16px;display:flex}.IIfOLG_field{flex-direction:column;gap:4px;min-width:0;display:flex}.IIfOLG_controlLabel{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500;line-height:20px}.IIfOLG_controlDetail{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:1.55}.IIfOLG_switchRow{cursor:pointer;justify-content:space-between;align-items:flex-start;gap:14px;min-width:0;display:flex}.IIfOLG_switchCopy{flex-direction:column;gap:2px;min-width:0;display:flex}.IIfOLG_switch{-webkit-appearance:none;appearance:none;background:var(--dsw-alias-border-l3,var(--dsw-alias-border-l2));cursor:pointer;border:0;border-radius:999px;flex:none;width:36px;height:20px;margin:1px 0 0;transition:background-color .14s;position:relative}.IIfOLG_switch:after{content:\"\";background:#fff;border-radius:50%;width:16px;height:16px;transition:transform .14s;position:absolute;top:2px;left:2px;box-shadow:0 1px 2px #00000040}.IIfOLG_switch:checked{background:var(--effort-settings-accent)}.IIfOLG_switch:checked:after{transform:translate(16px)}.IIfOLG_switch:focus-visible{outline:2px solid var(--effort-settings-accent);outline-offset:2px}.IIfOLG_switch:disabled{cursor:default;opacity:.55}.IIfOLG_select,.IIfOLG_input{font:inherit;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1,var(--dsw-alias-bg-module-platform));border:1px solid var(--dsw-alias-border-l2);box-sizing:border-box;border-radius:8px;width:100%;min-width:0;padding:6px 9px;font-size:13px;line-height:20px}.IIfOLG_select:focus-visible,.IIfOLG_input:focus-visible{outline:2px solid var(--effort-settings-accent);outline-offset:2px}.IIfOLG_input::placeholder{color:var(--dsw-alias-label-tertiary)}.IIfOLG_fieldset:disabled .IIfOLG_select,.IIfOLG_fieldset:disabled .IIfOLG_input,.IIfOLG_fieldset:disabled .IIfOLG_switchRow{cursor:default;opacity:.58}.IIfOLG_dialectEffect{color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;margin:2px 0 0;font-size:12px;line-height:1.5}.IIfOLG_dialectNote{color:var(--dsw-alias-label-tertiary);margin:12px 0 0;font-size:12px;line-height:1.55}.IIfOLG_routes{flex-direction:column;gap:6px;display:flex}.IIfOLG_routesHead,.IIfOLG_routeRow{grid-template-columns:minmax(0,1fr) minmax(120px,168px) 30px;align-items:center;gap:8px;display:grid}.IIfOLG_routesHead{color:var(--dsw-alias-label-tertiary);padding:0 2px;font-size:11px;line-height:16px}.IIfOLG_routesEmpty{color:var(--dsw-alias-label-tertiary);margin:2px 0;font-size:12px;line-height:1.5}.IIfOLG_memoryList{flex-direction:column;gap:6px;margin:0;padding:0;list-style:none;display:flex}.IIfOLG_memoryItem{grid-template-columns:minmax(0,1fr) auto 30px;align-items:center;gap:8px;padding:2px 0;display:grid}.IIfOLG_memoryModel{color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere;min-width:0;font-size:12px;line-height:1.5}.IIfOLG_memoryModel code{color:var(--dsw-alias-label-primary);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}.IIfOLG_memoryEffort{color:var(--effort-settings-accent);white-space:nowrap;font-variant-numeric:tabular-nums;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;font-weight:500;line-height:18px}.IIfOLG_memoryItem .IIfOLG_iconButton{justify-self:end}.IIfOLG_shortcutList{flex-direction:column;gap:12px;margin:0;padding:0;list-style:none;display:flex}.IIfOLG_shortcutItem{flex-direction:column;gap:6px;min-width:0;display:flex}.IIfOLG_shortcutCopy{flex-direction:column;gap:2px;min-width:0;display:flex}.IIfOLG_shortcutKeys{box-sizing:border-box;background:var(--dsw-alias-bg-layer-2,var(--dsw-alias-bg-layer-1));max-width:100%;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums;overflow-wrap:anywhere;border-radius:6px;flex-wrap:wrap;align-self:flex-start;align-items:center;gap:6px;padding:3px 8px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;font-weight:500;line-height:18px;display:inline-flex}.IIfOLG_shortcutKeys[data-recording]{color:var(--effort-settings-accent);background:color-mix(in srgb,var(--effort-settings-accent) 10%,transparent)}.IIfOLG_shortcutBadge{background:color-mix(in srgb,var(--effort-settings-accent) 14%,transparent);color:var(--effort-settings-accent);border-radius:999px;align-items:center;padding:0 6px;font-family:inherit;font-size:10.5px;font-weight:500;line-height:16px;display:inline-flex}.IIfOLG_shortcutActions{flex-wrap:wrap;gap:6px;display:flex}.IIfOLG_shortcutButton{font:inherit;cursor:pointer;color:var(--dsw-alias-label-primary);border:1px solid var(--dsw-alias-border-l2);background:0 0;border-radius:7px;padding:4px 9px;font-size:11.5px;font-weight:500;line-height:16px;transition:background-color .14s,opacity .14s}.IIfOLG_shortcutButton:hover{background:var(--dsw-alias-interactive-bg-hover)}.IIfOLG_shortcutButton:focus-visible{outline:2px solid var(--effort-settings-accent);outline-offset:2px}.IIfOLG_shortcutButton:disabled{opacity:.5;cursor:default;background:0 0}.IIfOLG_shortcutButtonPrimary{color:var(--effort-settings-accent);border-color:color-mix(in srgb,var(--effort-settings-accent) 36%,var(--dsw-alias-border-l2));background:color-mix(in srgb,var(--effort-settings-accent) 10%,transparent)}.IIfOLG_shortcutButtonPrimary:hover{background:color-mix(in srgb,var(--effort-settings-accent) 16%,transparent)}.IIfOLG_routesActions{flex-wrap:wrap;gap:8px;margin-top:6px;display:flex}.IIfOLG_primaryButton,.IIfOLG_secondaryButton,.IIfOLG_iconButton{font:inherit;cursor:pointer;border-radius:8px;padding:6px 11px;font-size:12px;font-weight:500;line-height:18px;transition:background-color .14s,opacity .14s}.IIfOLG_primaryButton{color:var(--effort-settings-accent);background:color-mix(in srgb,var(--effort-settings-accent) 12%,transparent);border:1px solid color-mix(in srgb,var(--effort-settings-accent) 36%,var(--dsw-alias-border-l2))}.IIfOLG_primaryButton:hover{background:color-mix(in srgb,var(--effort-settings-accent) 18%,transparent)}.IIfOLG_secondaryButton{color:var(--dsw-alias-label-primary);border:1px solid var(--dsw-alias-border-l2);background:0 0}.IIfOLG_secondaryButton:hover{background:var(--dsw-alias-interactive-bg-hover)}.IIfOLG_iconButton{width:30px;height:30px;color:var(--dsw-alias-label-secondary);border:1px solid var(--dsw-alias-border-l2);background:0 0;justify-content:center;align-items:center;padding:0;font-size:15px;line-height:1;display:inline-flex}.IIfOLG_iconButton:hover{background:var(--dsw-alias-interactive-bg-hover)}.IIfOLG_primaryButton:disabled,.IIfOLG_secondaryButton:disabled,.IIfOLG_iconButton:disabled{opacity:.5;cursor:default;color:var(--effort-settings-accent);background:0 0}.IIfOLG_secondaryButton:disabled,.IIfOLG_iconButton:disabled{color:var(--dsw-alias-label-tertiary)}.IIfOLG_primaryButton:focus-visible,.IIfOLG_secondaryButton:focus-visible,.IIfOLG_iconButton:focus-visible{outline:2px solid var(--effort-settings-accent);outline-offset:2px}.IIfOLG_inlineError{color:var(--dsw-alias-state-error-primary);margin:4px 0 0;font-size:12px;line-height:1.5}.IIfOLG_hint{color:var(--dsw-alias-label-tertiary);margin:4px 0 0;font-size:12px;line-height:1.5}.IIfOLG_diagnosticText{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2,var(--dsw-alias-bg-layer-1));white-space:pre-wrap;overflow-wrap:anywhere;font-variant-numeric:tabular-nums;border-radius:8px;margin:0;padding:10px 12px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:1.65}.IIfOLG_diagnosticText:focus-visible{outline:2px solid var(--effort-settings-accent);outline-offset:2px}.IIfOLG_diagActions{flex-wrap:wrap;align-items:center;gap:10px;margin-top:10px;display:flex}.IIfOLG_copyStatus{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}.IIfOLG_supportFooter{background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);color:var(--dsw-alias-label-secondary);border-radius:10px;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-top:20px;padding:12px 14px;font-size:12px;font-weight:400;line-height:18px;display:flex}.IIfOLG_supportLinks{flex-wrap:wrap;align-items:center;gap:8px;min-width:0;display:flex}.IIfOLG_supportLink{color:inherit;text-underline-offset:2px;border-radius:4px;align-items:center;text-decoration:none;transition:color .14s;display:inline-flex}.IIfOLG_supportLink:hover{color:var(--dsw-alias-label-primary);text-decoration:underline}.IIfOLG_supportLink:focus-visible{outline:2px solid var(--effort-settings-accent);outline-offset:3px;color:var(--dsw-alias-label-primary)}.IIfOLG_supportVersion{color:var(--dsw-alias-label-secondary);white-space:nowrap;font-variant-numeric:tabular-nums;margin-left:auto}body[data-ds-dark-theme] .IIfOLG_supportFooter{font-weight:360}@media (width<=420px){.IIfOLG_routesHead,.IIfOLG_routeRow{grid-template-columns:minmax(0,1fr) minmax(0,96px) 28px}}@media (prefers-reduced-motion:reduce){.IIfOLG_switch,.IIfOLG_switch:after,.IIfOLG_primaryButton,.IIfOLG_secondaryButton,.IIfOLG_iconButton,.IIfOLG_shortcutButton,.IIfOLG_supportLink{transition:none}}";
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
			"cautionNotice": "IIfOLG_cautionNotice",
			"controlDetail": "IIfOLG_controlDetail",
			"controlLabel": "IIfOLG_controlLabel",
			"copy": "IIfOLG_copy",
			"copyStatus": "IIfOLG_copyStatus",
			"description": "IIfOLG_description",
			"diagActions": "IIfOLG_diagActions",
			"diagnosticText": "IIfOLG_diagnosticText",
			"dialectEffect": "IIfOLG_dialectEffect",
			"dialectNote": "IIfOLG_dialectNote",
			"eyebrow": "IIfOLG_eyebrow",
			"field": "IIfOLG_field",
			"fieldset": "IIfOLG_fieldset",
			"header": "IIfOLG_header",
			"hint": "IIfOLG_hint",
			"iconButton": "IIfOLG_iconButton",
			"inlineError": "IIfOLG_inlineError",
			"input": "IIfOLG_input",
			"legend": "IIfOLG_legend",
			"memoryEffort": "IIfOLG_memoryEffort",
			"memoryItem": "IIfOLG_memoryItem",
			"memoryList": "IIfOLG_memoryList",
			"memoryModel": "IIfOLG_memoryModel",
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
			"previewFish": "IIfOLG_previewFish",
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
			"previewWhale": "IIfOLG_previewWhale",
			"primaryButton": "IIfOLG_primaryButton",
			"radio": "IIfOLG_radio",
			"routeRow": "IIfOLG_routeRow",
			"routes": "IIfOLG_routes",
			"routesActions": "IIfOLG_routesActions",
			"routesEmpty": "IIfOLG_routesEmpty",
			"routesHead": "IIfOLG_routesHead",
			"rows": "IIfOLG_rows",
			"secondaryButton": "IIfOLG_secondaryButton",
			"section": "IIfOLG_section",
			"sectionDescription": "IIfOLG_sectionDescription",
			"sectionTitle": "IIfOLG_sectionTitle",
			"select": "IIfOLG_select",
			"shortcutActions": "IIfOLG_shortcutActions",
			"shortcutBadge": "IIfOLG_shortcutBadge",
			"shortcutButton": "IIfOLG_shortcutButton",
			"shortcutButtonPrimary": "IIfOLG_shortcutButtonPrimary",
			"shortcutCopy": "IIfOLG_shortcutCopy",
			"shortcutItem": "IIfOLG_shortcutItem",
			"shortcutKeys": "IIfOLG_shortcutKeys",
			"shortcutList": "IIfOLG_shortcutList",
			"supportFooter": "IIfOLG_supportFooter",
			"supportLink": "IIfOLG_supportLink",
			"supportLinks": "IIfOLG_supportLinks",
			"supportVersion": "IIfOLG_supportVersion",
			"switch": "IIfOLG_switch",
			"switchCopy": "IIfOLG_switchCopy",
			"switchRow": "IIfOLG_switchRow",
			"title": "IIfOLG_title"
		};
		//#endregion
		//#region src/client/settings/EffortStyleSettings.tsx
		/**
		* DSH 设置界面的 Effort 滑块样式页。
		*
		* Host 的 Config 已经会同步并持久化 sliderStyle 与供给配置；这里补齐用户真正
		* 能看见、能操作、能用键盘选择的入口。写入走 DSH 自带的 configForms：保存后
		* 由宿主校验、落盘并通知 Host/Client，不在浏览器里私造第二份设置。
		*
		* 控制范围：滑块外观、供给总开关、默认线方言、路由级方言覆盖、供给诊断报告，
		* 以及一份由当前保存配置生成的诊断摘要（可复制进问题反馈）。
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
				saveFailed: "没有保存成功，请重试。",
				provisioningTitle: "推理供给",
				provisioningDescription: "控制宿主为自定义模型补写思考强度与线方言的方式。更改即时生效，并保存在 DSH 设置中。",
				provisioningCaution: "请先确认你了解下面这些配置的作用再修改；如果不了解这些设置，请保持默认不要动。",
				provisioningLegend: "推理强度供给设置",
				enabledLabel: "推理强度供给",
				enabledDetail: "为缺少 reasoning 声明的自定义模型补写档位字典。关闭后只停止后续供给，不会回滚已写入的档位。",
				defaultDialectLabel: "默认线方言",
				defaultDialectDetail: "未单独覆盖的路由使用它；只对 api: openai-completions 路由翻译档位。",
				dialectNote: "线方言只在声明了 api: openai-completions 的路由上生效；其它协议由 pi-ai 内建映射，方言配置不参与线上翻译。",
				routesLabel: "路由覆盖",
				routesDetail: "为个别路由指定不同的线方言；未列出的路由沿用默认方言。",
				routesEmpty: "尚无路由覆盖，所有路由沿用默认方言。",
				routeName: "路由名",
				routeNamePlaceholder: "例如 my-gateway",
				routeDialect: "线方言",
				removeRoute: "删除路由覆盖",
				addRoute: "新增路由覆盖",
				revertRoutes: "还原",
				saveRoutes: "保存覆盖",
				routesUnsaved: "路由覆盖有未保存的修改。",
				routesErrorEmpty: "路由名不能为空。",
				routesErrorDuplicate: "路由名重复：{name}",
				debugReportLabel: "诊断报告",
				debugReportDetail: "开启后在宿主日志输出逐模型供给明细与逐请求档位追踪（搜索 effort-slider: [debug]）；默认关闭以减少日志。",
				fieldSaveFailed: "没有保存成功，请重试。",
				diagnosticsTitle: "诊断摘要",
				diagnosticsDescription: "根据当前保存的配置生成，可直接复制到问题反馈中；不包含会话内容或凭据。",
				copyDiagnostics: "复制排查信息",
				copied: "已复制到剪贴板。",
				copyFailed: "无法写入剪贴板，请手动选中上方文本后复制。",
				diagHint: "本卡片只汇总当前配置与客户端可见事实。逐模型供给结果与逐请求档位明细请开启 debugReport 后在宿主日志查看（搜索 effort-slider: [debug]）。",
				diagOn: "已开启",
				diagOff: "已关闭",
				diagNone: "（无）",
				memoryTitle: "模型档位记忆",
				memoryDescription: "记录每个模型上次成功使用的显式档位。当前会话未显式设置档位时，面板会给出「上次：<档位>」一键沿用按钮，不会自动写入；选择或重置为默认后清除该模型记忆。",
				memoryEmpty: "尚无模型档位记忆。",
				memoryRemove: "删除该模型记忆",
				memoryClearAll: "清空全部记忆",
				memoryClearConfirm: "确认清空全部记忆",
				memoryNote: "记忆只保存 provider、模型 id 与档位 id，不包含会话内容或凭据；上限 200 个模型。",
				shortcutsTitle: "快捷键",
				shortcutsDescription: "以下快捷键由 DSH 官方快捷键服务注册并保存在本机；可直接在这里查看当前键位、录制新组合键、恢复默认或解绑，无需前往其它设置页。",
				shortcutsLoading: "正在读取快捷键…",
				shortcutsUnavailable: "当前 DSH 未提供快捷键服务，暂时无法读取或自定义；默认快捷键仍可在页面使用。",
				shortcutRecord: "录制快捷键",
				shortcutRecording: "请按下新的组合键…（Esc 取消）",
				shortcutCancel: "取消录制",
				shortcutReset: "恢复默认",
				shortcutUnbind: "解绑",
				shortcutUnbound: "未绑定",
				shortcutCustom: "已自定义",
				shortcutSaving: "正在保存快捷键…",
				shortcutSaved: "快捷键已保存。",
				shortcutSaveFailed: "快捷键没有保存成功，请重试。",
				shortcutUnreadable: "当前快捷键偏好为只读（读取失败），暂时无法修改。",
				shortcutInvalid: "这个组合键不可用或不符合当前平台限制，请换一个组合。",
				shortcutConflict: "与其它命令冲突：{names}",
				shortcutDefaultHint: "默认键位：打开 / 收起 Primary+Alt+E，升档 Primary+Alt+]，降档 Primary+Alt+[，下一种样式 Primary+Alt+.，上一种样式 Primary+Alt+-（Windows / Linux 的 Primary 为 Ctrl，macOS 为 Command）；只在页面区域与面板自身控件内生效，其它输入框、编辑器、终端与模态层不触发；切换样式在「DSH 原生」下同样可用；Web Linux 默认未绑定，可按宿主允许的组合录制。",
				shortcutDetailOpen: "打开或收起推理强度面板；打开后焦点落到滑块。",
				shortcutDetailUp: "按当前模型档位顺序升一档；到顶、未就绪或写入失败不改变档位。",
				shortcutDetailDown: "按当前模型档位顺序降一档；到底、未就绪或写入失败不改变档位。",
				shortcutDetailStyleNext: "按上方样式卡片的顺序循环切换到下一种样式（17 种含 DSH 原生），立即生效并保存。",
				shortcutDetailStylePrev: "按上方样式卡片的顺序循环切换到上一种样式（17 种含 DSH 原生），立即生效并保存。",
				supportLabel: "项目支持",
				supportStar: "点个 Star ⭐",
				supportStarAria: "点个 Star ⭐（在新标签页中打开 GitHub 仓库）",
				supportIssue: "遇到问题？提 issue ↗",
				supportIssueAria: "遇到问题？提 issue（在新标签页中打开 GitHub Issues）"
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
				saveFailed: "Could not save that change. Try again.",
				provisioningTitle: "Provisioning",
				provisioningDescription: "Control how the host fills in reasoning effort and wire dialects for custom models. Changes apply immediately and are saved in DSH settings.",
				provisioningCaution: "Only change these settings if you understand what they do. If you are not sure, keep the defaults and leave them unchanged.",
				provisioningLegend: "Reasoning effort provisioning",
				enabledLabel: "Reasoning effort provisioning",
				enabledDetail: "Fills in effort dictionaries for custom models that do not declare reasoning. Turning it off stops future provisioning only; dictionaries already written are not rolled back.",
				defaultDialectLabel: "Default wire dialect",
				defaultDialectDetail: "Used by routes without an override. Translates effort only on api: openai-completions routes.",
				dialectNote: "Wire dialects only apply to routes declaring api: openai-completions. Native protocols use pi-ai built-in mapping, so the dialect setting has no wire effect there.",
				routesLabel: "Per-route overrides",
				routesDetail: "Assign a different wire dialect to individual routes. Unlisted routes keep the default dialect.",
				routesEmpty: "No route overrides yet. Every route uses the default dialect.",
				routeName: "Route name",
				routeNamePlaceholder: "e.g. my-gateway",
				routeDialect: "Wire dialect",
				removeRoute: "Remove route override",
				addRoute: "Add route override",
				revertRoutes: "Revert",
				saveRoutes: "Save overrides",
				routesUnsaved: "Route overrides have unsaved changes.",
				routesErrorEmpty: "Route name cannot be empty.",
				routesErrorDuplicate: "Duplicate route name: {name}",
				debugReportLabel: "Debug report",
				debugReportDetail: "Logs a per-model provisioning report and per-request effort trace to the host log (search effort-slider: [debug]). Off by default to keep logs quiet.",
				fieldSaveFailed: "Could not save that change. Try again.",
				diagnosticsTitle: "Diagnostics summary",
				diagnosticsDescription: "Generated from the currently saved settings. Copy it into a bug report; it never includes session content or credentials.",
				copyDiagnostics: "Copy diagnostics",
				copied: "Copied to clipboard.",
				copyFailed: "Could not write to the clipboard. Select the text above and copy it manually.",
				diagHint: "This card only summarizes the current configuration and facts visible to the client. For per-model provisioning results and per-request effort details, enable debugReport and check the host log (search effort-slider: [debug]).",
				diagOn: "on",
				diagOff: "off",
				diagNone: "(none)",
				memoryTitle: "Model effort memory",
				memoryDescription: "Remembers the last explicitly committed effort per model. When the current session has no explicit effort, the panel offers a one-click \"Last: <level>\" suggestion and never writes automatically; choosing or resetting to Default clears that model memory.",
				memoryEmpty: "No model effort memory yet.",
				memoryRemove: "Remove memory for this model",
				memoryClearAll: "Clear all memory",
				memoryClearConfirm: "Confirm clearing all memory",
				memoryNote: "Memory stores only provider id, model id and effort id (no session content or credentials), capped at 200 models.",
				shortcutsTitle: "Shortcuts",
				shortcutsDescription: "These shortcuts are registered through the DSH official shortcut service and stored on this device. You can view the current keys here, record a new combination, restore defaults or unbind without leaving this page.",
				shortcutsLoading: "Loading shortcuts…",
				shortcutsUnavailable: "This DSH build does not provide the shortcuts service, so shortcuts cannot be read or customized here; the default shortcuts still work on the page.",
				shortcutRecord: "Record shortcut",
				shortcutRecording: "Press a new combination… (Esc cancels)",
				shortcutCancel: "Cancel recording",
				shortcutReset: "Restore default",
				shortcutUnbind: "Unbind",
				shortcutUnbound: "Unbound",
				shortcutCustom: "Custom",
				shortcutSaving: "Saving shortcut…",
				shortcutSaved: "Shortcut saved.",
				shortcutSaveFailed: "Could not save the shortcut. Try again.",
				shortcutUnreadable: "Shortcut preferences are read-only (reading failed); editing is unavailable.",
				shortcutInvalid: "This combination is unavailable or not allowed on this platform. Try another one.",
				shortcutConflict: "Conflicts with another command: {names}",
				shortcutDefaultHint: "Defaults: open / toggle Primary+Alt+E, increase Primary+Alt+], decrease Primary+Alt+[, next style Primary+Alt+., previous style Primary+Alt+- (Primary is Ctrl on Windows/Linux and Command on macOS). They fire only on the page region or inside the panel’s own controls, never in other inputs, editors, terminals or over modals. Style switching also works in DSH native mode so you can switch back. Web Linux stays unbound by default; record a combination allowed by the host.",
				shortcutDetailOpen: "Open or toggle the reasoning effort panel; focus moves to the slider when opened.",
				shortcutDetailUp: "Step up one level in the current model order; no change at the top, before ready, or when a write is rejected.",
				shortcutDetailDown: "Step down one level in the current model order; no change at the bottom, before ready, or when a write is rejected.",
				shortcutDetailStyleNext: "Cycle to the next slider style in the card order above (all 17, including DSH native); applies and saves immediately.",
				shortcutDetailStylePrev: "Cycle to the previous slider style in the card order above (all 17, including DSH native); applies and saves immediately.",
				supportLabel: "Project support",
				supportStar: "Star on GitHub ⭐",
				supportStarAria: "Star on GitHub (opens the repository in a new tab)",
				supportIssue: "Report an issue ↗",
				supportIssueAria: "Report an issue (opens GitHub Issues in a new tab)"
			}
		};
		const isZhUi$1 = () => {
			const lang = (document.documentElement?.lang || navigator.language || "").trim();
			return /^zh([_-]|$)/i.test(lang);
		};
		/** 方言在设置界面里的双语名称与一句线级效果（与 README 方言表一致）。 */
		const DIALECT_COPY = {
			effort: {
				zhName: "effort · OpenAI 风格",
				enName: "effort · OpenAI style",
				zhEffect: "reasoning_effort：low / medium / high / max",
				enEffect: "reasoning_effort: low / medium / high / max"
			},
			deepseek: {
				zhName: "deepseek · 深度思考",
				enName: "deepseek · thinking toggle",
				zhEffect: "thinking:{type} + reasoning_effort",
				enEffect: "thinking:{type} + reasoning_effort"
			},
			openrouter: {
				zhName: "openrouter · 归一格式",
				enName: "openrouter · normalized",
				zhEffect: "reasoning: { effort }，off 映射为 none",
				enEffect: "reasoning: { effort }, off maps to none"
			},
			together: {
				zhName: "together · reasoning",
				enName: "together · reasoning",
				zhEffect: "reasoning.enabled + 可选 effort",
				enEffect: "reasoning.enabled + optional effort"
			},
			zai: {
				zhName: "zai · thinking",
				enName: "zai · thinking",
				zhEffect: "thinking:{type} + 可选 effort",
				enEffect: "thinking:{type} + optional effort"
			},
			qwen: {
				zhName: "qwen · 思考开关",
				enName: "qwen · thinking switch",
				zhEffect: "enable_thinking 开关",
				enEffect: "enable_thinking toggle"
			},
			"string-thinking": {
				zhName: "string-thinking · 字符串",
				enName: "string-thinking · string",
				zhEffect: "thinking 字符串",
				enEffect: "thinking string"
			},
			"ant-ling": {
				zhName: "ant-ling · 字符串",
				enName: "ant-ling · string",
				zhEffect: "reasoning.effort 字符串",
				enEffect: "reasoning.effort string"
			}
		};
		let nextRouteRowId = 0;
		function routeRowsFrom(routes) {
			return Object.entries(routes).map(([key, dialect]) => ({
				id: ++nextRouteRowId,
				key,
				dialect
			}));
		}
		/** 路由覆盖草稿校验：名称去首尾空白后非空且不可重复；空列表合法（清空全部覆盖）。 */
		function checkRouteRows(rows) {
			const entries = [];
			const seen = /* @__PURE__ */ new Set();
			for (const row of rows) {
				const name = row.key.trim();
				if (name.length === 0) return {
					ok: false,
					error: "empty-name"
				};
				if (seen.has(name)) return {
					ok: false,
					error: "duplicate-name",
					name
				};
				seen.add(name);
				entries.push([name, row.dialect]);
			}
			return {
				ok: true,
				routes: Object.fromEntries(entries)
			};
		}
		/** 路由表的顺序无关规范形式，用来判断草稿是否真的改动过（尾随空白不算改动）。 */
		function canonicalEntries(entries) {
			return JSON.stringify([...entries].sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
		}
		const OPTIONS = [
			{
				id: "fire",
				preview: settings_module_css_default.previewFire,
				zhName: SLIDER_STYLE_NAMES.fire.zh,
				enName: SLIDER_STYLE_NAMES.fire.en,
				zhDetail: "原版样式 · 紫色辉光、WebGL 火焰与无级拖动",
				enDetail: "Original look · purple glow, WebGL fire and continuous drag"
			},
			{
				id: "claude",
				preview: settings_module_css_default.previewClaude,
				zhName: SLIDER_STYLE_NAMES.claude.zh,
				enName: SLIDER_STYLE_NAMES.claude.en,
				zhDetail: "点阵刻度 · 简洁轨道、填充与胶囊形滑块",
				enDetail: "Luminous matrix · quiet track, fill and pill-shaped knob"
			},
			{
				id: "native",
				preview: settings_module_css_default.previewNative,
				zhName: SLIDER_STYLE_NAMES.native.zh,
				enName: SLIDER_STYLE_NAMES.native.en,
				zhDetail: "不接管菜单 · 使用 DSH 自带的推理等级选项",
				enDetail: "No menu takeover · DSH’s own reasoning effort choices"
			},
			{
				id: "ripple",
				preview: settings_module_css_default.previewRipple,
				zhName: SLIDER_STYLE_NAMES.ripple.zh,
				enName: SLIDER_STYLE_NAMES.ripple.en,
				zhDetail: "确认新档时释放分级涟漪 · 光环、火花与扫光逐级增强，最高档展开能量矩阵",
				enDetail: "Tiered ripple on confirming a new level · halos, sparks and sweeps grow stronger up to an apex energy matrix"
			},
			{
				id: "codex",
				preview: settings_module_css_default.previewCodex,
				zhName: SLIDER_STYLE_NAMES.codex.zh,
				enName: SLIDER_STYLE_NAMES.codex.en,
				zhDetail: "蓝紫渐变轨道 · 白色圆钮、星点流动与最高档绽光",
				enDetail: "Blue–purple gradient track · white round knob, drifting stars and a max-level glow"
			},
			{
				id: "aurora",
				preview: settings_module_css_default.previewAurora,
				zhName: SLIDER_STYLE_NAMES.aurora.zh,
				enName: SLIDER_STYLE_NAMES.aurora.en,
				zhDetail: "青蓝到靛紫的极光轨道 · 柔光填充与最高档短促扫光",
				enDetail: "Cyan-to-violet aurora rail · luminous fill with a short apex sweep"
			},
			{
				id: "pixel",
				preview: settings_module_css_default.previewPixel,
				zhName: SLIDER_STYLE_NAMES.pixel.zh,
				enName: SLIDER_STYLE_NAMES.pixel.en,
				zhDetail: "像素网格 · 分段填充、方形旋钮与随档位加速的扫描线",
				enDetail: "Pixel grid · stepped fill, square knob and a scanline that speeds up with effort"
			},
			{
				id: "coral",
				preview: settings_module_css_default.previewCoral,
				zhName: SLIDER_STYLE_NAMES.coral.zh,
				enName: SLIDER_STYLE_NAMES.coral.en,
				zhDetail: "带刻度的珊瑚圆钮 · 暖色渐变轨道与切档扩散波纹",
				enDetail: "Ticked coral knob · warm gradient rail with a ripple when a tier is committed"
			},
			{
				id: "inset",
				preview: settings_module_css_default.previewInset,
				zhName: SLIDER_STYLE_NAMES.inset.zh,
				enName: SLIDER_STYLE_NAMES.inset.en,
				zhDetail: "内嵌凹槽 · 凸起按键、按压反馈与亮暗主题适配",
				enDetail: "Recessed groove · convex key with pressed feedback for light and dark themes"
			},
			{
				id: "orbit",
				preview: settings_module_css_default.previewOrbit,
				zhName: SLIDER_STYLE_NAMES.orbit.zh,
				enName: SLIDER_STYLE_NAMES.orbit.en,
				zhDetail: "蓝紫轨道节点 · 随旋钮移动的光环与最高档双环",
				enDetail: "Blue-violet node · orbit ring follows the knob, with a second orbit at max"
			},
			{
				id: "glass",
				preview: settings_module_css_default.previewGlass,
				zhName: SLIDER_STYLE_NAMES.glass.zh,
				enName: SLIDER_STYLE_NAMES.glass.en,
				zhDetail: "磨砂玻璃胶囊 · 蓝紫粉渐变光轨与折射高光",
				enDetail: "Frosted capsule · blue-violet-pink light rail with glass highlights"
			},
			{
				id: "vinyl",
				preview: settings_module_css_default.previewVinyl,
				zhName: SLIDER_STYLE_NAMES.vinyl.zh,
				enName: SLIDER_STYLE_NAMES.vinyl.en,
				zhDetail: "琥珀金沟槽与暖色封套 · 随档位加快扫光的黑胶旋钮",
				enDetail: "Brushed amber grooves on a warm sleeve · a miniature vinyl knob with faster glints at higher levels"
			},
			{
				id: "ink",
				preview: settings_module_css_default.previewInk,
				zhName: SLIDER_STYLE_NAMES.ink.zh,
				enName: SLIDER_STYLE_NAMES.ink.en,
				zhDetail: "宣纸纹理 · 墨迹渐变轨道、朱砂印章方钮与柔和呼吸的墨晕",
				enDetail: "Xuan-paper grain · ink-wash rail, carved cinnabar seal knob and a softly breathing ink halo"
			},
			{
				id: "tide",
				preview: settings_module_css_default.previewTide,
				zhName: SLIDER_STYLE_NAMES.tide.zh,
				enName: SLIDER_STYLE_NAMES.tide.en,
				zhDetail: "深海青碧轨道 · 流动浪花高光、海玻璃卵石与随旋钮上浮的气泡",
				enDetail: "Deep-sea teal rail · flowing foam highlights, a sea-glass pebble and bubbles rising around the knob"
			},
			{
				id: "origami",
				preview: settings_module_css_default.previewOrigami,
				zhName: SLIDER_STYLE_NAMES.origami.zh,
				enName: SLIDER_STYLE_NAMES.origami.en,
				zhDetail: "和纸折面 · 彩纸渐变轨道、风筝形切面旋钮与最高档棱光",
				enDetail: "Layered paper planes · faceted ribbon rail, gem-cut kite knob and an iridescent apex sweep"
			},
			{
				id: "fish",
				preview: settings_module_css_default.previewFish,
				zhName: SLIDER_STYLE_NAMES.fish.zh,
				enName: SLIDER_STYLE_NAMES.fish.en,
				zhDetail: "蓝描边海槽 · 大头贴纸滑钮、鲸尾气泡与柔光，长按把它拎起来",
				enDetail: "Blue-outlined rail · die-cut portrait sticker knob with whale tail, bubbles and sheen; hold to pick it up"
			},
			{
				id: "whale",
				preview: settings_module_css_default.previewWhale,
				zhName: SLIDER_STYLE_NAMES.whale.zh,
				enName: SLIDER_STYLE_NAMES.whale.en,
				zhDetail: "鲸鱼胶囊轨道 · 浪花星光填充、摆尾水滴与停靠小鲸鱼，拖动即跟手预览",
				enDetail: "Whale capsule rail · wave-and-sparkle fill, bow-tied tail and a bobbing whale that tracks the drag"
			}
		];
		const UNAVAILABLE_SHORTCUT_SNAPSHOT = {
			status: "unavailable",
			commands: [],
			canEdit: false,
			notice: null
		};
		/** 设置页在未注入快捷键服务时的只读兜底，保证 useSyncExternalStore 始终有稳定快照。 */
		const UNAVAILABLE_SHORTCUTS_ADAPTER = {
			getSnapshot: () => UNAVAILABLE_SHORTCUT_SNAPSHOT,
			subscribe: () => () => {},
			describeBinding: () => ({
				binding: null,
				keys: [],
				issue: "unsupported-key",
				conflicts: []
			}),
			setBinding: async () => ({
				ok: false,
				status: "unavailable"
			}),
			resetBinding: async () => ({
				ok: false,
				status: "unavailable"
			}),
			setRecording: () => {},
			refresh: () => {}
		};
		const SHORTCUT_ROWS = [
			{
				id: EFFORT_SHORTCUT_IDS.open,
				zhName: "打开 / 收起推理强度面板",
				enName: "Open / toggle reasoning effort panel",
				detailKey: "shortcutDetailOpen"
			},
			{
				id: EFFORT_SHORTCUT_IDS.up,
				zhName: "推理强度升一档",
				enName: "Increase reasoning effort",
				detailKey: "shortcutDetailUp"
			},
			{
				id: EFFORT_SHORTCUT_IDS.down,
				zhName: "推理强度降一档",
				enName: "Decrease reasoning effort",
				detailKey: "shortcutDetailDown"
			},
			{
				id: EFFORT_SHORTCUT_IDS.styleNext,
				zhName: "切换到下一种滑块样式",
				enName: "Switch to next slider style",
				detailKey: "shortcutDetailStyleNext"
			},
			{
				id: EFFORT_SHORTCUT_IDS.stylePrev,
				zhName: "切换到上一种滑块样式",
				enName: "Switch to previous slider style",
				detailKey: "shortcutDetailStylePrev"
			}
		];
		const MODIFIER_KEY_CODES = /* @__PURE__ */ new Set([
			"ControlLeft",
			"ControlRight",
			"AltLeft",
			"AltRight",
			"ShiftLeft",
			"ShiftRight",
			"MetaLeft",
			"MetaRight",
			"CapsLock",
			"AltGraph",
			"OSLeft",
			"OSRight"
		]);
		/**
		* DSH presentBinding().keys 在 Windows 平台已把 '+' 分隔符作为数组元素返回
		* （例如 ['Ctrl', '+', 'Alt', '+', '=']），macOS 则是不带分隔符的符号数组。
		* 统一渲染成单行可读键位，避免再次 join(' + ') 出现「Ctrl + + + Alt + + + =」。
		*/
		function formatShortcutKeys(keys) {
			if (keys.length === 0) return "";
			return keys.includes("+") ? keys.join(" ") : keys.join(" + ");
		}
		/**
		* 插件设置页内的快捷键管理区：展示 DSH shortcuts.catalog 中的当前键位，
		* 支持录制新组合键（经官方 edit + revision 持久化）、恢复默认与解绑。
		*/
		function ShortcutSettingsSection({ uid, t, isZh, shortcuts }) {
			const adapter = shortcuts ?? UNAVAILABLE_SHORTCUTS_ADAPTER;
			const subscribe = (0, react.useCallback)((listener) => adapter.subscribe(listener), [adapter]);
			const getSnapshot = (0, react.useCallback)(() => adapter.getSnapshot(), [adapter]);
			const snapshot = (0, react.useSyncExternalStore)(subscribe, getSnapshot, getSnapshot);
			const [recordingId, setRecordingId] = (0, react.useState)(null);
			const [savingId, setSavingId] = (0, react.useState)(null);
			const [message, setMessage] = (0, react.useState)(null);
			const alive = (0, react.useRef)(true);
			(0, react.useEffect)(() => () => {
				alive.current = false;
			}, []);
			const rowLabel = (id) => {
				const row = SHORTCUT_ROWS.find((entry) => entry.id === id);
				return row === void 0 ? id : isZh ? row.zhName : row.enName;
			};
			(0, react.useEffect)(() => {
				if (recordingId === null) return;
				adapter.setRecording(true);
				const onKeyDown = (event) => {
					if (event.isComposing || event.repeat) return;
					event.preventDefault();
					event.stopPropagation();
					if (typeof event.stopImmediatePropagation === "function") event.stopImmediatePropagation();
					if (event.key === "Escape") {
						setRecordingId(null);
						setMessage(null);
						return;
					}
					if (event.code === "" || MODIFIER_KEY_CODES.has(event.code)) return;
					const modifiers = [];
					if (event.ctrlKey) modifiers.push("control");
					if (event.metaKey) modifiers.push("meta");
					if (event.altKey) modifiers.push("alt");
					if (event.shiftKey) modifiers.push("shift");
					const binding = {
						code: event.code,
						modifiers
					};
					const described = adapter.describeBinding(binding);
					if (described.issue !== null) {
						setMessage({
							kind: "error",
							text: t.shortcutInvalid
						});
						return;
					}
					const conflicts = described.conflicts.filter((id) => id !== recordingId);
					if (conflicts.length > 0) {
						setMessage({
							kind: "error",
							text: t.shortcutConflict.replace("{names}", conflicts.map(rowLabel).join(", "))
						});
						return;
					}
					const commandId = recordingId;
					setRecordingId(null);
					setSavingId(commandId);
					setMessage({
						kind: "status",
						text: t.shortcutSaving
					});
					adapter.setBinding(commandId, binding).then((result) => {
						if (!alive.current) return;
						setSavingId(null);
						if (result.ok) {
							setMessage({
								kind: "status",
								text: t.shortcutSaved
							});
							return;
						}
						const conflictNames = (result.conflicts ?? []).filter((id) => id !== commandId).map(rowLabel);
						setMessage({
							kind: "error",
							text: result.status === "conflict" && conflictNames.length > 0 ? t.shortcutConflict.replace("{names}", conflictNames.join(", ")) : t.shortcutSaveFailed
						});
					});
				};
				window.addEventListener("keydown", onKeyDown, true);
				return () => {
					window.removeEventListener("keydown", onKeyDown, true);
					adapter.setRecording(false);
				};
			}, [
				recordingId,
				adapter,
				t,
				isZh
			]);
			const startRecording = (id) => {
				if (!snapshot.canEdit || savingId !== null || recordingId !== null) return;
				setMessage(null);
				setRecordingId(id);
			};
			const cancelRecording = () => {
				setRecordingId(null);
				setMessage(null);
			};
			const runEdit = async (id, action) => {
				if (!snapshot.canEdit || savingId !== null || recordingId !== null) return;
				setSavingId(id);
				setMessage({
					kind: "status",
					text: t.shortcutSaving
				});
				const outcome = action === "reset" ? await adapter.resetBinding(id) : await adapter.setBinding(id, null);
				if (!alive.current) return;
				setSavingId(null);
				setMessage(outcome.ok ? {
					kind: "status",
					text: t.shortcutSaved
				} : {
					kind: "error",
					text: t.shortcutSaveFailed
				});
			};
			const busy = savingId !== null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: settings_module_css_default.section,
				"aria-labelledby": `${uid}-shortcuts`,
				"data-effort-settings-section": "shortcuts",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
						id: `${uid}-shortcuts`,
						className: settings_module_css_default.sectionTitle,
						children: t.shortcutsTitle
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: settings_module_css_default.sectionDescription,
						children: t.shortcutsDescription
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: settings_module_css_default.card,
						"aria-busy": snapshot.status === "loading" || busy,
						children: snapshot.status === "loading" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: settings_module_css_default.routesEmpty,
							children: t.shortcutsLoading
						}) : snapshot.status === "unavailable" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: settings_module_css_default.routesEmpty,
							children: t.shortcutsUnavailable
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
								className: settings_module_css_default.shortcutList,
								children: SHORTCUT_ROWS.map((row) => {
									const view = snapshot.commands.find((entry) => entry.id === row.id);
									const keys = view?.keys ?? [];
									const recording = recordingId === row.id;
									const saving = savingId === row.id;
									const label = isZh ? row.zhName : row.enName;
									const canEditRow = snapshot.canEdit && view !== void 0 && !busy;
									return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
										className: settings_module_css_default.shortcutItem,
										"data-effort-shortcut-row": row.id,
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: settings_module_css_default.shortcutCopy,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: settings_module_css_default.controlLabel,
													children: label
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: settings_module_css_default.controlDetail,
													children: t[row.detailKey]
												})]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: settings_module_css_default.shortcutKeys,
												"data-effort-shortcut-keys": row.id,
												"data-recording": recording || void 0,
												children: [recording ? t.shortcutRecording : keys.length > 0 ? formatShortcutKeys(keys) : t.shortcutUnbound, view?.modified === true && !recording && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: settings_module_css_default.shortcutBadge,
													children: t.shortcutCustom
												})]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: settings_module_css_default.shortcutActions,
												children: [
													recording ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
														type: "button",
														className: settings_module_css_default.shortcutButton,
														onClick: cancelRecording,
														children: t.shortcutCancel
													}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
														type: "button",
														className: `${settings_module_css_default.shortcutButton} ${settings_module_css_default.shortcutButtonPrimary}`,
														disabled: !canEditRow || recordingId !== null || saving,
														"aria-label": `${t.shortcutRecord}：${label}`,
														onClick: () => startRecording(row.id),
														children: t.shortcutRecord
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
														type: "button",
														className: settings_module_css_default.shortcutButton,
														disabled: !canEditRow || recordingId !== null || view?.modified !== true,
														"aria-label": `${t.shortcutReset}：${label}`,
														onClick: () => {
															runEdit(row.id, "reset");
														},
														children: t.shortcutReset
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
														type: "button",
														className: settings_module_css_default.shortcutButton,
														disabled: !canEditRow || recordingId !== null || keys.length === 0,
														"aria-label": `${t.shortcutUnbind}：${label}`,
														onClick: () => {
															runEdit(row.id, "unbind");
														},
														children: t.shortcutUnbind
													})
												]
											})
										]
									}, row.id);
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: settings_module_css_default.dialectNote,
								children: t.shortcutDefaultHint
							}),
							snapshot.notice === "unreadable" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: settings_module_css_default.inlineError,
								children: t.shortcutUnreadable
							}),
							message !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: `${settings_module_css_default.message}${message.kind === "error" ? ` ${settings_module_css_default.messageError}` : ""}`,
								role: message.kind === "error" ? "alert" : "status",
								"aria-live": message.kind === "error" ? "assertive" : "polite",
								children: message.text
							})
						] })
					})
				]
			});
		}
		/**
		* Render the Effort slider appearance form in DSH Settings and on the plugin page.
		* @param props.form - shared ConfigForm for this plugin's Host entry.
		* @param props.shortcuts - adapter over the official DSH shortcuts catalog/edit service.
		*/
		function EffortSettingsPage({ form, shortcuts }) {
			const isZh = isZhUi$1();
			const t = STRINGS[isZh ? "zh" : "en"];
			const uid = (0, react.useId)();
			const descriptionId = `${uid}-description`;
			const messageId = `${uid}-message`;
			const groupName = `${uid}-style`;
			const subscribe = (0, react.useCallback)((listener) => form.subscribe(listener), [form]);
			const getSnapshot = (0, react.useCallback)(() => form.getSnapshot(), [form]);
			const snapshot = (0, react.useSyncExternalStore)(subscribe, getSnapshot, getSnapshot);
			const [pendingStyle, setPendingStyle] = (0, react.useState)(null);
			const [saveFailed, setSaveFailed] = (0, react.useState)(false);
			const [pendingField, setPendingField] = (0, react.useState)(null);
			const [fieldSaveFailed, setFieldSaveFailed] = (0, react.useState)(false);
			const [optimisticSimple, setOptimisticSimple] = (0, react.useState)({});
			const [routesAttempted, setRoutesAttempted] = (0, react.useState)(false);
			const [memorySaveFailed, setMemorySaveFailed] = (0, react.useState)(false);
			const [memoryClearArmed, setMemoryClearArmed] = (0, react.useState)(false);
			const [copyState, setCopyState] = (0, react.useState)("idle");
			const copyTimerRef = (0, react.useRef)(null);
			const alive = (0, react.useRef)(true);
			(0, react.useEffect)(() => () => {
				alive.current = false;
				if (copyTimerRef.current !== null) clearTimeout(copyTimerRef.current);
			}, []);
			const ready = snapshot.status === "ready";
			const writable = ready && snapshot.writable === true;
			const record = typeof snapshot.value === "object" && snapshot.value !== null ? snapshot.value : void 0;
			const config = normalizeRuntimeConfig(record);
			const currentStyle = ready ? normalizeSliderStyle(record?.sliderStyle) : void 0;
			const rememberedEfforts = normalizeRememberedEfforts(record?.rememberedEfforts);
			const memoryEntries = Object.entries(rememberedEfforts).flatMap(([provider, models]) => Object.entries(models).map(([model, effortId]) => ({
				provider,
				model,
				effortId
			}))).sort((left, right) => `${left.provider}\u0000${left.model}`.localeCompare(`${right.provider}\u0000${right.model}`));
			const shownEnabled = optimisticSimple.enabled ?? config.enabled;
			const shownDefaultDialect = optimisticSimple.defaultDialect ?? config.defaultDialect;
			const shownDebugReport = optimisticSimple.debugReport ?? config.debugReport;
			const [routeRows, setRouteRows] = (0, react.useState)(() => routeRowsFrom(config.routes));
			const persistedRoutesJson = JSON.stringify(config.routes);
			const lastPersistedRoutesRef = (0, react.useRef)(persistedRoutesJson);
			const routeCheck = checkRouteRows(routeRows);
			const routesDirty = canonicalEntries(routeRows.map((row) => [row.key.trim(), row.dialect])) !== canonicalEntries(Object.entries(config.routes));
			(0, react.useEffect)(() => {
				if (lastPersistedRoutesRef.current === persistedRoutesJson) return;
				lastPersistedRoutesRef.current = persistedRoutesJson;
				if (!routesDirty) setRouteRows(routeRowsFrom(JSON.parse(persistedRoutesJson)));
			}, [persistedRoutesJson, routesDirty]);
			const disabled = !writable || pendingStyle !== null || pendingField !== null;
			const selectedStyle = pendingStyle ?? currentStyle;
			let message = "";
			if (snapshot.status === "loading") message = t.loading;
			else if (snapshot.status === "unavailable") message = t.unavailable;
			else if (!writable) message = t.readOnly;
			else if (pendingStyle !== null) message = t.saving;
			else if (saveFailed) message = t.saveFailed;
			const choose = async (style) => {
				if (disabled || style === currentStyle) return;
				setPendingStyle(style);
				setSaveFailed(false);
				try {
					const accepted = await form.set("sliderStyle", style);
					if (accepted) console.info(`[effort-slider] slider style selected: ${style}`);
					if (alive.current && !accepted) setSaveFailed(true);
				} catch (error) {
					console.warn("[effort-slider] slider style save failed:", error);
					if (alive.current) setSaveFailed(true);
				} finally {
					if (alive.current) setPendingStyle(null);
				}
			};
			const saveSetting = async (field, value) => {
				if (disabled) return;
				setPendingField(field);
				setFieldSaveFailed(false);
				setOptimisticSimple((prev) => field === "enabled" ? {
					...prev,
					enabled: value
				} : field === "defaultDialect" ? {
					...prev,
					defaultDialect: value
				} : {
					...prev,
					debugReport: value
				});
				try {
					const accepted = await form.set(field, value);
					if (alive.current && !accepted) setFieldSaveFailed(true);
				} catch (error) {
					console.warn(`[effort-slider] ${field} save failed:`, error);
					if (alive.current) setFieldSaveFailed(true);
				} finally {
					if (alive.current) {
						setPendingField(null);
						setOptimisticSimple((prev) => {
							const next = { ...prev };
							delete next[field];
							return next;
						});
					}
				}
			};
			const addRoute = () => {
				if (disabled) return;
				setRouteRows((rows) => [...rows, {
					id: ++nextRouteRowId,
					key: "",
					dialect: config.defaultDialect
				}]);
			};
			const revertRoutes = () => {
				if (disabled || !routesDirty) return;
				setRouteRows(routeRowsFrom(JSON.parse(persistedRoutesJson)));
				setRoutesAttempted(false);
				setFieldSaveFailed(false);
			};
			const saveRoutes = async () => {
				setRoutesAttempted(true);
				const checked = checkRouteRows(routeRows);
				if (disabled || !routesDirty || !checked.ok) return;
				setPendingField("routes");
				setFieldSaveFailed(false);
				try {
					const accepted = await form.set("routes", checked.routes);
					if (!alive.current) return;
					if (accepted) {
						setRouteRows((rows) => rows.map((row) => ({
							...row,
							key: row.key.trim()
						})));
						setRoutesAttempted(false);
					} else setFieldSaveFailed(true);
				} catch (error) {
					console.warn("[effort-slider] routes save failed:", error);
					if (alive.current) setFieldSaveFailed(true);
				} finally {
					if (alive.current) setPendingField(null);
				}
			};
			const dialectName = (id) => isZh ? DIALECT_COPY[id].zhName : DIALECT_COPY[id].enName;
			const dialectEffect = (id) => isZh ? DIALECT_COPY[id].zhEffect : DIALECT_COPY[id].enEffect;
			const routesSummary = Object.keys(config.routes).length === 0 ? t.diagNone : Object.entries(config.routes).map(([name, dialect]) => `${name}=${dialect}`).join(", ");
			const diagnosticText = isZh ? [
				"[dsh-effort-slider] 诊断摘要",
				`滑块样式 (sliderStyle): ${currentStyle ?? "—"}`,
				`推理供给 (enabled): ${config.enabled ? t.diagOn : t.diagOff}`,
				`默认线方言 (defaultDialect): ${config.defaultDialect}`,
				`路由覆盖 (routes): ${routesSummary}`,
				`诊断报告 (debugReport): ${config.debugReport ? t.diagOn : t.diagOff}`,
				"说明: 线方言仅在 api: openai-completions 路由生效；逐模型供给明细与逐请求档位追踪见开启 debugReport 后的宿主日志（搜索 effort-slider: [debug]）。"
			].join("\n") : [
				"[dsh-effort-slider] Diagnostics",
				`sliderStyle: ${currentStyle ?? "—"}`,
				`enabled: ${config.enabled ? t.diagOn : t.diagOff}`,
				`defaultDialect: ${config.defaultDialect}`,
				`routes: ${routesSummary}`,
				`debugReport: ${config.debugReport ? t.diagOn : t.diagOff}`,
				"Note: wire dialects apply only on api: openai-completions routes; per-model provisioning details and per-request effort traces live in the host log after enabling debugReport (search effort-slider: [debug])."
			].join("\n");
			const copyDiagnostic = async () => {
				let ok = false;
				try {
					const clipboard = window.navigator?.clipboard;
					if (clipboard !== void 0 && typeof clipboard.writeText === "function") {
						await clipboard.writeText(diagnosticText);
						ok = true;
					}
				} catch {
					ok = false;
				}
				if (!ok && typeof document.execCommand === "function") try {
					const area = document.createElement("textarea");
					area.value = diagnosticText;
					area.setAttribute("readonly", "");
					area.style.cssText = "position:fixed;top:-1000px;left:-1000px;opacity:0";
					document.body.appendChild(area);
					area.select();
					ok = document.execCommand("copy");
					area.remove();
				} catch {
					ok = false;
				}
				if (!alive.current) return;
				setCopyState(ok ? "copied" : "failed");
				if (copyTimerRef.current !== null) clearTimeout(copyTimerRef.current);
				copyTimerRef.current = setTimeout(() => {
					if (alive.current) setCopyState("idle");
				}, 2500);
			};
			const provisioningMessage = fieldSaveFailed ? t.fieldSaveFailed : pendingField === "enabled" || pendingField === "defaultDialect" || pendingField === "routes" || pendingField === "debugReport" ? t.saving : "";
			const memoryMessage = memorySaveFailed ? t.fieldSaveFailed : pendingField === "rememberedEfforts" ? t.saving : "";
			const routeErrorText = routesAttempted && !routeCheck.ok ? routeCheck.error === "empty-name" ? t.routesErrorEmpty : t.routesErrorDuplicate.replace("{name}", routeCheck.name) : "";
			const persistMemory = async (next, onAccepted) => {
				if (disabled) return;
				setPendingField("rememberedEfforts");
				setMemorySaveFailed(false);
				try {
					const accepted = await form.set("rememberedEfforts", next);
					if (alive.current && accepted) onAccepted?.();
					if (alive.current && !accepted) setMemorySaveFailed(true);
				} catch (error) {
					console.warn("[effort-slider] remembered efforts save failed:", error);
					if (alive.current) setMemorySaveFailed(true);
				} finally {
					if (alive.current) setPendingField(null);
				}
			};
			const removeMemoryEntry = async (provider, model) => {
				if (disabled) return;
				const next = withRememberedEffort(rememberedEfforts, provider, model, null);
				if (next === null) return;
				setMemoryClearArmed(false);
				await persistMemory(next);
			};
			const clearAllMemory = async () => {
				if (disabled || memoryEntries.length === 0) return;
				if (!memoryClearArmed) {
					setMemorySaveFailed(false);
					setMemoryClearArmed(true);
					return;
				}
				await persistMemory({}, () => setMemoryClearArmed(false));
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: settings_module_css_default.page,
				"data-effort-settings": "true",
				"data-current-style": currentStyle ?? "",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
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
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: settings_module_css_default.card,
						"aria-busy": pendingStyle !== null || snapshot.status === "loading",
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
												style: option.id === "fish" ? {
													"--fish-preview-idle": `url("${fish_idle_webp_default}")`,
													"--fish-preview-sparks": `url("${fish_sparks_webp_default}")`
												} : option.id === "whale" ? {
													"--whale-preview-head": `url("${whale_head_webp_default}")`,
													"--whale-preview-tail": `url("${whale_tail_webp_default}")`
												} : void 0,
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: settings_module_css_default.copy,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: settings_module_css_default.optionName,
													children: isZh ? option.zhName : option.enName
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: settings_module_css_default.optionDetail,
													children: isZh ? option.zhDetail : option.enDetail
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
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ShortcutSettingsSection, {
						uid,
						t,
						isZh,
						shortcuts
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: settings_module_css_default.section,
						"aria-labelledby": `${uid}-provisioning`,
						"data-effort-settings-section": "provisioning",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								id: `${uid}-provisioning`,
								className: settings_module_css_default.sectionTitle,
								children: t.provisioningTitle
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: settings_module_css_default.sectionDescription,
								children: t.provisioningDescription
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: settings_module_css_default.cautionNotice,
								role: "note",
								"data-effort-provisioning-notice": "true",
								children: t.provisioningCaution
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: settings_module_css_default.card,
								"aria-busy": pendingField !== null,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("fieldset", {
									className: settings_module_css_default.fieldset,
									disabled,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("legend", {
											className: settings_module_css_default.legend,
											children: t.provisioningLegend
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: settings_module_css_default.rows,
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
													className: settings_module_css_default.switchRow,
													"data-effort-setting": "enabled",
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: settings_module_css_default.switchCopy,
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															id: `${uid}-enabled-label`,
															className: settings_module_css_default.controlLabel,
															children: t.enabledLabel
														}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															id: `${uid}-enabled-detail`,
															className: settings_module_css_default.controlDetail,
															children: t.enabledDetail
														})]
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
														type: "checkbox",
														role: "switch",
														className: settings_module_css_default.switch,
														checked: shownEnabled,
														"aria-labelledby": `${uid}-enabled-label`,
														"aria-describedby": `${uid}-enabled-detail`,
														onChange: (event) => {
															saveSetting("enabled", event.currentTarget.checked);
														}
													})]
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: settings_module_css_default.field,
													"data-effort-setting": "defaultDialect",
													children: [
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
															className: settings_module_css_default.controlLabel,
															htmlFor: `${uid}-default-dialect`,
															children: t.defaultDialectLabel
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															id: `${uid}-default-dialect-detail`,
															className: settings_module_css_default.controlDetail,
															children: t.defaultDialectDetail
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
															id: `${uid}-default-dialect`,
															className: settings_module_css_default.select,
															value: shownDefaultDialect,
															"aria-describedby": `${uid}-default-dialect-detail ${uid}-dialect-effect`,
															onChange: (event) => {
																saveSetting("defaultDialect", normalizeDialect(event.currentTarget.value));
															},
															children: DIALECT_KEYS.map((id) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
																value: id,
																children: dialectName(id)
															}, id))
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
															id: `${uid}-dialect-effect`,
															className: settings_module_css_default.dialectEffect,
															children: dialectEffect(shownDefaultDialect)
														})
													]
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: settings_module_css_default.field,
													"data-effort-setting": "routes",
													role: "group",
													"aria-labelledby": `${uid}-routes-label`,
													"aria-describedby": `${uid}-routes-detail`,
													children: [
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															id: `${uid}-routes-label`,
															className: settings_module_css_default.controlLabel,
															children: t.routesLabel
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															id: `${uid}-routes-detail`,
															className: settings_module_css_default.controlDetail,
															children: t.routesDetail
														}),
														routeRows.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
															className: settings_module_css_default.routesEmpty,
															children: t.routesEmpty
														}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
															className: settings_module_css_default.routes,
															children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
																className: settings_module_css_default.routesHead,
																"aria-hidden": "true",
																children: [
																	/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t.routeName }),
																	/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t.routeDialect }),
																	/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {})
																]
															}), routeRows.map((row, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
																className: settings_module_css_default.routeRow,
																"data-effort-route-row": "true",
																children: [
																	/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
																		type: "text",
																		className: settings_module_css_default.input,
																		value: row.key,
																		placeholder: t.routeNamePlaceholder,
																		spellCheck: false,
																		autoComplete: "off",
																		"aria-label": `${t.routeName} ${index + 1}`,
																		onChange: (event) => {
																			const nextKey = event.currentTarget.value;
																			setRouteRows((rows) => rows.map((item) => item.id === row.id ? {
																				...item,
																				key: nextKey
																			} : item));
																		}
																	}),
																	/* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
																		className: settings_module_css_default.select,
																		value: row.dialect,
																		"aria-label": `${t.routeDialect} ${index + 1}`,
																		onChange: (event) => {
																			const nextDialect = normalizeDialect(event.currentTarget.value);
																			setRouteRows((rows) => rows.map((item) => item.id === row.id ? {
																				...item,
																				dialect: nextDialect
																			} : item));
																		},
																		children: DIALECT_KEYS.map((id) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
																			value: id,
																			children: id
																		}, id))
																	}),
																	/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																		type: "button",
																		className: settings_module_css_default.iconButton,
																		disabled,
																		"aria-label": `${t.removeRoute} ${row.key.trim() || index + 1}`,
																		onClick: () => setRouteRows((rows) => rows.filter((item) => item.id !== row.id)),
																		children: "×"
																	})
																]
															}, row.id))]
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
															className: settings_module_css_default.routesActions,
															children: [
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																	type: "button",
																	className: settings_module_css_default.secondaryButton,
																	disabled,
																	onClick: addRoute,
																	children: t.addRoute
																}),
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																	type: "button",
																	className: settings_module_css_default.secondaryButton,
																	disabled: disabled || !routesDirty,
																	onClick: revertRoutes,
																	children: t.revertRoutes
																}),
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																	type: "button",
																	className: settings_module_css_default.primaryButton,
																	disabled: disabled || !routesDirty,
																	onClick: () => {
																		saveRoutes();
																	},
																	children: t.saveRoutes
																})
															]
														}),
														routeErrorText.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
															className: settings_module_css_default.inlineError,
															role: "alert",
															children: routeErrorText
														}),
														routeErrorText.length === 0 && routesDirty && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
															className: settings_module_css_default.hint,
															children: t.routesUnsaved
														})
													]
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
													className: settings_module_css_default.switchRow,
													"data-effort-setting": "debugReport",
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: settings_module_css_default.switchCopy,
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															id: `${uid}-debug-label`,
															className: settings_module_css_default.controlLabel,
															children: t.debugReportLabel
														}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															id: `${uid}-debug-detail`,
															className: settings_module_css_default.controlDetail,
															children: t.debugReportDetail
														})]
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
														type: "checkbox",
														role: "switch",
														className: settings_module_css_default.switch,
														checked: shownDebugReport,
														"aria-labelledby": `${uid}-debug-label`,
														"aria-describedby": `${uid}-debug-detail`,
														onChange: (event) => {
															saveSetting("debugReport", event.currentTarget.checked);
														}
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: settings_module_css_default.dialectNote,
											children: t.dialectNote
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: `${settings_module_css_default.message}${fieldSaveFailed ? ` ${settings_module_css_default.messageError}` : ""}`,
											role: fieldSaveFailed ? "alert" : "status",
											"aria-live": fieldSaveFailed ? "assertive" : "polite",
											children: provisioningMessage
										})
									]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: settings_module_css_default.section,
						"aria-labelledby": `${uid}-memory`,
						"data-effort-settings-section": "memory",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								id: `${uid}-memory`,
								className: settings_module_css_default.sectionTitle,
								children: t.memoryTitle
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: settings_module_css_default.sectionDescription,
								children: t.memoryDescription
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: settings_module_css_default.card,
								"data-effort-memory-list": "true",
								"aria-busy": pendingField === "rememberedEfforts",
								children: [
									memoryEntries.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: settings_module_css_default.routesEmpty,
										children: t.memoryEmpty
									}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
										className: settings_module_css_default.memoryList,
										children: memoryEntries.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
											className: settings_module_css_default.memoryItem,
											"data-effort-memory-row": "true",
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
													className: settings_module_css_default.memoryModel,
													children: [
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: entry.provider }),
														" / ",
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: entry.model })
													]
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: settings_module_css_default.memoryEffort,
													children: entry.effortId
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													className: settings_module_css_default.iconButton,
													disabled,
													"aria-label": `${t.memoryRemove} ${entry.provider}/${entry.model}`,
													onClick: () => {
														removeMemoryEntry(entry.provider, entry.model);
													},
													children: "×"
												})
											]
										}, `${entry.provider}\u0000${entry.model}`))
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: settings_module_css_default.routesActions,
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: settings_module_css_default.secondaryButton,
											disabled: disabled || memoryEntries.length === 0,
											onClick: () => {
												clearAllMemory();
											},
											children: memoryClearArmed ? t.memoryClearConfirm : t.memoryClearAll
										})
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: settings_module_css_default.dialectNote,
										children: t.memoryNote
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: `${settings_module_css_default.message}${memorySaveFailed ? ` ${settings_module_css_default.messageError}` : ""}`,
										role: memorySaveFailed ? "alert" : "status",
										"aria-live": memorySaveFailed ? "assertive" : "polite",
										children: memoryMessage
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: settings_module_css_default.section,
						"aria-labelledby": `${uid}-diagnostics`,
						"data-effort-settings-section": "diagnostics",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								id: `${uid}-diagnostics`,
								className: settings_module_css_default.sectionTitle,
								children: t.diagnosticsTitle
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: settings_module_css_default.sectionDescription,
								children: t.diagnosticsDescription
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: settings_module_css_default.card,
								"data-effort-diagnostics": "true",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
										className: settings_module_css_default.diagnosticText,
										"data-effort-diagnostic-text": "true",
										tabIndex: 0,
										children: diagnosticText
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: settings_module_css_default.diagActions,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: settings_module_css_default.primaryButton,
											onClick: () => {
												copyDiagnostic();
											},
											children: t.copyDiagnostics
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: settings_module_css_default.copyStatus,
											role: "status",
											"aria-live": "polite",
											children: copyState === "copied" ? t.copied : copyState === "failed" ? t.copyFailed : ""
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: settings_module_css_default.dialectNote,
										children: t.diagHint
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("footer", {
						className: settings_module_css_default.supportFooter,
						"data-effort-support-footer": "true",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("nav", {
							className: settings_module_css_default.supportLinks,
							"aria-label": t.supportLabel,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
									className: settings_module_css_default.supportLink,
									href: "https://github.com/2768651338/dsh-effort-slider",
									target: "_blank",
									rel: "noopener noreferrer",
									"aria-label": t.supportStarAria,
									onClick: () => {
										console.info("[effort-slider] support link opened: github-repo");
									},
									children: t.supportStar
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
									className: settings_module_css_default.supportLink,
									href: "https://github.com/2768651338/dsh-effort-slider/issues",
									target: "_blank",
									rel: "noopener noreferrer",
									"aria-label": t.supportIssueAria,
									onClick: () => {
										console.info("[effort-slider] support link opened: github-issues");
									},
									children: t.supportIssue
								})
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: settings_module_css_default.supportVersion,
							children: ["v", "0.11.0"]
						})]
					})
				]
			});
		}
		//#endregion
		//#region src/client/effort/ShortcutToast.tsx
		function ShortcutToast({ message, nonce }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: effort_module_css_default.shortcutToast,
				"data-effort-slider-toast": "true",
				role: "status",
				"aria-live": "polite",
				"aria-atomic": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: effort_module_css_default.shortcutToastIcon,
					"aria-hidden": "true",
					children: "✓"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: message })]
			}, nonce);
		}
		//#endregion
		//#region src/client/index.ts
		/** 读取 volatile 配置引用（或静态值）；引用尚未就绪时回退到 Host 默认值。 */
		function readSynced(value, fallback) {
			if (typeof value === "object" && value !== null && typeof value.get === "function") {
				const current = value.get();
				return current === void 0 ? fallback : current;
			}
			return value === void 0 ? fallback : value;
		}
		const SETTINGS_NAMESPACE = "ui-effort-slider";
		const SETTINGS_MODULE = "@txc2768651338/dsh-effort-slider";
		/** 快捷键成功 Toast 的停留时长（毫秒）。 */
		const SHORTCUT_TOAST_VISIBLE_MS = 1800;
		function settingsLabel() {
			const lang = (document.documentElement?.lang || navigator.language || "").trim();
			return /^zh([_-]|$)/i.test(lang) ? "滑块样式" : "Effort slider";
		}
		function isZhUi() {
			const lang = (document.documentElement?.lang || navigator.language || "").trim();
			return /^zh([_-]|$)/i.test(lang);
		}
		/**
		* 在 DSH Settings 的「常规」侧栏注册可见的样式页。
		* 动态 inject 让底层旧版 DSH 仍可使用基础面板：只有 settings/configForms
		* 两项服务都可用时，才用标准 Slot + ConfigForm 接入；Host 负责校验与持久化。
		*/
		function registerStyleSettings(ctx, shortcutsUi) {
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
						inject: () => ({
							form,
							shortcuts: shortcutsUi
						})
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
			const readRuntimeConfig = () => ({
				enabled: readSynced(config?.enabled, true) !== false,
				defaultDialect: normalizeDialect(readSynced(config?.defaultDialect, void 0)),
				routes: normalizeRoutes(readSynced(config?.routes, void 0)),
				debugReport: readSynced(config?.debugReport, false) === true
			});
			let runtimeConfig = readRuntimeConfig();
			let rememberedEfforts = normalizeRememberedEfforts(readSynced(config?.rememberedEfforts, void 0));
			let settingsForm = null;
			let shortcutsService = null;
			const shortcutsUi = createShortcutsSettingsAdapter(() => shortcutsService, Object.values(EFFORT_SHORTCUT_IDS));
			effortUiDetected = false;
			unrecognizedMenuWarned = false;
			registerStyleSettings(ctx, shortcutsUi);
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
			let toastHost = null;
			let toastRoot = null;
			let toastTimer = null;
			let toastNonce = 0;
			const showShortcutToast = (message) => {
				if (disposed) return;
				if (toastHost === null) {
					toastHost = document.createElement("div");
					toastHost.dataset.effortSliderToastHost = "";
					body.appendChild(toastHost);
					toastRoot = (0, react_dom_client.createRoot)(toastHost);
				}
				toastNonce += 1;
				toastRoot?.render((0, react.createElement)(ShortcutToast, {
					message,
					nonce: toastNonce
				}));
				if (toastTimer !== null) window.clearTimeout(toastTimer);
				toastTimer = window.setTimeout(() => {
					toastTimer = null;
					if (!disposed) toastRoot?.render(null);
				}, SHORTCUT_TOAST_VISIBLE_MS);
			};
			const shortcutToastText = (kind, detail) => {
				const zh = isZhUi();
				if (kind === "open") return zh ? "已打开推理强度面板" : "Reasoning effort panel opened";
				if (kind === "close") return zh ? "已收起推理强度面板" : "Reasoning effort panel closed";
				if (kind === "up") return zh ? `已升一档：${detail}` : `Effort increased: ${detail}`;
				if (kind === "down") return zh ? `已降一档：${detail}` : `Effort decreased: ${detail}`;
				return zh ? `已切换滑块样式：${detail}` : `Slider style: ${detail}`;
			};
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
				const preferredWidth = Math.min(style === "codex" ? 255 : style === "fish" ? 288 : style === "whale" ? 320 : compact ? 264 : 280, Math.max(0, window.innerWidth - 16));
				const renderedPanel = host.firstElementChild;
				const measuredWidth = renderedPanel instanceof HTMLElement ? renderedPanel.getBoundingClientRect().width : 0;
				const panelWidth = measuredWidth > 0 ? Math.min(measuredWidth, Math.max(0, window.innerWidth - 16)) : preferredWidth;
				const left = window.innerWidth <= 16 ? 0 : Math.max(8, Math.min(rect.right - panelWidth, window.innerWidth - panelWidth - 8));
				const spaceBelow = window.innerHeight - rect.bottom;
				const panelHeight = style === "codex" ? 110 : style === "fish" ? 176 : style === "whale" ? 172 : compact ? 88 : 150;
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
					runtimeConfig,
					rememberedEfforts,
					onEffortMemory: updateRemembered,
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
			/** 经 ConfigForm 持久化模型档位记忆；没有可用或只读的设置表单时静默跳过并留 warn。 */
			function persistRememberedEfforts(next) {
				const form = settingsForm;
				if (form === null) return;
				let snapshot;
				try {
					snapshot = form.getSnapshot();
				} catch (error) {
					console.warn("[effort-slider] remembered effort not saved: settings form is unavailable:", error);
					return;
				}
				if (snapshot.status !== "ready" || snapshot.writable !== true) {
					console.warn("[effort-slider] remembered effort not saved: settings form is not writable");
					return;
				}
				const previous = rememberedEfforts;
				rememberedEfforts = next;
				(async () => {
					try {
						if (!await form.set("rememberedEfforts", next)) throw new Error("settings form rejected the update");
					} catch (error) {
						console.warn("[effort-slider] remembered effort save failed:", error);
						if (rememberedEfforts === next) rememberedEfforts = previous;
					}
					if (root !== null) renderPanel();
				})();
			}
			/** 面板成功提交显式档位或清除默认时更新该模型的记忆（effortId 为 null 表示清除）。 */
			function updateRemembered(provider, model, effortId) {
				const next = withRememberedEffort(rememberedEfforts, provider, model, effortId);
				if (next === null) {
					console.warn("[effort-slider] remembered effort update ignored (invalid key or capacity reached):", provider, model);
					return;
				}
				if (JSON.stringify(next) === JSON.stringify(rememberedEfforts)) return;
				persistRememberedEfforts(next);
			}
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
			const stopRuntimeWatches = [];
			for (const ref of [
				config?.enabled,
				config?.defaultDialect,
				config?.routes,
				config?.debugReport,
				config?.rememberedEfforts
			]) if (typeof ref === "object" && ref !== null && typeof ref.subscribe === "function") stopRuntimeWatches.push(ref.subscribe(() => {
				if (disposed) return;
				runtimeConfig = readRuntimeConfig();
				rememberedEfforts = normalizeRememberedEfforts(readSynced(config?.rememberedEfforts, void 0));
				renderPanel();
			}));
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
				if (event.key !== "Escape" || root === null) return;
				if (host.querySelector("[data-fish-state=\"grabbed\"]") !== null) return;
				hidePanel(true);
			};
			document.addEventListener("keydown", onKeyDown, true);
			window.addEventListener("scroll", repositionPanel, true);
			window.addEventListener("resize", repositionPanel);
			let styleWriteChain = Promise.resolve();
			let pendingStyleTarget = null;
			let pendingStyleWrites = 0;
			const resolveShortcutStyleStep = (direction, context) => {
				if (!allowShortcutContext(context)) return null;
				const form = settingsForm;
				if (form === null) return null;
				let snapshot;
				try {
					snapshot = form.getSnapshot();
				} catch (error) {
					console.warn("[effort-slider] slider style shortcut settings snapshot unavailable:", error);
					return null;
				}
				if (snapshot.status !== "ready" || snapshot.writable !== true) return null;
				return () => {
					if (disposed || settingsForm !== form) return;
					const nextTarget = stepSliderStyle(pendingStyleTarget ?? readStyle(), direction);
					pendingStyleTarget = nextTarget;
					pendingStyleWrites += 1;
					styleWriteChain = styleWriteChain.then(async () => {
						try {
							if (await form.set("sliderStyle", nextTarget)) {
								console.info(`[effort-slider] shortcut switched sliderStyle to ${nextTarget}`);
								const names = SLIDER_STYLE_NAMES[nextTarget];
								showShortcutToast(shortcutToastText("style", isZhUi() ? names.zh : names.en));
							} else console.warn(`[effort-slider] slider style shortcut write rejected for ${nextTarget}`);
						} catch (error) {
							console.warn("[effort-slider] slider style shortcut write failed:", error);
						} finally {
							pendingStyleWrites -= 1;
							if (pendingStyleWrites === 0) pendingStyleTarget = null;
						}
					});
				};
			};
			const findEffortTrigger = () => {
				for (const trigger of Array.from(document.querySelectorAll("button[aria-haspopup=\"menu\"]"))) if (matchesEffortTriggerAria(trigger.getAttribute("aria-label") ?? "")) return trigger;
				return null;
			};
			const focusPanelControl = (attempt = 0) => {
				if (root === null || disposed) return;
				const control = host.querySelector("[role=\"slider\"]:not([aria-disabled=\"true\"]), input[type=\"range\"]:not(:disabled)");
				if (control !== null) {
					control.focus({ preventScroll: true });
					return;
				}
				if (attempt >= 6) return;
				if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => focusPanelControl(attempt + 1));
				else window.setTimeout(() => focusPanelControl(attempt + 1), 16);
			};
			/** 仅 body 页面区域或插件自身面板控件内响应；其它输入框、编辑器与终端不接管。 */
			const allowShortcutContext = (context) => {
				if (context.modal !== null) return false;
				if (context.region === "page") return true;
				return context.region === "editable" && context.target instanceof window.Node && host.contains(context.target);
			};
			const resolveShortcutOpen = (context) => {
				if (!allowShortcutContext(context)) return null;
				if (uiState.sliderStyle === "native") return null;
				if (root !== null) return () => {
					hidePanel(true);
					showShortcutToast(shortcutToastText("close"));
				};
				const trigger = findEffortTrigger();
				const sessionId = currentSessionId(sessions);
				if (trigger === null || sessionId === void 0) return null;
				return () => {
					if (!trigger.isConnected || uiState.sliderStyle === "native") return;
					if (showPanel(sessionId, trigger)) {
						focusPanelControl();
						showShortcutToast(shortcutToastText("open"));
					}
				};
			};
			const resolveShortcutStep = (direction, context) => {
				if (!allowShortcutContext(context)) return null;
				const sessionId = currentSessionId(sessions);
				if (sessionId === void 0) return null;
				let directory;
				try {
					directory = directories.directoryFor(sessionId);
				} catch (error) {
					console.warn("[effort-slider] effort shortcut: model directory unavailable:", error);
					return null;
				}
				const snapshot = directory.store.getSnapshot();
				const current = snapshot.current;
				if (current === null || snapshot.pending != null || snapshot.routable === false || snapshot.status === "idle" || snapshot.status === "loading" || snapshot.status === "error" || snapshot.status === "selecting") return null;
				const model = snapshot.groups.find((entry) => entry.id === current.provider)?.models.find((entry) => entry.id === current.model);
				if (model === void 0) return null;
				const nextId = stepEffortId(current.reasoningEffort, model.reasoning?.defaultEffort, effortIdsForModel(model), direction);
				if (nextId === null) return null;
				const effortLabel = (id) => {
					if (id === "off") return "OFF";
					if (id === "max") return "Ultracode";
					const declaredName = model.reasoning?.efforts?.find((entry) => entry.id === id)?.name;
					if (declaredName !== void 0 && declaredName.length > 0) return declaredName;
					return {
						low: "Low",
						medium: "Medium",
						high: "High"
					}[id] ?? id;
				};
				return () => {
					const latest = directory.store.getSnapshot();
					const latestCurrent = latest.current;
					if (latestCurrent === null || latestCurrent.provider !== current.provider || latestCurrent.model !== current.model) return;
					if (latest.pending != null || latest.routable === false || latest.status === "selecting") return;
					(async () => {
						try {
							await selectEffort(directory, {
								provider: current.provider,
								model: current.model,
								reasoningEffort: nextId
							});
							uiState.lastEffortId = nextId;
							updateRemembered(current.provider, current.model, nextId);
							paintAllEffortRows();
							showShortcutToast(shortcutToastText(direction > 0 ? "up" : "down", effortLabel(nextId)));
						} catch (error) {
							console.warn("[effort-slider] effort shortcut write failed:", error);
						}
					})();
				};
			};
			const injectable = ctx;
			if (typeof injectable.inject === "function") {
				injectable.inject(["configForms"], (scope) => {
					const configForms = scope.get("configForms");
					if (typeof configForms?.get !== "function") return;
					const form = configForms.get(SETTINGS_NAMESPACE);
					settingsForm = form;
					scope.effect(() => () => {
						if (settingsForm === form) settingsForm = null;
					}, "ui-effort-slider: memory form");
				});
				injectable.inject(["shortcuts"], (scope) => {
					const shortcuts = scope.get("shortcuts");
					if (shortcuts === void 0 || typeof shortcuts.register !== "function") {
						console.warn("[effort-slider] shortcuts service unavailable — keyboard commands disabled");
						return;
					}
					shortcutsService = shortcuts;
					shortcutsUi.refresh();
					scope.effect(() => {
						const dispose = registerEffortShortcuts(shortcuts, {
							resolveOpen: resolveShortcutOpen,
							resolveStep: resolveShortcutStep,
							resolveStyleStep: resolveShortcutStyleStep
						}, isZhUi());
						return () => {
							dispose();
							if (shortcutsService === shortcuts) {
								shortcutsService = null;
								shortcutsUi.refresh();
							}
						};
					}, "ui-effort-slider: shortcuts");
				});
			}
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
				for (const stop of stopRuntimeWatches) stop();
				panelSizeObserver?.disconnect();
				clearEffortTones();
				uiState.lastEffortId = null;
				hidePanel();
				host.remove();
				if (toastTimer !== null) {
					window.clearTimeout(toastTimer);
					toastTimer = null;
				}
				toastRoot?.unmount();
				toastRoot = null;
				toastHost?.remove();
				toastHost = null;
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