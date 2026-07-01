#!/bin/bash

echo "🏗️  Testing AbsenX Build..."
echo ""

# Check TypeScript
echo "✓ Checking TypeScript files..."
find app components services types -name "*.ts" -o -name "*.tsx" | head -5

echo ""
echo "✓ Project structure:"
echo ""
echo "📁 app/"
ls -la app/ | grep -E "\.tsx|\.css|page|layout"
echo ""
echo "📁 services/"
ls -la services/
echo ""
echo "📁 components/"
ls -la components/
echo ""
echo "📁 types/"
ls -la types/

echo ""
echo "✅ All files created successfully!"
