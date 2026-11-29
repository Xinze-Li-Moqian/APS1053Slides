// Syntax highlighting for the Python code blocks in the slides.
// MDX renders a fenced block as <pre><code className="language-python">…</code></pre>;
// this component replaces <code> and colours the tokens.

const KEYWORDS = new Set([
  'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del',
  'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in',
  'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while',
  'with', 'yield',
]);

const CONSTANTS = new Set([
  'None', 'True', 'False', 'str', 'int', 'float', 'bool', 'dict', 'list', 'tuple', 'set',
]);

// comment | string (optional prefix) | number | name | anything else
const TOKEN =
  /(#[^\n]*)|([fFrRbB]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|([\s\S])/g;

const FIELD = /(\{[^{}\n]*\})/;

function highlightPython(source) {
  const out = [];
  let key = 0;
  let previousName = '';
  const push = (className, text) => out.push(<span key={key++} className={className}>{text}</span>);

  for (const match of source.matchAll(TOKEN)) {
    const [text, comment, string, number, name] = match;
    if (comment) {
      push('tok-comment', text);
    } else if (string) {
      const isFormatted = /^[rRbB]?[fF]/.test(text);
      if (isFormatted) {
        // Colour the {fields} of an f-string separately from its text.
        text.split(FIELD).forEach((part) => {
          if (part) push(FIELD.test(part) ? 'tok-field' : 'tok-string', part);
        });
      } else {
        push('tok-string', text);
      }
    } else if (number) {
      push('tok-number', text);
    } else if (name) {
      if (KEYWORDS.has(text)) push('tok-keyword', text);
      else if (CONSTANTS.has(text)) push('tok-number', text);
      else if (previousName === 'def' || previousName === 'class') push('tok-def', text);
      else if (source[match.index + text.length] === '(') push('tok-call', text);
      else out.push(text);
      previousName = text;
    } else {
      out.push(text);
    }
  }
  return out;
}

export function Code({ className, children, ...rest }) {
  if (className === 'language-python' && typeof children === 'string') {
    return <code className={className} {...rest}>{highlightPython(children)}</code>;
  }
  return <code className={className} {...rest}>{children}</code>;
}
