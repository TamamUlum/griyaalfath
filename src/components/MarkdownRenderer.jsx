import React from 'react';

/**
 * Helper untuk mem-parsing inline formatting:
 * **bold**, *italic*, `code`, dan [anchor](url)
 */
export function renderFormattedText(text) {
  if (!text) return null;

  const tokenRegex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }

    const fullMatch = match[0];
    if (fullMatch.startsWith('[') && match[2] && match[3]) {
      const linkText = match[2];
      const linkUrl = match[3];
      parts.push(
        <a
          key={`link-${match.index}`}
          href={linkUrl}
          className="single-post-inline-link"
          target={linkUrl.startsWith('http') ? '_blank' : '_self'}
          rel={linkUrl.startsWith('http') ? 'noopener noreferrer' : ''}
          style={{ color: '#d97706', fontWeight: 600, textDecoration: 'underline' }}
        >
          {linkText}
        </a>
      );
    } else if (fullMatch.startsWith('**') && match[4]) {
      parts.push(
        <strong key={`bold-${match.index}`} style={{ color: '#0f172a', fontWeight: 700 }}>
          {match[4]}
        </strong>
      );
    } else if (fullMatch.startsWith('*') && match[5]) {
      parts.push(
        <em key={`italic-${match.index}`}>
          {match[5]}
        </em>
      );
    } else if (fullMatch.startsWith('`') && match[6]) {
      parts.push(
        <code
          key={`code-${match.index}`}
          style={{
            backgroundColor: '#f1f5f9',
            padding: '2px 6px',
            borderRadius: '4px',
            fontSize: '0.9em',
            fontFamily: 'monospace',
          }}
        >
          {match[6]}
        </code>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts;
}

/**
 * Parser Markdown Block-Level Khusus Konten Editorial Plafon PVC Solo
 * Mendukung H2, H3, H4, Tables, Unordered & Ordered Lists, Blockquotes, HR, dan Paragraphs (rata kanan-kiri)
 */
export default function MarkdownRenderer({ content, toc = [] }) {
  if (!content) return null;

  const lines = content.split(/\r?\n/);
  const blocks = [];
  let i = 0;
  let h2Counter = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Baris kosong
    if (!trimmed) {
      i++;
      continue;
    }

    // Horizontal Rule
    if (trimmed === '---' || trimmed === '***' || trimmed === '___') {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    // Heading 2 (##)
    if (trimmed.startsWith('## ')) {
      h2Counter++;
      const text = trimmed.replace(/^##\s+/, '').trim();
      const id = toc[h2Counter - 1] ? toc[h2Counter - 1].id : `heading-${h2Counter}`;
      blocks.push({ type: 'h2', text, id });
      i++;
      continue;
    }

    // Heading 3 (###)
    if (trimmed.startsWith('### ')) {
      const text = trimmed.replace(/^###\s+/, '').trim();
      blocks.push({ type: 'h3', text });
      i++;
      continue;
    }

    // Heading 4 (####)
    if (trimmed.startsWith('#### ')) {
      const text = trimmed.replace(/^####\s+/, '').trim();
      blocks.push({ type: 'h4', text });
      i++;
      continue;
    }

    // Blockquote (>)
    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s*/, ''));
        i++;
      }
      blocks.push({
        type: 'blockquote',
        text: quoteLines.join(' '),
      });
      continue;
    }

    // Tabel Markdown (| ... |)
    if (trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.includes('|')) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }
      if (tableLines.length >= 2) {
        const parseRow = (rowStr) =>
          rowStr
            .split('|')
            .map((c) => c.trim())
            .filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);

        const headers = parseRow(tableLines[0]);
        const rows = [];
        for (let r = 2; r < tableLines.length; r++) {
          const cells = parseRow(tableLines[r]);
          if (cells.length > 0) {
            rows.push(cells);
          }
        }
        blocks.push({
          type: 'table',
          headers,
          rows,
        });
        continue;
      }
    }

    // Unordered List (* atau -)
    if (/^[-*]\s+/.test(trimmed)) {
      const listItems = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        listItems.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      blocks.push({
        type: 'ul',
        items: listItems,
      });
      continue;
    }

    // Ordered List (1. atau 2.)
    if (/^\d+\.\s+/.test(trimmed)) {
      const listItems = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        listItems.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push({
        type: 'ol',
        items: listItems,
      });
      continue;
    }

    // Paragraf biasa (rata kanan-kiri)
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('---') &&
      !lines[i].trim().startsWith('>') &&
      !(lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    if (pLines.length > 0) {
      blocks.push({
        type: 'p',
        text: pLines.join(' '),
      });
    }
  }

  // Render blok-blok menjadi elemen React
  return (
    <div className="single-post-body-rendered">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2 key={index} id={block.id}>
                {renderFormattedText(block.text)}
              </h2>
            );

          case 'h3':
            return (
              <h3 key={index}>
                {renderFormattedText(block.text)}
              </h3>
            );

          case 'h4':
            return (
              <h4 key={index} style={{ fontSize: '1.15rem', fontWeight: 600, color: '#1e293b', margin: '1.5rem 0 0.5rem' }}>
                {renderFormattedText(block.text)}
              </h4>
            );

          case 'hr':
            return (
              <hr
                key={index}
                style={{
                  border: 'none',
                  borderTop: '1px solid #e2e8f0',
                  margin: '2.5rem 0',
                }}
              />
            );

          case 'blockquote':
            return (
              <blockquote key={index} className="single-post-quote">
                {renderFormattedText(block.text)}
              </blockquote>
            );

          case 'table':
            return (
              <div key={index} className="single-post-table-container">
                <table className="single-post-table">
                  <thead>
                    <tr>
                      {block.headers.map((th, thIdx) => (
                        <th key={thIdx}>{renderFormattedText(th)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>{renderFormattedText(cell)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'ul':
            return (
              <ul
                key={index}
                style={{
                  paddingLeft: '1.5rem',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                }}
              >
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} style={{ textAlign: 'justify', lineHeight: 1.7 }}>
                    {renderFormattedText(item)}
                  </li>
                ))}
              </ul>
            );

          case 'ol':
            return (
              <ol
                key={index}
                style={{
                  paddingLeft: '1.5rem',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                }}
              >
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} style={{ textAlign: 'justify', lineHeight: 1.7 }}>
                    {renderFormattedText(item)}
                  </li>
                ))}
              </ol>
            );

          case 'p':
          default:
            return (
              <p
                key={index}
                style={{
                  textAlign: 'justify',
                  textJustify: 'inter-word',
                  marginBottom: '1.4rem',
                  lineHeight: 1.85,
                }}
              >
                {renderFormattedText(block.text)}
              </p>
            );
        }
      })}
    </div>
  );
}
