'use client';

import React from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import { Bold, Italic, List, ListOrdered, Link as LinkIcon, Heading2, Quote, Undo, Redo, Strikethrough, Code, ImageIcon, Minus, RemoveFormatting, type LucideIcon } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface RichTextEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder: string;
  id: string;
  labelledBy: string;
  errorId?: string;
}

interface ToolbarButtonProps {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
  /** Leave out for buttons that do something once instead of switching on and off */
  active?: boolean;
  disabled?: boolean;
}

const ToolbarButton: React.FC<ToolbarButtonProps> = ({ label, icon: Icon, onClick, active, disabled }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className={`p-1.5 rounded-sm hover:bg-tint disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed ${
      active ? 'bg-tint text-ink' : ''
    }`}
    aria-pressed={active}
    aria-label={label}
    title={label}
  >
    <Icon className="w-4 h-4" aria-hidden="true" />
  </button>
);

const extensions = [
  StarterKit.configure({
    link: false,
  }),
  Image.configure({
    inline: true,
    allowBase64: true,
    HTMLAttributes: {
      class: 'rounded-sm max-h-64 object-contain my-2 border border-line ',
    },
  }),
  Link.configure({
    openOnClick: false,
    HTMLAttributes: {
      class: 'text-ink underline font-medium',
    },
  }),
  Placeholder.configure({
    // Read from the field itself, which changes with the language
    placeholder: ({ editor }) => {
      const attributes = editor.options.editorProps.attributes;
      return (typeof attributes === 'object' && attributes['aria-placeholder']) || '';
    },
  }),
];

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  content,
  onChange,
  placeholder,
  id,
  labelledBy,
  errorId,
}) => {
  const { t } = useLanguage();

  const editor = useEditor({
    immediatelyRender: false,
    // Keeps the toolbar's on/off buttons in step with the cursor
    shouldRerenderOnTransaction: true,
    extensions,
    content,
    editorProps: {
      attributes: {
        id,
        class: 'prose dark:prose-invert max-w-none p-3.5 min-h-[140px] focus:outline-none text-ink text-sm leading-relaxed',
        role: 'textbox',
        'aria-multiline': 'true',
        'aria-labelledby': labelledBy,
        'aria-required': 'true',
        'aria-placeholder': placeholder,
        ...(errorId ? { 'aria-invalid': 'true', 'aria-describedby': errorId } : {}),
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) return null;

  const setLink = () => {
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt(t('editor.linkPrompt'), previousUrl);
    if (url === null) return;
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetMark('link').run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setMark('link', { href: url }).run();
  };

  const addImage = () => {
    const url = window.prompt(t('editor.imagePrompt'));
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const divider = <div className="w-px h-4 bg-line mx-1" />;

  return (
    <div className="editor rounded-md border border-edge bg-ground overflow-hidden focus-within:border-ink has-[.tiptap:focus]:ring-2 has-[.tiptap:focus]:ring-ink transition-colors">
      {/* Formatting Toolbar */}
      <div
        role="group"
        aria-label={t('editor.toolbar')}
        className="flex flex-wrap items-center gap-1 p-2 bg-ground border-b border-line text-soft"
      >
        <ToolbarButton label={t('editor.bold')} icon={Bold} onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive('bold')} />
        <ToolbarButton label={t('editor.italic')} icon={Italic} onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive('italic')} />
        <ToolbarButton label={t('editor.strike')} icon={Strikethrough} onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive('strike')} />
        <ToolbarButton label={t('editor.code')} icon={Code} onClick={() => editor.chain().focus().toggleCode().run()} active={editor.isActive('code')} />
        {divider}
        <ToolbarButton label={t('editor.heading')} icon={Heading2} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive('heading', { level: 2 })} />
        <ToolbarButton label={t('editor.bulletList')} icon={List} onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive('bulletList')} />
        <ToolbarButton label={t('editor.numberedList')} icon={ListOrdered} onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive('orderedList')} />
        <ToolbarButton label={t('editor.quote')} icon={Quote} onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive('blockquote')} />
        <ToolbarButton label={t('editor.divider')} icon={Minus} onClick={() => editor.chain().focus().setHorizontalRule().run()} />
        {divider}
        <ToolbarButton label={t('editor.link')} icon={LinkIcon} onClick={setLink} active={editor.isActive('link')} />
        <ToolbarButton label={t('editor.image')} icon={ImageIcon} onClick={addImage} />
        <ToolbarButton label={t('editor.clearFormatting')} icon={RemoveFormatting} onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()} />
        {divider}
        <ToolbarButton label={t('editor.undo')} icon={Undo} onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} />
        <ToolbarButton label={t('editor.redo')} icon={Redo} onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} />
      </div>

      {/* Editor Area */}
      <EditorContent editor={editor} />
    </div>
  );
};
