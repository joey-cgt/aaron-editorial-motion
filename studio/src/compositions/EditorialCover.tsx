import React from 'react';
import { AbsoluteFill, Img, staticFile, useVideoConfig } from 'remotion';
import { ArrowRight } from 'lucide-react';
import { resolveAaronPalette } from '../styles/palettes';
import { useAaronFonts, FONT_SANS } from '../utils/fonts';

export interface EditorialCoverProps {
  paletteId?: string;
  topTag: string;
  headlineLine1: string;
  headlineLine2Prefix: string;
  headlineHighlight: string;
  portraitSrc: string;
  portraitBadge?: string;
  deliverableSrc: string;
  deliverableBadge?: string;
  proofSrc: string;
  proofBadge?: string;
  steps?: string[];
}

export const EditorialCover: React.FC<EditorialCoverProps> = ({
  paletteId = 'apple-modern',
  topTag,
  headlineLine1,
  headlineLine2Prefix,
  headlineHighlight,
  portraitSrc,
  portraitBadge,
  deliverableSrc,
  deliverableBadge,
  proofSrc,
  proofBadge,
  steps = [],
}) => {
  useAaronFonts();
  const { height } = useVideoConfig();
  const is34 = height <= 1500;
  const palette = resolveAaronPalette(paletteId);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.lightBg,
        overflow: 'hidden',
        fontFamily: FONT_SANS,
      }}
    >
      {/* Crisp Apple Modern micro-dot background */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${palette.dotLight} 2.2px, transparent 2.2px)`,
          backgroundSize: '34px 34px',
        }}
      />

      {/* Soft Apple Blue studio top-right bloom */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 82% 18%, rgba(0, 122, 255, 0.13) 0%, transparent 56%), radial-gradient(circle at 18% 82%, rgba(0, 122, 255, 0.08) 0%, transparent 52%)`,
        }}
      />

      {/* Main Container (strictly respects XHS/Douyin side margins) */}
      <div
        style={{
          position: 'absolute',
          left: is34 ? 54 : 76,
          right: is34 ? 54 : 76,
          top: is34 ? 54 : 185,
          bottom: is34 ? 48 : 340,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* TOP HERO TITLE BLOCK */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: is34 ? 18 : 24,
            textAlign: 'center',
          }}
        >
          {/* Top dark contrast pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 28px',
              borderRadius: 999,
              backgroundColor: palette.inkLight,
              color: '#FFFFFF',
              fontSize: is34 ? 32 : 34,
              fontWeight: 800,
              letterSpacing: '0.03em',
              boxShadow: '0 10px 26px rgba(29, 29, 31, 0.18)',
            }}
          >
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                backgroundColor: palette.accent,
                boxShadow: `0 0 12px ${palette.accent}`,
              }}
            />
            <span>{topTag}</span>
          </div>

          {/* Giant Line 1 */}
          <div
            style={{
              fontSize: is34 ? 98 : 96,
              fontWeight: 900,
              lineHeight: 1.08,
              color: palette.inkLight,
              letterSpacing: '-0.025em',
              whiteSpace: 'nowrap',
            }}
          >
            {headlineLine1}
          </div>

          {/* Giant Line 2 + Electric Apple Blue Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 20,
              lineHeight: 1.05,
            }}
          >
            <span
              style={{
                fontSize: is34 ? 98 : 96,
                fontWeight: 900,
                color: palette.inkLight,
                letterSpacing: '-0.025em',
                whiteSpace: 'nowrap',
              }}
            >
              {headlineLine2Prefix}
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: is34 ? '8px 34px 12px 34px' : '10px 36px 14px 36px',
                borderRadius: 28,
                backgroundColor: palette.accent,
                color: '#FFFFFF',
                fontSize: is34 ? 104 : 102,
                fontWeight: 900,
                letterSpacing: '-0.02em',
                boxShadow: '0 18px 42px rgba(0, 122, 255, 0.34)',
                whiteSpace: 'nowrap',
              }}
            >
              {headlineHighlight}
            </span>
          </div>
        </div>

        {/* MIDDLE BENTO SHOWCASE: REAL PORTRAIT + REAL ARTICLE + REAL ¥300 PROOF */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            gap: 24,
            alignItems: 'stretch',
            height: is34 ? 765 : 835,
            marginTop: is34 ? 10 : 20,
          }}
        >
          {/* Left: Real Smiling Creator Card (pointing up to headline!) */}
          <div
            style={{
              position: 'relative',
              flex: 1.18,
              borderRadius: 40,
              overflow: 'hidden',
              backgroundColor: '#1D1D1F',
              border: '5px solid #FFFFFF',
              boxShadow: '0 24px 60px rgba(15, 23, 42, 0.16)',
            }}
          >
            <Img
              src={staticFile(portraitSrc)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 42%',
              }}
            />
            {portraitBadge ? (
              <div
                style={{
                  position: 'absolute',
                  left: 20,
                  bottom: 22,
                  padding: '10px 22px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(29, 29, 31, 0.88)',
                  color: '#FFFFFF',
                  fontSize: 28,
                  fontWeight: 800,
                  boxShadow: '0 8px 20px rgba(0,0,0,0.28)',
                }}
              >
                {portraitBadge}
              </div>
            ) : null}
          </div>

          {/* Right: Finished Article Phone Card + Real ¥300 Transfer Card */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
            }}
          >
            {/* Top-Right: Finished WeChat Article Preview */}
            <div
              style={{
                position: 'relative',
                flex: 1.45,
                borderRadius: 34,
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                border: `5px solid ${palette.inkLight}`,
                boxShadow: '0 20px 48px rgba(15, 23, 42, 0.16)',
              }}
            >
              <Img
                src={staticFile(deliverableSrc)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '50% 18%',
                }}
              />
              {deliverableBadge ? (
                <div
                  style={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    padding: '8px 18px',
                    borderRadius: 999,
                    backgroundColor: palette.accent,
                    color: '#FFFFFF',
                    fontSize: 24,
                    fontWeight: 900,
                    boxShadow: '0 8px 20px rgba(0, 122, 255, 0.42)',
                  }}
                >
                  {deliverableBadge}
                </div>
              ) : null}
            </div>

            {/* Bottom-Right: Real ¥300 WeChat Transfer Proof */}
            <div
              style={{
                position: 'relative',
                flex: 0.72,
                borderRadius: 30,
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                border: `4px solid ${palette.accent}`,
                boxShadow: '0 18px 40px rgba(0, 122, 255, 0.16)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {proofBadge ? (
                <div
                  style={{
                    padding: '8px 16px',
                    backgroundColor: palette.accent,
                    color: '#FFFFFF',
                    fontSize: 23,
                    fontWeight: 900,
                    textAlign: 'center',
                    flexShrink: 0,
                  }}
                >
                  {proofBadge}
                </div>
              ) : null}
              <div style={{ flex: 1, overflow: 'hidden', backgroundColor: '#EDEDED' }}>
                <Img
                  src={staticFile(proofSrc)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: '50% 25%',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM CLEAN 3-STEP TUTORIAL STRIP */}
        {steps.length > 0 ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              padding: '18px 28px',
              borderRadius: 26,
              backgroundColor: '#FFFFFF',
              border: `2px solid ${palette.cardLightBorder}`,
              boxShadow: '0 12px 30px rgba(15, 23, 42, 0.08)',
            }}
          >
            {steps.map((step, idx) => (
              <React.Fragment key={idx}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    fontSize: 30,
                    fontWeight: 900,
                    color: palette.inkLight,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: 10,
                      backgroundColor: palette.accentSoft,
                      color: palette.accent,
                      fontSize: 24,
                      fontWeight: 900,
                    }}
                  >
                    {`0${idx + 1}`}
                  </span>
                  <span>{step}</span>
                </div>
                {idx < steps.length - 1 ? (
                  <ArrowRight size={24} color={palette.accent} strokeWidth={3} />
                ) : null}
              </React.Fragment>
            ))}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
