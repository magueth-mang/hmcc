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
"[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CabinetHeroSection",
    ()=>CabinetHeroSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$src$2f$components$2f$decor$2f$UnicornHeaderScene$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/src/components/decor/UnicornHeaderScene.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
;
function CabinetHeroSection() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "relative overflow-hidden bg-neutral-950 py-28 md:py-36",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$src$2f$components$2f$decor$2f$UnicornHeaderScene$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UnicornHeaderScene"], {
                        width: "100%",
                        height: "100%"
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
                        lineNumber: 12,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-neutral-950/35"
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
                        lineNumber: 13,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 mx-auto max-w-7xl px-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-3xl text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 0.6
                            },
                            className: "mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                    size: 16,
                                    className: "text-red-300"
                                }, void 0, false, {
                                    fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
                                    lineNumber: 24,
                                    columnNumber: 13
                                }, this),
                                "HMCC depuis 1998"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
                            lineNumber: 18,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].h1, {
                            initial: {
                                opacity: 0,
                                y: 30
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 0.6,
                                delay: 0.1
                            },
                            className: "mb-6 text-4xl font-semibold leading-[1.15] tracking-tight text-white md:text-6xl",
                            children: [
                                "Un cabinet indépendant, ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
                                    lineNumber: 34,
                                    columnNumber: 38
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "bg-gradient-to-r from-red-300 to-red-100 bg-clip-text text-transparent",
                                    children: "une expertise reconnue"
                                }, void 0, false, {
                                    fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
                                    lineNumber: 35,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
                            lineNumber: 28,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].p, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 0.6,
                                delay: 0.2
                            },
                            className: "mx-auto max-w-2xl text-lg font-light leading-relaxed text-neutral-200 md:text-2xl",
                            children: "Plus de 25 ans d'accompagnement des entrepreneurs, associations et dirigeants."
                        }, void 0, false, {
                            fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 0.6,
                                delay: 0.3
                            },
                            className: "mt-10",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/contact",
                                className: "inline-flex items-center gap-2 rounded-full bg-white px-10 py-4 text-base font-medium text-neutral-900 shadow-2xl transition-all hover:bg-neutral-100",
                                children: [
                                    "Parler avec un expert",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                        size: 20
                                    }, void 0, false, {
                                        fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
                                        lineNumber: 60,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
                                lineNumber: 55,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
                            lineNumber: 49,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
                    lineNumber: 17,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/mang-HMCC/src/components/cabinet/CabinetHeroSection.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_c = CabinetHeroSection;
var _c;
__turbopack_context__.k.register(_c, "CabinetHeroSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/mang-HMCC/src/components/home/CabinetSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CabinetSection",
    ()=>CabinetSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/lucide-react/dist/esm/icons/award.js [app-client] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function CabinetSection() {
    _s();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const badgeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const titleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const titleWordsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const paragraphsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const statsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cardsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const particlesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    // Positions fixes des particules
    const particlePositions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CabinetSection.useMemo[particlePositions]": ()=>{
            return [
                ...Array(15)
            ].map({
                "CabinetSection.useMemo[particlePositions]": ()=>({
                        left: Math.random() * 100,
                        top: Math.random() * 100
                    })
            }["CabinetSection.useMemo[particlePositions]"]);
        }
    }["CabinetSection.useMemo[particlePositions]"], []);
    const leaders = [
        {
            name: "Hervé Miniou",
            role: "Expert-Comptable",
            inscription: "Inscrit à l&apos;Ordre depuis 1983",
            experience: "40+ ans d&apos;expérience"
        },
        {
            name: "Alan Miniou",
            role: "Expert-Comptable",
            inscription: "Inscrit à l&apos;Ordre depuis 2006",
            experience: "18+ ans d&apos;expérience"
        }
    ];
    // Animations d'entrée
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CabinetSection.useEffect": ()=>{
            const timeline = __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].timeline();
            // Badge avec explosion
            timeline.fromTo(badgeRef.current, {
                scale: 0,
                rotation: -360,
                opacity: 0
            }, {
                scale: 1,
                rotation: 0,
                opacity: 1,
                duration: 1,
                ease: "back.out(2.5)"
            });
            // Mots du titre en cascade 3D
            timeline.fromTo(titleWordsRef.current.filter(Boolean), {
                y: 80,
                opacity: 0,
                rotationX: -90,
                scale: 0.5
            }, {
                y: 0,
                opacity: 1,
                rotationX: 0,
                scale: 1,
                duration: 0.8,
                stagger: 0.08,
                ease: "power3.out"
            }, "-=0.6");
            // Paragraphes avec effet de typewriter
            timeline.fromTo(paragraphsRef.current.filter(Boolean), {
                x: -100,
                opacity: 0,
                filter: "blur(10px)"
            }, {
                x: 0,
                opacity: 1,
                filter: "blur(0px)",
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out"
            }, "-=0.4");
            // Stats box avec bounce
            timeline.fromTo(statsRef.current, {
                scale: 0,
                y: 50,
                rotation: -10
            }, {
                scale: 1,
                y: 0,
                rotation: 0,
                duration: 0.8,
                ease: "back.out(2)"
            }, "-=0.4");
            // Cartes des experts avec effet flip
            timeline.fromTo(cardsRef.current.filter(Boolean), {
                rotationY: 180,
                opacity: 0,
                x: 100
            }, {
                rotationY: 0,
                opacity: 1,
                x: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out"
            }, "-=0.8");
            // Particules qui flottent
            particlesRef.current.forEach({
                "CabinetSection.useEffect": (particle, i)=>{
                    if (!particle) return;
                    __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].to(particle, {
                        y: `random(-30, 30)`,
                        x: `random(-30, 30)`,
                        rotation: `random(-360, 360)`,
                        scale: `random(0.8, 1.5)`,
                        duration: `random(4, 7)`,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                        delay: i * 0.15
                    });
                }
            }["CabinetSection.useEffect"]);
            return ({
                "CabinetSection.useEffect": ()=>{
                    timeline.kill();
                }
            })["CabinetSection.useEffect"];
        }
    }["CabinetSection.useEffect"], []);
    // Effet magnétique sur le titre
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CabinetSection.useEffect": ()=>{
            const section = sectionRef.current;
            if (!section) return;
            const handleMouseMove = {
                "CabinetSection.useEffect.handleMouseMove": (e)=>{
                    const rect = section.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const moveX = (x - centerX) * 0.015;
                    const moveY = (y - centerY) * 0.015;
                    // Titre magnétique
                    __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].to(titleRef.current, {
                        x: moveX,
                        y: moveY,
                        rotation: moveX * 0.02,
                        duration: 1,
                        ease: "power2.out"
                    });
                    // Badge suit le curseur
                    __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].to(badgeRef.current, {
                        x: moveX * 1.5,
                        y: moveY * 1.5,
                        rotation: moveX * 0.5,
                        duration: 0.6,
                        ease: "power2.out"
                    });
                    // Stats avec parallaxe inverse
                    __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].to(statsRef.current, {
                        x: -moveX * 0.8,
                        y: -moveY * 0.8,
                        duration: 1.2,
                        ease: "power2.out"
                    });
                }
            }["CabinetSection.useEffect.handleMouseMove"];
            const handleMouseLeave = {
                "CabinetSection.useEffect.handleMouseLeave": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].to([
                        titleRef.current,
                        badgeRef.current,
                        statsRef.current
                    ], {
                        x: 0,
                        y: 0,
                        rotation: 0,
                        duration: 1,
                        ease: "power2.out"
                    });
                }
            }["CabinetSection.useEffect.handleMouseLeave"];
            section.addEventListener("mousemove", handleMouseMove);
            section.addEventListener("mouseleave", handleMouseLeave);
            return ({
                "CabinetSection.useEffect": ()=>{
                    section.removeEventListener("mousemove", handleMouseMove);
                    section.removeEventListener("mouseleave", handleMouseLeave);
                }
            })["CabinetSection.useEffect"];
        }
    }["CabinetSection.useEffect"], []);
    // Animation hover sur les cartes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CabinetSection.useEffect": ()=>{
            cardsRef.current.forEach({
                "CabinetSection.useEffect": (card)=>{
                    if (!card) return;
                    const handleEnter = {
                        "CabinetSection.useEffect.handleEnter": ()=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].to(card, {
                                scale: 1.05,
                                y: -10,
                                rotation: 2,
                                duration: 0.4,
                                ease: "power2.out"
                            });
                        }
                    }["CabinetSection.useEffect.handleEnter"];
                    const handleLeave = {
                        "CabinetSection.useEffect.handleLeave": ()=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].to(card, {
                                scale: 1,
                                y: 0,
                                rotation: 0,
                                duration: 0.4,
                                ease: "power2.out"
                            });
                        }
                    }["CabinetSection.useEffect.handleLeave"];
                    card.addEventListener("mouseenter", handleEnter);
                    card.addEventListener("mouseleave", handleLeave);
                    return ({
                        "CabinetSection.useEffect": ()=>{
                            card.removeEventListener("mouseenter", handleEnter);
                            card.removeEventListener("mouseleave", handleLeave);
                        }
                    })["CabinetSection.useEffect"];
                }
            }["CabinetSection.useEffect"]);
        }
    }["CabinetSection.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        className: "relative py-24 bg-neutral-50 border-y border-neutral-200 overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 pointer-events-none",
                children: particlePositions.map((pos, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: (el)=>{
                            particlesRef.current[i] = el;
                        },
                        className: "absolute w-3 h-3 rounded-full bg-red-400/20",
                        style: {
                            left: `${pos.left}%`,
                            top: `${pos.top}%`,
                            willChange: 'transform, opacity'
                        }
                    }, i, false, {
                        fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                        lineNumber: 261,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                lineNumber: 259,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto px-6 relative z-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid lg:grid-cols-2 gap-16 items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: badgeRef,
                                    className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-xs font-medium text-red-600 mb-6 opacity-0",
                                    style: {
                                        willChange: 'transform'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                            lineNumber: 285,
                                            columnNumber: 15
                                        }, this),
                                        "Depuis 1998"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                    lineNumber: 280,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    ref: titleRef,
                                    className: "text-3xl md:text-5xl font-semibold tracking-tight text-red-600 mb-6",
                                    style: {
                                        perspective: "1000px",
                                        willChange: 'transform'
                                    },
                                    children: [
                                        [
                                            "Un",
                                            "cabinet",
                                            "indépendant,"
                                        ].map((word, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    ref: (el)=>{
                                                        titleWordsRef.current[i] = el;
                                                    },
                                                    className: "inline-block mr-3 opacity-0",
                                                    style: {
                                                        transformStyle: "preserve-3d"
                                                    },
                                                    children: word
                                                }, void 0, false, {
                                                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                                    lineNumber: 295,
                                                    columnNumber: 19
                                                }, this)
                                            }, i, false, {
                                                fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                                lineNumber: 294,
                                                columnNumber: 17
                                            }, this)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                            lineNumber: 306,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-neutral-900",
                                            children: [
                                                "une",
                                                "expertise",
                                                "reconnue."
                                            ].map((word, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        ref: (el)=>{
                                                            titleWordsRef.current[i + 3] = el;
                                                        },
                                                        className: "inline-block mr-3 opacity-0",
                                                        style: {
                                                            transformStyle: "preserve-3d"
                                                        },
                                                        children: word
                                                    }, void 0, false, {
                                                        fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                                        lineNumber: 310,
                                                        columnNumber: 21
                                                    }, this)
                                                }, i + 3, false, {
                                                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                                    lineNumber: 309,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                            lineNumber: 307,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                    lineNumber: 288,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    ref: (el)=>{
                                        paragraphsRef.current[0] = el;
                                    },
                                    className: "text-neutral-600 text-lg mb-6 font-light leading-relaxed opacity-0",
                                    children: "Hervé Miniou Conseil Comptabilité (HMCC) est un cabinet d'expertise comptable indépendant, spécialisé en conseil, audit et commissariat aux comptes, fondé en 1998."
                                }, void 0, false, {
                                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                    lineNumber: 323,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    ref: (el)=>{
                                        paragraphsRef.current[1] = el;
                                    },
                                    className: "text-neutral-600 text-lg mb-8 font-light leading-relaxed opacity-0",
                                    children: [
                                        "Depuis plus de ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-semibold text-neutral-900",
                                            children: "25 ans"
                                        }, void 0, false, {
                                            fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                            lineNumber: 337,
                                            columnNumber: 30
                                        }, this),
                                        ", nous accompagnons les entreprises, dirigeants et associations dans toutes les étapes de leur développement."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                    lineNumber: 331,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: statsRef,
                                    className: "flex items-center gap-4 p-6 bg-white rounded-2xl border border-neutral-200 opacity-0",
                                    style: {
                                        willChange: 'transform'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-14 h-14 rounded-full bg-red-50 flex items-center justify-center text-red-600",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                                size: 28
                                            }, void 0, false, {
                                                fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                                lineNumber: 346,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                            lineNumber: 345,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-2xl font-bold text-neutral-900",
                                                    children: "500+"
                                                }, void 0, false, {
                                                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                                    lineNumber: 349,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-neutral-500",
                                                    children: "Clients accompagnés"
                                                }, void 0, false, {
                                                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                                    lineNumber: 350,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                            lineNumber: 348,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                    lineNumber: 340,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                            lineNumber: 279,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-6",
                            children: leaders.map((leader, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: (el)=>{
                                        cardsRef.current[index] = el;
                                    },
                                    className: "bg-white rounded-3xl p-8 border border-neutral-200 shadow-lg opacity-0 cursor-pointer",
                                    style: {
                                        perspective: "1000px",
                                        transformStyle: "preserve-3d",
                                        willChange: 'transform'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-start justify-between mb-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "text-2xl font-semibold text-neutral-900 mb-1 tracking-tight",
                                                            children: leader.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                                            lineNumber: 368,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-red-600 font-medium",
                                                            children: leader.role
                                                        }, void 0, false, {
                                                            fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                                            lineNumber: 371,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                                    lineNumber: 367,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-12 h-12 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                                                        className: "text-red-600",
                                                        size: 24
                                                    }, void 0, false, {
                                                        fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                                        lineNumber: 374,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                                    lineNumber: 373,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                            lineNumber: 366,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-neutral-600",
                                                    children: leader.inscription
                                                }, void 0, false, {
                                                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                                    lineNumber: 378,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm font-medium text-neutral-900",
                                                    children: leader.experience
                                                }, void 0, false, {
                                                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                                    lineNumber: 379,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                            lineNumber: 377,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, index, true, {
                                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                                    lineNumber: 358,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                            lineNumber: 356,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                    lineNumber: 277,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
                lineNumber: 276,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/mang-HMCC/src/components/home/CabinetSection.tsx",
        lineNumber: 256,
        columnNumber: 5
    }, this);
}
_s(CabinetSection, "eAyCywT9zLha2uM5vQbSi4u12Uo=");
_c = CabinetSection;
var _c;
__turbopack_context__.k.register(_c, "CabinetSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/mang-HMCC/src/app/lib/constants.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * URL de base du site pour le SEO (sitemap, robots, canonical, openGraph).
 * En production : définir NEXT_PUBLIC_SITE_URL (ex: https://hmcc.example.com).
 * En dev : utilise localhost ou la variable d'environnement.
 */ __turbopack_context__.s([
    "CONTACT_ADDRESS_ALGAJOLA",
    ()=>CONTACT_ADDRESS_ALGAJOLA,
    "CONTACT_ADDRESS_ARPAJON",
    ()=>CONTACT_ADDRESS_ARPAJON,
    "CONTACT_ADDRESS_PARIS",
    ()=>CONTACT_ADDRESS_PARIS,
    "CONTACT_ADDRESS_PARIS_12",
    ()=>CONTACT_ADDRESS_PARIS_12,
    "CONTACT_EMAIL",
    ()=>CONTACT_EMAIL,
    "CONTACT_PHONE",
    ()=>CONTACT_PHONE,
    "CONTACT_PHONE_ALT",
    ()=>CONTACT_PHONE_ALT,
    "SITE_NAME",
    ()=>SITE_NAME,
    "SITE_URL",
    ()=>SITE_URL
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/mang-HMCC/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const SITE_URL = __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_SITE_URL ?? (__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.VERCEL_URL ? `https://${__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.VERCEL_URL}` : "http://localhost:3000");
const SITE_NAME = "HMCC";
const CONTACT_EMAIL = "contact@hmcc.fr";
const CONTACT_PHONE = "01 23 45 67 89";
const CONTACT_PHONE_ALT = "01 42 66 52 40";
const CONTACT_ADDRESS_PARIS = "42 boulevard de la Bastille, 75012 Paris";
const CONTACT_ADDRESS_PARIS_12 = "42 boulevard de la Bastille, 75012 Paris";
const CONTACT_ADDRESS_ARPAJON = "11 bis boulevard Abel Cornaton, 91290 Arpajon, Essonne";
const CONTACT_ADDRESS_ALGAJOLA = "Algajola";
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/mang-HMCC/src/components/home/FooterCTASection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FooterCTASection",
    ()=>FooterCTASection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/lucide-react/dist/esm/icons/phone.js [app-client] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$src$2f$app$2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/src/app/lib/constants.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
function FooterCTASection() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "py-24 bg-neutral-900 relative overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-4xl mx-auto px-6 text-center relative z-10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6",
                        children: "Vous recherchez un expert-comptable à Paris ou en Essonne ?"
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/home/FooterCTASection.tsx",
                        lineNumber: 11,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xl text-neutral-400 font-light leading-relaxed mb-10 max-w-2xl mx-auto",
                        children: "Notre équipe est à votre disposition pour vous conseiller et définir une stratégie adaptée à vos besoins."
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/home/FooterCTASection.tsx",
                        lineNumber: 14,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row items-center gap-4 justify-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/contact",
                                className: "w-full sm:w-auto bg-red-600 text-white text-base font-medium px-8 py-3.5 rounded-full hover:bg-red-700 transition-all shadow-lg shadow-red-900/30 flex items-center justify-center gap-2",
                                children: [
                                    "Prendre rendez-vous",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                        size: 20
                                    }, void 0, false, {
                                        fileName: "[project]/mang-HMCC/src/components/home/FooterCTASection.tsx",
                                        lineNumber: 24,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/mang-HMCC/src/components/home/FooterCTASection.tsx",
                                lineNumber: 19,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: `tel:${__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$src$2f$app$2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTACT_PHONE"].replace(/\s/g, "")}`,
                                className: "w-full sm:w-auto bg-white/10 backdrop-blur-sm border border-white/20 text-white text-base font-medium px-8 py-3.5 rounded-full hover:bg-white/20 transition-all flex items-center justify-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                        size: 20
                                    }, void 0, false, {
                                        fileName: "[project]/mang-HMCC/src/components/home/FooterCTASection.tsx",
                                        lineNumber: 30,
                                        columnNumber: 13
                                    }, this),
                                    __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$src$2f$app$2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTACT_PHONE"]
                                ]
                            }, void 0, true, {
                                fileName: "[project]/mang-HMCC/src/components/home/FooterCTASection.tsx",
                                lineNumber: 26,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/mang-HMCC/src/components/home/FooterCTASection.tsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-12 pt-8 border-t border-white/10 text-neutral-400 text-sm",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "✓ Premier rendez-vous de conseil offert"
                        }, void 0, false, {
                            fileName: "[project]/mang-HMCC/src/components/home/FooterCTASection.tsx",
                            lineNumber: 37,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/home/FooterCTASection.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/mang-HMCC/src/components/home/FooterCTASection.tsx",
                lineNumber: 10,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute right-0 top-0 w-96 h-full bg-gradient-to-l from-red-900/20 to-transparent opacity-50"
            }, void 0, false, {
                fileName: "[project]/mang-HMCC/src/components/home/FooterCTASection.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/mang-HMCC/src/components/home/FooterCTASection.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = FooterCTASection;
var _c;
__turbopack_context__.k.register(_c, "FooterCTASection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=mang-HMCC_src_a97db313._.js.map