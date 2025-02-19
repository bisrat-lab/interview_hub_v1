// components/CodeHighlighter.tsx
import React, { useEffect } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript'; // JavaScript
import 'prismjs/components/prism-jsx'; // JSX

interface CodeHighlighterProps {
  code: string;
  language: string | undefined;
}

const CodeHighlighter: React.FC<CodeHighlighterProps> = ({ code, language }) => {
  useEffect(() => {
    // Highlight code when the component mounts or updates
    Prism.highlightAll();
  }, [code, language]);

  return (
    <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md overflow-x-auto">
      <code className={`language-${language}`}>{code}</code>
    </pre>
  );
};

export default CodeHighlighter;