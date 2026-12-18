/* 옵스미디어 홈 — built from the design canvas by build.py; edit the source, not this file */
(function(){
var __h = preact.h, __draw = preact.render;
function __t(v){ return v == null || v === false || v === true ? '' : v; }
function __render(__v, __h, __t){ with(__v){ return [__h("div", {"class": "bench", "style": "position: relative; min-height: 100vh; color: var(--ink); font-family: 'Noto Sans KR', sans-serif; word-break: keep-all; -webkit-font-smoothing: antialiased; overflow-x: clip"}, __h("div", {"class": "reel", "aria-hidden": "true", "ref": (reelRef), "style": "position: fixed; left: 40px; top: 96px; bottom: 24px; width: 1px; z-index: 5; border-left: 1px dashed rgba(var(--ink-rgb),0.4)"}, __h("div", {"data-reel-holes": "1", "style": "position: absolute; left: 0; width: 0; top: 0; bottom: 0"}), __h("div", {"style": "position: absolute; left: -18px; top: 50%; width: 36px; height: 36px; margin-top: -18px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--ink); border-radius: 50%; background: var(--paper)"}, __h("span", {"data-reel-n": "1", "style": "font-size: 12px; line-height: 1; font-weight: 700; font-variant-numeric: tabular-nums"}, "01"))), __h("header", {"style": "position: sticky; top: 0; z-index: 20; background-color: rgba(var(--paper-rgb),var(--bar)); border-bottom: 1px solid rgba(var(--ink-rgb),0.55)"}, __h("div", {"style": "max-width: 1200px; margin: 0 auto; padding: 0 clamp(16px, 3vw, 40px); min-height: 72px; display: flex; align-items: center; justify-content: space-between; gap: 16px"}, __h("a", {"href": "#top", "aria-label": "OpsMedia home", "style": "display: flex; align-items: center; gap: 12px; min-height: 44px"}, __h("img", {"src": "/assets/ops-logo-navy-s.png", "alt": "ops", "style": "width: 64px; height: 33px; display: block; filter: var(--logo)"}), __h("span", {"style": "font-size: 17px; font-weight: 700"}, "OpsMedia")), __h("nav", {"class": "nav", "aria-label": "Main menu", "style": "display: flex; gap: 8px; font-size: 15px; font-weight: 500"}, __h("a", {"href": "#work", "style": "padding: 12px 14px"}, "What we do"), __h("a", {"href": "#copy", "style": "padding: 12px 14px"}, "Copy"), __h("a", {"href": "#process", "style": "padding: 12px 14px"}, "How it works")), __h("div", {"style": "display: flex; align-items: center; gap: clamp(4px, 1.5vw, 12px)"}, __h("div", {"class": "lang", "role": "group", "aria-label": (langAria), "style": "display: flex; align-items: center; font-size: 13px; letter-spacing: 0.02em; color: rgba(var(--ink-rgb),0.55)"}, __h("a", {"href": "/", "lang": "ko", "hreflang": "ko", "data-lang": "ko", "onClick": (pickLang), "aria-current": (koCur), "style": (koStyle)}, "KO"), __h("span", {"aria-hidden": "true"}, "/"), __h("a", {"href": "/en/", "lang": "en", "hreflang": "en", "data-lang": "en", "onClick": (pickLang), "aria-current": (enCur), "style": (enStyle)}, "EN")), __h("a", {"class": "cta", "href": "#contact", "style": "display: inline-flex; align-items: center; min-height: 44px; padding: 0 22px; border-radius: 999px; background: var(--ink); color: var(--paper); font-size: 14px; font-weight: 700; white-space: nowrap"}, "Write one line")))), __h("main", {"id": "top", "style": "position: relative; max-width: 1200px; margin: 0 auto; padding: clamp(28px, 4vw, 48px) clamp(16px, 3vw, 40px) 80px; display: flex; flex-direction: column; gap: clamp(64px, 9vw, 120px)"}, __h("section", {"style": "position: relative"}, __h("div", {"class": "sheet open"}, __h("div", {"style": "padding: clamp(24px, 5vw, 72px) 4px clamp(8px, 2vw, 24px); display: flex; flex-wrap: wrap; align-items: center; gap: 40px 72px"}, __h("div", {"style": "flex: 1.5 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 20px"}, __h("h1", {"style": "margin: 0; font-size: clamp(38px, 5.6vw, 72px); line-height: 1.2; font-weight: 700; letter-spacing: -0.02em"}, "Crafted with care.", __h("br", {}), "Handed off with ease."), __h("p", {"class": "serif", "style": "margin: 0; align-self: flex-start; display: flex; align-items: center; gap: 10px; font-size: clamp(18px, 1.9vw, 22px); line-height: 1.3"}, __h("svg", {"aria-hidden": "true", "width": "30", "height": "20", "viewBox": "0 0 44 30"}, __h("path", {"d": "M4 3 C 5 16, 14 22, 36 21 M27 13 L37 21 L26 27", "fill": "none", "stroke": "var(--ink)", "stroke-width": "2.4", "stroke-linecap": "round", "stroke-linejoin": "round"})), "Send us one line."), __h("p", {"style": "margin: 0; font-size: clamp(17px, 1.6vw, 20px); line-height: 1.6; font-weight: 500"}, "We make education and product videos in Seoul — AI generation and live-action, checked cut by cut."), __h("div", {"style": "display: flex; flex-wrap: wrap; gap: 12px; padding-top: 8px"}, __h("a", {"class": "cta", "href": "#contact", "style": "display: inline-flex; align-items: center; min-height: 52px; padding: 0 28px; border-radius: 999px; background: var(--ink); color: var(--paper); font-size: 16px; font-weight: 700"}, "Write one line"), __h("a", {"href": "#process", "style": "display: inline-flex; align-items: center; min-height: 52px; padding: 0 28px; border-radius: 999px; border: 1.5px solid var(--ink); font-size: 16px; font-weight: 700"}, "How it works")), __h("p", {"style": "margin: 0; font-size: 16px; font-weight: 500; line-height: 1.55"}, __h("span", {"style": "display: inline-block; margin-right: 1.1em"}, "200+ videos a year"), __h("span", {"style": "display: inline-block"}, "We'll reply with a first plan and quote in 1–3 business days."))), __h("figure", {"style": "flex: 1 1 280px; min-width: 0; margin: 0; display: flex; flex-direction: column; align-items: center; gap: 22px"}, __h("div", {"class": "film-v", "style": "width: 100%; max-width: 400px; display: flex; flex-direction: column; gap: 10px"}, __h("div", {"class": "frame", "aria-hidden": "true", "style": "height: 34px; border-top: 0"}), __h("div", {"class": "frame", "style": "overflow: hidden"}, __h("video", {"ref": (heroRef), "src": "/assets/cat-white.mp4", "poster": "/assets/cat-white-poster.jpg", "loop": (true), "muted": (true), "autoplay": (true), "playsinline": (true), "aria-label": "A film frame of a hand-drawn cat grooming, then walking off", "style": "width: 100%; aspect-ratio: 1 / 1; object-fit: cover; display: block; mix-blend-mode: var(--blend); filter: var(--pic)"})), __h("div", {"class": "frame", "aria-hidden": "true", "style": "height: 34px; border-bottom: 0"})), __h("figcaption", {"class": "serif", "style": "font-size: 16px; line-height: 1.4; color: rgba(var(--ink-rgb),0.72)"}, "Even mid-daydream, the planning keeps rolling."))))), __h("section", {"data-s": "work", "style": "position: relative; display: flex; flex-direction: column; gap: 20px"}, __h("span", {"id": "work", "aria-hidden": "true", "style": "position: absolute; top: -92px"}), __h("h2", {"style": "margin: 0; padding: 0 4px; font-size: clamp(28px, 3.4vw, 40px); font-weight: 900; letter-spacing: -0.02em"}, "What do you need made?"), __h("div", {"role": "tabpanel", "class": "sheet", "style": "padding: clamp(28px, 5vw, 56px) clamp(24px, 5vw, 64px); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px 40px"}, __h("div", {"style": "flex: 1 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 20px"}, __h("h3", {"style": "margin: 0; font-size: clamp(26px, 3.4vw, 40px); line-height: 1.3; font-weight: 900; letter-spacing: -0.02em"}, __t(folderLead)), __h("ul", {"style": "margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; font-size: 17px"}, ((folderItems) || []).map(function(it){ return [__h("li", {"style": "padding: 12px 0; border-bottom: 1px solid rgba(var(--ink-rgb),0.2)"}, __t(it))]; })), __h("p", {"style": "margin: 0; font-size: 16px; line-height: 1.7"}, "To protect our clients, we share past work in our company profile, not on this site. ", __h("button", {"type": "button", "onClick": (askIntro), "style": "padding: 0; border: 0; background: transparent; font: inherit; font-weight: 700; color: inherit; text-decoration: underline; text-underline-offset: 3px; cursor: pointer"}, "Get the company profile"))), __h("div", {"style": "flex: none; display: flex; flex-direction: column; align-items: flex-start; gap: 18px"}, __h("div", {"aria-hidden": "true", "style": "position: relative; width: clamp(132px, 14vw, 176px); aspect-ratio: 688 / 760; mix-blend-mode: var(--blend); filter: var(--pic)"}, __h("img", {"src": "/assets/gpt7-sit.webp", "alt": "", "style": (plainStyle)}), __h("img", {"src": "/assets/gpt7-judge.webp", "alt": "", "style": (robeStyle)})), __h("button", {"class": "cta", "type": "button", "onClick": (sendFolder), "style": "min-height: 52px; padding: 0 26px; border: 0; border-radius: 999px; background: var(--ink); color: var(--paper); font-size: 16px; font-weight: 700; cursor: pointer"}, "Write a brief for this")))), __h("section", {"data-s": "copy", "class": "sheet open", "style": "position: relative"}, __h("span", {"id": "copy", "aria-hidden": "true", "style": "position: absolute; top: -92px"}), __h("div", {"style": "padding: 0 4px; display: flex; flex-direction: column; gap: 26px"}, __h("div", {"style": "display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding-bottom: 10px"}, __h("h2", {"style": "margin: 0; font-size: clamp(28px, 3.4vw, 40px); font-weight: 900; letter-spacing: -0.02em"}, "The copy is the plan."), __h("div", {"style": "display: flex; align-items: center; gap: 8px; padding: 6px 18px 6px 10px; border: 1.5px solid #ff5b29; border-radius: 999px; transform: rotate(3deg)"}, __h("img", {"src": "/assets/gpt7-sit.webp", "alt": "", "aria-hidden": "true", "style": "width: 40px; height: 44px; mix-blend-mode: var(--blend); filter: var(--pic)"}), __h("span", {"class": "serif", "style": "color: #ff5b29; font-size: 16px; line-height: 1; font-weight: 700"}, "Checked by: the cat"))), __h("div", {"style": "display: flex; flex-wrap: wrap; align-items: flex-start; gap: 6px 32px; padding-top: 26px; border-top: 1px solid rgba(var(--ink-rgb),0.3)"}, __h("span", {"class": "serif", "style": "flex: 0 0 200px; padding-top: 0.5em; color: rgba(var(--ink-rgb),0.72); font-size: 18px; line-height: 1.4"}, "#simple to order"), __h("p", {"class": "serif", "style": "flex: 1 1 300px; margin: 0; font-size: clamp(20px, 2.3vw, 28px); line-height: 1.7; font-weight: 700; letter-spacing: -0.01em"}, "So we cut it down to one line.", __h("br", {}), "What you want to make — just that.", __h("br", {}), "Answer it, and a plan comes back.")), __h("div", {"style": "display: flex; flex-wrap: wrap; align-items: flex-start; gap: 6px 32px; padding-top: 26px; border-top: 1px solid rgba(var(--ink-rgb),0.3)"}, __h("span", {"class": "serif", "style": "flex: 0 0 200px; padding-top: 0.5em; color: rgba(var(--ink-rgb),0.72); font-size: 18px; line-height: 1.4"}, "#hard to make"), __h("p", {"class": "serif", "style": "flex: 1 1 300px; margin: 0; font-size: clamp(20px, 2.3vw, 28px); line-height: 1.7; font-weight: 700; letter-spacing: -0.01em"}, "We cut your effort, not ours.", __h("br", {}), "We write one line of copy first,", __h("br", {}), "then cut every shot to fit it.")))), __h("section", {"data-s": "process", "style": "position: relative; display: flex; flex-direction: column; gap: clamp(24px, 4vw, 40px)"}, __h("span", {"id": "process", "aria-hidden": "true", "style": "position: absolute; top: -92px"}), __h("div", {"style": "display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; padding: 0 4px"}, __h("h2", {"style": "margin: 0; flex: 1 1 0; min-width: 0; font-size: clamp(24px, 3.4vw, 40px); line-height: 1.3; font-weight: 900; letter-spacing: -0.02em"}, "Send us one line.", __h("br", {}), "We'll handle the rest.")), __h("div", {"style": "display: flex; flex-wrap: wrap; align-items: flex-start; gap: clamp(28px, 3vw, 40px)"}, __h("div", {"class": "sheet memo", "style": "flex: 1 1 240px; padding: 28px; display: flex; flex-direction: column; gap: 16px"}, __h("h3", {"style": "margin: 0; font-size: 22px; font-weight: 900"}, "Your part"), __h("div", {"style": "display: flex; flex-direction: column; gap: 6px; font-size: 18px; line-height: 1.5; font-weight: 500"}, ((todo) || []).map(function(td){ return [__h("button", {"type": "button", "class": "tap", "role": "checkbox", "aria-checked": (td.on), "onClick": (td.pick), "style": "display: flex; align-items: flex-start; gap: 12px; min-height: 44px; padding: 6px 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left"}, __h("span", {"aria-hidden": "true", "style": "position: relative; flex: none; width: 22px; height: 22px; margin-top: 3px; border: 1px solid var(--ink); border-radius: 1px; background: rgba(0,0,0,0)"}, __h("svg", {"width": "26", "height": "24", "viewBox": "0 0 24 22", "style": (td.mark)}, __h("path", {"d": "M3 12 C 6 14, 8 17, 10 19 C 13 12, 17 6, 22 3", "fill": "none", "stroke": "var(--ink)", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round"}))), __h("span", {}, __t(td.t)))]; })), __h("p", {"class": "serif", "style": (doneStyle)}, "That's it!"), __h("a", {"class": "cta", "href": "#contact", "style": "align-self: flex-start; display: inline-flex; align-items: center; min-height: 48px; padding: 0 22px; border-radius: 999px; background: var(--ink); color: var(--paper); font-size: 16px; font-weight: 700"}, "Go write your line")), __h("div", {"class": "sheet", "style": "flex: 3 1 480px; min-width: 0; padding: clamp(20px, 3vw, 32px); display: flex; flex-direction: column; gap: 18px"}, __h("div", {"style": "display: flex; flex-direction: column; gap: 4px"}, __h("h3", {"style": "margin: 0; font-size: 22px; font-weight: 900"}, "Make a film on 16mm"), __h("p", {"style": "margin: 0; font-size: 16px; line-height: 1.5"}, "Five steps, five boxes on your plan.")), __h("ol", {"class": "film-h strip", "ref": (stripRef), "style": "margin: 0; list-style: none; display: grid; grid-template-columns: repeat(5, minmax(84px, 1fr)); gap: 6px"}, ((steps) || []).map(function(sp){ return [__h("li", {"class": "frame", "style": "min-width: 0; padding: 0; display: flex"}, __h("button", {"type": "button", "class": "fbtn", "onClick": (sp.go), "disabled": (sp.off), "aria-label": (sp.aria)}, __h("span", {"aria-hidden": "true", "style": (sp.imgStyle)}), __h("span", {"style": (sp.labelStyle)}, __t(sp.plan)), __h("span", {"style": (sp.planStyle)}, __t(sp.name))))]; })), __h("div", {"style": "display: flex; align-items: baseline; justify-content: space-between; gap: 12px"}, __h("p", {"aria-live": "polite", "style": "margin: 0; font-size: 18px; line-height: 1.5; font-weight: 700"}, __t(mkHint)), __h("span", {"aria-hidden": "true", "style": "flex: none; font-size: 15px; font-weight: 700; color: rgba(var(--ink-rgb),0.72); font-variant-numeric: tabular-nums"}, __t(mkCount))), __h("div", {"style": "position: relative; min-height: 150px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 14px 28px"}, ((stageCatOn) ? [__h("div", {"aria-hidden": "true", "style": (stageCat)})] : null), __h("div", {"style": "flex: 1 1 300px; min-width: 0; display: flex; align-items: center; justify-content: center"}, ((st0) ? [__h("div", {"style": "width: 100%; max-width: 460px; display: flex; flex-direction: column; gap: 18px"}, __h("div", {"class": "tap", "onClick": (mkAct), "style": "width: 100%; display: flex; align-items: center; gap: 0"}, __h("svg", {"aria-hidden": "true", "width": "84", "height": "84", "viewBox": "0 0 60 60", "style": (s0reel)}, __h("circle", {"cx": "30", "cy": "30", "r": "29", "fill": "var(--sheet)"}), __h("circle", {"cx": "30", "cy": "30", "r": "29", "fill": "none", "stroke": "var(--ink)", "stroke-width": "1.5"}), __h("circle", {"cx": "30", "cy": "14", "r": "7.5", "fill": "none", "stroke": "var(--ink)", "stroke-width": "1.5"}), __h("circle", {"cx": "43.9", "cy": "38", "r": "7.5", "fill": "none", "stroke": "var(--ink)", "stroke-width": "1.5"}), __h("circle", {"cx": "16.1", "cy": "38", "r": "7.5", "fill": "none", "stroke": "var(--ink)", "stroke-width": "1.5"}), __h("circle", {"cx": "30", "cy": "30", "r": "3", "fill": "var(--ink)"})), __h("div", {"style": "position: relative; flex: 1 1 auto; height: 46px; margin: 0 -6px"}, __h("div", {"class": "f16", "style": (s0film)})), __h("div", {"aria-hidden": "true", "style": "position: relative; flex: none; width: 92px; height: 76px; border: 1.5px solid var(--ink); border-radius: 8px; background: var(--sheet)"}, __h("span", {"style": "position: absolute; right: -15px; top: 21px; width: 14px; height: 32px; border: 1.5px solid var(--ink); border-left: 0; border-radius: 0 4px 4px 0; background: var(--sheet)"}), __h("span", {"style": "position: absolute; left: 14px; top: 12px; width: 48px; height: 48px; border-radius: 50%; border: 1.5px solid var(--ink)"}))), __h("label", {"style": "display: flex; flex-direction: column; gap: 8px; font-size: 15px; font-weight: 700"}, "The video you want, in one line (optional)", __h("input", {"type": "text", "value": (line), "onInput": (onLine), "onKeyDown": (lineKey), "placeholder": (phLine), "maxLength": "80", "style": "height: 46px; padding: 0 2px; border: 0; border-bottom: 1.5px solid rgba(var(--ink-rgb),0.6); border-radius: 0; background: transparent; font: inherit; font-size: 17px; font-weight: 400; color: inherit"})))] : null), ((st1) ? [__h("div", {"class": "tap", "onClick": (mkAct), "style": "position: relative; width: 100%; max-width: 440px; height: 46px"}, __h("div", {"class": "f16", "style": (s1a)}), __h("div", {"class": "f16", "style": (s1b)}), __h("span", {"aria-hidden": "true", "style": (s1tape)}))] : null), ((st2) ? [__h("div", {"style": "display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 14px 24px"}, __h("div", {"class": "tap", "onClick": (mkAct), "style": "position: relative; width: 190px; aspect-ratio: 4 / 3; overflow: hidden; border: 1.5px solid var(--ink); border-radius: 8px; background: var(--sheet)"}, __h("video", {"ref": (shootRef), "src": "/assets/cat-white.mp4", "poster": "/assets/cat-white-poster.jpg", "loop": (true), "muted": (true), "playsinline": (true), "aria-hidden": "true", "style": "width: 100%; height: 100%; object-fit: cover; display: block; mix-blend-mode: var(--blend); filter: var(--pic)"}), __h("span", {"aria-hidden": "true", "style": (recStyle)}, "REC")), __h("div", {"style": "display: flex; flex-direction: column; gap: 8px; min-width: 0; max-width: 240px"}, __h("span", {"style": "font-size: 26px; line-height: 1; font-weight: 700; font-variant-numeric: tabular-nums; min-width: 4.2em"}, __t(shotText)), ((hasLine) ? [__h("span", {"style": "padding: 6px 10px; border: 1px solid var(--ink); border-radius: 2px; font-size: 15px; line-height: 1.4; font-weight: 700; overflow-wrap: anywhere"}, __t(line))] : null)))] : null), ((st3) ? [__h("div", {"style": "width: 100%; max-width: 440px; display: flex; flex-direction: column; align-items: center; gap: 10px"}, __h("div", {"style": "display: flex; align-items: center; justify-content: center; gap: 0; width: 100%"}, __h("div", {"class": "f16", "aria-hidden": "true", "style": "flex: 1 1 120px; max-width: 170px; margin-right: -4px"}), __h("div", {"style": "position: relative; flex: none; width: 150px; height: 112px; overflow: hidden; border: 1.5px solid var(--ink); border-radius: 12px; background: var(--sheet)"}, __h("img", {"src": "/assets/gpt7-walk.webp", "alt": "", "aria-hidden": "true", "style": (teleImg)}), __h("span", {"aria-hidden": "true", "style": (teleLine)}))), __h("input", {"class": "dial", "type": "range", "min": "0", "max": "100", "step": "1", "value": (tele), "onInput": (onTele), "aria-label": "Telecine dial", "style": "max-width: 360px"}))] : null), ((st4) ? [__h("div", {"ref": (cutRef), "style": "position: relative; width: 100%; max-width: 440px; height: 70px; padding: 0; touch-action: none; cursor: crosshair"}, __h("div", {"class": "f16", "style": (s4a)}), __h("div", {"class": "f16", "style": (s4b)}), __h("span", {"aria-hidden": "true", "style": (s4mark)}), __h("span", {"class": "serif", "aria-hidden": "true", "style": (s4txt)}, "Cut!"))] : null), ((st5) ? [__h("div", {"style": "position: relative; width: 100%; max-width: 480px; padding: 20px 22px 22px; border: 1px solid var(--ink); border-radius: 2px; background: var(--sheet); display: flex; flex-direction: column; gap: 14px"}, __h("div", {"style": "display: flex; align-items: center; justify-content: space-between; gap: 12px"}, __h("strong", {"class": "serif", "style": "font-size: 19px; font-weight: 700"}, "First plan preview"), __h("span", {"style": "flex: none; display: inline-flex; padding: 4px 10px; border: 1px solid var(--ink); border-radius: 2px; font-size: 13px; font-weight: 700; letter-spacing: 0.04em"}, "Film complete")), __h("dl", {"style": "margin: 0; display: flex; flex-direction: column; font-size: 16px; line-height: 1.5"}, __h("div", {"style": "display: flex; gap: 14px; padding: 10px 0; border-top: 1px solid rgba(var(--ink-rgb),0.25)"}, __h("dt", {"style": "flex: 0 0 5.4em; font-weight: 900"}, "Goal"), __h("dd", {"style": (planLineStyle)}, __t(planLine))), __h("div", {"style": "display: flex; gap: 14px; padding: 10px 0; border-top: 1px solid rgba(var(--ink-rgb),0.25); border-bottom: 1px solid rgba(var(--ink-rgb),0.25)"}, __h("dt", {"style": "flex: 0 0 5.4em; font-weight: 900; line-height: 1.5"}, "Audience", __h("br", {}), "Message", __h("br", {}), "Tone", __h("br", {}), "Deadline"), __h("dd", {"style": "margin: 0; min-width: 0; align-self: center"}, "We fill in these four and send them within 1–3 business days."))), __h("button", {"type": "button", "class": "cta", "onClick": (planGo), "style": "align-self: flex-start; min-height: 52px; padding: 0 28px; border: 0; border-radius: 999px; background: var(--ink); color: var(--paper); font: inherit; font-size: 16px; font-weight: 700; cursor: pointer"}, __t(planBtn)))] : null))), __h("div", {"style": "display: flex; flex-wrap: wrap; align-items: center; gap: 12px"}, ((mkShowBtn) ? [__h("button", {"type": "button", "class": "cta", "onClick": (mkAct), "style": "min-height: 52px; padding: 0 28px; border: 0; border-radius: 999px; background: var(--ink); color: var(--paper); font: inherit; font-size: 16px; font-weight: 700; cursor: pointer"}, __t(mkBtn))] : null), ((mkShowReset) ? [__h("button", {"type": "button", "class": "tap", "onClick": (mkReset), "style": "min-height: 48px; padding: 0 18px; border: 1.5px solid var(--ink); border-radius: 999px; background: transparent; font: inherit; font-size: 15px; font-weight: 700; color: inherit"}, "Start over")] : null))))), __h("section", {"data-s": "faq", "class": "sheet open", "style": "position: relative"}, __h("span", {"id": "faq", "aria-hidden": "true", "style": "position: absolute; top: -92px"}), __h("div", {"style": "padding: 0 4px; display: flex; flex-direction: column; gap: 22px"}, __h("h2", {"style": "margin: 0; font-size: clamp(24px, 3vw, 34px); font-weight: 900; letter-spacing: -0.02em"}, "FAQ"), __h("dl", {"style": "margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr)); gap: 0 48px; border-top: 1px solid rgba(var(--ink-rgb),0.3)"}, ((faq) || []).map(function(f){ return [__h("div", {"style": "padding: 18px 0; border-bottom: 1px solid rgba(var(--ink-rgb),0.14)"}, __h("dt", {"style": "font-size: 18px; font-weight: 700; line-height: 1.5"}, __t(f.q)), __h("dd", {"style": "margin: 6px 0 0; font-size: 16px; line-height: 1.7"}, __t(f.a)))]; })))), __h("section", {"data-s": "contact", "style": "position: relative"}, __h("span", {"id": "contact", "aria-hidden": "true", "style": "position: absolute; top: -92px"}), __h("div", {"class": "sheet", "style": "position: relative;"}, __h("div", {"style": "padding: clamp(32px, 6vw, 72px) clamp(24px, 6vw, 80px) clamp(24px, 4vw, 40px); display: flex; flex-wrap: wrap; gap: 28px 56px"}, __h("div", {"style": "flex: 1 1 240px; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; gap: 20px"}, __h("div", {"style": "display: flex; flex-direction: column; gap: 14px"}, __h("h2", {"style": "margin: 0; font-size: clamp(28px, 3.4vw, 40px); line-height: 1.3; font-weight: 900; letter-spacing: -0.02em"}, "Video", __h("br", {}), "brief")), __h("div", {"class": "m-hide", "aria-hidden": "true", "style": (formCat)})), ((showForm) ? [__h("div", {"style": "flex: 1.6 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 30px"}, ((hasTrack) ? [__h("p", {"style": "margin: 0 0 -14px; font-size: 17px; line-height: 1.5; font-weight: 900"}, __t(trackNote))] : null), __h("label", {"style": "display: flex; flex-direction: column; gap: 6px; font-size: 16px; font-weight: 700"}, __h("span", {}, "What should this video achieve?", __h("span", {"aria-hidden": "true", "style": (reqMark)}, " *")), __h("textarea", {"rows": "3", "value": (purpose), "onInput": (onPurpose), "placeholder": (ph1), "style": "padding: 0 2px; border: 0; background-color: transparent; background-image: linear-gradient(to bottom, transparent 39px, rgba(var(--ink-rgb),0.45) 39px); background-size: 100% 40px; font-size: 17px; line-height: 40px; resize: none"})), __h("div", {"style": "display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px"}, __h("label", {"style": "display: flex; flex-direction: column; gap: 2px; font-size: 16px; font-weight: 700"}, __h("span", {}, "Your email", __h("span", {"aria-hidden": "true", "style": "color: #ff5b29"}, " *")), __h("input", {"type": "email", "autoComplete": "email", "value": (email), "onInput": (onEmail), "onKeyDown": (onEnter), "style": "height: 46px; padding: 0 2px; border: 0; border-bottom: 1.5px solid rgba(var(--ink-rgb),0.6); background: transparent; font-size: 17px"})), __h("label", {"style": "display: flex; flex-direction: column; gap: 2px; font-size: 16px; font-weight: 700"}, "Name · company (optional)", __h("input", {"type": "text", "autoComplete": "organization", "value": (who), "onInput": (onWho), "style": "height: 46px; padding: 0 2px; border: 0; border-bottom: 1.5px solid rgba(var(--ink-rgb),0.6); background: transparent; font-size: 17px"}))), __h("button", {"type": "button", "role": "checkbox", "aria-checked": (intro), "onClick": (toggleIntro), "style": "align-self: flex-start; display: inline-flex; align-items: center; gap: 10px; min-height: 46px; padding: 0; border: 0; background: transparent; font: inherit; font-size: 17px; font-weight: 500; color: inherit; text-align: left; cursor: pointer"}, __h("span", {"aria-hidden": "true", "style": "position: relative; flex: none; width: 22px; height: 22px; border: 1px solid var(--ink); background: rgba(0,0,0,0)"}, __h("svg", {"width": "30", "height": "28", "viewBox": "0 0 30 28", "style": (introMark)}, __h("path", {"d": "M4 14 L12 22 L27 3", "fill": "none", "stroke": "var(--ink)", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round"}))), "Also send the company profile (past work)"), __h("button", {"type": "button", "class": "tap", "onClick": (toggleMore), "aria-expanded": (more), "style": "align-self: flex-start; min-height: 48px; padding: 0 18px; border: 1.5px solid var(--ink); border-radius: 999px; background: transparent; font: inherit; font-size: 15px; font-weight: 700; color: inherit"}, __t(moreLabel)), ((more) ? [__h("div", {"style": "display: flex; flex-direction: column; gap: 30px"}, __h("div", {"style": "display: flex; flex-wrap: wrap; align-items: center; gap: 8px 20px"}, __h("ol", {"class": "film-h", "aria-hidden": "true", "style": "flex: 1 1 280px; max-width: 420px; margin: 0; list-style: none; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px"}, ((dev) || []).map(function(d){ return [__h("li", {"style": (d.frameStyle)}, __h("svg", {"width": "22", "height": "20", "viewBox": "0 0 24 22", "style": (d.markStyle)}, __h("path", {"d": "M3 12 C 6 14, 8 17, 10 19 C 13 12, 17 6, 22 3", "fill": "none", "stroke": "var(--ink)", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round"})), __h("span", {"style": "font-size: 15px; font-weight: 700; white-space: nowrap"}, __t(d.label)))]; })), __h("p", {"aria-live": "polite", "style": "margin: 0; font-size: 16px; line-height: 1.5; font-weight: 700"}, __t(devNote))), __h("label", {"style": "display: flex; flex-direction: column; gap: 2px; font-size: 16px; font-weight: 700"}, __h("span", {}, __h("span", {"aria-hidden": "true", "style": "font-weight: 900"}, "2. "), "Who will watch it?"), __h("input", {"type": "text", "value": (audience), "onInput": (on_audience), "placeholder": (phAud), "style": "height: 46px; padding: 0 2px; border: 0; border-bottom: 1.5px solid rgba(var(--ink-rgb),0.6); background: transparent; font-size: 17px"})), __h("label", {"style": "display: flex; flex-direction: column; gap: 2px; font-size: 16px; font-weight: 700"}, __h("span", {}, __h("span", {"aria-hidden": "true", "style": "font-weight: 900"}, "3. "), "What must it say?"), __h("input", {"type": "text", "value": (must), "onInput": (on_must), "placeholder": (phMust), "style": "height: 46px; padding: 0 2px; border: 0; border-bottom: 1.5px solid rgba(var(--ink-rgb),0.6); background: transparent; font-size: 17px"})), __h("label", {"style": "display: flex; flex-direction: column; gap: 2px; font-size: 16px; font-weight: 700"}, __h("span", {}, __h("span", {"aria-hidden": "true", "style": "font-weight: 900"}, "4. "), "What tone should it keep?"), __h("input", {"type": "text", "value": (tone), "onInput": (on_tone), "placeholder": "e.g. Calm and trustworthy", "style": "height: 46px; padding: 0 2px; border: 0; border-bottom: 1.5px solid rgba(var(--ink-rgb),0.6); background: transparent; font-size: 17px"})), __h("label", {"style": "display: flex; flex-direction: column; gap: 2px; font-size: 16px; font-weight: 700"}, __h("span", {}, __h("span", {"aria-hidden": "true", "style": "font-weight: 900"}, "5. "), "When do you need it?"), __h("input", {"type": "text", "value": (due), "onInput": (on_due), "placeholder": (phDue), "style": "height: 46px; padding: 0 2px; border: 0; border-bottom: 1.5px solid rgba(var(--ink-rgb),0.6); background: transparent; font-size: 17px"})))] : null))] : null)), __h("div", {"aria-hidden": "true", "style": "position: relative; height: 0; border-top: 1px dashed rgba(var(--ink-rgb),0.55)"}), __h("div", {"style": "padding: clamp(20px, 3vw, 32px) clamp(24px, 6vw, 80px) clamp(28px, 4vw, 44px)"}, ((showForm) ? [__h("div", {"style": "display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 32px"}, __h("div", {"style": "flex: 1 1 260px; display: flex; flex-direction: column; gap: 8px; font-size: 15px"}, ((hasError) ? [__h("p", {"role": "alert", "style": "margin: 0; color: var(--err); font-size: 16px; font-weight: 700"}, __t(error))] : null), __h("span", {}, __t(stubNote)), __h("span", {}, "Prefer email? ", __h("a", {"href": "mailto:info@opsmedia.co.kr", "style": "font-weight: 700; text-decoration: underline"}, "info@opsmedia.co.kr"))), __h("div", {"ref": (loadRef), "style": "position: relative; flex: 1 1 280px; min-width: 240px; max-width: 420px; height: 68px; border-radius: 2px; overflow: hidden; user-select: none; -webkit-user-select: none; touch-action: pan-y; background: repeating-linear-gradient(90deg, var(--paper) 0 8px, rgba(0,0,0,0) 8px 30px) 12px 7px / calc(100% - 24px) 4px no-repeat, var(--ink)"}, __h("div", {"data-load-fill": "1", "aria-hidden": "true", "style": "position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: rgba(var(--paper-rgb),0.18)"}), __h("span", {"data-load-text": "1", "aria-hidden": "true", "style": "position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: 8px 12px 0 68px; color: var(--paper); font-size: 16px; font-weight: 700; pointer-events: none"}, "Send brief"), __h("button", {"type": "button", "data-load-knob": "1", "aria-label": "Send brief", "style": "position: absolute; left: 4px; top: 4px; width: 60px; height: 60px; padding: 0; border: 0; border-radius: 50%; background: transparent; cursor: grab; touch-action: none"}, __h("svg", {"data-load-reel": "1", "aria-hidden": "true", "width": "60", "height": "60", "viewBox": "0 0 60 60", "style": "display: block"}, __h("circle", {"cx": "30", "cy": "30", "r": "28", "fill": "var(--paper)"}), __h("circle", {"cx": "30", "cy": "30", "r": "28", "fill": "none", "stroke": "var(--ink)", "stroke-width": "1.5"}), __h("circle", {"cx": "30", "cy": "14", "r": "7.5", "fill": "none", "stroke": "var(--ink)", "stroke-width": "1.5"}), __h("circle", {"cx": "43.9", "cy": "38", "r": "7.5", "fill": "none", "stroke": "var(--ink)", "stroke-width": "1.5"}), __h("circle", {"cx": "16.1", "cy": "38", "r": "7.5", "fill": "none", "stroke": "var(--ink)", "stroke-width": "1.5"}), __h("circle", {"cx": "30", "cy": "30", "r": "4", "fill": "var(--ink)"})))))] : null), ((sent) ? [__h("div", {"role": "status", "style": "display: flex; flex-wrap: wrap; align-items: center; gap: 20px 32px"}, __h("span", {"style": "display: inline-flex; padding: 8px 16px; border: 1.5px solid var(--ink); border-radius: 2px; font-size: 20px; font-weight: 700; letter-spacing: 0.08em; transform: rotate(-4deg)"}, "Done"), __h("div", {"style": "flex: 1 1 260px; display: flex; flex-direction: column; gap: 6px"}, __h("p", {"style": "margin: 0; font-size: clamp(22px, 2.6vw, 28px); line-height: 1.35; font-weight: 900; letter-spacing: -0.02em"}, "Just hit send in your mail app."), __h("p", {"style": "margin: 0; font-size: 17px; line-height: 1.7"}, __t(sentLead), __h("strong", {}, __t(email)), __t(sentTail))), __h("div", {"style": "display: flex; flex-wrap: wrap; gap: 12px"}, __h("a", {"class": "cta", "href": (mailHref), "style": "display: inline-flex; align-items: center; min-height: 48px; padding: 0 22px; border-radius: 999px; background: var(--ink); color: var(--paper); font-size: 15px; font-weight: 700"}, "Open mail app again"), __h("button", {"type": "button", "onClick": (reset), "style": "min-height: 48px; padding: 0 22px; border: 1.5px solid var(--ink); border-radius: 999px; background: transparent; font-size: 15px; font-weight: 700; cursor: pointer"}, "New brief")))] : null))))), __h("footer", {"style": "position: relative; background: var(--memo); border-top: 1px solid rgba(var(--ink-rgb),0.55); color: var(--ink)"}, __h("div", {"style": "max-width: 1200px; margin: 0 auto; padding: 40px clamp(24px, 6vw, 80px); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px; font-size: 14px; line-height: 1.8"}, __h("div", {"style": "display: flex; flex-direction: column; gap: 16px"}, __h("img", {"src": "/assets/ops-logo-navy-s.png", "alt": "ops", "style": "width: 86px; height: 44px; display: block; filter: var(--logo)"}), __h("div", {}, "OpsMedia · CEO Jimin Kang", __h("br", {}), "Business Reg. No. 105-72-00355", __h("br", {}), "2F, 70-3 Samseong-dong, Gangnam-gu, Seoul", __h("br", {}), __h("a", {"href": "mailto:info@opsmedia.co.kr", "style": "font-weight: 700"}, "info@opsmedia.co.kr"))), __h("span", {}, "© 2026 OpsMedia"))))]; } }
var __inst = null, __queued = false, __root = null;
function __paint(){ __queued = false; __draw(__render(__inst.renderVals(), __h, __t), __root); }
function __schedule(){ if (!__queued) { __queued = true; Promise.resolve().then(__paint); } }
function DCLogic(props){ this.props = props || {}; this.state = {}; }
DCLogic.prototype.setState = function(patch){
  if (typeof patch === 'function') patch = patch(this.state);
  this.state = Object.assign({}, this.state, patch); __schedule();
};
var Component = (function(){
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { folder: 'Education', track: '', due: '', purpose: '', audience: '', tone: '', must: '', email: '', who: '', error: '', sent: false, canOpen: false, more: false, intro: false, line: '', mk: 0, mkAnim: false, shot: 0, tele: 0, heroK: 0, stampK: 0, c1: false, c2: false, countN: 200 };
  }
  renderVals() {
    const s = this.state;
    const LANG = 'en';
    const langLink = (on) => 'display: inline-flex; align-items: center; min-height: 44px; padding: 0 5px; text-decoration: none; ' + (on ? 'font-weight: 800; color: var(--ink)' : 'font-weight: 500; color: rgba(var(--ink-rgb),0.55)');
    const FAQ = [
      { q: 'What videos do you make?', a: 'Education videos (lectures, courses, in-house training) and product videos.' },
      { q: 'Is it all AI?', a: 'We combine AI generation with live-action shooting, and check every result by hand, cut by cut.' },
      { q: 'What do I need to get started?', a: 'Just one line about the video you want, and an email we can reply to.' },
      { q: 'When do I get a quote?', a: 'We send a first plan and quote within 1–3 business days. Every video is quoted individually.' },
      { q: 'Can I see past work?', a: 'To protect our clients, we don\'t post it here. We send it with our company profile instead.' },
    ];
    const FOLDERS = {
      'Education': { lead: 'Lectures · courses · in-house training', items: ['Planning and copy', 'AI generation + live-action', 'Short-form cuts from the main video'], href: '', more: '' },
    };
    const tab = (on) => 'min-height: 60px; padding: 0 12px; border: 1px solid rgba(var(--ink-rgb),0.55); border-radius: 1px; font: inherit; font-size: clamp(17px, 2vw, 20px); font-weight: 700; letter-spacing: -0.01em; transition: background-color .35s ease, color .35s ease; ' + (on ? 'background-color: var(--ink); color: var(--paper)' : 'background-color: rgba(0,0,0,0); color: var(--ink)');
    const folders = Object.keys(FOLDERS).map((name) => ({
      name, on: s.folder === name, tabStyle: tab(s.folder === name), pick: () => this.setState({ folder: name })
    }));
    const mark = (on) => 'position: absolute; left: -2px; top: -9px; pointer-events: none; opacity: ' + (on ? 1 : 0);
    const boxes = (key, labels) => labels.map((label) => ({
      label, on: s[key] === label, mark: mark(s[key] === label),
      pick: () => this.setState({ [key]: s[key] === label ? '' : label })
    }));
    const dev = [['Goal', s.purpose], ['Audience', s.audience], ['Message', s.must], ['Tone', s.tone], ['Deadline', s.due]].map(([label, v]) => {
      const on = !!String(v || '').trim();
      return {
        label, on,
        frameStyle: 'aspect-ratio: 1 / 1; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; border-radius: 1px; transition: border-color .5s ease, color .5s ease; ' + (on ? 'border: 1px solid var(--ink); color: var(--ink)' : 'border: 1px solid rgba(var(--ink-rgb),0.25); color: rgba(var(--ink-rgb),0.45)'),
        markStyle: 'transition: transform .35s ease .15s, opacity .35s ease .15s; ' + (on ? 'opacity: 1; transform: scale(1)' : 'opacity: 0; transform: scale(0.3)')
      };
    });
    const done = dev.filter((d) => d.on).length;
    const incl = ['Planning and copy', 'Outline and storyboard', 'Shoot · AI generation', 'Edit', 'Revisions'].map((t, k) => {
      const dl = (0.3 + k * 0.12).toFixed(2) + 's';
      return {
        t,
        rowStyle: 'display: flex; align-items: flex-start; gap: 10px; transition: opacity .4s ease ' + dl + '; opacity: ' + (s.canOpen ? 1 : 0.3),
        markStyle: 'flex: none; margin-top: 2px; transition: transform .3s ease ' + dl + ', opacity .3s ease ' + dl + '; ' + (s.canOpen ? 'opacity: 1; transform: scale(1)' : 'opacity: 0; transform: scale(0.2)')
      };
    });
    const mk = s.mk, an = s.mkAnim;
    const STEP = [
      ['Load', '/assets/gpt7-load.webp', 'Goal'],
      ['Splice', '/assets/gpt7-splice.webp', 'Audience'],
      ['Shoot', '/assets/gpt7-shoot.webp', 'Message'],
      ['Telecine', '/assets/gpt7-telecine.webp', 'Tone'],
      ['Edit', '/assets/gpt7-cut.webp', 'Deadline']
    ];
    const steps = STEP.map(([name, img, plan], k) => ({
      name, img, plan,
      off: !(k < mk), aria: plan + ' (' + name + ')' + (k < mk ? ' — redo' : ''),
      go: () => { if (k < this.state.mk && !this.state.mkAnim) { this.setState({ mk: k, mkAnim: false, shot: 0, tele: 0 }); showCut(k); } },
      planStyle: 'font-size: 12px; line-height: 1.2; font-weight: 500; white-space: nowrap; color: rgba(var(--ink-rgb),0.6)',
      imgStyle: 'width: 100%; aspect-ratio: 4 / 3; display: block; filter: var(--pic); mix-blend-mode: var(--blend2); background: url(' + img + ') center / contain no-repeat; transition: opacity .6s ease, transform .6s ease; ' + (k < mk ? 'opacity: 1; transform: none' : 'opacity: 0.3; transform: scale(0.94)'),
      labelStyle: 'font-size: clamp(13px, 3.3vw, 15px); font-weight: 700; letter-spacing: -0.03em; white-space: nowrap; padding-bottom: 2px; border-bottom: 2px solid ' + (k === mk ? '#ff5b29' : 'rgba(0,0,0,0)') + '; color: ' + (k <= mk ? 'var(--ink)' : 'rgba(var(--ink-rgb),0.72)')
    }));
    const pad = (n) => (n < 10 ? '0' : '') + n;
    const piece = 'position: absolute; top: 0; transition: all .55s cubic-bezier(.2,.8,.2,1); ';
    const later = (fn, ms) => setTimeout(fn, ms);
    const buzz = (ms) => { try { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(ms); } catch (err) {} };
    const showCut = (n) => later(() => { const el = this._strip; if (!el || el.scrollWidth <= el.clientWidth + 2) return; const li = el.children[Math.max(0, Math.min(4, n))]; if (!li) return; const left = li.offsetLeft - (el.clientWidth - li.offsetWidth) / 2; try { el.scrollTo({ left, behavior: 'smooth' }); } catch (err) { el.scrollLeft = left; } }, 80);
    const finish = (n) => { buzz(n === 5 ? [18, 40, 18] : 12); this.setState({ mk: n, mkAnim: false }); showCut(n); };
    const send = (doc) => {
      const st = this.state;
      if (!st.purpose.trim() && !st.intro) { this.setState({ error: 'Tell us in one line what the video should achieve.' }); return false; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(st.email.trim())) { this.setState({ error: 'Please check your email address.' }); return false; }
      const href = this.renderVals().mailHref;
      buzz(20);
      this.setState({ error: '', sent: true });
      doc.defaultView.setTimeout(() => { try { const a = doc.createElement('a'); a.href = href; a.style.display = 'none'; doc.body.appendChild(a); a.click(); a.remove(); } catch (err) {} }, 450);
      return true;
    };
    return {
      faq: FAQ,
      langAria: LANG === 'ko' ? '언어 선택' : 'Language', koCur: LANG === 'ko' ? 'page' : null, enCur: LANG === 'en' ? 'page' : null, koStyle: langLink(LANG === 'ko'), enStyle: langLink(LANG === 'en'),
      pickLang: (e) => { try { e.currentTarget.ownerDocument.defaultView.localStorage.setItem('ops-lang', e.currentTarget.getAttribute('data-lang')); } catch (_) {} },
      folders, folderLead: FOLDERS[s.folder].lead, folderItems: FOLDERS[s.folder].items, folderHref: FOLDERS[s.folder].href, folderMore: FOLDERS[s.folder].more,
      plainStyle: 'position: absolute; inset: 0; width: 100%; height: 100%; display: block; object-fit: contain; object-position: left bottom; transition: opacity 0.4s ease; opacity: ' + (s.folder === 'Legal' ? 0 : 1),
      robeStyle: 'position: absolute; inset: 0; width: 100%; height: 100%; display: block; object-fit: contain; object-position: left bottom; transition: opacity 0.4s ease; opacity: ' + (s.folder === 'Legal' ? 1 : 0),
      formCat: 'mix-blend-mode: var(--blend); filter: var(--pic); background: no-repeat center / contain; ' + (s.track === 'Legal'
        ? 'width: 154px; height: 170px; margin-top: 14px; background-image: url(/assets/gpt7-judge.webp)'
        : 'width: 154px; height: 170px; margin-top: 14px; background-image: url(/assets/gpt7-sit.webp)'),
      line: s.line, hasLine: !!s.line.trim(),
      onLine: (e) => {
        const v = e.target.value, st = this.state;
        if (v === st.line) return;
        this.setState(st.purpose === '' || st.purpose === st.line ? { line: v, purpose: v, error: '' } : { line: v });
      },
      phLine: (s.folder === 'Legal' || s.track === 'Legal') ? 'e.g. More consultation requests' : 'e.g. Onboarding in 10 minutes',
      stageCatOn: mk < 5,
      stageCat: 'flex: none; width: clamp(120px, 32vw, 168px); aspect-ratio: 1 / 1; mix-blend-mode: var(--blend); filter: var(--pic); background: url(' + STEP[Math.min(mk, 4)][1] + ') no-repeat center / contain; animation: ' + (mk % 2 ? 'catInB' : 'catInA') + ' .4s ease both',
      mkCount: mk < 5 ? (mk + 1) + ' / 5' : 'Tap a frame to replay',
      cutRef: (el) => {
        if (!el || el.__on) return;
        el.__on = true;
        let sx = 0, sy = 0, on = false;
        el.addEventListener('pointerdown', (e) => { on = true; sx = e.clientX; sy = e.clientY; try { el.setPointerCapture(e.pointerId); } catch (err) {} });
        el.addEventListener('pointermove', (e) => {
          if (!on) return;
          if (Math.hypot(e.clientX - sx, e.clientY - sy) < 36) return;
          on = false;
          if (this.state.mk === 4 && !this.state.mkAnim) this.renderVals().mkAct();
        });
        const off = () => { on = false; };
        el.addEventListener('pointerup', off); el.addEventListener('pointercancel', off);
      },
      lineKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.renderVals().mkAct(); } },
      ph1: (s.folder === 'Legal' || s.track === 'Legal') ? 'e.g. Get more consultation requests through video' : 'e.g. Turn new-hire training into a 10-minute video',
      phAud: (s.folder === 'Legal' || s.track === 'Legal') ? 'e.g. People weighing a legal decision' : 'e.g. This year\'s new hires',
      phMust: (s.folder === 'Legal' || s.track === 'Legal') ? 'e.g. A lawyer answers in person' : 'e.g. Three safety rules',
      phDue: (s.folder === 'Legal' || s.track === 'Legal') ? 'e.g. Before the channel launches next month' : 'e.g. Before March onboarding',
      planLine: s.line.trim() || 'Write one line on the brief.',
      planLineStyle: 'margin: 0; min-width: 0; overflow-wrap: anywhere; ' + (s.line.trim() ? 'font-weight: 700' : 'color: rgba(var(--ink-rgb),0.72)'),
      planBtn: s.line.trim() ? 'Write a brief with this line' : 'Write one line on the brief',
      planGo: (e) => {
        const v = this.state.line.trim();
        if (v) this.setState({ purpose: v, error: '', sent: false });
        const el = e && e.currentTarget && e.currentTarget.ownerDocument.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      intro: s.intro, introMark: mark(s.intro),
      reqMark: 'color: #ff5b29; transition: opacity .2s ease; opacity: ' + (s.intro ? 0 : 1),
      toggleIntro: () => this.setState({ intro: !s.intro, error: '' }),
      askIntro: (e) => {
        this.setState({ intro: true, sent: false, error: '' });
        const el = e && e.currentTarget && e.currentTarget.ownerDocument.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      stubNote: s.intro && !s.purpose.trim() ? 'For the company profile only, just leave your email.' : s.intro ? 'We\'ll send a first plan, quote and company profile within 1–3 business days.' : 'We\'ll send a first plan and quote within 1–3 business days.',
      sentLead: s.purpose.trim() ? (s.intro ? 'Within 1–3 business days, we\'ll send a first plan, quote and company profile to ' : 'Within 1–3 business days, we\'ll send a first plan and quote to ') : 'We\'ll send the company profile to ',
      sentTail: '.',
      sendFolder: (e) => {
        this.setState({ track: s.folder, sent: false });
        const el = e && e.currentTarget && e.currentTarget.ownerDocument.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      tracks: boxes('track', ['Education', 'Legal']),
      purpose: s.purpose, email: s.email, who: s.who,
      audience: s.audience, tone: s.tone, must: s.must, due: s.due,
      on_audience: (e) => this.setState({ audience: e.target.value }),
      on_tone: (e) => this.setState({ tone: e.target.value }),
      on_must: (e) => this.setState({ must: e.target.value }),
      on_due: (e) => this.setState({ due: e.target.value }),
      error: s.error, hasError: !!s.error, sent: s.sent, showForm: !s.sent,
      onPurpose: (e) => this.setState({ purpose: e.target.value, error: '' }),
      onEmail: (e) => this.setState({ email: e.target.value, error: '' }),
      onWho: (e) => this.setState({ who: e.target.value }),
      submit: (e) => {
        const st = this.state;
        const stop = (msg) => { if (e && e.preventDefault) e.preventDefault(); this.setState({ error: msg }); };
        if (!st.purpose.trim()) return stop('Tell us in one line what the video should achieve.');
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(st.email.trim())) return stop('Please check your email address.');
        this.setState({ error: '', sent: true });
      },
      mailHref: 'mailto:info@opsmedia.co.kr?subject=' + encodeURIComponent((s.purpose.trim() ? '[EN] [Brief] ' : '[EN] [Profile request] ') + (s.who.trim() || s.email.trim())) + '&body=' + encodeURIComponent([
        'Company profile: ' + (s.intro ? 'requested' : '-'),
        '1. Goal: ' + s.purpose.trim(),
        '2. Audience: ' + s.audience.trim(),
        '3. Message: ' + s.must.trim(),
        '4. Tone: ' + s.tone.trim(),
        '5. Deadline: ' + s.due.trim(),
        'Reply email: ' + s.email.trim(),
        'Name · company: ' + (s.who.trim() || '-')
      ].join('\n')),
      onEnter: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.renderVals().submit(); } },
      reset: () => this.setState({ track: '', due: '', purpose: '', audience: '', tone: '', must: '', email: '', who: '', error: '', sent: false, intro: false }),
      dev, devNote: done === 0 ? 'Each answer develops a frame' : done === 5 ? 'All five frames shot!' : done + ' / 5 frames',
      incl, canOpen: s.canOpen,
      toggleCan: () => this.setState({ canOpen: !this.state.canOpen }),
      lidStyle: 'position: absolute; inset: 0; border: 0; padding: 0; font: inherit; color: inherit; cursor: pointer; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 50% 50%, var(--can1) 0 56%, var(--can2) 56% 57.5%, var(--can3) 57.5% 86%, var(--can4) 86% 87.5%, var(--can5) 87.5% 100%); box-shadow: 0 2px 3px rgba(var(--shadow-rgb),0.25), 0 14px 22px -14px rgba(var(--shadow-rgb),0.5); transition: transform .8s cubic-bezier(.2,.8,.2,1); transform-origin: 28% 28%; ' + (s.canOpen ? 'transform: translate(-9%, -13%) rotate(-16deg)' : 'transform: none'),
      canRef: (el) => {
        if (!el || el.__io) return;
        el.__io = true;
        const w = el.ownerDocument.defaultView;
        const open = () => this.setState({ canOpen: true });
        if (!w || !w.IntersectionObserver) { setTimeout(open, 0); return; }
        const io = new w.IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { open(); io.disconnect(); } }, { threshold: 0.6 });
        io.observe(el);
      },
      more: s.more, moreLabel: s.more ? 'Less' : 'Add more (optional)', toggleMore: () => this.setState({ more: !this.state.more }),
      hasTrack: !!s.track, trackNote: s.track ? s.track + ' brief' : '',
      steps,
      st0: mk === 0, st1: mk === 1, st2: mk === 2, st3: mk === 3, st4: mk === 4, st5: mk >= 5,
      mkHint: ['Goal · Thread your one line onto the film', 'Audience · Splice it to the people who will watch', 'Message · Shoot what it must say on 24 frames', 'Tone · Push the dial all the way to add color', 'Deadline · Trace the dotted line to cut', 'Five steps — in real life, we do them'][Math.min(mk, 5)],
      mkBtn: ['Load the film', 'Tape it together', 'Shoot', '', 'Cut with scissors'][Math.min(mk, 4)],
      mkShowBtn: mk < 5 && mk !== 3, mkShowReset: mk > 0,
      mkAct: () => {
        const st = this.state;
        if (st.mkAnim) return;
        if (st.mk === 0 || st.mk === 1 || st.mk === 4) { this.setState({ mkAnim: true }); later(() => finish(st.mk + 1), st.mk === 4 ? 1100 : 950); return; }
        if (st.mk === 2) {
          this.setState({ mkAnim: true, shot: 0 });
          const v = this._shoot; if (v && v.play) { try { v.muted = true; const p = v.play(); if (p && p.catch) p.catch(() => {}); } catch (err) {} }
          const tick = () => {
            const n = this.state.shot + 1;
            if (this.state.mk !== 2) return;
            if (n >= 24) { this.setState({ shot: 24 }); later(() => finish(3), 350); return; }
            this.setState({ shot: n }); later(tick, 55);
          };
          later(tick, 55);
        }
      },
      mkReset: () => { this.setState({ mk: 0, mkAnim: false, shot: 0, tele: 0 }); showCut(0); },
      stripRef: (el) => { if (el) this._strip = el; },
      shootRef: (el) => { if (el) this._shoot = el; },
      onTele: (e) => {
        const v = Number(e.target.value) || 0;
        if (this.state.mk !== 3) return;
        this.setState({ tele: v });
        if (v >= 97 && !this.state.mkAnim) { this.setState({ mkAnim: true, tele: 100 }); later(() => finish(4), 500); }
      },
      tele: s.tele,
      s0reel: 'flex: none; position: relative; z-index: 1; transition: transform .9s ease; transform: rotate(' + (an ? 540 : 0) + 'deg)',
      s0film: 'position: absolute; left: 0; top: 0; transition: width .9s ease; width: ' + (an ? '100%' : '12%'),
      s1a: piece + 'left: 0; width: ' + (an ? '50.5%' : '44%'),
      s1b: piece + 'right: 0; width: ' + (an ? '50.5%' : '44%'),
      s1tape: 'position: absolute; left: 50%; top: -6px; width: 64px; height: 58px; margin-left: -32px; background: rgba(var(--memo-rgb),0.92); border: 1px solid var(--ink); transition: transform .35s ease .4s, opacity .2s ease .4s; ' + (an ? 'opacity: 1; transform: rotate(-3deg) scaleX(1)' : 'opacity: 0; transform: rotate(-3deg) scaleX(0.1)'),
      recStyle: 'position: absolute; left: 8px; top: 6px; padding: 1px 8px; border-radius: 2px; background: var(--ink); color: var(--paper); font-size: 14px; font-weight: 900; letter-spacing: 0.06em; ' + (an ? 'animation: rec .7s linear infinite' : 'opacity: 0.25'),
      shotText: pad(s.shot) + ' / 24 frames',
      teleImg: 'position: absolute; left: 6%; top: 14%; width: 88%; height: 72%; object-fit: contain; filter: var(--pic); mix-blend-mode: var(--blend2); transition: clip-path .12s linear; -webkit-clip-path: inset(0 ' + (100 - s.tele) + '% 0 0); clip-path: inset(0 ' + (100 - s.tele) + '% 0 0)',
      teleLine: 'position: absolute; top: 0; bottom: 0; width: 2px; background: var(--ink); left: ' + Math.min(98, s.tele) + '%; opacity: ' + (s.tele > 0 && s.tele < 100 ? 1 : 0),
      s4a: piece + 'top: 14px; left: 0; width: 58%; transform-origin: right center; transform: ' + (an ? 'translate(-8px, -4px) rotate(-3deg)' : 'none'),
      s4b: piece + 'top: 14px; left: 58%; width: 42%; transform-origin: left center; transform: ' + (an ? 'translate(12px, 8px) rotate(5deg)' : 'none'),
      s4mark: 'position: absolute; left: 58%; top: 0; height: 70px; margin-left: -2px; border-left: 2px dashed var(--ink); transition: opacity .3s ease; opacity: ' + (an ? 0 : 1),
      s4txt: 'position: absolute; left: 58%; top: -14px; margin-left: 10px; font-size: 26px; line-height: 1; font-weight: 700; transition: opacity .3s ease .25s, transform .3s ease .25s; ' + (an ? 'opacity: 1; transform: rotate(-8deg) scale(1)' : 'opacity: 0; transform: rotate(-8deg) scale(0.6)'),
      heroStyle: 'width: 100%; max-width: 330px; display: flex; flex-direction: column; gap: 10px; transition: transform .28s cubic-bezier(.3,1.6,.5,1); transform: rotate(' + (s.heroK % 2 ? -2.5 : 2) + 'deg) translateY(' + (s.heroK % 2 ? -6 : 0) + 'px)',
      heroRef: (el) => { if (el) { this._hero = el; el.muted = true; const p = el.play && el.play(); if (p && p.catch) p.catch(() => {}); } },
      heroTap: () => { const v = this._hero; try { if (v && v.duration) v.currentTime = (v.currentTime + 2.6) % v.duration; } catch (err) {} this.setState({ heroK: this.state.heroK + 1 }); },
      heroKey: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.renderVals().heroTap(); } },
      stampTap: () => this.setState({ stampK: this.state.stampK + 1 }),
      stampStyle: 'display: flex; align-items: center; gap: 8px; padding: 6px 18px 6px 10px; border: 2.5px solid #ff5b29; border-radius: 999px; background: transparent; font: inherit; transition: transform .25s cubic-bezier(.3,1.8,.5,1); transform: rotate(' + [4, -7, 9, -3][s.stampK % 4] + 'deg) scale(' + (s.stampK % 2 ? 1.12 : 1) + ')',
      todo: [['c1', 'Write one line about the video you want'], ['c2', 'Pick one of the plans we send']].map(([k, t]) => ({
        t, on: !!s[k], pick: () => this.setState({ [k]: !this.state[k] }),
        mark: 'position: absolute; left: 1px; top: -7px; transition: transform .25s ease, opacity .25s ease; ' + (s[k] ? 'opacity: 1; transform: scale(1)' : 'opacity: 0; transform: scale(0.3)')
      })),
      doneStyle: 'margin: 0; align-self: flex-start; font-size: 20px; line-height: 1.2; font-weight: 700; transform-origin: left center; transition: transform .3s cubic-bezier(.3,1.8,.5,1); transform: scale(' + (s.c1 && s.c2 ? 1.2 : 1) + ')',
      countN: s.countN,
      countTap: () => {
        if (this._counting) return;
        this._counting = true;
        let n = 0;
        const tick = () => { n = Math.min(200, n + 8); this.setState({ countN: n }); if (n < 200) later(tick, 28); else this._counting = false; };
        this.setState({ countN: 0 }); later(tick, 60);
      },
      loadRef: (el) => {
        if (!el || el.__on) return;
        el.__on = true;
        const d = el.ownerDocument, w = d.defaultView;
        const knob = el.querySelector('[data-load-knob]'), fill = el.querySelector('[data-load-fill]'), reel = el.querySelector('[data-load-reel]'), text = el.querySelector('[data-load-text]');
        let x0 = 0, x = 0, drag = false, moved = false;
        const max = () => Math.max(1, el.clientWidth - knob.offsetWidth - 8);
        try {
          const calm = !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches);
          if (!calm && w.IntersectionObserver && knob.animate) {
            const io = new w.IntersectionObserver((list) => {
              if (!list.some((it) => it.isIntersecting)) return;
              io.disconnect();
              if (!drag && x === 0) knob.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(26px)' }, { transform: 'translateX(0)' }], { duration: 650, iterations: 2, delay: 350, easing: 'ease-in-out' });
            }, { threshold: 0.9 });
            io.observe(el);
          }
        } catch (err) {}
        const put = (v, anim) => {
          x = Math.max(0, Math.min(max(), v));
          const ease = anim ? ' .35s cubic-bezier(.2,.8,.2,1)' : '';
          knob.style.transition = anim ? 'transform' + ease : 'none';
          reel.style.transition = anim ? 'transform' + ease : 'none';
          fill.style.transition = anim ? 'width' + ease : 'none';
          knob.style.transform = 'translateX(' + x + 'px)';
          reel.style.transform = 'rotate(' + (x * 2.4) + 'deg)';
          fill.style.width = (x > 0 ? x + knob.offsetWidth / 2 + 4 : 0) + 'px';
          text.style.opacity = String(Math.max(0, 1 - x / (max() * 0.6)));
        };
        const fire = () => { if (!send(d)) put(0, true); };
        let rolling = false;
        const ready = () => { const st = this.state; return !!((st.purpose.trim() || st.intro) && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(st.email.trim())); };
        const roll = () => {
          if (rolling || drag) return;
          if (!ready()) { send(d); put(18, true); w.setTimeout(() => put(0, true), 220); return; }
          let still = false;
          try { still = !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (err) {}
          if (still) { put(max(), false); fire(); return; }
          rolling = true;
          const ease = ' .75s cubic-bezier(.45,.05,.3,1)';
          x = max();
          knob.style.transition = 'transform' + ease; reel.style.transition = 'transform' + ease; fill.style.transition = 'width' + ease; text.style.transition = 'opacity .4s ease';
          knob.style.transform = 'translateX(' + x + 'px)';
          reel.style.transform = 'rotate(' + (x * 2.4) + 'deg)';
          fill.style.width = (x + knob.offsetWidth / 2 + 4) + 'px';
          text.style.opacity = '0';
          w.setTimeout(() => { rolling = false; text.style.transition = 'none'; fire(); }, 800);
        };
        const move = (e) => {
          if (!drag) return;
          if (e.pointerType === 'mouse' && e.buttons === 0) { end(); return; }
          const v = e.clientX - x0;
          if (Math.abs(v - x) > 3) moved = true;
          put(v, false);
          if (x >= max()) end();
        };
        const end = () => {
          if (!drag) return;
          drag = false;
          knob.style.cursor = 'grab';
          d.removeEventListener('pointermove', move);
          d.removeEventListener('pointerup', end);
          d.removeEventListener('pointercancel', end);
          if (x >= max() * 0.9) { put(max(), true); fire(); } else put(0, true);
        };
        knob.addEventListener('pointerdown', (e) => {
          if (rolling) return;
          if (drag) end();
          drag = true; moved = false; x0 = e.clientX - x; knob.style.cursor = 'grabbing';
          try { knob.setPointerCapture(e.pointerId); } catch (err) {}
          d.addEventListener('pointermove', move);
          d.addEventListener('pointerup', end);
          d.addEventListener('pointercancel', end);
        });
        knob.addEventListener('lostpointercapture', () => { if (drag) end(); });
        knob.addEventListener('click', (e) => {
          if (e.detail === 0 || !moved) roll();
        });
        el.style.cursor = 'pointer';
        el.addEventListener('click', (e) => { if (!knob.contains(e.target)) roll(); });
      },
      reelRef: (el) => {
        if (!el || el.__on) return;
        el.__on = true;
        const d = el.ownerDocument, w = d.defaultView;
        const holes = el.querySelector('[data-reel-holes]'), n = el.querySelector('[data-reel-n]');
        const still = !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches);
        let raf = 0;
        const upd = () => {
          raf = 0;
          const se = d.scrollingElement || d.documentElement;
          const y = se.scrollTop, max = Math.max(1, se.scrollHeight - w.innerHeight);
          if (!still) holes.style.transform = 'translateY(' + (-((y * 0.35) % 52)) + 'px)';
          const k = Math.min(24, Math.max(1, Math.round((y / max) * 23) + 1));
          n.textContent = (k < 10 ? '0' : '') + k;
        };
        w.addEventListener('scroll', () => { if (!raf) raf = w.requestAnimationFrame(upd); }, { passive: true });
        upd();
      },
    };
  }
}
return Component;
})();
function __start(){ __root = document.getElementById('app'); __inst = new Component({}); __paint(); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', __start); else __start();
})();
