#!/bin/sh
# Mayes Core checks – run before every commit and release. Exits non-zero on the first failure.
set -e
cd "$(dirname "$0")"
fail(){ echo "FAIL: $*"; exit 1; }

echo "1. JavaScript parses"
for f in javascript/*/*.js dist/*.js; do node --check "$f" || fail "syntax error in $f"; done

echo "2. dist/ is up to date with the sources"
./build.sh >/dev/null
git diff --quiet -- dist || { git --no-pager diff --stat -- dist; fail "dist/ was stale: run ./build.sh and commit dist/"; }
[ -z "$(git ls-files --others --exclude-standard dist)" ] || fail "new files in dist/ are not committed"

echo "3. Core stays product-neutral"
if grep -rniE 'shopflow|detailflow|storesynk|\bsf-[a-z]|window\.ShopFlow|window\.DetailFlow' javascript css; then
  fail "product names found in Core sources"
fi

echo "4. Every module declares a version"
for f in javascript/*/*.js css/*.css; do head -3 "$f" | grep -qE 'v[0-9]+\.[0-9]+\.[0-9]+' || fail "no version header in $f"; done


echo "5. Required bundles exclude optional capabilities"
if grep -nE 'window\.Core(Business|Install|Quiz|Share|Refresh|Documentation|Appearance)[[:space:]]*=' dist/core.js; then
  fail "optional controller in required bundle"
fi
if grep -nE '\.md-styleguide|\.styleguide-demo|\.quiz_|\.install-banner|\.ba-' css/core-v3-extensions.css; then
  fail "capability-specific selector in shared extension"
fi
echo "6. Legacy variable references and tap suppression"
if grep -rn -- '--_core---' css javascript dist; then fail "legacy variable reference"; fi
if grep -nE '\-webkit-tap-highlight-color[[:space:]]*:[[:space:]]*transparent' dist/core.css; then fail "native tap feedback suppressed"; fi
echo "7. Initialization safeguards"
for name in Sheet Consent A11y Form Disclosure Overlay ThemeColor; do
  grep -qE "if[[:space:]]*\([[:space:]]*window\.Core$name[[:space:]]*\)" dist/core.js || fail "missing guard: Core$name"
done
grep -qE 'if[[:space:]]*\([[:space:]]*window\.CoreDocumentation[[:space:]]*\)' dist/core-documentation.js || fail "missing documentation guard"
echo "8. Optional assets exist"
for f in core-business.js core-install.js core-pwa.css core-refresh.js core-before-after.js core-before-after.css core-quiz.js core-quiz.css core-share.js core-documentation.js core-documentation.css core-appearance-head.js core-appearance.js core-appearance.css; do
  [ -s "dist/$f" ] || fail "missing optional asset: $f"
done

echo "9. Browser theme follows native navigation"
if grep -nE 'name="theme-color"[[:space:]]+content="#ffffff"' javascript/components/core-app-head.html dist/core-app-head.html; then fail "hardcoded browser theme"; fi
[ -s dist/core-theme-color.js ] || fail "missing theme-color distribution"
grep -q -- '--_theme---background--page' dist/core-theme-color.js || fail "missing semantic navigation fallback"
echo "All checks passed."
