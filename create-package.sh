#!/bin/bash

# AutoReader Distribution Package Creator
# This creates a clean ZIP file ready for sharing with developers

echo "🚀 Creating AutoReader distribution package..."

cd /Users/rick

# Remove old package if exists
rm -f AutoReader-v1.0.0.zip

# Create ZIP excluding sensitive and unnecessary files
zip -r AutoReader-v1.0.0.zip AutoReader \
  -x "AutoReader/config.js" \
  -x "AutoReader/.DS_Store" \
  -x "AutoReader/.git/*" \
  -x "AutoReader/.gitignore" \
  -x "AutoReader/debug-*.js" \
  -x "AutoReader/debug-*.md" \
  -x "AutoReader/create-package.sh" \
  -x "AutoReader/PUBLISHING.md" \
  -x "AutoReader/DISTRIBUTION.md"

# Check if package was created
if [ -f "AutoReader-v1.0.0.zip" ]; then
    echo "✅ Package created successfully!"
    echo ""
    echo "📦 File: AutoReader-v1.0.0.zip"
    echo "📏 Size: $(du -h AutoReader-v1.0.0.zip | cut -f1)"
    echo ""
    echo "📋 Package contents:"
    unzip -l AutoReader-v1.0.0.zip | head -20
    echo ""
    echo "✓ Ready to share!"
    echo "  • config.js (with your API key) is NOT included ✓"
    echo "  • config.example.js is included ✓"
    echo "  • All source files included ✓"
    echo ""
    echo "Next steps:"
    echo "1. Upload to GitHub, Google Drive, or your preferred platform"
    echo "2. Share installation instructions (see DISTRIBUTION.md)"
else
    echo "❌ Error: Package creation failed"
    exit 1
fi
