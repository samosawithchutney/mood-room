module.exports = [
"[project]/components/CanvasBreathingPlayer.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// components/CanvasBreathingPlayer.tsx
__turbopack_context__.s([
    "default",
    ()=>CanvasBreathingPlayer
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
'use client';
;
;
function CanvasBreathingPlayer({ sheet = "/generated_idle/idle_spritesheet_no_bg.png", meta = "/generated_idle/idle_spritesheet_no_bg.json", fps = 8, breathing = true, intensity = 3, hoverBoost = 2, scale = 1 // default 1 (native). Set <1 to shrink visually.
 }) {
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const imgRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const stateRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])({
        frames: [],
        frameIndex: 0,
        lastTime: 0,
        playing: true,
        hover: false
    });
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        let mounted = true;
        let rafId = null;
        async function load() {
            try {
                const img = new Image();
                img.src = sheet;
                await img.decode();
                imgRef.current = img;
            } catch (e) {
                console.error('Failed to load sprite sheet:', e);
                return;
            }
            try {
                const res = await fetch(meta);
                if (!res.ok) {
                    console.error('Failed to load sprite meta JSON:', meta, res.status);
                    return;
                }
                const json = await res.json();
                const framesObj = json.frames || {};
                const keys = Object.keys(framesObj).filter((k)=>k.startsWith('idle_')).sort();
                const frames = keys.map((k)=>framesObj[k].frame);
                stateRef.current.frames = frames;
                if (mounted) start(frames);
            } catch (e) {
                console.error('Failed to parse sprite meta JSON:', e);
            }
        }
        function start(frames) {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            if (!frames || frames.length === 0) return;
            const frameW = frames[0].w;
            const frameH = frames[0].h;
            const usedScale = Math.max(0.1, scale); // don't go below 0.1 accidentally
            const dpr = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : 1;
            // BACKING STORE = frame * usedScale * dpr
            canvas.width = Math.round(frameW * usedScale * dpr);
            canvas.height = Math.round(frameH * usedScale * dpr);
            // CSS size = frame * usedScale (visual size)
            canvas.style.width = `${Math.round(frameW * usedScale)}px`;
            canvas.style.height = `${Math.round(frameH * usedScale)}px`;
            // Make drawing crisp on high-DPI screens
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.imageSmoothingEnabled = false;
            const frameDuration = 1000 / fps;
            stateRef.current.lastTime = performance.now();
            stateRef.current.frameIndex = 0;
            function loop(now) {
                rafId = requestAnimationFrame(loop);
                const st = stateRef.current;
                if (!st.playing) return;
                const dt = now - st.lastTime;
                if (dt < frameDuration) return;
                st.lastTime = now;
                const f = st.frames[st.frameIndex];
                // breathing offset (in source pixels) -> multiply by usedScale when drawing
                let breathOffset = 0;
                if (breathing) {
                    const t = now / 1000;
                    const base = Math.sin(t * 2 * Math.PI * 0.8);
                    const amp = intensity + (st.hover ? hoverBoost : 0);
                    breathOffset = Math.round(base * amp);
                }
                // clear (note: clearing needs to use backing store size)
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                // draw: source pixels -> destination: scaled by usedScale
                // We apply breathOffset * usedScale to destination Y
                ctx.drawImage(imgRef.current, f.x, f.y, f.w, f.h, 0, breathOffset * usedScale, f.w * usedScale, f.h * usedScale);
                st.frameIndex = (st.frameIndex + 1) % st.frames.length;
            }
            rafId = requestAnimationFrame(loop);
        }
        load();
        return ()=>{
            mounted = false;
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [
        sheet,
        meta,
        fps,
        breathing,
        intensity,
        hoverBoost,
        scale
    ]);
    // hover handlers to temporarily boost breathing
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const canvas = canvasRef.current;
        if (!canvas) return;
        const onEnter = ()=>{
            stateRef.current.hover = true;
        };
        const onLeave = ()=>{
            stateRef.current.hover = false;
        };
        canvas.addEventListener('mouseenter', onEnter);
        canvas.addEventListener('mouseleave', onLeave);
        return ()=>{
            canvas.removeEventListener('mouseenter', onEnter);
            canvas.removeEventListener('mouseleave', onLeave);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("canvas", {
        ref: canvasRef,
        style: {
            display: 'block',
            imageRendering: 'pixelated',
            cursor: 'default',
            filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.45))'
        },
        "aria-hidden": true
    }, void 0, false, {
        fileName: "[project]/components/CanvasBreathingPlayer.tsx",
        lineNumber: 159,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/CanvasBreathingPlayer.tsx [ssr] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/components/CanvasBreathingPlayer.tsx [ssr] (ecmascript)"));
}),
];

//# sourceMappingURL=components_CanvasBreathingPlayer_tsx_4566b583._.js.map