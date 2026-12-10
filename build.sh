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
# Core 3.0: optional capabilities are loaded explicitly by site configuration.
for name in core-form core-disclosure core-overlay core-refresh core-documentation core-theme-color; do
  cp "$JS/components/$name.js" "$OUT/$name.js"
done
# Optional native appearance capability; synchronous bootstrap stays separate.
cp "$JS/components/core-appearance-head.js" "$OUT/core-appearance-head.js"
cp "$JS/components/core-appearance.js" "$OUT/core-appearance.js"
cp "$CSS/core-appearance.css" "$OUT/core-appearance.css"
bundle core.css "$CSS/core-base.css" "$CSS/core-v3-extensions.css"
bundle core.js "$JS/components/core-sheet.js" "$JS/privacy/core-consent.js" "$JS/components/core-a11y.js" "$JS/components/core-form.js" "$JS/components/core-disclosure.js" "$JS/components/core-overlay.js" "$JS/components/core-theme-color.js"
bundle core-before-after.css "$CSS/core-before-after.css" "$CSS/core-v3-before-after.css"
bundle core-pwa.css "$CSS/core-v3-install.css"
bundle core-quiz.css "$CSS/core-v3-quiz.css"
bundle core-documentation.css "$CSS/core-v3-documentation.css"

echo "Build complete:"
ls -l "$OUT"
