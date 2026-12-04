/**
 * Blocks opening new windows/tabs, context menus, image/link dragging,
 * and browser inspect/view-source shortcuts so the underlying hosting
 * domain and URL cannot be exposed when embedded or viewed.
 */
export function initDomainProtection(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  // 1. Block programmatic window.open calls
  const originalWindowOpen = window.open;
  try {
    Object.defineProperty(window, 'open', {
      configurable: true,
      writable: true,
      value: () => null,
    });
  } catch {
    try {
      (window as unknown as { open: () => null }).open = () => null;
    } catch {
      // Ignore if environment locks window.open
    }
  }

  // 2. Block right-click context menu ("프레임 새 탭에서 열기", "소스 보기", "이미지 주소 복사" 등)
  const handleContextMenu = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    return false;
  };

  // 3. Block new-window / new-tab link clicks (Ctrl/Cmd/Shift+Click, target="_blank")
  const handleClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    const anchor = target?.closest?.('a') as HTMLAnchorElement | null;
    if (!anchor) return;

    // Allow internal blob file downloads (PDF, HTML, TXT report export)
    const hrefAttr = anchor.getAttribute('href') || '';
    if (anchor.hasAttribute('download') && hrefAttr.startsWith('blob:')) {
      return;
    }

    const opensNewWindow =
      anchor.target === '_blank' ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.button === 1;

    if (opensNewWindow || hrefAttr.startsWith('http://') || hrefAttr.startsWith('https://')) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  // 4. Block middle-click (mouse wheel click) on links and images
  const handleAuxClick = (e: MouseEvent) => {
    if (e.button === 1) {
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('a, img, svg')) {
        e.preventDefault();
        e.stopPropagation();
      }
    }
  };

  // 5. Block dragging images/links (prevents dragging onto tab bar to expose asset URL)
  const handleDragStart = (e: DragEvent) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest?.('img, a, svg')) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  // 6. Block DevTools, View Source, and Save Page shortcuts
  const handleKeyDown = (e: KeyboardEvent) => {
    const key = e.key.toLowerCase();
    const hasCtrlOrMeta = e.ctrlKey || e.metaKey;

    // F12
    if (e.key === 'F12') {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // Ctrl+Shift+I / J / C or Cmd+Option+I / J / C / U
    if (
      (hasCtrlOrMeta && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) ||
      (e.metaKey && e.altKey && (key === 'i' || key === 'j' || key === 'c' || key === 'u'))
    ) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // Ctrl+U / Cmd+U (View Source) and Ctrl+S / Cmd+S (Save Page with source URL comment)
    if (hasCtrlOrMeta && (key === 'u' || key === 's')) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
  };

  document.addEventListener('contextmenu', handleContextMenu, true);
  document.addEventListener('click', handleClick, true);
  document.addEventListener('auxclick', handleAuxClick, true);
  document.addEventListener('dragstart', handleDragStart, true);
  document.addEventListener('keydown', handleKeyDown, true);

  return () => {
    document.removeEventListener('contextmenu', handleContextMenu, true);
    document.removeEventListener('click', handleClick, true);
    document.removeEventListener('auxclick', handleAuxClick, true);
    document.removeEventListener('dragstart', handleDragStart, true);
    document.removeEventListener('keydown', handleKeyDown, true);
    try {
      window.open = originalWindowOpen;
    } catch {
      // Ignore restore errors
    }
  };
}
