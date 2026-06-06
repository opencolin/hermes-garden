// Design DNA extractor — run via `browse eval`. Pulls design tokens, fonts,
// colors, type scale, and motion hints from the live page.
(() => {
  const out = {};
  out.url = location.href;
  out.title = document.title;

  // 1. CSS custom properties (the design system, if exposed)
  const vars = {};
  for (const sheet of Array.from(document.styleSheets)) {
    let rules;
    try { rules = sheet.cssRules; } catch (e) { continue; }
    if (!rules) continue;
    for (const rule of Array.from(rules)) {
      if (rule.style) {
        for (const prop of Array.from(rule.style)) {
          if (prop.startsWith('--')) {
            vars[prop] = rule.style.getPropertyValue(prop).trim();
          }
        }
      }
    }
  }
  out.cssVars = vars;

  // 2. Fonts actually rendered
  const fonts = {};
  const colors = {};
  const bgs = {};
  const sizes = {};
  const weights = {};
  const radii = {};
  const shadows = {};
  const transitions = {};
  const els = document.querySelectorAll('body *');
  els.forEach(el => {
    const s = getComputedStyle(el);
    const tag = el.tagName.toLowerCase();
    if (s.fontFamily) fonts[s.fontFamily] = (fonts[s.fontFamily] || 0) + 1;
    if (s.color) colors[s.color] = (colors[s.color] || 0) + 1;
    if (s.backgroundColor && s.backgroundColor !== 'rgba(0, 0, 0, 0)') bgs[s.backgroundColor] = (bgs[s.backgroundColor] || 0) + 1;
    if (/^(h1|h2|h3|h4|h5|h6|p|a|span|button|li)$/.test(tag)) {
      const key = tag + ':' + s.fontSize + '/' + s.lineHeight + ' w' + s.fontWeight + ' ls' + s.letterSpacing;
      sizes[key] = (sizes[key] || 0) + 1;
    }
    if (s.fontWeight) weights[s.fontWeight] = (weights[s.fontWeight] || 0) + 1;
    if (s.borderRadius && s.borderRadius !== '0px') radii[s.borderRadius] = (radii[s.borderRadius] || 0) + 1;
    if (s.boxShadow && s.boxShadow !== 'none') shadows[s.boxShadow] = (shadows[s.boxShadow] || 0) + 1;
    if (s.transition && s.transition !== 'all 0s ease 0s') transitions[s.transition] = (transitions[s.transition] || 0) + 1;
  });

  const top = (obj, n) => Object.entries(obj).sort((a,b)=>b[1]-a[1]).slice(0, n).map(([k,v]) => ({ v: k, n: v }));
  out.fonts = top(fonts, 12);
  out.textColors = top(colors, 16);
  out.bgColors = top(bgs, 16);
  out.typeScale = top(sizes, 30);
  out.weights = top(weights, 10);
  out.radii = top(radii, 10);
  out.shadows = top(shadows, 8);
  out.transitions = top(transitions, 12);

  // 3. Motion / animation hints
  const keyframes = [];
  for (const sheet of Array.from(document.styleSheets)) {
    let rules;
    try { rules = sheet.cssRules; } catch (e) { continue; }
    if (!rules) continue;
    for (const rule of Array.from(rules)) {
      if (rule.type === CSSRule.KEYFRAMES_RULE) keyframes.push(rule.name);
    }
  }
  out.keyframes = [...new Set(keyframes)];

  // 4. Loaded fonts (document.fonts)
  try {
    const ff = [];
    document.fonts.forEach(f => ff.push(f.family + ' ' + f.weight + ' ' + f.style));
    out.loadedFonts = [...new Set(ff)];
  } catch (e) { out.loadedFonts = []; }

  // 5. canvas/webgl/video presence (special effects signal)
  out.canvasCount = document.querySelectorAll('canvas').length;
  out.videoCount = document.querySelectorAll('video').length;
  out.svgCount = document.querySelectorAll('svg').length;
  out.webglHint = !!document.querySelector('canvas') && (
    Array.from(document.querySelectorAll('script')).some(s => /three|webgl|gl-matrix|shader|ogl|regl/i.test(s.src || s.textContent || ''))
  );

  // 6. Headline copy (voice/tone)
  out.headings = Array.from(document.querySelectorAll('h1,h2,h3')).slice(0, 30).map(h => h.tagName + ': ' + h.textContent.trim().replace(/\s+/g,' ').slice(0,120));

  return JSON.stringify(out, null, 2);
})()
