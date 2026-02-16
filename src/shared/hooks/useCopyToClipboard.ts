import { useCallback, useEffect, useState } from 'react';

interface UseCopyToClipboardReturn {
  isCopied: boolean;
  copyToClipboard: (text: string) => Promise<void>;
  resetCopied: () => void;
}
export const useCopyToClipboard = (resetTimeout = 2000): UseCopyToClipboardReturn => {
  const [isCopied, setIsCopied] = useState(false);
  useEffect(() => {
    if (!isCopied) {
      return;
    }
    const timerId = setTimeout(() => {
      setIsCopied(false);
    }, resetTimeout);
    return () => {
      clearTimeout(timerId);
    };
  }, [isCopied, resetTimeout]);

  const copyToClipboard = useCallback(async (text: string) => {
    try {
      await window.navigator.clipboard.writeText(text);
      setIsCopied(true);
    } catch {
      setIsCopied(false);
    }
  }, []);

  const resetCopied = useCallback(() => {
    setIsCopied(false);
  }, []);

  return {
    isCopied,
    copyToClipboard,
    resetCopied,
  };
};
