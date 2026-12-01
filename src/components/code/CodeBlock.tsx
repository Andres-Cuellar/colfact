import { ReactNode } from 'react'

const TOKEN = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d+(?:\.\d+)?\b|\b(?:true|false|null)\b)/g

const highlightLine = (line: string): ReactNode[] => {
  const trimmed = line.trimStart()
  if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('#')) {
    return [
      <span key="comment" className="text-slate-500">
        {line}
      </span>,
    ]
  }

  const nodes: ReactNode[] = []
  let last = 0

  for (const match of line.matchAll(TOKEN)) {
    const index = match.index ?? 0
    if (index > last) nodes.push(line.slice(last, index))

    const token = match[0]
    let className = 'text-emerald-300'
    if (/^\d/.test(token)) className = 'text-amber-300'
    else if (/^(true|false|null)$/.test(token)) className = 'text-fuchsia-300'

    nodes.push(
      <span key={`${index}-${token}`} className={className}>
        {token}
      </span>
    )
    last = index + token.length
  }

  if (last < line.length) nodes.push(line.slice(last))
  return nodes
}

export const CodeBlock = ({ code, showLineNumbers = false, className = '' }: { code: string; showLineNumbers?: boolean; className?: string }) => {
  const lines = code.replace(/\n$/, '').split('\n')

  return (
    <pre className={`code-scroll overflow-auto font-mono text-[12.5px] leading-[1.75] text-slate-300 md:text-[13px] ${className}`}>
      <code className="block min-w-max">
        {lines.map((line, index) => (
          <span key={index} className="block whitespace-pre">
            {showLineNumbers && <span className="me-4 inline-block w-6 text-right text-slate-600 select-none">{index + 1}</span>}
            {highlightLine(line)}
          </span>
        ))}
      </code>
    </pre>
  )
}
