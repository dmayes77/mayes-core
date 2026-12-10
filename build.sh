#!/bin/sh
# Mayes Core build – writes dist/, the files Webflow loads from jsDelivr by release tag.
# Edit sources in javascript/ and css/, run ./build.sh, commit dist/ with the sources, then tag a release.
set -e
cd "$(dirname "$0")"

JS="javascript"
CSS="css"
OUT="dist"
mkdir -p "$OUT"

echo "Building Mayes Core..."

# v2: old dist files from v1 are removed so a v2 tag never serves a stale v1 module.
rm -f "$OUT"/*.js "$OUT"/*.css "$OUT"/*.html

# Single files (one feature each).
cp "$CSS/core-base.css"                 "$OUT/core-base.css"
cp "$JS/components/core-sheet.js"       "$OUT/core-sheet.js"
cp "$JS/privacy/core-consent.js"        "$OUT/core-consent.js"
cp "$JS/privacy/core-consent-head.html" "$OUT/core-consent-head.html"
cp "$JS/utilities/core-business.js"     "$OUT/core-business.js"
cp "$JS/components/core-install.js"     "$OUT/core-install.js"
cp "$JS/components/core-a11y.js"        "$OUT/core-a11y.js"
cp "$JS/components/core-quiz.js"        "$OUT/core-quiz.js"
cp "$JS/components/core-share.js"       "$OUT/core-share.js"
cp "$JS/components/core-app-head.html"  "$OUT/core-app-head.html"
# Optional module (not in the bundles): load only on sites that use it.
cp "$JS/components/core-before-after.js" "$OUT/core-before-after.js"
cp "$CSS/core-before-after.css"         "$OUT/core-before-after.css"

# Bundles: everything a Core site needs, in load order. One <link> + one <script defer>.
bundle() { # bundle <output> <files...>
  out="$1"; shift
  {
    echo "/* Mayes Core – $(basename "$out") – built from: $* */"
    for f in "$@"; do echo; cat "$f"; done
  } > "$OUT/$out"
}
# Core 3.0 migration candidate. Retain v2 default capability composition pending parity tests.
for name in core-form core-disclosure core-overlay core-refresh core-documentation; do
  cp "$JS/components/$name.js" "$OUT/$name.js"
done
bundle core.css "$CSS/core-base.css" "$CSS/core-v3-extensions.css"
bundle core.js "$JS/components/core-sheet.js" "$JS/privacy/core-consent.js" "$JS/utilities/core-business.js" "$JS/components/core-install.js" "$JS/components/core-a11y.js" "$JS/components/core-quiz.js" "$JS/components/core-share.js" "$JS/components/core-form.js" "$JS/components/core-disclosure.js" "$JS/components/core-overlay.js"
bundle core-before-after.css "$CSS/core-before-after.css" "$CSS/core-v3-before-after.css"
bundle core-pwa.css "$CSS/core-v3-install.css"
bundle core-documentation.css "$CSS/core-v3-documentation.css"

echo "Build complete:"
ls -l "$OUT"
