#!/bin/bash
# Script to generate icon PNG files using ImageMagick or similar
# If you don't have ImageMagick, you can manually create the icons or use an online tool

# Create a simple SVG icon and convert to PNG
cat > icon.svg << 'EOF'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="30" fill="url(#grad)"/>
  <circle cx="40" cy="40" r="15" fill="#FF6B6B"/>
  <circle cx="88" cy="40" r="15" fill="#FFA500"/>
  <circle cx="64" cy="80" r="15" fill="#51CF66"/>
  <circle cx="40" cy="100" r="8" fill="#4ECDC4"/>
  <circle cx="88" cy="100" r="8" fill="#FFD93D"/>
</svg>
EOF

echo "Icon SVG created as icon.svg"
echo "To convert to PNG files, use ImageMagick:"
echo "  convert -density 384 -background none icon.svg -resize 16x16 icon-16.png"
echo "  convert -density 384 -background none icon.svg -resize 48x48 icon-48.png"
echo "  convert -density 384 -background none icon.svg -resize 128x128 icon-128.png"
echo ""
echo "Or use an online converter at: https://cloudconvert.com/svg-to-png"
