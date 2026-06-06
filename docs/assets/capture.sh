#!/usr/bin/env bash
# Usage: bash capture.sh <url> <slug>
# Captures a faithful screenshot + design-token extraction for one page.
set -u
URL="$1"; SLUG="$2"
ROOT="/Users/colin/hermes-garden"
B="$HOME/.claude/skills/gstack/browse/dist/browse"
EXTRACT="$ROOT/docs/assets/extract-design.js"
mkdir -p "$ROOT/docs/research/raw" "$ROOT/docs/assets"

# Realistic headers to defeat bot 403s (idempotent; daemon-state)
$B viewport 1440x900 >/dev/null 2>&1
$B useragent "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36" >/dev/null 2>&1
$B header "Accept-Language:en-US,en;q=0.9" >/dev/null 2>&1
$B header "Referer:https://nousresearch.com/" >/dev/null 2>&1
$B console --clear >/dev/null 2>&1

echo "GOTO: $URL"
$B goto "$URL" 2>&1 | head -1
sleep 4
$B screenshot "$ROOT/docs/assets/$SLUG.png" 2>&1 | tail -1
$B eval "$EXTRACT" > "$ROOT/docs/research/raw/$SLUG.json" 2>/dev/null
echo "ERR403/404: $($B console --errors 2>/dev/null | grep -cE '403|404')"
node -e '
const f=process.argv[1];let d;try{d=require(f)}catch(e){console.log("parse fail",e.message);process.exit(0)}
const j=x=>JSON.stringify(x);
console.log("title:", d.title);
console.log("fonts:", j((d.fonts||[]).map(x=>x.v)));
console.log("textColors:", j((d.textColors||[]).slice(0,6).map(x=>x.v)));
console.log("bgColors:", j((d.bgColors||[]).slice(0,6).map(x=>x.v)));
console.log("weights:", j((d.weights||[]).map(x=>x.v)));
console.log("radii:", j((d.radii||[]).map(x=>x.v)));
console.log("keyframes:", j(d.keyframes||[]));
console.log("transitions:", j((d.transitions||[]).slice(0,4).map(x=>x.v)));
console.log("fx: canvas="+d.canvasCount+" video="+d.videoCount+" svg="+d.svgCount+" webgl="+d.webglHint);
console.log("loadedFonts:", j(d.loadedFonts||[]));
console.log("headings:", j((d.headings||[]).slice(0,16)));
' "$ROOT/docs/research/raw/$SLUG.json"
