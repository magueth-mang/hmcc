(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/mang-HMCC/src/components/decor/UnicornHeaderScene.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UnicornHeaderScene",
    ()=>UnicornHeaderScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const UNICORN_PROJECT_ID = "KpJtpHMREjfflPEjEkw1";
const UNICORN_SDK_URL = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.0.5/dist/unicornStudio.umd.js";
const UNICORN_SCRIPT_ID = "unicornstudio-sdk-v205";
function UnicornHeaderScene({ width = "100%", height = "400px" }) {
    _s();
    const [shouldRenderUnicorn, setShouldRenderUnicorn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [profile, setProfile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("desktop");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "UnicornHeaderScene.useEffect": ()=>{
            const isSmallScreen = window.matchMedia("(max-width: 767px)").matches;
            const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const isIOS = /iPad|iPhone|iPod/.test(window.navigator.userAgent) || window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1;
            // Unicorn stays enabled on mobile/iOS with reduced rendering profile.
            setProfile(isSmallScreen || isIOS ? "mobile" : "desktop");
            setShouldRenderUnicorn(!isReducedMotion);
            const initScene = {
                "UnicornHeaderScene.useEffect.initScene": ()=>{
                    try {
                        window.UnicornStudio?.init?.();
                    } catch  {
                        setShouldRenderUnicorn(false);
                    }
                }
            }["UnicornHeaderScene.useEffect.initScene"];
            if (window.UnicornStudio?.init) {
                initScene();
                return;
            }
            let script = document.getElementById(UNICORN_SCRIPT_ID);
            if (!script) {
                script = document.createElement("script");
                script.id = UNICORN_SCRIPT_ID;
                script.src = UNICORN_SDK_URL;
                script.async = true;
                script.onload = initScene;
                script.onerror = ({
                    "UnicornHeaderScene.useEffect": ()=>setShouldRenderUnicorn(false)
                })["UnicornHeaderScene.useEffect"];
                (document.head || document.body).appendChild(script);
            } else {
                script.addEventListener("load", initScene, {
                    once: true
                });
            }
        }
    }["UnicornHeaderScene.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            width,
            height
        },
        className: "relative overflow-hidden unicorn-scene-host",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-gradient-to-br from-neutral-950 via-red-900/70 to-neutral-950"
            }, void 0, false, {
                fileName: "[project]/mang-HMCC/src/components/decor/UnicornHeaderScene.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, this),
            shouldRenderUnicorn && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-us-project": UNICORN_PROJECT_ID,
                "data-us-lazyload": "true",
                "data-us-production": "true",
                "data-us-scale": profile === "mobile" ? "0.45" : "1",
                "data-us-dpi": profile === "mobile" ? "1" : "1.5",
                "data-us-fps": profile === "mobile" ? "24" : "60",
                className: "absolute inset-0"
            }, void 0, false, {
                fileName: "[project]/mang-HMCC/src/components/decor/UnicornHeaderScene.tsx",
                lineNumber: 73,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/mang-HMCC/src/components/decor/UnicornHeaderScene.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, this);
}
_s(UnicornHeaderScene, "YGLCv5TpwDMkEyuPRyQtSsosKpQ=");
_c = UnicornHeaderScene;
var _c;
__turbopack_context__.k.register(_c, "UnicornHeaderScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=mang-HMCC_src_components_decor_UnicornHeaderScene_tsx_b2a77b2e._.js.map