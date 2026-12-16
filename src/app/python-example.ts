import { pythonSource } from './python-source';

// The example is an unchanged function from the original project.
const plotStart = pythonSource.indexOf('def Plotar(');
const plotEnd = pythonSource.indexOf('\n#       [', plotStart);
const pythonExcerpt = pythonSource.slice(plotStart, plotEnd).trimEnd();

export interface CodeToken { text: string; kind: string; }
const keywords = new Set(['import', 'as', 'from', 'for', 'in', 'if', 'else', 'return', 'def', 'True', 'False', 'None', 'while', 'try', 'except', 'elif', 'with', 'raise', 'pass', 'not', 'and', 'or', 'lambda', 'break', 'continue', 'class', 'is']);

export function highlightPython(source: string): CodeToken[][] {
  return source.split('\n').map(line => {
    const tokens: CodeToken[] = [];
    const pattern = /(#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;
    let position = 0;
    for (const match of line.matchAll(pattern)) {
      const start = match.index!;
      if (start > position) tokens.push({ text: line.slice(position, start), kind: 'plain' });
      const value = match[0];
      const kind = value.startsWith('#') ? 'comment'
        : /^["']/.test(value) ? 'string'
        : /^\d/.test(value) ? 'number'
        : keywords.has(value) ? 'keyword'
        : line.slice(start + value.length).trimStart().startsWith('(') ? 'function' : 'plain';
      tokens.push({ text: value, kind });
      position = start + value.length;
    }
    if (position < line.length) tokens.push({ text: line.slice(position), kind: 'plain' });
    return tokens;
  });
}

export const pythonLines = highlightPython(pythonExcerpt);
export const pythonFullLines = highlightPython(pythonSource);
