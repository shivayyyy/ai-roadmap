import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { phaseFileToNumber } from './roadmap'
import { href } from './state'

const components: Components = {
  a({ href: url = '', children }) {
    // Links between roadmap files become in-app links.
    const file = url.split('/').pop() ?? ''
    if (file in phaseFileToNumber) return <a href={href.phase(phaseFileToNumber[file])}>{children}</a>
    if (/^https?:/.test(url)) {
      return (
        <a href={url} target="_blank" rel="noreferrer">
          {children}
        </a>
      )
    }
    return <a href={url}>{children}</a>
  },
  table({ children }) {
    return (
      <div className="table-scroll">
        <table>{children}</table>
      </div>
    )
  },
}

export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  )
}
