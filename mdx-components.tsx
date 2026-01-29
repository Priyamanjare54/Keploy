import type { MDXComponents } from 'mdx/types'
import Collapsible from '@/components/collapsible'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Card, CardContent } from '@/components/ui/card'
import { CodeBlock } from '@/components/code-blocks'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="scroll-m-20 text-5xl font-extrabold tracking-tight lg:text-6xl mb-8 bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="scroll-m-20 border-b border-gray-300 dark:border-gray-700 pb-2 text-3xl font-semibold tracking-tight first:mt-0 mt-12 mb-4 text-gray-900 dark:text-gray-100">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight mt-8 mb-3 text-gray-900 dark:text-gray-100">
        {children}
      </h3>
    ),
    p: ({ children }) => (
   <p className="leading-7 text-black dark:text-white mb-4">
    {children}
    </p>
    ),
    ul: ({ children }) => (
      <ul className="my-6 ml-6 list-disc space-y-2">
        {children}
      </ul>
    ),
    li: ({ children }) => (
      <li className="dark:text-gray-800">
        {children}
      </li>
    ),
    strong: ({ children }) => (
      <strong className="font-bold text-gray-900 dark:text-gray-100">
        {children}
      </strong>
    ),
    code: ({ children, className }) => {
      const isInline = !className;
      if (isInline) {
        return (
          <code className="relative rounded bg-pink-100 dark:bg-pink-900/30 px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold text-pink-700 dark:text-pink-400">
            {children}
          </code>
        );
      }
      return <code className={className}>{children}</code>;
    },
     pre: ({ children }: any) => {
      const code = children?.props?.children || ''
      const className = children?.props?.className || ''
      return <CodeBlock className={className}>{code}</CodeBlock>
    },
    Collapsible,
    Alert,
    AlertTitle,
    AlertDescription,
    Card,
    CardContent,
    ...components,
  }
}