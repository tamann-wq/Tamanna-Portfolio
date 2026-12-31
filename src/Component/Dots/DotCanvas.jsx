import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { createDotField } from '../../lib/dotField';

const DotCanvas = ({ shapes, active }) => {
    const canvasRef = useRef(null);
    const fieldRef = useRef(null);
    const activeRef = useRef(active);
    const reduced = useReducedMotion();

    useEffect(() => {
        let cancelled = false;
        // The name is drawn in Outfit, so wait for the font before sampling it.
        document.fonts.load('900 176px Outfit').catch(() => {}).then(() => {
            if (cancelled) return;
            fieldRef.current = createDotField({ canvas: canvasRef.current, shapes, reduced });
            fieldRef.current.show(activeRef.current, false);
        });
        return () => {
            cancelled = true;
            fieldRef.current?.destroy();
            fieldRef.current = null;
        };
    }, [shapes, reduced]);

    useEffect(() => {
        if (activeRef.current === active) return;
        activeRef.current = active;
        fieldRef.current?.show(active);
    }, [active]);

    return <canvas className="dot-canvas" ref={canvasRef} aria-hidden="true" />;
};

export default DotCanvas;
