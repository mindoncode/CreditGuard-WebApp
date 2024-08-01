import IconCheck from '@mui/icons-material/Check';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import IconDownload from '@mui/icons-material/Download';
import { Button } from '@mui/material';
import PropTypes from 'prop-types';
import React, { FC, memo } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/cjs/styles/prism';
import { useCopyToClipboard } from 'react-use';

interface MessageCodeBlockProps {
  language: string;
  value: string;
}

interface LanguageMap {
  [key: string]: string | undefined;
}

export const programmingLanguages: LanguageMap = {
  javascript: '.js',
  python: '.py',
  java: '.java',
  c: '.c',
  cpp: '.cpp',
  'c++': '.cpp',
  'c#': '.cs',
  ruby: '.rb',
  php: '.php',
  swift: '.swift',
  'objective-c': '.m',
  kotlin: '.kt',
  typescript: '.ts',
  go: '.go',
  perl: '.pl',
  rust: '.rs',
  scala: '.scala',
  haskell: '.hs',
  lua: '.lua',
  shell: '.sh',
  sql: '.sql',
  html: '.html',
  css: '.css',
};

export const generateRandomString = (
  length: number,
  lowercase = false,
): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXY3456789'; // excluding similar looking characters like Z, 2, I, 1, O, 0
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return lowercase ? result.toLowerCase() : result;
};

export const MessageCodeBlock: FC<MessageCodeBlockProps> = memo(
  ({ language, value }) => {
    const [copyToClipboardState, copyToClipboard] = useCopyToClipboard();

    const downloadAsFile = () => {
      if (typeof window === 'undefined') {
        return;
      }
      const fileExtension = programmingLanguages[language] || '.file';
      const suggestedFileName = `file-${generateRandomString(3, true)}${fileExtension}`;
      const blob = new Blob([value], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = suggestedFileName;
      link.href = url;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    };

    const onCopy = () => {
      copyToClipboard(value);
    };

    return (
      <div className='codeblock relative w-full bg-zinc-950 font-sans'>
        <div className='flex w-full items-center justify-between bg-zinc-700 px-4 text-white'>
          <span className='text-xs lowercase'>{language}</span>
          <div className='flex items-center space-x-1'>
            <Button
              variant='outlined'
              size='small'
              className='hover:bg-zinc-800 focus-visible:ring-1 focus-visible:ring-slate-700 focus-visible:ring-offset-0'
              onClick={downloadAsFile}
            >
              <IconDownload fontSize='small' />
            </Button>

            <Button
              variant='outlined'
              size='small'
              className='text-xs hover:bg-zinc-800 focus-visible:ring-1 focus-visible:ring-slate-700 focus-visible:ring-offset-0'
              onClick={onCopy}
            >
              {copyToClipboardState.value === value ? (
                <IconCheck fontSize='small' />
              ) : (
                <ContentCopyIcon fontSize='small' />
              )}
            </Button>
          </div>
        </div>
        <SyntaxHighlighter
          language={language}
          style={oneDark}
          customStyle={{
            margin: 0,
            width: '100%',
            background: 'transparent',
          }}
          codeTagProps={{
            style: {
              fontSize: '14px',
              fontFamily: 'var(--font-mono)',
            },
          }}
        >
          {value}
        </SyntaxHighlighter>
      </div>
    );
  },
);

MessageCodeBlock.propTypes = {
  language: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

export default MessageCodeBlock;
