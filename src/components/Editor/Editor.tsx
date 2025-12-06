'use client';

import { useEffect, useRef, useState } from 'react';
import grapesjs from 'grapesjs';
import 'grapesjs/dist/css/grapes.min.css';
import type { AIComponent } from '@/services/ai';

interface EditorProps {
  onSave: (html: string, css: string) => void;
  initialHtml?: string;
  initialCss?: string;
  components?: AIComponent[];
}

export const Editor = ({ onSave, initialHtml, initialCss, components }: EditorProps) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const grapesRef = useRef<any>(null);

  const [initialLanding, setInitialLanding] = useState<{ html: string; css: string } | null>(
    initialHtml && initialCss ? { html: initialHtml, css: initialCss } : null
  );

  // Initialize GrapesJS editor
  useEffect(() => {
    if (!editorRef.current) return;

    const loadEditor = async () => {
      const [presetWebpage, blocksBasic, blocksFlexbox] = await Promise.all([
        import('grapesjs-preset-webpage'),
        import('grapesjs-blocks-basic'),
        import('grapesjs-plugin-export'),
      ]);

      const editor = grapesjs.init({
        container: editorRef.current!,
        cssIcons: '',
        height: '100vh',
        width: 'auto',
        storageManager: false,
        deviceManager: {
          devices: [
            { name: 'Desktop', width: '', widthMedia: '' },
            { name: 'Tablet', width: '768px', widthMedia: '992px' },
            { name: 'Mobile', width: '360px', widthMedia: '480px' },
          ],
        },
        plugins: [presetWebpage.default, blocksBasic.default, blocksFlexbox.default],
        canvas: {
          styles: [`${process.env.NEXT_PUBLIC_BASE_PATH}/generated-landing.css`],
        },
        i18n: {
          locale: 'fa',
          messages: {
            fa: {
              styleManager: { empty: 'هیچ گزینه‌ای برای انتخاب نیست' },
              assetManager: {
                addButton: 'افزودن تصویر',
                inputPlh: 'لینک یا مسیر فایل را وارد کنید',
              },
            },
          },
        },
        config: {
          editorStyles: `
            body {
              direction: ltr;
            }
          `,
        },
      });

      // Devices panel
      editor.Panels.addPanel({
        id: 'devices',
        buttons: [
          {
            id: 'desktop',
            className: 'fa fa-desktop',
            command: 'set-device-desktop',
            active: true,
          },
          {
            id: 'tablet',
            className: 'fa fa-tablet',
            command: 'set-device-tablet',
          },
          {
            id: 'mobile',
            className: 'fa fa-mobile',
            command: 'set-device-mobile',
          },
        ],
      });

      // Device switch commands
      editor.Commands.add('set-device-desktop', {
        run: (editor) => editor.setDevice('Desktop'),
      });
      editor.Commands.add('set-device-tablet', {
        run: (editor) => editor.setDevice('Tablet'),
      });
      editor.Commands.add('set-device-mobile', {
        run: (editor) => editor.setDevice('Mobile'),
      });

      // Panel save button
      editor.Panels.addButton('options', {
        id: 'save-db',
        className: 'btn-save-db',
        label: 'ذخیره',
        command: 'save-db',
        context: 'options',
      });

      editor.Commands.add('save-db', {
        run: (editor) => {
          const html = editor.getHtml();
          const css = editor.getCss();
          onSave(html, css);
        },
      });

      // Set initial landing content if available
      if (initialLanding) {
        editor.setComponents(initialLanding.html);
        // CSS is handled through canvas styles configuration
        setInitialLanding(null); // Clear after setting
      }

      // Add AI-generated components to blocks panel
      if (components && components.length > 0) {
        const blockManager = editor.BlockManager;

        components.forEach((component) => {
          blockManager.add(component.id, {
            label: component.label,
            category: component.category,
            content: component.content,
            media:
              component.media ||
              '<svg viewBox="0 0 24 24"><path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/></svg>',
          });
        });
      }

      grapesRef.current = editor;
    };

    loadEditor();
  }, [initialLanding, components]);

  return (
    <>
      <div className='relative w-full h-full'>
        {/* Editor container - always rendered */}
        <div ref={editorRef} className='gjs-editor rtl' style={{ display: 'block' }} />
      </div>
    </>
  );
};
