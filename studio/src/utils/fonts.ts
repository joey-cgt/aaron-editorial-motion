import { useEffect, useState } from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';

const FONT_DEFS = [
  { family: 'AaronSansCJK', file: 'fonts/Dengb.ttf', weight: '700', style: 'normal' },
  { family: 'AaronSansEn', file: 'fonts/NotoSans-Bold.ttf', weight: '700', style: 'normal' },
  { family: 'AaronSansEn', file: 'fonts/NotoSans-Regular.ttf', weight: '400', style: 'normal' },
  { family: 'AaronEditorialItalic', file: 'fonts/NotoSerif-BoldItalic.ttf', weight: '700', style: 'italic' },
  { family: 'AaronEditorialItalic', file: 'fonts/NotoSerif-Italic.ttf', weight: '400', style: 'italic' },
  { family: 'AaronSongCJK', file: 'fonts/STZHONGS.TTF', weight: '700', style: 'normal' },
  { family: 'AaronMono', file: 'fonts/consolab.ttf', weight: '700', style: 'normal' },
];

export const FONT_SANS =
  "'AaronSansEn', 'AaronSansCJK', 'Microsoft YaHei', 'PingFang SC', sans-serif";
export const FONT_SERIF_ITALIC =
  "'AaronEditorialItalic', 'AaronSongCJK', Georgia, serif";
export const FONT_SONG =
  "'AaronSongCJK', 'STZhongsong', 'Songti SC', serif";
export const FONT_MONO = "'AaronMono', Consolas, monospace";

export function useAaronFonts(): boolean {
  const [loaded, setLoaded] = useState(false);
  const [handle] = useState(() => delayRender('Loading Aaron Editorial fonts'));

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      FONT_DEFS.map(async (f) => {
        try {
          const face = new FontFace(f.family, `url(${staticFile(f.file)})`, {
            weight: f.weight,
            style: f.style,
          });
          const res = await face.load();
          (document.fonts as unknown as { add: (ff: FontFace) => void }).add(res);
        } catch {
          // Graceful fallback to system font if missing
        }
      })
    ).finally(() => {
      if (!cancelled) {
        setLoaded(true);
        continueRender(handle);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [handle]);

  return loaded;
}
