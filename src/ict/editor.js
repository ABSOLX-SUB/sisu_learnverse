import { EditorView, basicSetup } from 'codemirror';
import { keymap } from '@codemirror/view';
import { indentWithTab } from '@codemirror/commands';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { python } from '@codemirror/lang-python';
import { HighlightStyle, syntaxHighlighting, indentUnit } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';

const charcoal = EditorView.theme(
  {
    '&': { color: '#e6e5e1', backgroundColor: '#1e1e1e' },
    '&.cm-focused': { outline: 'none' },
    '.cm-cursor, .cm-dropCursor': { borderLeftColor: '#fff' },
    '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection':
      { backgroundColor: '#505050' },
    '.cm-selectionMatch, .cm-searchMatch, .cm-searchMatch.cm-searchMatch-selected': {
      backgroundColor: '#655531',
    },
    '&.cm-focused .cm-matchingBracket': {
      color: '#fff',
      backgroundColor: '#494949',
      outline: '1px solid #aaa',
    },
    '.cm-tooltip, .cm-panels, .cm-panel input, .cm-panel button': {
      background: '#252525',
      color: '#eee',
      borderColor: '#444',
    },
    '.cm-tooltip-autocomplete > ul > li[aria-selected]': { background: '#474747', color: '#fff' },
    '.cm-foldPlaceholder': { background: '#333', borderColor: '#555', color: '#ddd' },
  },
  { dark: true },
);

const tokens = HighlightStyle.define([
  { tag: [t.tagName, t.typeName], color: '#ff9d83' },
  { tag: [t.attributeName, t.propertyName], color: '#f6d275' },
  { tag: [t.keyword, t.controlKeyword, t.bool, t.null], color: '#f29c9c' },
  {
    tag: [
      t.function(t.variableName),
      t.function(t.propertyName),
      t.standard(t.variableName),
      t.className,
    ],
    color: '#efd399',
  },
  { tag: [t.string, t.number], color: '#a7d8a1' },
  { tag: t.operator, color: '#f7bb91' },
  { tag: t.punctuation, color: '#c6c6c6' },
  { tag: t.comment, color: '#a2a29c', fontStyle: 'italic' },
  { tag: t.invalid, textDecoration: 'underline wavy #ff8877' },
]);

export function mount(parent, doc, onChange, onPosition, mode = 'Python') {
  function reportPosition(state) {
    const head = state.selection.main.head;
    const line = state.doc.lineAt(head);
    onPosition?.(line.number, head - line.from + 1);
  }
  const view = new EditorView({
    parent,
    doc,
    extensions: [
      basicSetup,
      mode === 'HTML' ? html() : mode === 'CSS' ? css() : python(),
      charcoal,
      syntaxHighlighting(tokens),
      indentUnit.of(mode === 'Python' ? '    ' : '  '),
      EditorView.lineWrapping,
      EditorView.contentAttributes.of({
        'aria-label': mode + ' editor',
        autocorrect: 'off',
        spellcheck: 'false',
      }),
      keymap.of([indentWithTab]),
      EditorView.updateListener.of((update) => {
        if (update.selectionSet || update.docChanged) reportPosition(update.state);
        if (update.docChanged) onChange(update.state.doc.toString());
      }),
    ],
  });
  reportPosition(view.state);
  return {
    destroy: () => view.destroy(),
    focus: () => view.focus(),
    replace: (text) =>
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: text } }),
  };
}
