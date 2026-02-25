(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DualMetaballBackground",
    ()=>DualMetaballBackground
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$MarchingCubes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/@react-three/drei/core/MarchingCubes.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
/**
 * One metaball particle.
 *
 * This is NOT where the global silhouette is defined.
 * The silhouette (shape design) comes from the `clusters` array in `MetaballSystem`.
 * Here we only apply motion rules (spring attraction + swirl on hover).
 */ function MetaBall({ color, home, hoverOffset, pressed, interactionRef }) {
    _s();
    const cubeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const offset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        x: Math.random() * Math.PI * 2,
        y: Math.random() * Math.PI * 2,
        z: Math.random() * Math.PI * 2,
        speedX: 0.3 + Math.random() * 0.3,
        speedY: 0.25 + Math.random() * 0.25,
        speedZ: 0.2 + Math.random() * 0.2,
        amplitudeX: 0.03 + Math.random() * 0.03,
        amplitudeY: 0.025 + Math.random() * 0.03,
        amplitudeZ: 0.02 + Math.random() * 0.025
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "MetaBall.useFrame": (_, delta)=>{
            if (!cubeRef.current) return;
            const dt = Math.min(delta, 0.1);
            const time = performance.now() * 0.001;
            // Mouvement organique avec plusieurs fréquences
            const x = home[0] + Math.sin(time * offset.current.speedX + offset.current.x) * offset.current.amplitudeX + Math.cos(time * offset.current.speedX * 0.5 + offset.current.x) * offset.current.amplitudeX * 0.5;
            const y = home[1] + Math.cos(time * offset.current.speedY + offset.current.y) * offset.current.amplitudeY + Math.sin(time * offset.current.speedY * 0.7 + offset.current.y) * offset.current.amplitudeY * 0.6;
            const z = home[2] + Math.sin(time * offset.current.speedZ + offset.current.z) * offset.current.amplitudeZ + Math.cos(time * offset.current.speedZ * 1.3 + offset.current.z) * offset.current.amplitudeZ * 0.4;
            cubeRef.current.position.set(x, y, z);
        }
    }["MetaBall.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$MarchingCubes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarchingCube"], {
        ref: cubeRef,
        strength: 0.54,
        subtract: 5.1,
        color: new __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](color),
        position: home
    }, void 0, false, {
        fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
        lineNumber: 92,
        columnNumber: 5
    }, this);
}
_s(MetaBall, "kau5hh00b8u3DuDr6ml2imqGVOs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c = MetaBall;
/**
 * Extra kinematic metaball driven by pointer.
 *
 * Acts like a local magnet/perturbation:
 * - when hover is active, it follows pointer
 * - when hover ends, it moves back behind the field (z = -6)
 */ function PointerCube({ interactionRef, pressed }) {
    _s1();
    const cubeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const position = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 0, -0.3));
    const velocity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]());
    const target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 0, -0.3));
    const spring = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]());
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "PointerCube.useFrame": ()=>{
            if (!cubeRef.current || !interactionRef.current) return;
            const interaction = interactionRef.current;
            if (interaction.hover) {
                target.current.set(interaction.pointer.x * 1.5, interaction.pointer.y * 1.3, 0);
            } else {
                target.current.set(0, 0, -0.3);
            }
        }
    }["PointerCube.useFrame"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "PointerCube.useFrame": (_, delta)=>{
            if (!cubeRef.current) return;
            const dt = Math.min(delta, 0.1);
            const interaction = interactionRef.current;
            // Deux vitesses différentes : rapide quand hover, lent quand retour
            const springStrength = interaction?.hover ? 8.2 : 2.5;
            const damping = interaction?.hover ? 0.86 : 0.92;
            spring.current.subVectors(target.current, position.current).multiplyScalar(springStrength * dt);
            velocity.current.add(spring.current);
            velocity.current.multiplyScalar(Math.pow(damping, dt * 60));
            position.current.addScaledVector(velocity.current, dt * 60);
            cubeRef.current.position.copy(position.current);
        }
    }["PointerCube.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$MarchingCubes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarchingCube"], {
        ref: cubeRef,
        strength: pressed ? 0.65 : 0.55,
        subtract: 9.8,
        color: new __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#ff0000"),
        position: [
            0,
            0,
            -0.3
        ]
    }, void 0, false, {
        fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
        lineNumber: 149,
        columnNumber: 5
    }, this);
}
_s1(PointerCube, "yOJHTjKxljMfoGBS4Qlx/hcpB+k=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"],
        __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c1 = PointerCube;
function CentralBlob() {
    _s2();
    const cubeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "CentralBlob.useFrame": ()=>{
            if (!cubeRef.current) return;
            const time = performance.now() * 0.001;
            // Mouvement organique subtil pour le blob central (réduit)
            const x = Math.sin(time * 0.15) * 0.01 + Math.cos(time * 0.1) * 0.008;
            const y = Math.cos(time * 0.12) * 0.009 + Math.sin(time * 0.16) * 0.006;
            const z = Math.sin(time * 0.1) * 0.008;
            // Rotation subtile
            cubeRef.current.rotation.x = Math.sin(time * 0.08) * 0.03;
            cubeRef.current.rotation.y = Math.cos(time * 0.07) * 0.04;
            cubeRef.current.rotation.z = Math.sin(time * 0.09) * 0.02;
            cubeRef.current.position.set(x, y, z);
        }
    }["CentralBlob.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$MarchingCubes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarchingCube"], {
        ref: cubeRef,
        strength: 0.34,
        subtract: 8.2,
        color: new __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#ff1a1a"),
        position: [
            0,
            0,
            0
        ]
    }, void 0, false, {
        fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
        lineNumber: 180,
        columnNumber: 5
    }, this);
}
_s2(CentralBlob, "4PEmrkJPcv/PSeT1vRzFauLPG/s=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c2 = CentralBlob;
/**
 * One complete metaball field (left OR right).
 *
 * CRITICAL: `clusters` is where we DESIGN the geometry.
 * Each entry is a "control metaball" that sculpts the final merged silhouette.
 *
 * - `home`: base position in local field space (the static geometry)
 * - `hoverOffset`: motion vector applied around pointer during interaction
 *
 * If you want to change the shape to match a design, edit `clusters` first.
 * Tuning `strength/subtract` changes fusion softness, but cluster placement defines the form.
 */ function MetaballSystem({ side, anchor, colors, interactionRef, pressed }) {
    _s3();
    // Geometry authoring zone:
    // This array is the "shape blueprint" for each side.
    // Move/add/remove points here to redesign the silhouette.
    const clusters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "MetaballSystem.useMemo[clusters]": ()=>{
            if (side === "left") {
                // LEFT SHAPE BLUEPRINT:
                // Rounded top + inward waist + vertical leg.
                return [
                    {
                        home: [
                            -0.78,
                            0.64,
                            0.08
                        ],
                        hoverOffset: [
                            -0.94,
                            0.7,
                            0.08
                        ]
                    },
                    {
                        home: [
                            -0.58,
                            0.76,
                            -0.05
                        ],
                        hoverOffset: [
                            -0.74,
                            0.84,
                            -0.05
                        ]
                    },
                    {
                        home: [
                            -0.32,
                            0.68,
                            0.06
                        ],
                        hoverOffset: [
                            -0.12,
                            0.78,
                            0.06
                        ]
                    },
                    {
                        home: [
                            -0.86,
                            0.34,
                            -0.06
                        ],
                        hoverOffset: [
                            -1.02,
                            0.38,
                            -0.06
                        ]
                    },
                    {
                        home: [
                            -0.62,
                            0.32,
                            0.06
                        ],
                        hoverOffset: [
                            -0.82,
                            0.28,
                            0.06
                        ]
                    },
                    {
                        home: [
                            -0.2,
                            0.28,
                            -0.06
                        ],
                        hoverOffset: [
                            0.06,
                            0.24,
                            -0.06
                        ]
                    },
                    {
                        home: [
                            -0.92,
                            -0.02,
                            0.08
                        ],
                        hoverOffset: [
                            -1.1,
                            -0.04,
                            0.08
                        ]
                    },
                    {
                        home: [
                            -0.64,
                            -0.02,
                            -0.05
                        ],
                        hoverOffset: [
                            -0.82,
                            -0.08,
                            -0.05
                        ]
                    },
                    {
                        home: [
                            -0.26,
                            -0.06,
                            0.05
                        ],
                        hoverOffset: [
                            0.1,
                            -0.16,
                            0.05
                        ]
                    },
                    {
                        home: [
                            -0.88,
                            -0.34,
                            -0.06
                        ],
                        hoverOffset: [
                            -1.08,
                            -0.4,
                            -0.06
                        ]
                    },
                    {
                        home: [
                            -0.66,
                            -0.46,
                            0.06
                        ],
                        hoverOffset: [
                            -0.86,
                            -0.56,
                            0.06
                        ]
                    },
                    {
                        home: [
                            -0.46,
                            -0.62,
                            -0.05
                        ],
                        hoverOffset: [
                            -0.58,
                            -0.78,
                            -0.05
                        ]
                    },
                    {
                        home: [
                            -0.7,
                            -0.78,
                            0.05
                        ],
                        hoverOffset: [
                            -0.88,
                            -0.96,
                            0.05
                        ]
                    }
                ];
            }
            // RIGHT SHAPE BLUEPRINT:
            // Smoother, more compact right blob.
            return [
                {
                    home: [
                        0.12,
                        0.24,
                        0.08
                    ],
                    hoverOffset: [
                        0.56,
                        0.28,
                        0.08
                    ]
                },
                {
                    home: [
                        -0.18,
                        0.22,
                        -0.07
                    ],
                    hoverOffset: [
                        -0.58,
                        0.22,
                        -0.07
                    ]
                },
                {
                    home: [
                        0.22,
                        0.06,
                        0.04
                    ],
                    hoverOffset: [
                        0.68,
                        -0.14,
                        0.04
                    ]
                },
                {
                    home: [
                        -0.26,
                        0.02,
                        -0.08
                    ],
                    hoverOffset: [
                        -0.7,
                        -0.08,
                        -0.08
                    ]
                },
                {
                    home: [
                        0.18,
                        -0.16,
                        0.08
                    ],
                    hoverOffset: [
                        0.58,
                        -0.34,
                        0.08
                    ]
                },
                {
                    home: [
                        -0.16,
                        -0.2,
                        -0.07
                    ],
                    hoverOffset: [
                        -0.56,
                        -0.4,
                        -0.07
                    ]
                },
                {
                    home: [
                        0.06,
                        -0.28,
                        0.03
                    ],
                    hoverOffset: [
                        0.26,
                        -0.62,
                        0.03
                    ]
                },
                {
                    home: [
                        -0.04,
                        0.32,
                        -0.05
                    ],
                    hoverOffset: [
                        -0.18,
                        0.66,
                        -0.05
                    ]
                },
                {
                    home: [
                        0.32,
                        -0.02,
                        0.06
                    ],
                    hoverOffset: [
                        0.84,
                        0.18,
                        0.06
                    ]
                },
                {
                    home: [
                        -0.32,
                        0.02,
                        -0.06
                    ],
                    hoverOffset: [
                        -0.84,
                        -0.18,
                        -0.06
                    ]
                }
            ];
        }
    }["MetaballSystem.useMemo[clusters]"], [
        side
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$MarchingCubes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarchingCubes"], {
        resolution: 56,
        maxPolyCount: 8000,
        enableUvs: false,
        enableColors: true,
        position: anchor,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                vertexColors: true,
                roughness: 0.6,
                metalness: 0,
                transparent: true,
                opacity: 0.95,
                transmission: 0.3,
                thickness: 1.5,
                clearcoat: 0.2,
                clearcoatRoughness: 0.5,
                ior: 1.3,
                reflectivity: 0.2,
                envMapIntensity: 0.6
            }, void 0, false, {
                fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
                lineNumber: 263,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CentralBlob, {}, void 0, false, {
                fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
                lineNumber: 277,
                columnNumber: 7
            }, this),
            clusters.map((cluster, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetaBall, {
                    color: colors[index % colors.length] ?? "#de5b60",
                    home: cluster.home,
                    hoverOffset: cluster.hoverOffset,
                    pressed: pressed,
                    interactionRef: interactionRef
                }, `${anchor[0]}-${anchor[1]}-${index}`, false, {
                    fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
                    lineNumber: 279,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PointerCube, {
                interactionRef: interactionRef,
                pressed: pressed
            }, void 0, false, {
                fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
                lineNumber: 288,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
        lineNumber: 256,
        columnNumber: 5
    }, this);
}
_s3(MetaballSystem, "A+cFfn3f7H2NnYxIEDKbDRRBPuw=");
_c3 = MetaballSystem;
function DualMetaballBackground({ className }) {
    _s4();
    const leftInteractionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        hover: false,
        pressed: false,
        pointer: {
            x: 0,
            y: 0
        }
    });
    const rightInteractionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        hover: false,
        pressed: false,
        pointer: {
            x: 0,
            y: 0
        }
    });
    const [leftPressed, setLeftPressed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [rightPressed, setRightPressed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    useEffect({
        "DualMetaballBackground.useEffect": ()=>{
            const updatePointer1 = {
                "DualMetaballBackground.useEffect.updatePointer": (event)=>{
                    if (!containerRef.current) return;
                    const rect = containerRef.current.getBoundingClientRect();
                    const isTouch = event instanceof TouchEvent;
                    const clientX = isTouch ? event.touches[0]?.clientX ?? 0 : event.clientX;
                    const clientY = isTouch ? event.touches[0]?.clientY ?? 0 : event.clientY;
                    // Position absolue de la souris par rapport au container
                    const mouseX = clientX - rect.left;
                    const mouseY = clientY - rect.top;
                    // Zones approximatives des blobs (gauche et droite)
                    const leftBlobX = rect.width * 0.25;
                    const leftBlobY = rect.height * 0.45;
                    const rightBlobX = rect.width * 0.75;
                    const rightBlobY = rect.height * 0.55;
                    const interactionRadius = 250;
                    const distToLeft = Math.sqrt(Math.pow(mouseX - leftBlobX, 2) + Math.pow(mouseY - leftBlobY, 2));
                    const distToRight = Math.sqrt(Math.pow(mouseX - rightBlobX, 2) + Math.pow(mouseY - rightBlobY, 2));
                    // Activer l'interaction si on est dans le rayon
                    if (distToLeft < interactionRadius) {
                        // Calculer la position relative normalisée (-1 à 1) avec une distance plus courte pour plus de sensibilité
                        const localX = (mouseX - leftBlobX) / 250;
                        const localY = -(mouseY - leftBlobY) / 250;
                        leftInteractionRef.current.hover = true;
                        leftInteractionRef.current.pointer = {
                            x: localX,
                            y: localY
                        };
                        leftInteractionRef.current.pressed = true;
                        setLeftPressed(true);
                    } else {
                        leftInteractionRef.current.hover = false;
                        leftInteractionRef.current.pointer = {
                            x: 0,
                            y: 0
                        };
                        leftInteractionRef.current.pressed = false;
                        setLeftPressed(false);
                    }
                    if (distToRight < interactionRadius) {
                        // Calculer la position relative normalisée (-1 à 1) avec une distance plus courte pour plus de sensibilité
                        const localX = (mouseX - rightBlobX) / 250;
                        const localY = -(mouseY - rightBlobY) / 250;
                        rightInteractionRef.current.hover = true;
                        rightInteractionRef.current.pointer = {
                            x: localX,
                            y: localY
                        };
                        rightInteractionRef.current.pressed = true;
                        setRightPressed(true);
                    } else {
                        rightInteractionRef.current.hover = false;
                        rightInteractionRef.current.pointer = {
                            x: 0,
                            y: 0
                        };
                        rightInteractionRef.current.pressed = false;
                        setRightPressed(false);
                    }
                }
            }["DualMetaballBackground.useEffect.updatePointer"];
            window.addEventListener("mousemove", updatePointer1);
            window.addEventListener("touchmove", updatePointer1);
            return ({
                "DualMetaballBackground.useEffect": ()=>{
                    window.removeEventListener("mousemove", updatePointer1);
                    window.removeEventListener("touchmove", updatePointer1);
                }
            })["DualMetaballBackground.useEffect"];
        }
    }["DualMetaballBackground.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: `${className ?? ""} pointer-events-none`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
                className: "absolute inset-0",
                dpr: [
                    1,
                    1
                ],
                gl: {
                    antialias: false,
                    powerPreference: "low-power",
                    toneMapping: 0,
                    toneMappingExposure: 1
                },
                camera: {
                    position: [
                        0,
                        0,
                        5
                    ],
                    fov: 25
                },
                flat: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ambientLight", {
                        intensity: 1
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
                        lineNumber: 394,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                        intensity: 1.15,
                        position: [
                            1.6,
                            1.1,
                            2.4
                        ]
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
                        lineNumber: 395,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                        intensity: 0.35,
                        position: [
                            -1.2,
                            -0.4,
                            1.8
                        ]
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
                        lineNumber: 396,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetaballSystem, {
                        anchor: [
                            -0.8,
                            0.06,
                            0
                        ],
                        colors: [
                            "#ff0000",
                            "#ff1a1a",
                            "#ff3333",
                            "#cc0000"
                        ],
                        interactionRef: leftInteractionRef,
                        pressed: leftPressed
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
                        lineNumber: 399,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetaballSystem, {
                        anchor: [
                            0.8,
                            -0.08,
                            0
                        ],
                        colors: [
                            "#ff0000",
                            "#ff1a1a",
                            "#ff3333",
                            "#cc0000"
                        ],
                        interactionRef: rightInteractionRef,
                        pressed: rightPressed
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
                        lineNumber: 407,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
                lineNumber: 382,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-auto absolute -top-52 -left-[280px] h-[1000px] w-[640px] md:-left-[320px] md:h-[1040px] md:w-[680px]",
                onMouseEnter: (event)=>{
                    leftInteractionRef.current.hover = true;
                    leftInteractionRef.current.pressed = true;
                    updatePointer(event, "left");
                    setLeftPressed(true);
                },
                onMouseMove: (event)=>{
                    leftInteractionRef.current.hover = true;
                    leftInteractionRef.current.pressed = true;
                    setLeftPressed(true);
                    updatePointer(event, "left");
                },
                onMouseLeave: ()=>{
                    leftInteractionRef.current.hover = false;
                    leftInteractionRef.current.pressed = false;
                    setLeftPressed(false);
                },
                onMouseDown: ()=>{
                    leftInteractionRef.current.pressed = true;
                    setLeftPressed(true);
                },
                onMouseUp: ()=>{
                    leftInteractionRef.current.pressed = false;
                    setLeftPressed(false);
                },
                onTouchStart: (event)=>{
                    leftInteractionRef.current.hover = true;
                    leftInteractionRef.current.pressed = true;
                    setLeftPressed(true);
                    updatePointer(event, "left");
                },
                onTouchMove: (event)=>{
                    leftInteractionRef.current.hover = true;
                    leftInteractionRef.current.pressed = true;
                    setLeftPressed(true);
                    updatePointer(event, "left");
                },
                onTouchEnd: ()=>{
                    leftInteractionRef.current.hover = false;
                    leftInteractionRef.current.pressed = false;
                    setLeftPressed(false);
                }
            }, void 0, false, {
                fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
                lineNumber: 416,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-auto absolute -bottom-62 -right-[270px] h-[980px] w-[640px] md:-right-[320px] md:h-[1020px] md:w-[660px]",
                onMouseEnter: (event)=>{
                    rightInteractionRef.current.hover = true;
                    rightInteractionRef.current.pressed = true;
                    updatePointer(event, "right");
                    setRightPressed(true);
                },
                onMouseMove: (event)=>{
                    rightInteractionRef.current.hover = true;
                    rightInteractionRef.current.pressed = true;
                    setRightPressed(true);
                    updatePointer(event, "right");
                },
                onMouseLeave: ()=>{
                    rightInteractionRef.current.hover = false;
                    rightInteractionRef.current.pressed = false;
                    setRightPressed(false);
                },
                onMouseDown: ()=>{
                    rightInteractionRef.current.pressed = true;
                    setRightPressed(true);
                },
                onMouseUp: ()=>{
                    rightInteractionRef.current.pressed = false;
                    setRightPressed(false);
                },
                onTouchStart: (event)=>{
                    rightInteractionRef.current.hover = true;
                    rightInteractionRef.current.pressed = true;
                    setRightPressed(true);
                    updatePointer(event, "right");
                },
                onTouchMove: (event)=>{
                    rightInteractionRef.current.hover = true;
                    rightInteractionRef.current.pressed = true;
                    setRightPressed(true);
                    updatePointer(event, "right");
                },
                onTouchEnd: ()=>{
                    rightInteractionRef.current.hover = false;
                    rightInteractionRef.current.pressed = false;
                    setRightPressed(false);
                }
            }, void 0, false, {
                fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
                lineNumber: 463,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx",
        lineNumber: 378,
        columnNumber: 5
    }, this);
}
_s4(DualMetaballBackground, "vhEHgR2LDIzLrLw0nHcBRr1ygn4=");
_c4 = DualMetaballBackground;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "MetaBall");
__turbopack_context__.k.register(_c1, "PointerCube");
__turbopack_context__.k.register(_c2, "CentralBlob");
__turbopack_context__.k.register(_c3, "MetaballSystem");
__turbopack_context__.k.register(_c4, "DualMetaballBackground");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/mang-HMCC/src/components/decor/DualMetaballBackground.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=mang-HMCC_src_components_decor_DualMetaballBackground_tsx_b6adc049._.js.map