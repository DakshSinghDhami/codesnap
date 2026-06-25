// ===========================
// CodeSnap — Theme Definitions
// ===========================

export interface CodeTheme {
  id: string;
  name: string;
  background: string;
  textColor: string;
  selection: string;
  lineNumbers: string;
  windowChrome: string;
  windowTitle: string;
  windowBg: string;
  codeBg: string;
  tokens: {
    keyword: string;
    string: string;
    number: string;
    comment: string;
    function: string;
    variable: string;
    type: string;
    operator: string;
    property: string;
    punctuation: string;
    tag: string;
    attr: string;
    constant: string;
    builtin: string;
  };
}

export const THEMES: Record<string, CodeTheme> = {
  'dracula': {
    id: 'dracula',
    name: 'Dracula',
    background: '#282a36',
    textColor: '#f8f8f2',
    selection: '#44475a',
    lineNumbers: '#6272a4',
    windowChrome: '#21222c',
    windowTitle: '#f8f8f2',
    windowBg: '#282a36',
    codeBg: '#282a36',
    tokens: {
      keyword: '#ff79c6',
      string: '#f1fa8c',
      number: '#bd93f9',
      comment: '#6272a4',
      function: '#50fa7b',
      variable: '#f8f8f2',
      type: '#8be9fd',
      operator: '#ff79c6',
      property: '#66d9ef',
      punctuation: '#f8f8f2',
      tag: '#ff79c6',
      attr: '#50fa7b',
      constant: '#bd93f9',
      builtin: '#8be9fd',
    },
  },
  'monokai': {
    id: 'monokai',
    name: 'Monokai',
    background: '#272822',
    textColor: '#f8f8f2',
    selection: '#49483e',
    lineNumbers: '#75715e',
    windowChrome: '#1e1f1c',
    windowTitle: '#f8f8f2',
    windowBg: '#272822',
    codeBg: '#272822',
    tokens: {
      keyword: '#f92672',
      string: '#e6db74',
      number: '#ae81ff',
      comment: '#75715e',
      function: '#a6e22e',
      variable: '#f8f8f2',
      type: '#66d9ef',
      operator: '#f92672',
      property: '#66d9ef',
      punctuation: '#f8f8f2',
      tag: '#f92672',
      attr: '#a6e22e',
      constant: '#ae81ff',
      builtin: '#66d9ef',
    },
  },
  'github-dark': {
    id: 'github-dark',
    name: 'GitHub Dark',
    background: '#0d1117',
    textColor: '#c9d1d9',
    selection: '#3b434b',
    lineNumbers: '#484f58',
    windowChrome: '#161b22',
    windowTitle: '#c9d1d9',
    windowBg: '#0d1117',
    codeBg: '#0d1117',
    tokens: {
      keyword: '#ff7b72',
      string: '#a5d6ff',
      number: '#79c0ff',
      comment: '#8b949e',
      function: '#d2a8ff',
      variable: '#c9d1d9',
      type: '#ffa657',
      operator: '#ff7b72',
      property: '#79c0ff',
      punctuation: '#c9d1d9',
      tag: '#7ee787',
      attr: '#79c0ff',
      constant: '#79c0ff',
      builtin: '#ffa657',
    },
  },
  'one-dark': {
    id: 'one-dark',
    name: 'One Dark',
    background: '#282c34',
    textColor: '#abb2bf',
    selection: '#3e4451',
    lineNumbers: '#636d83',
    windowChrome: '#21252b',
    windowTitle: '#abb2bf',
    windowBg: '#282c34',
    codeBg: '#282c34',
    tokens: {
      keyword: '#c678dd',
      string: '#98c379',
      number: '#d19a66',
      comment: '#5c6370',
      function: '#61afef',
      variable: '#e06c75',
      type: '#e5c07b',
      operator: '#abb2bf',
      property: '#e06c75',
      punctuation: '#abb2bf',
      tag: '#e06c75',
      attr: '#d19a66',
      constant: '#d19a66',
      builtin: '#56b6c2',
    },
  },
  'nord': {
    id: 'nord',
    name: 'Nord',
    background: '#2e3440',
    textColor: '#d8dee9',
    selection: '#434c5e',
    lineNumbers: '#616e88',
    windowChrome: '#252932',
    windowTitle: '#d8dee9',
    windowBg: '#2e3440',
    codeBg: '#2e3440',
    tokens: {
      keyword: '#81a1c1',
      string: '#a3be8c',
      number: '#b48ead',
      comment: '#616e88',
      function: '#88c0d0',
      variable: '#d8dee9',
      type: '#8fbcbb',
      operator: '#81a1c1',
      property: '#88c0d0',
      punctuation: '#d8dee9',
      tag: '#81a1c1',
      attr: '#a3be8c',
      constant: '#b48ead',
      builtin: '#8fbcbb',
    },
  },
};

export const LANGUAGES: { id: string; name: string }[] = [
  { id: 'javascript', name: 'JavaScript' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'python', name: 'Python' },
  { id: 'html', name: 'HTML' },
  { id: 'css', name: 'CSS' },
  { id: 'jsx', name: 'JSX' },
  { id: 'tsx', name: 'TSX' },
  { id: 'json', name: 'JSON' },
  { id: 'bash', name: 'Bash' },
  { id: 'sql', name: 'SQL' },
  { id: 'rust', name: 'Rust' },
  { id: 'go', name: 'Go' },
  { id: 'java', name: 'Java' },
  { id: 'cpp', name: 'C++' },
  { id: 'ruby', name: 'Ruby' },
  { id: 'php', name: 'PHP' },
];

export function getHighlightCSS(theme: CodeTheme): string {
  return `
.hljs { color: ${theme.textColor}; background: transparent; }
.hljs-keyword { color: ${theme.tokens.keyword}; }
.hljs-string { color: ${theme.tokens.string}; }
.hljs-number { color: ${theme.tokens.number}; }
.hljs-comment { color: ${theme.tokens.comment}; font-style: italic; }
.hljs-function { color: ${theme.tokens.function}; }
.hljs-variable { color: ${theme.tokens.variable}; }
.hljs-type { color: ${theme.tokens.type}; }
.hljs-operator { color: ${theme.tokens.operator}; }
.hljs-property { color: ${theme.tokens.property}; }
.hljs-punctuation { color: ${theme.tokens.punctuation}; }
.hljs-tag { color: ${theme.tokens.tag}; }
.hljs-attr { color: ${theme.tokens.attr}; }
.hljs-constant { color: ${theme.tokens.constant}; }
.hljs-built_in { color: ${theme.tokens.builtin}; }
.hljs-title { color: ${theme.tokens.function}; }
.hljs-title.class_ { color: ${theme.tokens.type}; }
.hljs-title.function_ { color: ${theme.tokens.function}; }
.hljs-params { color: ${theme.tokens.variable}; }
.hljs-literal { color: ${theme.tokens.constant}; }
.hljs-selector-tag { color: ${theme.tokens.keyword}; }
.hljs-selector-id { color: ${theme.tokens.function}; }
.hljs-selector-class { color: ${theme.tokens.property}; }
.hljs-regexp { color: ${theme.tokens.string}; }
.hljs-symbol { color: ${theme.tokens.constant}; }
.hljs-bullet { color: ${theme.tokens.keyword}; }
.hljs-link { color: ${theme.tokens.string}; text-decoration: underline; }
.hljs-meta { color: ${theme.tokens.comment}; }
.hljs-meta .hljs-keyword { color: ${theme.tokens.comment}; }
.hljs-deletion { color: #ff6b6b; }
.hljs-addition { color: ${theme.tokens.string}; }
`.trim();
}
