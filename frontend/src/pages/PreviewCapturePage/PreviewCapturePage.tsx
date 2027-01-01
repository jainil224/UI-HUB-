import React from 'react';
import { componentList } from '../../data/componentData';

/**
 * Hidden showcase page used by the announcement image/video pipeline
 * (scripts/announcement/capture-previews.mjs) to screenshot components
 * full-bleed on a dark canvas. Not linked anywhere in the UI.
 *
 * ?ids=one,two,three  -> renders exactly those components (defaults to all
 *                        interactive-background and particles-background components).
 * ?clean=1            -> hide labels and force solid background (default for capture).
 */
const PreviewCapturePage = () => {
  const params = new URLSearchParams(window.location.search);
  const ids = (params.get('ids') || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const clean = params.get('clean') !== '0';
  const width = Math.max(320, Math.min(1920, Number(params.get('w') || 1600) || 1600));
  const height = Math.max(320, Math.min(1920, Number(params.get('h') || 900) || 900));

  const isCaptured = (c: { category: string }) =>
    c.category === 'interactive-background' || c.category === 'particles-background';

  const selected = ids.length > 0
    ? componentList.filter((c) => ids.includes(c.id))
    : componentList.filter(isCaptured);

  React.useEffect(() => {
    document.body.style.background = '#0A0A0A';
    document.body.style.margin = '0';
    document.body.style.overflow = 'hidden';
    document.documentElement.style.background = '#0A0A0A';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div style={{ background: '#0A0A0A', margin: 0, padding: 0, width, minHeight: height }}>
      {selected.map((item) => (
        <div
          key={item.id}
          data-capture-id={item.id}
          data-capture-title={item.title}
          data-capture-category={item.category}
          style={{
            width,
            height,
            background: '#0A0A0A',
            overflow: 'hidden',
            position: 'relative',
            contain: 'paint',
            isolation: 'isolate',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {item.preview()}
          </div>
          {!clean && (
            <div style={{ position: 'absolute', left: 16, bottom: 16, color: '#fff', fontSize: 12, opacity: 0.6 }}>
              {item.title}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default PreviewCapturePage;
