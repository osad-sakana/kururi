import * as monaco from "monaco-editor/esm/vs/editor/editor.api"
import { inputHint } from "./input-hint"

/** 入力中の行に、いま書くべきものを吹き出しで出す。`enabled` が false のあいだは出さない */
export function createHintWidget(editor: monaco.editor.IStandaloneCodeEditor, enabled: () => boolean): { readonly refresh: () => void } {
  const node = document.createElement("div")
  node.className = "input-hint"
  let position: monaco.IPosition | null = null
  const widget: monaco.editor.IContentWidget = {
    getId: () => "kururi.input-hint",
    getDomNode: () => node,
    getPosition: () => (position === null ? null : { position, preference: [monaco.editor.ContentWidgetPositionPreference.ABOVE, monaco.editor.ContentWidgetPositionPreference.BELOW] }),
  }
  editor.addContentWidget(widget)

  function refresh(): void {
    const model = editor.getModel()
    const cursor = editor.getPosition()
    const selection = editor.getSelection()
    const hint = enabled() && model !== null && cursor !== null && selection?.isEmpty() === true
      ? inputHint(model.getValueInRange({ startLineNumber: cursor.lineNumber, startColumn: 1, endLineNumber: cursor.lineNumber, endColumn: cursor.column }))
      : null
    position = hint === null ? null : cursor
    node.textContent = hint === null ? "" : hint
    editor.layoutContentWidget(widget)
  }
  editor.onDidChangeCursorPosition(refresh)
  editor.onDidChangeModelContent(refresh)
  editor.onDidBlurEditorText(() => {
    position = null
    editor.layoutContentWidget(widget)
  })
  return { refresh }
}
