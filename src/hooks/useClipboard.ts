import { useState } from 'react';

export const useClipboard = (): [string, (text: string) => void] => {
  const [copiedText, setCopiedText] = useState<string>('');

  const copy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedText(text);
    }).catch(err => console.error('Could not copy text: ', err));
  };

  return [copiedText, copy];
};