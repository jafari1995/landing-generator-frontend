declare module 'grapesjs' {
  export interface BlockManager {
    add(
      id: string,
      options: { label: string; category?: string; content: string; media?: string }
    ): void;
    get(id: string): any;
    remove(id: string): void;
  }

  export interface Panel {
    id: string;
    buttons: Array<{ id: string; className: string; command: string; active?: boolean }>;
  }

  export interface PanelManager {
    addPanel(options: Panel): unknown;
    getPanel(id: string): Panel | undefined;
    removePanel(id: string): void;
    addButton(
      panelId: string,
      options: {
        id: string;
        className: string;
        label: string;
        command: string;
        context: string;
      }
    ): void;
  }

  export interface Command {
    run(editor: Editor): void;
  }

  export interface Commands {
    add(id: string, options: { run: (editor: Editor) => void }): void;
  }

  export interface Editor {
    BlockManager: BlockManager;
    setDevice(device: string): unknown;
    getHtml(): string;
    getCss(): string;
    setComponents(html: string): void;
    destroy(): void;
    Panels: PanelManager;
    Commands: Commands;
  }

  export interface GrapesJSConfig {
    container: HTMLElement;
    height?: string;
    width?: string;
    storageManager?: boolean;
    canvas: {
      styles: string[];
    };
    cssIcons?: string;
    i18n: object;
    config: object;
    panels?: { defaults: any[] };
    deviceManager?: {
      devices: Array<{
        name: string;
        width: string;
        widthMedia?: string;
      }>;
    };
    plugins?: string[];
    pluginsOpts?: Record<string, any>;
  }

  export function init(config: GrapesJSConfig): Editor;

  export default {
    init,
  };
}

declare module 'grapesjs-preset-webpage';
declare module 'grapesjs-blocks-basic';
declare module 'grapesjs-plugin-forms';
declare module 'grapesjs-plugin-export';
declare module 'grapesjs-parser-postcss';
declare module 'grapesjs-style-bg';
