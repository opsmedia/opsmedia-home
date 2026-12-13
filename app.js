/* 옵스미디어 홈 — built from the design canvas by build.py; edit the source, not this file */
(function(){
var __h = preact.h, __draw = preact.render;
function __t(v){ return v == null || v === false || v === true ? '' : v; }
function __render(__v, __h, __t){ with(__v){ return [__h("div", {"class": "bench", "style": "position: relative; min-height: 100vh; color: #16224C; font-family: 'Noto Sans KR', sans-serif; word-break: keep-all; -webkit-font-smoothing: antialiased; overflow-x: clip"}, __h("div", {"class": "reel", "aria-hidden": "true", "ref": (reelRef), "style": "position: fixed; left: 22px; top: 96px; bottom: 24px; width: 64px; z-index: 5; overflow: hidden; border-radius: 3px; background: #16224C; box-shadow: 0 1px 2px rgba(22,34,76,0.3), 0 16px 26px -16px rgba(22,34,76,0.6)"}, __h("div", {"data-reel-holes": "1", "style": "position: absolute; left: 0; right: 0; top: -60px; bottom: -60px; background: repeating-linear-gradient(180deg, #F1EFE9 0 12px, transparent 12px 26px) 6px 0 / 8px 100% no-repeat, repeating-linear-gradient(180deg, rgba(251,250,247,0.16) 0 42px, transparent 42px 52px) calc(50% + 6px) 0 / 32px 100% no-repeat"}), __h("div", {"class": "frame", "style": "position: absolute; left: 20px; right: 8px; top: 50%; height: 46px; margin-top: -23px; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 4px #16224C"}, __h("span", {"data-reel-n": "1", "class": "hand", "style": "color: #D5311F; font-size: 28px; line-height: 1"}, "01"))), __h("header", {"style": "position: sticky; top: 0; z-index: 20; background-color: rgba(236,234,229,0.96); border-bottom: 1px solid rgba(22,34,76,0.16)"}, __h("div", {"style": "max-width: 1200px; margin: 0 auto; padding: 0 clamp(16px, 3vw, 40px); min-height: 72px; display: flex; align-items: center; justify-content: space-between; gap: 16px"}, __h("a", {"href": "#top", "aria-label": "옵스미디어 처음으로", "style": "display: flex; align-items: center; gap: 12px; min-height: 44px"}, __h("img", {"src": "assets/ops-logo-navy-s.png", "alt": "ops", "style": "width: 64px; height: 33px; display: block"}), __h("span", {"style": "font-size: 17px; font-weight: 700"}, "옵스미디어")), __h("nav", {"class": "nav", "aria-label": "주요 메뉴", "style": "display: flex; gap: 8px; font-size: 15px; font-weight: 500"}, __h("a", {"href": "#work", "style": "padding: 12px 14px"}, "하는 일"), __h("a", {"href": "#copy", "style": "padding: 12px 14px"}, "카피"), __h("a", {"href": "#process", "style": "padding: 12px 14px"}, "진행 방식")), __h("a", {"class": "cta", "href": "#contact", "style": "display: inline-flex; align-items: center; min-height: 44px; padding: 0 22px; border-radius: 3px; background: #16224C; color: #FFFFFF; font-size: 14px; font-weight: 700; white-space: nowrap"}, "의뢰서 쓰기"))), __h("main", {"id": "top", "style": "position: relative; max-width: 1200px; margin: 0 auto; padding: clamp(28px, 4vw, 48px) clamp(16px, 3vw, 40px) 80px; display: flex; flex-direction: column; gap: clamp(40px, 6vw, 72px)"}, __h("section", {"style": "position: relative"}, __h("div", {"class": "paper m-hide", "aria-hidden": "true", "style": "position: absolute; inset: 0; background-color: #F3F2EE; transform: rotate(-1.1deg); box-shadow: 0 2px 4px rgba(22,34,76,0.14)"}), __h("div", {"class": "sheet"}, __h("span", {"class": "tape", "aria-hidden": "true", "style": "top: -13px; left: 7%; transform: rotate(-4deg)"}), __h("div", {"style": "padding: clamp(40px, 6vw, 76px) clamp(24px, 6vw, 80px); display: flex; flex-wrap: wrap; align-items: center; gap: 36px 56px"}, __h("div", {"style": "flex: 1.5 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 20px"}, __h("h1", {"style": "margin: 0; font-size: clamp(34px, 4.4vw, 54px); line-height: 1.24; font-weight: 900; letter-spacing: -0.03em"}, "만드는 건 까다롭게,", __h("br", {}), "맡기는 건 ", __h("span", {"class": "mk"}, "간단하게"), "."), __h("p", {"class": "hand", "style": "margin: 0; align-self: flex-start; display: flex; align-items: center; gap: 10px; color: #D5311F; font-size: clamp(24px, 2.6vw, 32px); line-height: 1.2; transform: rotate(-2deg); transform-origin: left center"}, __h("svg", {"aria-hidden": "true", "width": "44", "height": "30", "viewBox": "0 0 44 30"}, __h("path", {"d": "M4 3 C 5 16, 14 22, 36 21 M27 13 L37 21 L26 27", "fill": "none", "stroke": "#D5311F", "stroke-width": "3.2", "stroke-linecap": "round", "stroke-linejoin": "round"})), "한 줄만 채워주세요"), __h("p", {"style": "margin: 0; font-size: clamp(17px, 1.6vw, 20px); line-height: 1.6; font-weight: 500"}, "교육영상과 법률영상을 만듭니다.", __h("br", {}), "도구는 AI, 검수는 한 컷씩 손으로."), __h("div", {"style": "display: flex; flex-wrap: wrap; gap: 12px; padding-top: 8px"}, __h("a", {"class": "cta", "href": "#contact", "style": "display: inline-flex; align-items: center; min-height: 52px; padding: 0 28px; border-radius: 3px; background: #16224C; color: #FFFFFF; font-size: 16px; font-weight: 700"}, "의뢰서 쓰기"), __h("a", {"href": "#process", "style": "display: inline-flex; align-items: center; min-height: 52px; padding: 0 28px; border-radius: 3px; border: 1.5px solid #16224C; font-size: 16px; font-weight: 700"}, "진행 방식")), __h("p", {"style": "margin: 0; font-size: 16px; font-weight: 500"}, __h("span", {"style": "display: inline-block; margin-right: 1.1em"}, "연간 200편 이상 제작"), __h("span", {"style": "display: inline-block"}, "영업일 1~3일 안에 1차 기획안과 견적"))), __h("figure", {"style": "flex: 1 1 280px; min-width: 0; margin: 0; display: flex; flex-direction: column; align-items: center; gap: 22px"}, __h("div", {"class": "film-v", "style": "width: 100%; max-width: 330px; display: flex; flex-direction: column; gap: 10px; transform: rotate(2deg)"}, __h("div", {"class": "frame", "aria-hidden": "true", "style": "height: 34px; border-radius: 0 0 2px 2px"}), __h("div", {"class": "frame", "style": "overflow: hidden"}, __h("video", {"ref": (heroRef), "src": "assets/cat-white.mp4", "poster": "assets/cat-white-poster.jpg", "loop": (true), "muted": (true), "autoplay": (true), "playsinline": (true), "aria-label": "털을 고르다 걸어가는 고양이 손그림이 찍힌 필름 한 컷", "style": "width: 100%; aspect-ratio: 1 / 1; object-fit: cover; display: block; mix-blend-mode: multiply"})), __h("div", {"class": "frame", "aria-hidden": "true", "style": "height: 34px; border-radius: 2px 2px 0 0"}), __h("span", {"aria-hidden": "true", "style": "position: absolute; left: -10px; right: -10px; bottom: 26px; height: 30px; background: rgba(235,226,196,0.62); box-shadow: 0 1px 1px rgba(22,34,76,0.2); transform: rotate(-1.5deg)"})), __h("figcaption", {"class": "hand", "style": "font-size: 22px; line-height: 1.3; color: #16224C; transform: rotate(-1.5deg)"}, "멍 때리는 중에도, 기획은 돌아가는 중"))))), __h("section", {"data-s": "work", "style": "position: relative; display: flex; flex-direction: column; gap: 20px"}, __h("span", {"id": "work", "aria-hidden": "true", "style": "position: absolute; top: -92px"}), __h("h2", {"style": "margin: 0; padding: 0 4px; font-size: clamp(28px, 3.4vw, 40px); font-weight: 900; letter-spacing: -0.02em"}, "어떤 영상이 필요하세요?"), __h("div", {"role": "tablist", "aria-label": "제작 분야", "class": "film-h", "style": "align-self: flex-start; width: 100%; max-width: 520px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; transform: rotate(-0.6deg)"}, ((folders) || []).map(function(f){ return [__h("button", {"type": "button", "role": "tab", "class": "tap", "aria-selected": (f.on), "onClick": (f.pick), "style": (f.tabStyle)}, __t(f.name))]; })), __h("div", {"role": "tabpanel", "class": "sheet", "style": "padding: clamp(28px, 5vw, 56px) clamp(24px, 5vw, 64px); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px 40px"}, __h("div", {"style": "flex: 1 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 20px"}, __h("h3", {"style": "margin: 0; font-size: clamp(26px, 3.4vw, 40px); line-height: 1.3; font-weight: 900; letter-spacing: -0.02em"}, __t(folderLead)), __h("ul", {"style": "margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; font-size: 17px"}, ((folderItems) || []).map(function(it){ return [__h("li", {"style": "padding: 12px 0; border-bottom: 1px solid rgba(22,34,76,0.2)"}, __t(it))]; })), __h("p", {"style": "margin: 0; font-size: 16px; line-height: 1.7"}, "작업 사례는 고객사 보호를 위해 회사소개서로 따로 보내드립니다. ", __h("button", {"type": "button", "onClick": (askIntro), "style": "padding: 0; border: 0; background: transparent; font: inherit; font-weight: 700; color: inherit; text-decoration: underline; text-underline-offset: 3px; cursor: pointer"}, "회사소개서 받기"))), __h("div", {"style": "flex: none; display: flex; flex-direction: column; align-items: flex-start; gap: 18px"}, __h("div", {"aria-hidden": "true", "style": "position: relative; width: clamp(132px, 14vw, 176px); aspect-ratio: 688 / 760; mix-blend-mode: multiply"}, __h("img", {"src": "assets/gpt7-sit.webp", "alt": "", "style": (plainStyle)}), __h("img", {"src": "assets/gpt7-judge.webp", "alt": "", "style": (robeStyle)})), __h("button", {"class": "cta", "type": "button", "onClick": (sendFolder), "style": "min-height: 52px; padding: 0 26px; border: 0; border-radius: 3px; background: #16224C; color: #FFFFFF; font-size: 16px; font-weight: 700; cursor: pointer"}, "이 분야로 의뢰서 쓰기")))), __h("section", {"data-s": "copy", "class": "sheet", "style": "position: relative"}, __h("span", {"id": "copy", "aria-hidden": "true", "style": "position: absolute; top: -92px"}), __h("span", {"class": "tape", "aria-hidden": "true", "style": "top: -13px; left: 44%; transform: rotate(2deg)"}), __h("div", {"style": "padding: clamp(32px, 6vw, 76px) clamp(24px, 6vw, 80px); display: flex; flex-direction: column; gap: 26px"}, __h("div", {"style": "display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding-bottom: 10px"}, __h("h2", {"class": "sq", "style": "margin: 0; font-size: clamp(28px, 3.4vw, 40px); font-weight: 900; letter-spacing: -0.02em"}, "카피가 곧 구성안입니다."), __h("div", {"style": "display: flex; align-items: center; gap: 8px; padding: 6px 18px 6px 10px; border: 2.5px solid #D5311F; border-radius: 999px; transform: rotate(4deg)"}, __h("img", {"src": "assets/gpt7-sit.webp", "alt": "", "aria-hidden": "true", "style": "width: 40px; height: 44px; mix-blend-mode: multiply"}), __h("span", {"class": "hand", "style": "color: #D5311F; font-size: 22px; line-height: 1"}, "검수: 고양이"))), __h("div", {"style": "display: flex; flex-wrap: wrap; align-items: flex-start; gap: 6px 32px; padding-top: 26px; border-top: 2px dashed rgba(22,34,76,0.25)"}, __h("span", {"class": "hand", "style": "flex: 0 0 200px; color: #D5311F; font-size: 30px; line-height: 1.2; transform: rotate(-2deg); transform-origin: left center"}, "#간단한 주문"), __h("p", {"style": "flex: 1 1 300px; margin: 0; font-size: clamp(20px, 2.3vw, 28px); line-height: 1.6; font-weight: 700; letter-spacing: -0.02em"}, "그래서 ", __h("span", {"class": "mk"}, "한 줄"), "로 줄였습니다.", __h("br", {}), "무엇을 만들고 싶은지, 그 한 줄.", __h("br", {}), "답하면 기획안이 옵니다.")), __h("div", {"style": "display: flex; flex-wrap: wrap; align-items: flex-start; gap: 6px 32px; padding-top: 26px; border-top: 2px dashed rgba(22,34,76,0.25)"}, __h("span", {"class": "hand", "style": "flex: 0 0 200px; color: #D5311F; font-size: 30px; line-height: 1.2; transform: rotate(-2deg); transform-origin: left center"}, "#까다로운 제작"), __h("p", {"style": "flex: 1 1 300px; margin: 0; font-size: clamp(20px, 2.3vw, 28px); line-height: 1.6; font-weight: 700; letter-spacing: -0.02em"}, "줄인 건 당신의 수고입니다.", __h("br", {}), "우리의 수고는 줄이지 않았습니다.", __h("br", {}), "카피 한 줄을 먼저 세우고,", __h("br", {}), "한 컷씩 그 한 줄에 맞춰 자릅니다."), __h("span", {"aria-hidden": "true", "style": "flex: 0 0 auto; align-self: flex-end; margin-left: auto; width: clamp(150px, 18vw, 236px); aspect-ratio: 608 / 308; mix-blend-mode: multiply; background: url(assets/gpt7-laptop.webp) no-repeat center / contain"})))), __h("section", {"data-s": "process", "style": "position: relative; display: flex; flex-direction: column; gap: clamp(24px, 4vw, 40px)"}, __h("span", {"id": "process", "aria-hidden": "true", "style": "position: absolute; top: -92px"}), __h("div", {"style": "display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; padding: 0 4px"}, __h("h2", {"style": "margin: 0; flex: 1 1 0; min-width: 0; font-size: clamp(24px, 3.4vw, 40px); line-height: 1.3; font-weight: 900; letter-spacing: -0.02em"}, "한 줄만 채워주세요.", __h("br", {}), "나머지는 저희가 합니다."), __h("img", {"src": "assets/gpt7-sit.webp", "alt": "", "aria-hidden": "true", "style": "flex: none; width: clamp(64px, 7vw, 96px); aspect-ratio: 688 / 760; mix-blend-mode: multiply"})), __h("div", {"style": "display: flex; flex-wrap: wrap; align-items: flex-start; gap: clamp(28px, 3vw, 40px)"}, __h("div", {"class": "note sheet memo", "style": "flex: 1 1 240px; padding: 44px 28px 28px; transform: rotate(-1.4deg); display: flex; flex-direction: column; gap: 16px"}, __h("span", {"aria-hidden": "true", "style": "position: absolute; top: -12px; left: 50%; width: 96px; height: 26px; margin-left: -48px; background: rgba(226,216,186,0.8); transform: rotate(-2deg); box-shadow: 0 1px 1px rgba(22,34,76,0.15)"}), __h("h3", {"style": "margin: 0; font-size: 22px; font-weight: 900"}, "맡기는 분이 할 일"), __h("div", {"style": "display: flex; flex-direction: column; gap: 6px; font-size: 18px; line-height: 1.5; font-weight: 500"}, ((todo) || []).map(function(td){ return [__h("button", {"type": "button", "class": "tap", "role": "checkbox", "aria-checked": (td.on), "onClick": (td.pick), "style": "display: flex; align-items: flex-start; gap: 12px; min-height: 44px; padding: 6px 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: left"}, __h("span", {"aria-hidden": "true", "style": "position: relative; flex: none; width: 22px; height: 22px; margin-top: 3px; border: 2px solid #16224C; border-radius: 2px; background: rgba(255,255,255,0.6)"}, __h("svg", {"width": "26", "height": "24", "viewBox": "0 0 24 22", "style": (td.mark)}, __h("path", {"d": "M3 12 C 6 14, 8 17, 10 19 C 13 12, 17 6, 22 3", "fill": "none", "stroke": "#D5311F", "stroke-width": "3.4", "stroke-linecap": "round", "stroke-linejoin": "round"}))), __h("span", {}, __t(td.t)))]; })), __h("p", {"class": "hand", "style": (doneStyle)}, "이게 끝!"), __h("a", {"class": "cta", "href": "#contact", "style": "align-self: flex-start; display: inline-flex; align-items: center; min-height: 48px; padding: 0 22px; border-radius: 3px; background: #16224C; color: #FFFFFF; font-size: 16px; font-weight: 700"}, "한 줄 적으러 가기")), __h("div", {"class": "sheet", "style": "flex: 3 1 480px; min-width: 0; padding: clamp(20px, 3vw, 32px); display: flex; flex-direction: column; gap: 18px"}, __h("span", {"class": "tape", "aria-hidden": "true", "style": "top: -13px; right: 10%; transform: rotate(3deg)"}), __h("div", {"style": "display: flex; flex-direction: column; gap: 4px"}, __h("h3", {"style": "margin: 0; font-size: 22px; font-weight: 900"}, "16mm로 한 편 만들어 보기"), __h("p", {"style": "margin: 0; font-size: 16px; line-height: 1.5"}, "다섯 공정이 곧 기획안 다섯 칸입니다.")), __h("ol", {"class": "film-h", "style": "margin: 0; list-style: none; padding: 22px 10px 10px; background: repeating-linear-gradient(90deg, #F1EFE9 0 9px, rgba(0,0,0,0) 9px 24px) 8px 7px / calc(100% - 16px) 7px no-repeat, #16224C; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px"}, ((steps) || []).map(function(sp){ return [__h("li", {"class": "frame", "style": "min-width: 0; padding: 0; display: flex"}, __h("button", {"type": "button", "class": "fbtn", "onClick": (sp.go), "disabled": (sp.off), "aria-label": (sp.aria)}, __h("span", {"aria-hidden": "true", "style": (sp.imgStyle)}), __h("span", {"style": (sp.labelStyle)}, __t(sp.plan)), __h("span", {"style": (sp.planStyle)}, __t(sp.name))))]; })), __h("div", {"style": "display: flex; align-items: baseline; justify-content: space-between; gap: 12px"}, __h("p", {"aria-live": "polite", "style": "margin: 0; font-size: 18px; line-height: 1.5; font-weight: 700"}, __t(mkHint)), __h("span", {"aria-hidden": "true", "style": "flex: none; font-size: 15px; font-weight: 700; color: rgba(22,34,76,0.72); font-variant-numeric: tabular-nums"}, __t(mkCount))), __h("div", {"style": "position: relative; min-height: 150px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 14px 28px"}, ((stageCatOn) ? [__h("div", {"aria-hidden": "true", "style": (stageCat)})] : null), __h("div", {"style": "flex: 1 1 300px; min-width: 0; display: flex; align-items: center; justify-content: center"}, ((st0) ? [__h("div", {"style": "width: 100%; max-width: 460px; display: flex; flex-direction: column; gap: 18px"}, __h("div", {"class": "tap", "onClick": (mkAct), "style": "width: 100%; display: flex; align-items: center; gap: 0"}, __h("svg", {"aria-hidden": "true", "width": "84", "height": "84", "viewBox": "0 0 60 60", "style": (s0reel)}, __h("circle", {"cx": "30", "cy": "30", "r": "29", "fill": "#FBFAF7"}), __h("circle", {"cx": "30", "cy": "30", "r": "29", "fill": "none", "stroke": "#16224C", "stroke-width": "3"}), __h("circle", {"cx": "30", "cy": "14", "r": "7.5", "fill": "#16224C"}), __h("circle", {"cx": "43.9", "cy": "38", "r": "7.5", "fill": "#16224C"}), __h("circle", {"cx": "16.1", "cy": "38", "r": "7.5", "fill": "#16224C"}), __h("circle", {"cx": "30", "cy": "30", "r": "4", "fill": "#D5311F"})), __h("div", {"style": "position: relative; flex: 1 1 auto; height: 46px; margin: 0 -6px"}, __h("div", {"class": "f16", "style": (s0film)})), __h("div", {"aria-hidden": "true", "style": "position: relative; flex: none; width: 92px; height: 76px; border-radius: 8px; background: #16224C; box-shadow: 0 10px 16px -10px rgba(22,34,76,0.7)"}, __h("span", {"style": "position: absolute; right: -14px; top: 22px; width: 22px; height: 32px; border-radius: 4px; background: #16224C"}), __h("span", {"style": "position: absolute; left: 14px; top: 14px; width: 48px; height: 48px; border-radius: 50%; background: #FBFAF7; border: 5px solid #D5311F"}))), __h("label", {"style": "display: flex; flex-direction: column; gap: 8px; font-size: 15px; font-weight: 700"}, "만들고 싶은 영상, 한 줄 (선택)", __h("input", {"type": "text", "value": (line), "onInput": (onLine), "onKeyDown": (lineKey), "placeholder": (phLine), "maxLength": "80", "style": "height: 46px; padding: 0 2px; border: 0; border-bottom: 1.5px solid rgba(22,34,76,0.6); border-radius: 0; background: transparent; font: inherit; font-size: 17px; font-weight: 400; color: inherit"})))] : null), ((st1) ? [__h("div", {"class": "tap", "onClick": (mkAct), "style": "position: relative; width: 100%; max-width: 440px; height: 46px"}, __h("div", {"class": "f16", "style": (s1a)}), __h("div", {"class": "f16", "style": (s1b)}), __h("span", {"aria-hidden": "true", "style": (s1tape)}))] : null), ((st2) ? [__h("div", {"style": "display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 14px 24px"}, __h("div", {"class": "tap", "onClick": (mkAct), "style": "position: relative; width: 190px; aspect-ratio: 4 / 3; overflow: hidden; border: 5px solid #16224C; border-radius: 8px; background: #FBFAF7"}, __h("video", {"ref": (shootRef), "src": "assets/cat-white.mp4", "poster": "assets/cat-white-poster.jpg", "loop": (true), "muted": (true), "playsinline": (true), "aria-hidden": "true", "style": "width: 100%; height: 100%; object-fit: cover; display: block; mix-blend-mode: multiply"}), __h("span", {"aria-hidden": "true", "style": (recStyle)}, "REC")), __h("div", {"style": "display: flex; flex-direction: column; gap: 8px; min-width: 0; max-width: 240px"}, __h("span", {"class": "hand", "style": "color: #16224C; font-size: 34px; line-height: 1; min-width: 4.2em"}, __t(shotText)), ((hasLine) ? [__h("span", {"style": "padding: 6px 10px; border: 2px solid #16224C; border-radius: 3px; font-size: 15px; line-height: 1.4; font-weight: 700; overflow-wrap: anywhere"}, __t(line))] : null)))] : null), ((st3) ? [__h("div", {"style": "width: 100%; max-width: 440px; display: flex; flex-direction: column; align-items: center; gap: 10px"}, __h("div", {"style": "display: flex; align-items: center; justify-content: center; gap: 0; width: 100%"}, __h("div", {"class": "f16", "aria-hidden": "true", "style": "flex: 1 1 120px; max-width: 170px; margin-right: -4px"}), __h("div", {"style": "position: relative; flex: none; width: 150px; height: 112px; overflow: hidden; border: 6px solid #16224C; border-radius: 16px; background: #FBFAF7"}, __h("img", {"src": "assets/gpt7-walk.webp", "alt": "", "aria-hidden": "true", "style": (teleImg)}), __h("span", {"aria-hidden": "true", "style": (teleLine)}))), __h("input", {"class": "dial", "type": "range", "min": "0", "max": "100", "step": "1", "value": (tele), "onInput": (onTele), "aria-label": "텔레시네 다이얼", "style": "max-width: 360px"}))] : null), ((st4) ? [__h("div", {"ref": (cutRef), "style": "position: relative; width: 100%; max-width: 440px; height: 70px; padding: 0; touch-action: none; cursor: crosshair"}, __h("div", {"class": "f16", "style": (s4a)}), __h("div", {"class": "f16", "style": (s4b)}), __h("span", {"aria-hidden": "true", "style": (s4mark)}), __h("span", {"class": "hand", "aria-hidden": "true", "style": (s4txt)}, "컷!"))] : null), ((st5) ? [__h("div", {"style": "position: relative; width: 100%; max-width: 480px; padding: 20px 22px 22px; border: 1.5px solid #16224C; border-radius: 3px; background: #FBFAF7; display: flex; flex-direction: column; gap: 14px"}, __h("div", {"style": "display: flex; align-items: center; justify-content: space-between; gap: 12px"}, __h("strong", {"style": "font-size: 18px; font-weight: 900"}, "1차 기획안 미리보기"), __h("span", {"style": "flex: none; display: inline-flex; padding: 4px 10px; border: 2.5px solid #D5311F; border-radius: 4px; color: #D5311F; font-size: 15px; font-weight: 900; letter-spacing: 0.04em; transform: rotate(-5deg)"}, "한 편 완성")), __h("dl", {"style": "margin: 0; display: flex; flex-direction: column; font-size: 16px; line-height: 1.5"}, __h("div", {"style": "display: flex; gap: 14px; padding: 10px 0; border-top: 1px solid rgba(22,34,76,0.25)"}, __h("dt", {"style": "flex: 0 0 3.2em; font-weight: 900"}, "목적"), __h("dd", {"style": (planLineStyle)}, __t(planLine))), __h("div", {"style": "display: flex; gap: 14px; padding: 10px 0; border-top: 1px solid rgba(22,34,76,0.25); border-bottom: 1px solid rgba(22,34,76,0.25)"}, __h("dt", {"style": "flex: 0 0 3.2em; font-weight: 900; line-height: 1.5"}, "대상", __h("br", {}), "할 말", __h("br", {}), "톤", __h("br", {}), "기한"), __h("dd", {"style": "margin: 0; min-width: 0; align-self: center"}, "이 네 칸은 저희가 채워서 영업일 1~3일 안에 보내드립니다."))), __h("button", {"type": "button", "class": "cta", "onClick": (planGo), "style": "align-self: flex-start; min-height: 52px; padding: 0 28px; border: 0; border-radius: 3px; background: #16224C; color: #FFFFFF; font: inherit; font-size: 16px; font-weight: 700; cursor: pointer"}, __t(planBtn)))] : null))), __h("div", {"style": "display: flex; flex-wrap: wrap; align-items: center; gap: 12px"}, ((mkShowBtn) ? [__h("button", {"type": "button", "class": "cta", "onClick": (mkAct), "style": "min-height: 52px; padding: 0 28px; border: 0; border-radius: 3px; background: #16224C; color: #FFFFFF; font: inherit; font-size: 16px; font-weight: 700; cursor: pointer"}, __t(mkBtn))] : null), ((mkShowReset) ? [__h("button", {"type": "button", "class": "tap", "onClick": (mkReset), "style": "min-height: 48px; padding: 0 18px; border: 1.5px solid #16224C; border-radius: 3px; background: transparent; font: inherit; font-size: 15px; font-weight: 700; color: inherit"}, "처음부터")] : null))))), __h("section", {"data-s": "faq", "class": "sheet", "style": "position: relative"}, __h("span", {"id": "faq", "aria-hidden": "true", "style": "position: absolute; top: -92px"}), __h("div", {"style": "padding: clamp(28px, 5vw, 60px) clamp(24px, 6vw, 80px); display: flex; flex-direction: column; gap: 22px"}, __h("h2", {"style": "margin: 0; font-size: clamp(24px, 3vw, 34px); font-weight: 900; letter-spacing: -0.02em"}, "자주 묻는 질문"), __h("dl", {"style": "margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr)); gap: 0 48px; border-top: 2px dashed rgba(22,34,76,0.25)"}, ((faq) || []).map(function(f){ return [__h("div", {"style": "padding: 18px 0; border-bottom: 1px solid rgba(22,34,76,0.14)"}, __h("dt", {"style": "font-size: 18px; font-weight: 700; line-height: 1.5"}, __t(f.q)), __h("dd", {"style": "margin: 6px 0 0; font-size: 16px; line-height: 1.7"}, __t(f.a)))]; })))), __h("section", {"data-s": "contact", "style": "position: relative"}, __h("span", {"id": "contact", "aria-hidden": "true", "style": "position: absolute; top: -92px"}), __h("div", {"class": "paper m-hide", "aria-hidden": "true", "style": "position: absolute; inset: 0; background-color: #F3F2EE; transform: rotate(0.8deg); box-shadow: 0 2px 4px rgba(22,34,76,0.14)"}), __h("div", {"class": "sheet", "style": "position: relative;"}, __h("span", {"class": "m-hide paper", "aria-hidden": "true", "style": "position: absolute; left: 22px; top: 18%; width: 18px; height: 18px; border-radius: 50%; background-color: #ECEAE5; box-shadow: inset 0 2px 3px rgba(22,34,76,0.4)"}), __h("span", {"class": "m-hide paper", "aria-hidden": "true", "style": "position: absolute; left: 22px; top: 50%; width: 18px; height: 18px; border-radius: 50%; background-color: #ECEAE5; box-shadow: inset 0 2px 3px rgba(22,34,76,0.4)"}), __h("span", {"class": "m-hide paper", "aria-hidden": "true", "style": "position: absolute; left: 22px; top: 82%; width: 18px; height: 18px; border-radius: 50%; background-color: #ECEAE5; box-shadow: inset 0 2px 3px rgba(22,34,76,0.4)"}), __h("div", {"style": "padding: clamp(32px, 6vw, 72px) clamp(24px, 6vw, 80px) clamp(24px, 4vw, 40px); display: flex; flex-wrap: wrap; gap: 28px 56px"}, __h("div", {"style": "flex: 1 1 240px; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; gap: 20px"}, __h("div", {"style": "display: flex; flex-direction: column; gap: 14px"}, __h("h2", {"class": "sq", "style": "margin: 0; font-size: clamp(28px, 3.4vw, 40px); line-height: 1.3; font-weight: 900; letter-spacing: -0.02em"}, "영상 제작", __h("br", {}), "의뢰서")), __h("div", {"class": "m-hide", "aria-hidden": "true", "style": (formCat)})), ((showForm) ? [__h("div", {"style": "flex: 1.6 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 30px"}, ((hasTrack) ? [__h("p", {"style": "margin: 0 0 -14px; font-size: 17px; line-height: 1.5; font-weight: 900"}, __t(trackNote))] : null), __h("label", {"style": "display: flex; flex-direction: column; gap: 6px; font-size: 16px; font-weight: 700"}, __h("span", {}, "이 영상으로 무엇을 이루고 싶으세요?"), __h("textarea", {"rows": "3", "value": (purpose), "onInput": (onPurpose), "placeholder": (ph1), "style": "padding: 0 2px; border: 0; background-color: transparent; background-image: linear-gradient(to bottom, transparent 39px, rgba(22,34,76,0.45) 39px); background-size: 100% 40px; font-size: 17px; line-height: 40px; resize: none"})), __h("div", {"style": "display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px"}, __h("label", {"style": "display: flex; flex-direction: column; gap: 2px; font-size: 16px; font-weight: 700"}, "회신받을 이메일", __h("input", {"type": "email", "autoComplete": "email", "value": (email), "onInput": (onEmail), "onKeyDown": (onEnter), "style": "height: 46px; padding: 0 2px; border: 0; border-bottom: 1.5px solid rgba(22,34,76,0.6); background: transparent; font-size: 17px"})), __h("label", {"style": "display: flex; flex-direction: column; gap: 2px; font-size: 16px; font-weight: 700"}, "이름 · 회사 (선택)", __h("input", {"type": "text", "autoComplete": "organization", "value": (who), "onInput": (onWho), "style": "height: 46px; padding: 0 2px; border: 0; border-bottom: 1.5px solid rgba(22,34,76,0.6); background: transparent; font-size: 17px"}))), __h("button", {"type": "button", "role": "checkbox", "aria-checked": (intro), "onClick": (toggleIntro), "style": "align-self: flex-start; display: inline-flex; align-items: center; gap: 10px; min-height: 46px; padding: 0; border: 0; background: transparent; font: inherit; font-size: 17px; font-weight: 500; color: inherit; text-align: left; cursor: pointer"}, __h("span", {"aria-hidden": "true", "style": "position: relative; flex: none; width: 22px; height: 22px; border: 1.5px solid #16224C; background: rgba(255,255,255,0.6)"}, __h("svg", {"width": "30", "height": "28", "viewBox": "0 0 30 28", "style": (introMark)}, __h("path", {"d": "M4 14 L12 22 L27 3", "fill": "none", "stroke": "#D5311F", "stroke-width": "3.4", "stroke-linecap": "round", "stroke-linejoin": "round"}))), "회사소개서(작업 사례) 함께 받기"), __h("button", {"type": "button", "class": "tap", "onClick": (toggleMore), "aria-expanded": (more), "style": "align-self: flex-start; min-height: 48px; padding: 0 18px; border: 1.5px solid #16224C; border-radius: 3px; background: transparent; font: inherit; font-size: 15px; font-weight: 700; color: inherit"}, __t(moreLabel)), ((more) ? [__h("div", {"style": "display: flex; flex-direction: column; gap: 30px"}, __h("div", {"style": "display: flex; flex-wrap: wrap; align-items: center; gap: 8px 20px"}, __h("ol", {"class": "film-h", "aria-hidden": "true", "style": "flex: 1 1 280px; max-width: 420px; margin: 0; list-style: none; padding: 22px 12px 12px; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; transform: rotate(-0.8deg)"}, ((dev) || []).map(function(d){ return [__h("li", {"style": (d.frameStyle)}, __h("svg", {"width": "22", "height": "20", "viewBox": "0 0 24 22", "style": (d.markStyle)}, __h("path", {"d": "M3 12 C 6 14, 8 17, 10 19 C 13 12, 17 6, 22 3", "fill": "none", "stroke": "#D5311F", "stroke-width": "3.4", "stroke-linecap": "round", "stroke-linejoin": "round"})), __h("span", {"style": "font-size: 15px; font-weight: 700; white-space: nowrap"}, __t(d.label)))]; })), __h("p", {"aria-live": "polite", "style": "margin: 0; font-size: 16px; line-height: 1.5; font-weight: 700"}, __t(devNote))), __h("label", {"style": "display: flex; flex-direction: column; gap: 2px; font-size: 16px; font-weight: 700"}, __h("span", {}, __h("span", {"aria-hidden": "true", "style": "font-weight: 900"}, "2. "), "누구에게 보여주나요?"), __h("input", {"type": "text", "value": (audience), "onInput": (on_audience), "placeholder": (phAud), "style": "height: 46px; padding: 0 2px; border: 0; border-bottom: 1.5px solid rgba(22,34,76,0.6); background: transparent; font-size: 17px"})), __h("label", {"style": "display: flex; flex-direction: column; gap: 2px; font-size: 16px; font-weight: 700"}, __h("span", {}, __h("span", {"aria-hidden": "true", "style": "font-weight: 900"}, "3. "), "꼭 담아야 할 말은?"), __h("input", {"type": "text", "value": (must), "onInput": (on_must), "placeholder": (phMust), "style": "height: 46px; padding: 0 2px; border: 0; border-bottom: 1.5px solid rgba(22,34,76,0.6); background: transparent; font-size: 17px"})), __h("label", {"style": "display: flex; flex-direction: column; gap: 2px; font-size: 16px; font-weight: 700"}, __h("span", {}, __h("span", {"aria-hidden": "true", "style": "font-weight: 900"}, "4. "), "어떤 톤을 지키고 싶으세요?"), __h("input", {"type": "text", "value": (tone), "onInput": (on_tone), "placeholder": "예: 차분하고 믿음직하게", "style": "height: 46px; padding: 0 2px; border: 0; border-bottom: 1.5px solid rgba(22,34,76,0.6); background: transparent; font-size: 17px"})), __h("label", {"style": "display: flex; flex-direction: column; gap: 2px; font-size: 16px; font-weight: 700"}, __h("span", {}, __h("span", {"aria-hidden": "true", "style": "font-weight: 900"}, "5. "), "언제까지 필요하세요?"), __h("input", {"type": "text", "value": (due), "onInput": (on_due), "placeholder": (phDue), "style": "height: 46px; padding: 0 2px; border: 0; border-bottom: 1.5px solid rgba(22,34,76,0.6); background: transparent; font-size: 17px"})), __h("div", {"role": "group", "aria-label": "분야", "style": "display: flex; flex-direction: column; gap: 4px"}, __h("span", {"style": "font-size: 16px; font-weight: 700"}, "분야"), __h("div", {"style": "display: flex; flex-wrap: wrap; gap: 0 24px"}, ((tracks) || []).map(function(t){ return [__h("button", {"type": "button", "role": "checkbox", "aria-checked": (t.on), "onClick": (t.pick), "style": "display: inline-flex; align-items: center; gap: 10px; min-height: 46px; padding: 0; border: 0; background: transparent; font-size: 17px; font-weight: 500; cursor: pointer"}, __h("span", {"aria-hidden": "true", "style": "position: relative; width: 22px; height: 22px; border: 1.5px solid #16224C; background: rgba(255,255,255,0.6)"}, __h("svg", {"width": "30", "height": "28", "viewBox": "0 0 30 28", "style": (t.mark)}, __h("path", {"d": "M4 14 L12 22 L27 3", "fill": "none", "stroke": "#D5311F", "stroke-width": "3.4", "stroke-linecap": "round", "stroke-linejoin": "round"}))), __t(t.label))]; }))))] : null))] : null)), __h("div", {"aria-hidden": "true", "style": "position: relative; height: 0; border-top: 2px dashed rgba(22,34,76,0.45)"}, __h("span", {"class": "paper", "style": "position: absolute; left: -11px; top: -12px; width: 22px; height: 22px; border-radius: 50%; background-color: #ECEAE5"}), __h("span", {"class": "paper", "style": "position: absolute; right: -11px; top: -12px; width: 22px; height: 22px; border-radius: 50%; background-color: #ECEAE5"})), __h("div", {"style": "padding: clamp(20px, 3vw, 32px) clamp(24px, 6vw, 80px) clamp(28px, 4vw, 44px)"}, ((showForm) ? [__h("div", {"style": "display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 32px"}, __h("div", {"style": "flex: 1 1 260px; display: flex; flex-direction: column; gap: 8px; font-size: 15px"}, ((hasError) ? [__h("p", {"role": "alert", "style": "margin: 0; color: #8E2A1C; font-size: 16px; font-weight: 700"}, __t(error))] : null), __h("span", {}, __t(stubNote)), __h("span", {}, "메일이 편하면 ", __h("a", {"href": "mailto:info@opsmedia.co.kr", "style": "font-weight: 700; text-decoration: underline"}, "info@opsmedia.co.kr"))), __h("div", {"ref": (loadRef), "style": "position: relative; flex: 1 1 280px; min-width: 240px; max-width: 420px; height: 68px; border-radius: 4px; overflow: hidden; user-select: none; -webkit-user-select: none; touch-action: pan-y; background: repeating-linear-gradient(90deg, #F1EFE9 0 9px, rgba(0,0,0,0) 9px 30px) 12px 7px / calc(100% - 24px) 7px no-repeat, #16224C; box-shadow: 0 1px 2px rgba(22,34,76,0.3), 0 14px 22px -14px rgba(22,34,76,0.6)"}, __h("div", {"data-load-fill": "1", "aria-hidden": "true", "style": "position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: rgba(251,250,247,0.18)"}), __h("span", {"data-load-text": "1", "aria-hidden": "true", "style": "position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: 8px 12px 0 68px; color: #FFFFFF; font-size: 16px; font-weight: 700; pointer-events: none"}, "밀어서 필름 걸기"), __h("button", {"type": "button", "data-load-knob": "1", "aria-label": "의뢰서 보내기", "style": "position: absolute; left: 4px; top: 4px; width: 60px; height: 60px; padding: 0; border: 0; border-radius: 50%; background: transparent; cursor: grab; touch-action: none"}, __h("svg", {"data-load-reel": "1", "aria-hidden": "true", "width": "60", "height": "60", "viewBox": "0 0 60 60", "style": "display: block"}, __h("circle", {"cx": "30", "cy": "30", "r": "29", "fill": "#FBFAF7"}), __h("circle", {"cx": "30", "cy": "30", "r": "29", "fill": "none", "stroke": "#D5311F", "stroke-width": "2.5"}), __h("circle", {"cx": "30", "cy": "14", "r": "7.5", "fill": "#16224C"}), __h("circle", {"cx": "43.9", "cy": "38", "r": "7.5", "fill": "#16224C"}), __h("circle", {"cx": "16.1", "cy": "38", "r": "7.5", "fill": "#16224C"}), __h("circle", {"cx": "30", "cy": "30", "r": "4", "fill": "#D5311F"})))))] : null), ((sent) ? [__h("div", {"role": "status", "style": "display: flex; flex-wrap: wrap; align-items: center; gap: 20px 32px"}, __h("span", {"style": "display: inline-flex; padding: 10px 18px; border: 3px solid #D5311F; border-radius: 4px; color: #D5311F; font-size: 24px; font-weight: 900; letter-spacing: 0.08em; transform: rotate(-6deg)"}, "작성 끝"), __h("div", {"style": "flex: 1 1 260px; display: flex; flex-direction: column; gap: 6px"}, __h("p", {"style": "margin: 0; font-size: clamp(22px, 2.6vw, 28px); line-height: 1.35; font-weight: 900; letter-spacing: -0.02em"}, "메일 앱에서 보내기만 누르면 접수됩니다."), __h("p", {"style": "margin: 0; font-size: 17px; line-height: 1.7"}, __t(sentLead), __h("strong", {}, __t(email)), __t(sentTail))), __h("div", {"style": "display: flex; flex-wrap: wrap; gap: 12px"}, __h("a", {"class": "cta", "href": (mailHref), "style": "display: inline-flex; align-items: center; min-height: 48px; padding: 0 22px; border-radius: 3px; background: #16224C; color: #FFFFFF; font-size: 15px; font-weight: 700"}, "메일 앱 다시 열기"), __h("button", {"type": "button", "onClick": (reset), "style": "min-height: 48px; padding: 0 22px; border: 1.5px solid #16224C; border-radius: 3px; background: transparent; font-size: 15px; font-weight: 700; cursor: pointer"}, "새 의뢰서")))] : null))))), __h("footer", {"style": "position: relative; background: linear-gradient(135deg, #16224C, #123457); color: rgba(255,255,255,0.86)"}, __h("div", {"style": "max-width: 1200px; margin: 0 auto; padding: 40px clamp(24px, 6vw, 80px); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px; font-size: 14px; line-height: 1.8"}, __h("div", {"style": "display: flex; flex-direction: column; gap: 16px"}, __h("img", {"src": "assets/ops-logo-white-s.png", "alt": "ops", "style": "width: 86px; height: 44px; display: block"}), __h("div", {}, "옵스미디어 · 대표 강지민", __h("br", {}), "사업자등록번호 105-72-00355", __h("br", {}), "서울특별시 강남구 삼성동 70-3 2층", __h("br", {}), __h("a", {"href": "mailto:info@opsmedia.co.kr", "style": "color: #FFFFFF; font-weight: 700"}, "info@opsmedia.co.kr"))), __h("span", {}, "© 2026 옵스미디어"))))]; } }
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
    this.state = { folder: '교육영상', track: '', due: '', purpose: '', audience: '', tone: '', must: '', email: '', who: '', error: '', sent: false, canOpen: false, more: false, intro: false, line: '', mk: 0, mkAnim: false, shot: 0, tele: 0, heroK: 0, stampK: 0, c1: false, c2: false, countN: 200 };
  }
  renderVals() {
    const s = this.state;
    const FAQ = [
      { q: '어떤 영상을 만드나요?', a: '교육영상(강의 · 강좌 · 사내 교육)과 법률영상(변호사 · 로펌 영상 마케팅, 법률 쇼츠 · 사건 해설)을 만듭니다.' },
      { q: 'AI로만 만드나요?', a: 'AI 생성과 실사 촬영을 함께 씁니다. 결과물은 한 컷씩 손으로 검수합니다.' },
      { q: '의뢰하려면 무엇을 준비해야 하나요?', a: '만들고 싶은 영상 한 줄과 회신받을 이메일만 있으면 됩니다.' },
      { q: '견적은 언제, 어떻게 받나요?', a: '영업일 1~3일 안에 1차 기획안과 견적을 보내드립니다. 가격은 영상마다 다른 개별 견적입니다.' },
      { q: '작업 사례를 볼 수 있나요?', a: '고객사 보호를 위해 사이트에는 공개하지 않고, 회사소개서로 따로 보내드립니다.' },
      { q: '법률영상의 광고 문구도 점검하나요?', a: '네. 법률영상은 광고 문구를 자체 점검합니다.' }
    ];
    const FOLDERS = {
      '교육영상': { lead: '강의 · 강좌 · 사내 교육', items: ['기획과 카피', 'AI 생성 + 실사 촬영', '쇼츠 파생 편집'] },
      '법률영상': { lead: '변호사 · 로펌 영상 마케팅', items: ['법률 쇼츠 · 사건 해설', '광고 문구 자체 점검'] }
    };
    const tab = (on) => 'min-height: 64px; padding: 0 12px; border: 0; border-radius: 2px; font: inherit; font-size: clamp(18px, 2vw, 22px); font-weight: 900; letter-spacing: -0.01em; transition: background-color .35s ease, color .35s ease; ' + (on ? 'background-color: #FBFAF7; color: #16224C' : 'background-color: rgba(251,250,247,0.12); color: rgba(255,255,255,0.82)');
    const folders = Object.keys(FOLDERS).map((name) => ({
      name, on: s.folder === name, tabStyle: tab(s.folder === name), pick: () => this.setState({ folder: name })
    }));
    const mark = (on) => 'position: absolute; left: -2px; top: -9px; pointer-events: none; opacity: ' + (on ? 1 : 0);
    const boxes = (key, labels) => labels.map((label) => ({
      label, on: s[key] === label, mark: mark(s[key] === label),
      pick: () => this.setState({ [key]: s[key] === label ? '' : label })
    }));
    const dev = [['목적', s.purpose], ['대상', s.audience], ['할 말', s.must], ['톤', s.tone], ['기한', s.due]].map(([label, v]) => {
      const on = !!String(v || '').trim();
      return {
        label, on,
        frameStyle: 'aspect-ratio: 1 / 1; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; border-radius: 2px; transition: background-color .5s ease, color .5s ease; ' + (on ? 'background-color: #FBFAF7; color: #16224C' : 'background-color: rgba(251,250,247,0.12); color: rgba(255,255,255,0.78)'),
        markStyle: 'transition: transform .35s ease .15s, opacity .35s ease .15s; ' + (on ? 'opacity: 1; transform: scale(1)' : 'opacity: 0; transform: scale(0.3)')
      };
    });
    const done = dev.filter((d) => d.on).length;
    const incl = ['기획과 카피', '구성안과 콘티', '촬영 · AI 생성', '편집', '수정'].map((t, k) => {
      const dl = (0.3 + k * 0.12).toFixed(2) + 's';
      return {
        t,
        rowStyle: 'display: flex; align-items: flex-start; gap: 10px; transition: opacity .4s ease ' + dl + '; opacity: ' + (s.canOpen ? 1 : 0.3),
        markStyle: 'flex: none; margin-top: 2px; transition: transform .3s ease ' + dl + ', opacity .3s ease ' + dl + '; ' + (s.canOpen ? 'opacity: 1; transform: scale(1)' : 'opacity: 0; transform: scale(0.2)')
      };
    });
    const mk = s.mk, an = s.mkAnim;
    const STEP = [
      ['로딩', 'assets/gpt7-load.webp', '목적'],
      ['결합', 'assets/gpt7-splice.webp', '대상'],
      ['촬영', 'assets/gpt7-shoot.webp', '할 말'],
      ['텔레시네', 'assets/gpt7-telecine.webp', '톤'],
      ['편집', 'assets/gpt7-cut.webp', '기한']
    ];
    const steps = STEP.map(([name, img, plan], k) => ({
      name, img, plan,
      off: !(k < mk), aria: plan + ' (' + name + ')' + (k < mk ? ' 다시 하기' : ''),
      go: () => { if (k < this.state.mk && !this.state.mkAnim) this.setState({ mk: k, mkAnim: false, shot: 0, tele: 0 }); },
      planStyle: 'font-size: 12px; line-height: 1.2; font-weight: 700; white-space: nowrap; color: ' + (k < mk ? '#D5311F' : 'rgba(22,34,76,0.6)'),
      imgStyle: 'width: 100%; aspect-ratio: 4 / 3; display: block; background: url(' + img + ') center / contain no-repeat; transition: opacity .6s ease, transform .6s ease; ' + (k < mk ? 'opacity: 1; transform: none' : 'opacity: 0.08; transform: scale(0.9)'),
      labelStyle: 'font-size: clamp(13px, 3.3vw, 15px); font-weight: 700; letter-spacing: -0.03em; white-space: nowrap; padding-bottom: 2px; border-bottom: 3px solid ' + (k === mk ? '#D5311F' : 'rgba(0,0,0,0)') + '; color: ' + (k <= mk ? '#16224C' : 'rgba(22,34,76,0.72)')
    }));
    const pad = (n) => (n < 10 ? '0' : '') + n;
    const piece = 'position: absolute; top: 0; transition: all .55s cubic-bezier(.2,.8,.2,1); ';
    const later = (fn, ms) => setTimeout(fn, ms);
    const buzz = (ms) => { try { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(ms); } catch (err) {} };
    const finish = (n) => { buzz(n === 5 ? [18, 40, 18] : 12); this.setState({ mk: n, mkAnim: false }); };
    const send = (doc) => {
      const st = this.state;
      if (!st.purpose.trim() && !st.intro) { this.setState({ error: '영상으로 이루고 싶은 것을 한 줄만 적어주세요.' }); return false; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(st.email.trim())) { this.setState({ error: '회신받을 이메일 주소를 확인해주세요.' }); return false; }
      const href = this.renderVals().mailHref;
      buzz(20);
      this.setState({ error: '', sent: true });
      doc.defaultView.setTimeout(() => { try { const a = doc.createElement('a'); a.href = href; a.style.display = 'none'; doc.body.appendChild(a); a.click(); a.remove(); } catch (err) {} }, 450);
      return true;
    };
    return {
      faq: FAQ,
      folders, folderLead: FOLDERS[s.folder].lead, folderItems: FOLDERS[s.folder].items,
      plainStyle: 'position: absolute; inset: 0; width: 100%; height: 100%; display: block; object-fit: contain; object-position: left bottom; transition: opacity 0.4s ease; opacity: ' + (s.folder === '법률영상' ? 0 : 1),
      robeStyle: 'position: absolute; inset: 0; width: 100%; height: 100%; display: block; object-fit: contain; object-position: left bottom; transition: opacity 0.4s ease; opacity: ' + (s.folder === '법률영상' ? 1 : 0),
      formCat: 'mix-blend-mode: multiply; background: no-repeat center / contain; ' + (s.track === '법률영상'
        ? 'width: 154px; height: 170px; margin-top: 14px; background-image: url(assets/gpt7-judge.webp)'
        : 'width: 154px; height: 170px; margin-top: 14px; background-image: url(assets/gpt7-sit.webp)'),
      line: s.line, hasLine: !!s.line.trim(),
      onLine: (e) => {
        const v = e.target.value, st = this.state;
        if (v === st.line) return;
        this.setState(st.purpose === '' || st.purpose === st.line ? { line: v, purpose: v, error: '' } : { line: v });
      },
      phLine: (s.folder === '법률영상' || s.track === '법률영상') ? '예: 이혼 상담 문의 늘리기' : '예: 신입 교육을 10분으로',
      stageCatOn: mk < 5,
      stageCat: 'flex: none; width: clamp(120px, 32vw, 168px); aspect-ratio: 1 / 1; mix-blend-mode: multiply; background: url(' + STEP[Math.min(mk, 4)][1] + ') no-repeat center / contain; animation: ' + (mk % 2 ? 'catInB' : 'catInA') + ' .4s ease both',
      mkCount: mk < 5 ? (mk + 1) + ' / 5' : '컷을 누르면 다시 보기',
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
      ph1: (s.folder === '법률영상' || s.track === '법률영상') ? '예: 이혼 상담 문의를 영상으로 늘리고 싶어요' : '예: 신입 사원 교육을 10분 영상으로 줄이고 싶어요',
      phAud: (s.folder === '법률영상' || s.track === '법률영상') ? '예: 이혼을 고민하는 30~40대' : '예: 올해 입사한 신입 사원',
      phMust: (s.folder === '법률영상' || s.track === '법률영상') ? '예: 첫 상담 무료, 변호사가 직접 답변' : '예: 안전 수칙 세 가지',
      phDue: (s.folder === '법률영상' || s.track === '법률영상') ? '예: 다음 달 채널 개설 전' : '예: 3월 신입 교육 전',
      planLine: s.line.trim() || '의뢰서에 한 줄만 적어주세요.',
      planLineStyle: 'margin: 0; min-width: 0; overflow-wrap: anywhere; ' + (s.line.trim() ? 'font-weight: 700' : 'color: rgba(22,34,76,0.72)'),
      planBtn: s.line.trim() ? '이 한 줄로 의뢰서 쓰기' : '의뢰서에 한 줄 적기',
      planGo: (e) => {
        const v = this.state.line.trim();
        if (v) this.setState({ purpose: v, error: '', sent: false });
        const el = e && e.currentTarget && e.currentTarget.ownerDocument.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      intro: s.intro, introMark: mark(s.intro),
      toggleIntro: () => this.setState({ intro: !s.intro, error: '' }),
      askIntro: (e) => {
        this.setState({ intro: true, sent: false, error: '' });
        const el = e && e.currentTarget && e.currentTarget.ownerDocument.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      stubNote: s.intro && !s.purpose.trim() ? '회사소개서만 받으시려면 이메일만 적어주세요.' : s.intro ? '영업일 1~3일 안에 1차 기획안과 견적, 회사소개서를 보내드립니다.' : '영업일 1~3일 안에 1차 기획안과 견적을 보내드립니다.',
      sentLead: s.purpose.trim() ? '영업일 1~3일 안에 ' : '',
      sentTail: s.purpose.trim() ? (s.intro ? ' 으로 1차 기획안과 견적, 회사소개서를 보내드립니다.' : ' 으로 1차 기획안과 견적을 보내드립니다.') : ' 으로 회사소개서를 보내드립니다.',
      sendFolder: (e) => {
        this.setState({ track: s.folder, sent: false });
        const el = e && e.currentTarget && e.currentTarget.ownerDocument.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      tracks: boxes('track', ['교육영상', '법률영상']),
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
        if (!st.purpose.trim()) return stop('영상으로 이루고 싶은 것을 한 줄만 적어주세요.');
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(st.email.trim())) return stop('회신받을 이메일 주소를 확인해주세요.');
        this.setState({ error: '', sent: true });
      },
      mailHref: 'mailto:info@opsmedia.co.kr?subject=' + encodeURIComponent((s.purpose.trim() ? '[의뢰서] ' : '[회사소개서 요청] ') + (s.who.trim() || s.email.trim())) + '&body=' + encodeURIComponent([
        '회사소개서: ' + (s.intro ? '요청' : '-'),
        '1. 이루고 싶은 것: ' + s.purpose.trim(),
        '2. 보여줄 사람: ' + s.audience.trim(),
        '3. 꼭 담을 말: ' + s.must.trim(),
        '4. 지킬 톤: ' + s.tone.trim(),
        '5. 기한: ' + s.due.trim(),
        '분야: ' + (s.track || '-'),
        '회신 이메일: ' + s.email.trim(),
        '이름 · 회사: ' + (s.who.trim() || '-')
      ].join('\n')),
      onEnter: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.renderVals().submit(); } },
      reset: () => this.setState({ track: '', due: '', purpose: '', audience: '', tone: '', must: '', email: '', who: '', error: '', sent: false, intro: false }),
      dev, devNote: done === 0 ? '답하면 한 컷씩 현상됩니다' : done === 5 ? '다섯 컷, 다 찍었습니다!' : done + ' / 5 컷',
      incl, canOpen: s.canOpen,
      toggleCan: () => this.setState({ canOpen: !this.state.canOpen }),
      lidStyle: 'position: absolute; inset: 0; border: 0; padding: 0; font: inherit; color: inherit; cursor: pointer; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 50% 50%, #DCDBD6 0 56%, #B6B5AF 56% 57.5%, #D3D2CC 57.5% 86%, #ABAAA4 86% 87.5%, #C8C7C1 87.5% 100%); box-shadow: 0 2px 3px rgba(22,34,76,0.25), 0 14px 22px -14px rgba(22,34,76,0.5); transition: transform .8s cubic-bezier(.2,.8,.2,1); transform-origin: 28% 28%; ' + (s.canOpen ? 'transform: translate(-9%, -13%) rotate(-16deg)' : 'transform: none'),
      canRef: (el) => {
        if (!el || el.__io) return;
        el.__io = true;
        const w = el.ownerDocument.defaultView;
        const open = () => this.setState({ canOpen: true });
        if (!w || !w.IntersectionObserver) { setTimeout(open, 0); return; }
        const io = new w.IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { open(); io.disconnect(); } }, { threshold: 0.6 });
        io.observe(el);
      },
      more: s.more, moreLabel: s.more ? '접기' : '더 적기 (선택)', toggleMore: () => this.setState({ more: !this.state.more }),
      hasTrack: !!s.track, trackNote: s.track ? s.track + ' 의뢰서' : '',
      steps,
      st0: mk === 0, st1: mk === 1, st2: mk === 2, st3: mk === 3, st4: mk === 4, st5: mk >= 5,
      mkHint: ['목적 · 만들고 싶은 영상 한 줄을 필름에 겁니다', '대상 · 그 한 줄을 볼 사람과 잇습니다', '할 말 · 꼭 담을 말을 스물네 컷에 찍습니다', '톤 · 다이얼을 끝까지 밀어 색을 입힙니다', '기한 · 점선을 손가락으로 그어 자릅니다', '다섯 공정, 실제로는 저희가 합니다'][Math.min(mk, 5)],
      mkBtn: ['필름 걸기', '테이프로 잇기', '촬영', '', '가위로 자르기'][Math.min(mk, 4)],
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
      mkReset: () => this.setState({ mk: 0, mkAnim: false, shot: 0, tele: 0 }),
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
      s1tape: 'position: absolute; left: 50%; top: -9px; width: 76px; height: 64px; margin-left: -38px; background: rgba(235,226,196,0.9); box-shadow: 0 1px 2px rgba(22,34,76,0.3); transition: transform .35s ease .4s, opacity .2s ease .4s; ' + (an ? 'opacity: 1; transform: rotate(-3deg) scaleX(1)' : 'opacity: 0; transform: rotate(-3deg) scaleX(0.1)'),
      recStyle: 'position: absolute; left: 8px; top: 6px; padding: 1px 8px; border-radius: 3px; background: #D5311F; color: #FFFFFF; font-size: 14px; font-weight: 900; letter-spacing: 0.06em; ' + (an ? 'animation: rec .7s linear infinite' : 'opacity: 0.25'),
      shotText: pad(s.shot) + ' / 24컷',
      teleImg: 'position: absolute; left: 6%; top: 14%; width: 88%; height: 72%; object-fit: contain; transition: clip-path .12s linear; -webkit-clip-path: inset(0 ' + (100 - s.tele) + '% 0 0); clip-path: inset(0 ' + (100 - s.tele) + '% 0 0)',
      teleLine: 'position: absolute; top: 0; bottom: 0; width: 3px; background: #D5311F; left: ' + Math.min(98, s.tele) + '%; opacity: ' + (s.tele > 0 && s.tele < 100 ? 1 : 0),
      s4a: piece + 'top: 14px; left: 0; width: 58%; transform-origin: right center; transform: ' + (an ? 'translate(-8px, -4px) rotate(-3deg)' : 'none'),
      s4b: piece + 'top: 14px; left: 58%; width: 42%; transform-origin: left center; transform: ' + (an ? 'translate(12px, 8px) rotate(5deg)' : 'none'),
      s4mark: 'position: absolute; left: 58%; top: 0; height: 70px; margin-left: -2px; border-left: 4px dashed #D5311F; transition: opacity .3s ease; opacity: ' + (an ? 0 : 1),
      s4txt: 'position: absolute; left: 58%; top: -14px; margin-left: 10px; color: #D5311F; font-size: 34px; line-height: 1; transition: opacity .3s ease .25s, transform .3s ease .25s; ' + (an ? 'opacity: 1; transform: rotate(-8deg) scale(1)' : 'opacity: 0; transform: rotate(-8deg) scale(0.6)'),
      heroStyle: 'width: 100%; max-width: 330px; display: flex; flex-direction: column; gap: 10px; transition: transform .28s cubic-bezier(.3,1.6,.5,1); transform: rotate(' + (s.heroK % 2 ? -2.5 : 2) + 'deg) translateY(' + (s.heroK % 2 ? -6 : 0) + 'px)',
      heroRef: (el) => { if (el) { this._hero = el; el.muted = true; const p = el.play && el.play(); if (p && p.catch) p.catch(() => {}); } },
      heroTap: () => { const v = this._hero; try { if (v && v.duration) v.currentTime = (v.currentTime + 2.6) % v.duration; } catch (err) {} this.setState({ heroK: this.state.heroK + 1 }); },
      heroKey: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.renderVals().heroTap(); } },
      stampTap: () => this.setState({ stampK: this.state.stampK + 1 }),
      stampStyle: 'display: flex; align-items: center; gap: 8px; padding: 6px 18px 6px 10px; border: 2.5px solid #D5311F; border-radius: 999px; background: transparent; font: inherit; transition: transform .25s cubic-bezier(.3,1.8,.5,1); transform: rotate(' + [4, -7, 9, -3][s.stampK % 4] + 'deg) scale(' + (s.stampK % 2 ? 1.12 : 1) + ')',
      todo: [['c1', '만들고 싶은 영상, 한 줄 적기'], ['c2', '받은 기획안에서 하나 고르기']].map(([k, t]) => ({
        t, on: !!s[k], pick: () => this.setState({ [k]: !this.state[k] }),
        mark: 'position: absolute; left: 1px; top: -7px; transition: transform .25s ease, opacity .25s ease; ' + (s[k] ? 'opacity: 1; transform: scale(1)' : 'opacity: 0; transform: scale(0.3)')
      })),
      doneStyle: 'margin: 0; align-self: flex-start; color: #D5311F; font-size: 28px; line-height: 1.1; transform-origin: left center; transition: transform .3s cubic-bezier(.3,1.8,.5,1); transform: rotate(-3deg) scale(' + (s.c1 && s.c2 ? 1.35 : 1) + ')',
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
          if (drag) end();
          drag = true; moved = false; x0 = e.clientX - x; knob.style.cursor = 'grabbing';
          try { knob.setPointerCapture(e.pointerId); } catch (err) {}
          d.addEventListener('pointermove', move);
          d.addEventListener('pointerup', end);
          d.addEventListener('pointercancel', end);
        });
        knob.addEventListener('lostpointercapture', () => { if (drag) end(); });
        knob.addEventListener('click', (e) => {
          if (e.detail === 0) { fire(); return; }
          if (!moved) { put(30, true); w.setTimeout(() => put(0, true), 280); }
        });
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
