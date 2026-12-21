import { useEffect, useRef, useState } from 'react';
import { IPhoneMockup } from 'react-device-mockup';

const BASE_SCREEN_WIDTH = 260;

interface IPhoneMockupImageProps {
  image: string;
  onHeightChange?: (height: number) => void;
}

const DROP_SHADOW_FILTER = 'drop-shadow(0 10px 50px rgba(0, 0, 0, 0.25))';

const IPhoneMockupImage = ({ image, onHeightChange }: IPhoneMockupImageProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [baseSize, setBaseSize] = useState({ width: BASE_SCREEN_WIDTH, height: 558 });

  useEffect(() => {
    const container = containerRef.current;
    const mockup = mockupRef.current;
    if (!container || !mockup) return;

    const measure = () => {
      const rect = mockup.getBoundingClientRect();
      const naturalW = mockup.offsetWidth || rect.width;
      const naturalH = mockup.offsetHeight || rect.height;
      if (!naturalW || !naturalH) return;

      const availW = container.clientWidth;
      const nextScale = availW > 0 ? Math.min(1, availW / naturalW) : 1;

      setBaseSize({ width: naturalW, height: naturalH });
      setScale(nextScale);
      onHeightChange?.(naturalH * nextScale);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    ro.observe(mockup);
    return () => ro.disconnect();
  }, [onHeightChange]);

  const scaledHeight = baseSize.height * scale;

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        filter: DROP_SHADOW_FILTER,
      }}
    >
      <div
        style={{
          width: `${baseSize.width * scale}px`,
          height: `${scaledHeight}px`,
          position: 'relative',
        }}
      >
        <div
          ref={mockupRef}
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            width: 'fit-content',
          }}
        >
          <IPhoneMockup
            screenWidth={BASE_SCREEN_WIDTH}
            hideStatusBar
            transparentNavBar
            hideNavBar
            frameColor="#353032"
          >
            <img
              src={image}
              style={{
                width: '100%',
                height: 'auto',
              }}
            />
          </IPhoneMockup>
        </div>
      </div>
    </div>
  );
};

export default IPhoneMockupImage;
