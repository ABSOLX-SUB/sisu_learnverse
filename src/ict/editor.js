import { EditorView, basicSetup } from 'codemirror';
import { keymap } from '@codemirror/view';
import { indentWithTab } from '@codemirror/commands';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
export function mount(parent, doc, onChange) {
  const view = new EditorView({
    parent,
    doc,
    extensions: [
      basicSetup,
      python(),
      oneDark,
      EditorView.lineWrapping,
      EditorView.contentAttributes.of({
        'aria-label': 'Python editor',
        autocorrect: 'off',
        spellcheck: 'false',
      }),
      keymap.of([indentWithTab]),
      EditorView.updateListener.of((update) => {
        if (update.docChanged) onChange(update.state.doc.toString());
      }),
    ],
  });
  return {
    destroy: () => view.destroy(),
    focus: () => view.focus(),
    replace: (text) =>
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: text } }),
  };
}
