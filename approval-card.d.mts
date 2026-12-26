/** What the approval card draws, and what its button does. The page holds no words and no tool names:
 *  all of them come in this shape, as the text of the preparing tool's answer: `{"check": …}`. */

export interface CardToolCall {
  tool: string;
  args: Record<string, string | boolean | string[]>;
  /** The call also takes everything Claude called the preparing tool with. */
  withInput?: true;
}

export interface CardPassage {
  where: string;
  is: 'new' | 'removed' | 'changed';
  /** The passage's length in words. */
  words: number;
  runs: { is: 'same' | 'out' | 'in'; text: string }[];
  /** Something is left out here. */
  cut?: true;
}

export interface CardLabels {
  from: string;
  to: string;
  cc: string;
  subject: string;
  attachments: string;
  added: string;
  removed: string;
  words: string;
  cut: string;
  openFile: string;
  openLarge: string;
  openingFile: string;
  openInApp: string;
  viewDocument: string;
  discard: string;
  working: string;
  noAnswer: string;
  changed: string;
  linkHint: string;
  tellClaude: string;
  tellHint: string;
  /** The button's own word. */
  act: string;
  done: string;
  tellDone: string;
}

export interface CardCheck {
  title: string;
  facts: Record<string, string | number | string[] | null>;
  approval: {
    /** What the click does that its button does not say. */
    step: string;
    lines?: string[];
    changes?: readonly CardPassage[];
    warnings?: string[];
    /** `act` runs on the click, with the key as `click_key`; `read` gives the shape again after a refusal. */
    button: { kind: 'tool'; act: CardToolCall; read?: CardToolCall };
    labels: CardLabels;
  };
}

/** In an answer's `_meta` under CLICK_KEY_META, which a Claude app gives to the card and not to Claude.
 *  `state` answers `{"state":"open"}` or `{"state":"used"}`. */
export interface ClickKey {
  key: string;
  state: CardToolCall;
}

export function approvalCardPage(title: string): string;
export const APPROVAL_CARD_MIME: 'text/html;profile=mcp-app';
export const CLICK_KEY_META: 'flutgraben/click-key';
