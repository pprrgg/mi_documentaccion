#!/bin/bash
PUBLIC_DIR="public/html"
DOCS_DIR="src/content/docs/pp"

echo "Sincronizando y creando estructura..."
rm -rf "$DOCS_DIR"
mkdir -p "$DOCS_DIR"

find "$PUBLIC_DIR" -name "*.html" | while read -r html_file; do
    rel_path=${html_file#$PUBLIC_DIR/}
    mdx_file="$DOCS_DIR/${rel_path%.html}.mdx"
    mkdir -p "$(dirname "$mdx_file")"
    filename=$(basename "${rel_path%.html}")

    cat <<INNEREOF > "$mdx_file"
---
title: ${filename^}
tableOfContents: false
---
import FullWidthIframe from '@components/FullWidthIframe.astro';

<FullWidthIframe src="/html/$rel_path" title="$filename" />
INNEREOF
done
echo "Sincronización completada."
