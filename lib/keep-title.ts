type Head = Pick<Document, "title" | "head">;
type ObserverClass = new (callback: () => void) => Pick<MutationObserver, "observe" | "disconnect">;

/**
 * Keeps the tab title in the visitor's language. Next streams the English title
 * and writes it again after hydration, so setting `document.title` once is not enough.
 */
export function keepTitle(title: string, doc: Head = document, Observer: ObserverClass = MutationObserver) {
  const apply = () => {
    if (doc.title !== title) doc.title = title;
  };
  apply();
  const observer = new Observer(apply);
  observer.observe(doc.head, { childList: true, characterData: true, subtree: true });
  return () => observer.disconnect();
}
