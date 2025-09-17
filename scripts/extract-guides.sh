#!/bin/bash

# Extract fieldGuideData from HTML field guide artifacts
echo "▒▒ Extracting Field Guide Data ▒▒"
echo

OUTPUT_DIR="extracted-guides"
mkdir -p "$OUTPUT_DIR"

# Find all field guide HTML files
FILES=$(find /Users/evan/float-hub/claude-exports/recent/artifacts/2025-09-* -type f -name "*.html" | xargs grep -l "const fieldGuideData")

counter=1
for file in $FILES; do
    basename_file=$(basename "$file" .html)
    echo "⏺ Processing: $basename_file"

    # Extract the JavaScript data object
    sed -n '/const fieldGuideData = {/,/^        };/p' "$file" > "$OUTPUT_DIR/${counter}_${basename_file}.js"

    # Add export statement for easier importing
    echo "" >> "$OUTPUT_DIR/${counter}_${basename_file}.js"
    echo "export default fieldGuideData;" >> "$OUTPUT_DIR/${counter}_${basename_file}.js"

    counter=$((counter + 1))
done

echo
echo "✅ Extracted $(($counter - 1)) field guides to $OUTPUT_DIR/"
ls -la "$OUTPUT_DIR/"