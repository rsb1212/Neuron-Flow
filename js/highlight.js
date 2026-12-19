/* ============================================================
   Neuron Flow — Lightweight Offline Syntax Highlighter
   Supports Python & Cypher with safe HTML escaping.
   ============================================================ */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const PY_KEYWORDS = new Set([
  'import', 'from', 'as', 'def', 'return', 'class', 'if', 'elif', 'else',
  'for', 'while', 'in', 'not', 'and', 'or', 'True', 'False', 'None',
  'with', 'try', 'except', 'finally', 'raise', 'lambda', 'yield', 'pass',
  'break', 'continue', 'assert', 'global', 'nonlocal', 'async', 'await', 'is'
]);

const CYPHER_KEYWORDS = new Set([
  'CREATE', 'MATCH', 'RETURN', 'WHERE', 'AS', 'MERGE', 'DELETE', 'SET',
  'WITH', 'ORDER', 'BY', 'LIMIT', 'OPTIONAL', 'AND', 'OR', 'NOT'
]);

function highlightCode(code, lang = 'python') {
  if (lang === 'cypher') {
    return highlightCypher(code);
  }
  return highlightPython(code);
}

function highlightPython(code) {
  const tokenRe = /(#[^\n]*|f?"""[\s\S]*?"""|f?'''[\s\S]*?'''|f?"(?:\\.|[^"\\\n])*"|f?'(?:\\.|[^'\\\n])*'|@[A-Za-z_]\w*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;
  let out = '';
  let last = 0;
  let m;

  while ((m = tokenRe.exec(code)) !== null) {
    out += escapeHtml(code.slice(last, m.index));
    const tok = m[0];
    const esc = escapeHtml(tok);

    if (tok.startsWith('#')) {
      out += `<span class="tok-com">${esc}</span>`;
    } else if (tok.startsWith('@')) {
      out += `<span class="tok-dec">${esc}</span>`;
    } else if (
      tok.startsWith('"') || tok.startsWith("'") ||
      tok.startsWith('f"') || tok.startsWith("f'")
    ) {
      out += `<span class="tok-str">${esc}</span>`;
    } else if (/^\d/.test(tok)) {
      out += `<span class="tok-num">${esc}</span>`;
    } else if (PY_KEYWORDS.has(tok)) {
      out += `<span class="tok-kw">${esc}</span>`;
    } else if (code[tokenRe.lastIndex] === '(') {
      out += `<span class="tok-fn">${esc}</span>`;
    } else {
      out += esc;
    }
    last = tokenRe.lastIndex;
  }

  out += escapeHtml(code.slice(last));
  return out;
}

function highlightCypher(code) {
  const tokenRe = /(\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|:[A-Za-z_]\w*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;
  let out = '';
  let last = 0;
  let m;

  while ((m = tokenRe.exec(code)) !== null) {
    out += escapeHtml(code.slice(last, m.index));
    const tok = m[0];
    const esc = escapeHtml(tok);

    if (tok.startsWith('//')) {
      out += `<span class="tok-com">${esc}</span>`;
    } else if (tok.startsWith('"') || tok.startsWith("'")) {
      out += `<span class="tok-str">${esc}</span>`;
    } else if (tok.startsWith(':')) {
      out += `<span class="tok-dec">${esc}</span>`;
    } else if (/^\d/.test(tok)) {
      out += `<span class="tok-num">${esc}</span>`;
    } else if (CYPHER_KEYWORDS.has(tok.toUpperCase())) {
      out += `<span class="tok-kw">${esc}</span>`;
    } else if (code[tokenRe.lastIndex] === '(') {
      out += `<span class="tok-fn">${esc}</span>`;
    } else {
      out += esc;
    }
    last = tokenRe.lastIndex;
  }

  out += escapeHtml(code.slice(last));
  return out;
}
