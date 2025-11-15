import React, { useState } from 'react';
import { Markdown } from './Markdown';
import { FaBold, FaItalic, FaListUl, FaListOl, FaLink, FaImage, FaCode, FaQuoteLeft, FaHeading } from 'react-icons/fa';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  height?: string;
}

export const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  value,
  onChange,
  placeholder = 'Write your markdown here...',
  height = '300px'
}) => {
  const [isPreview, setIsPreview] = useState(false);
  const [cursorPosition, setCursorPosition] = useState<number | null>(null);
  
  const insertMarkdown = (markdownBefore: string, markdownAfter: string = '') => {
    const textarea = document.getElementById('markdown-textarea') as HTMLTextAreaElement;
    if (!textarea) return;
    
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    
    const newValue = 
      value.substring(0, start) + 
      markdownBefore + 
      selectedText + 
      markdownAfter + 
      value.substring(end);
    
    onChange(newValue);
    
    // Set cursor position after the inserted text
    const newCursorPosition = start + markdownBefore.length + selectedText.length + markdownAfter.length;
    setCursorPosition(newCursorPosition);
    
    // Focus back on textarea after button click
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(newCursorPosition, newCursorPosition);
    }, 0);
  };
  
  const handleToolbarAction = (action: string) => {
    switch (action) {
      case 'bold':
        insertMarkdown('**', '**');
        break;
      case 'italic':
        insertMarkdown('*', '*');
        break;
      case 'heading':
        insertMarkdown('## ');
        break;
      case 'link':
        insertMarkdown('[', '](https://)');
        break;
      case 'image':
        insertMarkdown('![alt text](', ')');
        break;
      case 'code':
        insertMarkdown('```\n', '\n```');
        break;
      case 'quote':
        insertMarkdown('> ');
        break;
      case 'ul':
        insertMarkdown('- ');
        break;
      case 'ol':
        insertMarkdown('1. ');
        break;
      default:
        break;
    }
  };
  
  return (
    <div className="bg-[#1e1e1e] border border-[#5f5f5f]/40 rounded-lg overflow-hidden">
      <div className="flex items-center bg-[#2a2a2a] px-3 py-2 border-b border-[#5f5f5f]/40">
        <div className="flex space-x-2 flex-1">
          <button
            onClick={() => handleToolbarAction('bold')}
            className="p-2 text-gray-300 hover:bg-[#3a3a3a] rounded"
            title="Bold"
          >
            <FaBold />
          </button>
          <button
            onClick={() => handleToolbarAction('italic')}
            className="p-2 text-gray-300 hover:bg-[#3a3a3a] rounded"
            title="Italic"
          >
            <FaItalic />
          </button>
          <button
            onClick={() => handleToolbarAction('heading')}
            className="p-2 text-gray-300 hover:bg-[#3a3a3a] rounded"
            title="Heading"
          >
            <FaHeading />
          </button>
          <div className="h-6 w-px bg-[#5f5f5f]/40 mx-1"></div>
          <button
            onClick={() => handleToolbarAction('link')}
            className="p-2 text-gray-300 hover:bg-[#3a3a3a] rounded"
            title="Link"
          >
            <FaLink />
          </button>
          <button
            onClick={() => handleToolbarAction('image')}
            className="p-2 text-gray-300 hover:bg-[#3a3a3a] rounded"
            title="Image"
          >
            <FaImage />
          </button>
          <button
            onClick={() => handleToolbarAction('code')}
            className="p-2 text-gray-300 hover:bg-[#3a3a3a] rounded"
            title="Code Block"
          >
            <FaCode />
          </button>
          <div className="h-6 w-px bg-[#5f5f5f]/40 mx-1"></div>
          <button
            onClick={() => handleToolbarAction('quote')}
            className="p-2 text-gray-300 hover:bg-[#3a3a3a] rounded"
            title="Quote"
          >
            <FaQuoteLeft />
          </button>
          <button
            onClick={() => handleToolbarAction('ul')}
            className="p-2 text-gray-300 hover:bg-[#3a3a3a] rounded"
            title="Bullet List"
          >
            <FaListUl />
          </button>
          <button
            onClick={() => handleToolbarAction('ol')}
            className="p-2 text-gray-300 hover:bg-[#3a3a3a] rounded"
            title="Numbered List"
          >
            <FaListOl />
          </button>
        </div>
        <div>
          <button
            onClick={() => setIsPreview(!isPreview)}
            className={`px-3 py-1 rounded text-sm ${
              isPreview ? 'bg-blue-600 text-white' : 'bg-[#3a3a3a] text-gray-300 hover:bg-[#4a4a4a]'
            }`}
          >
            {isPreview ? 'Edit' : 'Preview'}
          </button>
        </div>
      </div>
      
      <div className="p-4" style={{ minHeight: height }}>
        {isPreview ? (
          <div className="prose prose-invert max-w-none text-white">
            <Markdown markdown={value || 'Nothing to preview'} />
          </div>
        ) : (
          <textarea
            id="markdown-textarea"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full h-full min-h-[200px] bg-transparent text-white resize-none focus:outline-none"
            style={{ height }}
          />
        )}
      </div>
    </div>
  );
};