(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/mang-HMCC/src/components/decor/BlobBackground.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BlobBackground
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$MarchingCubes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/mang-HMCC/node_modules/@react-three/drei/core/MarchingCubes.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function MetaBall({ color, offset = [
    0,
    0,
    0
], speed = 1, strength = 0.7, ...props }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "MetaBall.useFrame": (state)=>{
            if (!ref.current) return;
            const time = state.clock.elapsedTime * speed;
            ref.current.position.x = (props.position?.[0] || 0) + Math.sin(time + offset[0]) * 0.12;
            ref.current.position.y = (props.position?.[1] || 0) + Math.cos(time + offset[1]) * 0.12;
            ref.current.position.z = (props.position?.[2] || 0) + Math.sin(time + offset[2]) * 0.05;
        }
    }["MetaBall.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        ref: ref,
        position: props.position,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$MarchingCubes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarchingCube"], {
            strength: strength,
            subtract: 7,
            color: new __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](color)
        }, void 0, false, {
            fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
            lineNumber: 36,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
_s(MetaBall, "8QVLrcMdYxPUkj6ry5zpyt6J6X8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c = MetaBall;
function CustomShaderMaterial() {
    _s1();
    const materialRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const uniforms = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CustomShaderMaterial.useMemo[uniforms]": ()=>({
                uTime: {
                    value: 0
                },
                uResolution: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](1024, 1024)
                }
            })
    }["CustomShaderMaterial.useMemo[uniforms]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "CustomShaderMaterial.useFrame": (state)=>{
            if (materialRef.current) {
                materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
            }
        }
    }["CustomShaderMaterial.useFrame"]);
    const vertexShader = `
    varying vec2 vUv;
    varying vec3 vPosition;
    varying vec3 vColor;
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    
    void main() {
      vUv = uv;
      vPosition = position;
      vColor = color;
      vNormal = normalize(normalMatrix * normal);
      
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vViewPosition = -mvPosition.xyz;
      
      gl_Position = projectionMatrix * mvPosition;
    }
  `;
    const fragmentShader = `
    uniform float uTime;
    uniform vec2 uResolution;
    varying vec2 vUv;
    varying vec3 vPosition;
    varying vec3 vColor;
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    
    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);
      
      // Lumière principale douce venant du bas-gauche (ombre en haut-droite)
      vec3 lightDir = normalize(vec3(-1.0, -1.0, 0.9));
      float NdotL = dot(normal, lightDir);
      
      // Ombre smooth et douce avec belle transition gooey
      float diffuse = smoothstep(-0.4, 0.8, NdotL);
      diffuse = diffuse * 0.5 + 0.5; // 50% à 100% - ombre visible mais douce
      
      // Teinte rouge clair dans les ombres
      vec3 shadowTint = vec3(1.0, 0.85, 0.85); // Rouge très clair
      float shadowAmount = 1.0 - diffuse;
      vec3 colorWithShadow = mix(vColor, vColor * shadowTint, shadowAmount * 0.6);
      
      // Subsurface scattering pour translucidité goo
      float backLight = max(0.0, dot(normal, -lightDir)) * 0.3;
      float sss = pow(backLight, 2.0) * 0.4;
      
      // Specular brillant et fin pour effet goo
      vec3 halfDir = normalize(lightDir + viewDir);
      float specular = pow(max(dot(normal, halfDir), 0.0), 150.0) * 0.6;
      
      // Rim light (fresnel) pour bords brillants ultra gooey
      float rim = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.5);
      rim = smoothstep(0.3, 1.0, rim) * 0.4;
      
      // Couleur finale ultra gooey avec teinte rouge dans les ombres
      vec3 finalColor = colorWithShadow * (diffuse + sss) + vec3(specular + rim);
      
      // Légère saturation pour vivacité
      finalColor = finalColor * 1.05;
      
      gl_FragColor = vec4(finalColor, 0.95);
    }
  `;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("shaderMaterial", {
        ref: materialRef,
        uniforms: uniforms,
        vertexShader: vertexShader,
        fragmentShader: fragmentShader,
        transparent: true,
        vertexColors: true,
        side: __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"],
        depthWrite: false,
        depthTest: false
    }, void 0, false, {
        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
        lineNumber: 131,
        columnNumber: 5
    }, this);
}
_s1(CustomShaderMaterial, "mxMSLax264v9PNGkK8Hncs992Ic=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c1 = CustomShaderMaterial;
function Pointer({ vec = new __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]() }) {
    _s2();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const targetPos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]());
    const velocity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]());
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "Pointer.useFrame": ({ pointer, viewport })=>{
            if (!ref.current) return;
            const { width, height } = viewport.getCurrentViewport();
            // Ajuster pour la profondeur Z=-1 (même plan que les autres blobs)
            const depthScale = 4.5 / 3.5;
            // Position cible
            targetPos.current.set(pointer.x * (width / 2) * depthScale, pointer.y * (height / 2) * depthScale, -1);
            // Calculer la vélocité pour l'effet de déformation
            velocity.current.subVectors(targetPos.current, ref.current.position);
            const speed = velocity.current.length();
            // Interpolation smooth (lerp)
            ref.current.position.lerp(targetPos.current, 0.15);
            // Effet de déformation basé sur la vitesse
            const baseScale = 1;
            const stretchScale = 1 + Math.min(speed * 0.5, 0.5);
            ref.current.scale.setScalar(baseScale + (stretchScale - baseScale) * 0.3);
        }
    }["Pointer.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        ref: ref,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$MarchingCubes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarchingCube"], {
            strength: 0.12,
            subtract: 8,
            color: new __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#ffffff")
        }, void 0, false, {
            fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
            lineNumber: 178,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
        lineNumber: 177,
        columnNumber: 5
    }, this);
}
_s2(Pointer, "YSZluyGUytCDqvL1FxpOeiIUbaY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c2 = Pointer;
function BlobBackground() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "absolute -inset-[120%] z-0 pointer-events-none w-[340%] h-[340%]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
            dpr: [
                1,
                2
            ],
            camera: {
                position: [
                    0,
                    0,
                    3.5
                ],
                fov: 50,
                near: 0.01,
                far: 100
            },
            style: {
                width: "100%",
                height: "100%"
            },
            gl: {
                alpha: true,
                antialias: true,
                premultipliedAlpha: false,
                powerPreference: "high-performance"
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$MarchingCubes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarchingCubes"], {
                resolution: 100,
                maxPolyCount: 50000,
                enableUvs: false,
                enableColors: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CustomShaderMaterial, {}, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
                        lineNumber: 207,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetaBall, {
                        color: "#ffffff",
                        position: [
                            -0.75,
                            0.75,
                            -1
                        ],
                        offset: [
                            0,
                            0,
                            0
                        ],
                        speed: 0.2,
                        strength: 0.6
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
                        lineNumber: 211,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetaBall, {
                        color: "#ffffff",
                        position: [
                            -0.85,
                            0.73,
                            -0.98
                        ],
                        offset: [
                            1,
                            2,
                            1
                        ],
                        speed: 0.25,
                        strength: 0.58
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
                        lineNumber: 218,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetaBall, {
                        color: "#ffe6e6",
                        position: [
                            -0.92,
                            0.71,
                            -0.99
                        ],
                        offset: [
                            0.5,
                            1.5,
                            2.5
                        ],
                        speed: 0.23,
                        strength: 0.65
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
                        lineNumber: 226,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetaBall, {
                        color: "#fff5f5",
                        position: [
                            -0.95,
                            0.63,
                            -0.97
                        ],
                        offset: [
                            3,
                            3,
                            0
                        ],
                        speed: 0.27,
                        strength: 0.62
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
                        lineNumber: 234,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetaBall, {
                        color: "#fff0f0",
                        position: [
                            -0.97,
                            0.55,
                            -0.98
                        ],
                        offset: [
                            2.5,
                            0.8,
                            1.5
                        ],
                        speed: 0.21,
                        strength: 0.6
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
                        lineNumber: 241,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetaBall, {
                        color: "#ffebeb",
                        position: [
                            -0.99,
                            0.47,
                            -0.99
                        ],
                        offset: [
                            4.2,
                            1.3,
                            2.1
                        ],
                        speed: 0.24,
                        strength: 0.58
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
                        lineNumber: 248,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetaBall, {
                        color: "#ffffff",
                        position: [
                            0.95,
                            0.02,
                            -1
                        ],
                        offset: [
                            4,
                            4,
                            3
                        ],
                        speed: 0.2,
                        strength: 0.45
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
                        lineNumber: 258,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetaBall, {
                        color: "#fff5f5",
                        position: [
                            0.96,
                            -0.04,
                            -0.98
                        ],
                        offset: [
                            5,
                            3,
                            4
                        ],
                        speed: 0.25,
                        strength: 0.43
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
                        lineNumber: 265,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetaBall, {
                        color: "#fff0f0",
                        position: [
                            0.97,
                            -0.1,
                            -0.99
                        ],
                        offset: [
                            6,
                            4,
                            3
                        ],
                        speed: 0.27,
                        strength: 0.47
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
                        lineNumber: 272,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetaBall, {
                        color: "#ffe6e6",
                        position: [
                            0.91,
                            -0.13,
                            -0.97
                        ],
                        offset: [
                            5.5,
                            3.5,
                            5.5
                        ],
                        speed: 0.23,
                        strength: 0.45
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
                        lineNumber: 280,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetaBall, {
                        color: "#ffebeb",
                        position: [
                            0.85,
                            -0.15,
                            -0.98
                        ],
                        offset: [
                            4.5,
                            5.8,
                            3.5
                        ],
                        speed: 0.21,
                        strength: 0.43
                    }, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
                        lineNumber: 288,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$mang$2d$HMCC$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Pointer, {}, void 0, false, {
                        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
                        lineNumber: 297,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
                lineNumber: 201,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
            lineNumber: 190,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/mang-HMCC/src/components/decor/BlobBackground.tsx",
        lineNumber: 189,
        columnNumber: 5
    }, this);
}
_c3 = BlobBackground;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "MetaBall");
__turbopack_context__.k.register(_c1, "CustomShaderMaterial");
__turbopack_context__.k.register(_c2, "Pointer");
__turbopack_context__.k.register(_c3, "BlobBackground");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/mang-HMCC/src/components/decor/BlobBackground.tsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/mang-HMCC/src/components/decor/BlobBackground.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=mang-HMCC_src_components_decor_BlobBackground_tsx_6e41bdf7._.js.map