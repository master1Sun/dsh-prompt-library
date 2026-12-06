/** Layout-viewport coordinates, also used by VisualViewport offsets. */
export interface PanelViewport {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface PanelAnchor {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** Prefer above the trigger; flip or shrink when the visible viewport is smaller. */
export function positionPanel(
  anchor: PanelAnchor,
  viewport: PanelViewport,
  requestedWidth: number,
  requestedHeight: number,
): PanelViewport {
  const margin = 12;
  const gap = 4;
  const leftEdge = viewport.left + margin;
  const topEdge = viewport.top + margin;
  const rightEdge = viewport.left + viewport.width - margin;
  const bottomEdge = viewport.top + viewport.height - margin;
  const availableHeight = Math.max(0, bottomEdge - topEdge);
  const width = Math.min(Math.max(300, Math.min(700, requestedWidth)), Math.max(0, rightEdge - leftEdge));
  const desiredHeight = Math.min(Math.max(0, requestedHeight), availableHeight);
  const above = Math.max(0, Math.min(availableHeight, anchor.top - gap - topEdge));
  const below = Math.max(0, Math.min(availableHeight, bottomEdge - anchor.bottom - gap));
  const placeAbove = above >= desiredHeight || above >= below;
  const height = Math.min(desiredHeight, placeAbove ? above : below);
  return {
    left: Math.max(leftEdge, Math.min((anchor.left + anchor.right - width) / 2, rightEdge - width)),
    top: Math.max(topEdge, Math.min(placeAbove ? anchor.top - gap - height : anchor.bottom + gap, bottomEdge - height)),
    width,
    height,
  };
}
