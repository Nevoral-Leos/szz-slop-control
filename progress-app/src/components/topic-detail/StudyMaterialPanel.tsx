import { Bold, Code, Heading2, Image as ImageIcon, Italic, Link, List, ListOrdered, Pencil, Printer, Quote, RefreshCcw, Save, X } from "lucide-react";
import { useRef, useState } from "react";
import { MarkdownBlock } from "../MarkdownBlock";

interface StudyMaterialPanelProps {
  path: string;
  content: string | undefined;
  draft: string;
  setDraft: (value: string) => void;
  isBusy: boolean;
  isSaving: boolean;
  onRefresh: () => void;
  onSave: () => Promise<void>;
  onPrint: (includeAgentEntries: boolean) => void;
  topicId: number;
}

export function StudyMaterialPanel({ path, content, draft, setDraft, isBusy, isSaving, onRefresh, onSave, onPrint, topicId }: StudyMaterialPanelProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [includeAgentEntries, setIncludeAgentEntries] = useState(false);
  const editorRef = useRef<HTMLTextAreaElement | null>(null);
  const previewContent = draft;

  const replaceSelection = (insertedText: string, selectStartOffset = insertedText.length, selectEndOffset = insertedText.length) => {
    const editor = editorRef.current ?? document.querySelector<HTMLTextAreaElement>(".study-editor");
    if (!editor) return;
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const currentValue = editor.value;
    const nextDraft = `${currentValue.slice(0, start)}${insertedText}${currentValue.slice(end)}`;
    setDraft(nextDraft);
    window.requestAnimationFrame(() => {
      editor.focus();
      editor.setSelectionRange(start + selectStartOffset, start + selectEndOffset);
    });
  };

  const selectedText = () => {
    const editor = editorRef.current ?? document.querySelector<HTMLTextAreaElement>(".study-editor");
    if (!editor) return "";
    return editor.value.slice(editor.selectionStart, editor.selectionEnd);
  };

  const applyInline = (prefix: string, suffix: string, placeholder: string) => {
    const selection = selectedText() || placeholder;
    replaceSelection(`${prefix}${selection}${suffix}`, prefix.length, prefix.length + selection.length);
  };

  const applyHeading = () => {
    const selection = selectedText();
    if (!selection) {
      replaceSelection("## Nadpis", 3, "## Nadpis".length);
      return;
    }
    const nextText = selection
      .split("\n")
      .map((line) => (line.trim() ? line.replace(/^#{1,6}\s*/, "## ") : line))
      .join("\n");
    replaceSelection(nextText, 0, nextText.length);
  };

  const applyLinePrefix = (prefix: string, placeholder: string, numbered = false) => {
    const selection = selectedText();
    const lines = selection ? selection.split("\n") : [placeholder];
    const nextText = lines
      .map((line, index) => {
        const cleanLine = line.replace(/^\s*(?:[-*>]\s+|\d+\.\s+)/, "");
        return `${numbered ? `${index + 1}. ` : prefix}${cleanLine || placeholder}`;
      })
      .join("\n");
    replaceSelection(nextText, 0, nextText.length);
  };

  const applyCodeBlock = () => {
    const editor = editorRef.current ?? document.querySelector<HTMLTextAreaElement>(".study-editor");
    if (!editor) return;
    const selection = selectedText() || "kód";
    const currentValue = editor.value;
    const lead = editor.selectionStart > 0 && currentValue[editor.selectionStart - 1] !== "\n" ? "\n" : "";
    const tail = currentValue[editor.selectionEnd] && currentValue[editor.selectionEnd] !== "\n" ? "\n" : "";
    const insertedText = `${lead}\`\`\`\n${selection}\n\`\`\`${tail}`;
    const selectionStart = lead.length + 4;
    replaceSelection(insertedText, selectionStart, selectionStart + selection.length);
  };

  const applyLink = () => {
    const selection = selectedText() || "text odkazu";
    const insertedText = `[${selection}](url)`;
    replaceSelection(insertedText, selection.length + 3, selection.length + 6);
  };

  const applyImage = () => {
    const selection = selectedText() || "popis obrázku";
    const insertedText = `![${selection}](/api/files?path=)`;
    replaceSelection(insertedText, selection.length + 20, insertedText.length - 1);
  };

  return (
    <div className="study-guide-box">
      <div className="field-row">
        <strong>Studijní podklad</strong>
        <span>{path}</span>
      </div>
      <p className="helper-text">Editovatelný zdrojový soubor study.md. Tisk bere čistou studentskou kostru bez úvodních map zdrojů.</p>
      <div className="study-toolbar">
        <button type="button" className="action-button secondary compact" onClick={onRefresh} disabled={isBusy || isSaving}>
          <RefreshCcw aria-hidden="true" /> Obnovit
        </button>
        {!isEditing && (
          <button type="button" className="action-button secondary compact" onClick={() => setIsEditing(true)} disabled={isBusy || isSaving}>
            <Pencil aria-hidden="true" /> Upravit
          </button>
        )}
        {isEditing && (
          <>
            <button
              type="button"
              className="action-button secondary compact"
              onClick={() =>
                void onSave()
                  .then(() => setIsEditing(false))
                  .catch(() => undefined)
              }
              disabled={isSaving}
            >
              <Save aria-hidden="true" /> Uložit
            </button>
            <button
              type="button"
              className="action-button secondary compact"
              onClick={() => {
                setDraft(content ?? "");
                setIsEditing(false);
              }}
              disabled={isSaving}
            >
              <X aria-hidden="true" /> Zrušit
            </button>
          </>
        )}
        <label className="print-agent-toggle">
          <input type="checkbox" checked={includeAgentEntries} onChange={(event) => setIncludeAgentEntries(event.target.checked)} />
          Agent entries
        </label>
        <button type="button" className="action-button secondary compact" onClick={() => onPrint(includeAgentEntries)} disabled={isBusy || isSaving}>
          <Printer aria-hidden="true" /> Tisk
        </button>
      </div>
      {isEditing ? (
        <div className="markdown-editor-shell">
          <div className="markdown-editor-toolbar" aria-label="Markdown nástroje">
            <button type="button" onClick={() => applyInline("**", "**", "tučný text")} title="Tučně" aria-label="Tučně">
              <Bold aria-hidden="true" />
            </button>
            <button type="button" onClick={() => applyInline("*", "*", "kurzíva")} title="Kurzíva" aria-label="Kurzíva">
              <Italic aria-hidden="true" />
            </button>
            <button type="button" onClick={applyHeading} title="Nadpis" aria-label="Nadpis">
              <Heading2 aria-hidden="true" />
            </button>
            <button type="button" onClick={() => applyLinePrefix("- ", "Položka")} title="Odrážkový seznam" aria-label="Odrážkový seznam">
              <List aria-hidden="true" />
            </button>
            <button type="button" onClick={() => applyLinePrefix("", "Položka", true)} title="Číslovaný seznam" aria-label="Číslovaný seznam">
              <ListOrdered aria-hidden="true" />
            </button>
            <button type="button" onClick={() => applyLinePrefix("> ", "Citace")} title="Citace" aria-label="Citace">
              <Quote aria-hidden="true" />
            </button>
            <button type="button" onClick={applyCodeBlock} title="Blok kódu" aria-label="Blok kódu">
              <Code aria-hidden="true" />
            </button>
            <button type="button" onClick={applyLink} title="Odkaz" aria-label="Odkaz">
              <Link aria-hidden="true" />
            </button>
            <button type="button" onClick={applyImage} title="Obrázek" aria-label="Obrázek">
              <ImageIcon aria-hidden="true" />
            </button>
          </div>
          <textarea
            ref={editorRef}
            className="study-editor"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            spellCheck={false}
            aria-label="Editovat study.md"
          />
        </div>
      ) : (
        <div className="log-reader study-reader">
          {isBusy ? (
            <p className="empty-chat">Načítám studijní podklad.</p>
          ) : previewContent.trim() ? (
            <MarkdownBlock content={previewContent} viewerContextTopicId={topicId} />
          ) : (
            <p className="empty-chat">Pro tuto otázku zatím není připravený soubor study.md.</p>
          )}
        </div>
      )}
    </div>
  );
}
