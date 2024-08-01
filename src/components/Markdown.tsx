import React from 'react';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

import { MessageCodeBlock } from './MessageCodeBlock';
import MessageMarkdownMemoized from './MessageMarkdownMemoized';

interface MessageMarkdownProps {
  content: string;
  classes?: string;
}

function MessageMarkdown({ content, classes }: MessageMarkdownProps) {
  return (
    <MessageMarkdownMemoized
      className={classes}
      remarkPlugins={[remarkGfm, remarkMath]}
      components={{
        h1({ children }) {
          return (
            <h1 className='text-[64px] font-bold leading-[1.24] mb-4'>
              {children}
            </h1>
          );
        },
        h2({ children }) {
          return (
            <h2 className='text-[50px] font-bold leading-[1.3] mb-3'>
              {children}
            </h2>
          );
        },
        h3({ children }) {
          return (
            <h3 className='text-[32px] font-semibold leading-[1.4] mb-2'>
              {children}
            </h3>
          );
        },
        h4({ children }) {
          return (
            <h4 className='text-[24px] font-semibold leading-[1.4] mb-2'>
              {children}
            </h4>
          );
        },
        h5({ children }) {
          return (
            <h5 className='text-[18px] font-semibold leading-[1.4] mb-2'>
              {children}
            </h5>
          );
        },
        h6({ children }) {
          return (
            <h6 className='text-[16px] font-semibold leading-[1.4] mb-2'>
              {children}
            </h6>
          );
        },
        p({ children }) {
          return <p className='mb-2 last:mb-0 text-base'>{children}</p>;
        },
        li({ children }) {
          return (
            <li className='mb-1 ml-5 list-outside text-base'>{children}</li>
          );
        },
        ol({ children }) {
          return (
            <ol className='mb-2 list-decimal list-inside text-base'>
              {children}
            </ol>
          );
        },
        ul({ children }) {
          return (
            <ul className='mb-2 list-disc list-inside text-base'>{children}</ul>
          );
        },
        img({ alt = '', ...props }) {
          return <img className='max-w-[67%]' alt={alt} {...props} />;
        },
        code({ className, children, ...props }) {
          const childArray = React.Children.toArray(children);
          const firstChild = childArray[0] as React.ReactElement;
          const firstChildAsString = React.isValidElement(firstChild)
            ? (firstChild as React.ReactElement).props.children
            : firstChild;

          if (firstChildAsString === '▍') {
            return <span className='mt-1 animate-pulse cursor-default'>▍</span>;
          }

          if (typeof firstChildAsString === 'string') {
            childArray[0] = firstChildAsString.replace('`▍`', '▍');
          }

          const match = /language-(\w+)/.exec(className || '');

          if (
            typeof firstChildAsString === 'string' &&
            !firstChildAsString.includes('\n')
          ) {
            return (
              <code className={className} {...props}>
                {childArray}
              </code>
            );
          }

          return (
            <MessageCodeBlock
              key={Math.random()}
              language={(match && match[1]) || ''}
              value={String(childArray).replace(/\n$/, '')}
              {...props}
            />
          );
        },
      }}
    >
      {content}
    </MessageMarkdownMemoized>
  );
}

export default MessageMarkdown;
