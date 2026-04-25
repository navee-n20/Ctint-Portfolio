"use client";

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Loader2 } from 'lucide-react';

const OfficeInterior3D: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isLoading, setIsLoading] = useState(true);
    const isVisibleRef = useRef(false);

    useEffect(() => {
        if (!containerRef.current) return;

        const container = containerRef.current;
        const width = container.clientWidth;
        const height = container.clientHeight;

        // ─── PERFORMANCE MONITORING ───────────────────────────────────
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

        // ─── SCENE SETUP ───────────────────────────────────────────
        const scene = new THREE.Scene();
        // Set background to null for transparency
        scene.background = null;
        scene.fog = null;

        const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 200);
        camera.position.set(22, 11, 22);
        camera.lookAt(0, 1.8, 0);

        const renderer = new THREE.WebGLRenderer({
            antialias: !isMobile,
            alpha: true,
            powerPreference: 'high-performance'
        });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

        renderer.shadowMap.enabled = !isMobile;
        renderer.shadowMap.type = THREE.PCFShadowMap;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.25;
        container.appendChild(renderer.domElement);

        const composer = new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene, camera));

        // Setting threshold to 1.0 effectively disables the bloom "fuzziness"
        const bloomPass = new UnrealBloomPass(
            new THREE.Vector2(width, height),
            0, // Zero intensity
            0,
            1.0 // Maximum threshold
        );
        composer.addPass(bloomPass);

        if (!isMobile) {
            composer.addPass(new SMAAPass(width, height));
        }
        composer.addPass(new OutputPass());

        // ─── MATERIALS (ULTRA-PREMIUM) ──────────────────────────────────
        const floorMat = new THREE.MeshStandardMaterial({ color: 0xd4b896, roughness: 0.55, metalness: 0.02 });
        const wallMat = new THREE.MeshStandardMaterial({ color: 0xf5f0eb, roughness: 0.9, metalness: 0.0 });
        const accentWallMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.7, metalness: 0.05 });
        const cabinetMat = new THREE.MeshStandardMaterial({ color: 0xf0ebe3, roughness: 0.5, metalness: 0.0 });
        const woodPanelMat = new THREE.MeshStandardMaterial({ color: 0xb8885a, roughness: 0.42, metalness: 0.0 });
        const deskMat = new THREE.MeshStandardMaterial({ color: 0x8b6f47, roughness: 0.32, metalness: 0.05 });
        const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.04, metalness: 0.0, transmission: 0.92, thickness: 0.1, transparent: true, opacity: 0.28 });
        const chairFabricMat = new THREE.MeshStandardMaterial({ color: 0x7a7068, roughness: 0.85, metalness: 0.0 });
        const chairLegMat = new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.28, metalness: 0.85 });
        const plantGreenMat = new THREE.MeshStandardMaterial({ color: 0x3d6b35, roughness: 0.72, metalness: 0.0 });
        const potMat = new THREE.MeshStandardMaterial({ color: 0xd4c5b2, roughness: 0.6, metalness: 0.0 });
        const blackMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.38, metalness: 0.65 });
        const whiteMat = new THREE.MeshStandardMaterial({ color: 0xfafafa, roughness: 0.5, metalness: 0.0 });
        const windowFrameMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.3, metalness: 0.7 });
        const skyMat = new THREE.MeshStandardMaterial({ color: 0xc8dce8, roughness: 1.0, emissive: 0xc8dce8, emissiveIntensity: 0.35 });
        const screenMat = new THREE.MeshStandardMaterial({ color: 0x0a1520, roughness: 0.1, metalness: 0.0, emissive: 0x1a3a5c, emissiveIntensity: 0.55 });
        const logoBgMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.6, metalness: 0.1 });
        const logoGlowMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, emissive: 0xffffff, emissiveIntensity: 1.8 });
        const acMat = new THREE.MeshStandardMaterial({ color: 0xf0f0ee, roughness: 0.4, metalness: 0.2 });
        const coffeeMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.35, metalness: 0.7 });
        const blindsMat = new THREE.MeshStandardMaterial({ color: 0xddd6cc, roughness: 0.7, metalness: 0.0, side: THREE.DoubleSide });
        const extMat = new THREE.MeshStandardMaterial({ color: 0xcc2200, roughness: 0.4, metalness: 0.3 });
        const speakerMat = new THREE.MeshStandardMaterial({ color: 0x1e1e1e, roughness: 0.5, metalness: 0.4 });
        const silhouetteMat = new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.9, metalness: 0.0, transparent: true, opacity: 0.8 });
        const rugMat = new THREE.MeshStandardMaterial({ color: 0x8a9a8a, roughness: 0.8, metalness: 0.1 });
        const awardMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.12, metalness: 1.0 });
        const glassboardMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, metalness: 0.0, transmission: 0.3, thickness: 0.02, transparent: true, opacity: 0.35 });
        const tableGlassMat = new THREE.MeshPhysicalMaterial({ color: 0xdedede, roughness: 0.08, metalness: 0.0, transmission: 0.5, thickness: 0.06, transparent: true, opacity: 0.58 });

        // Final Enhancements Materials
        const couchMat = new THREE.MeshStandardMaterial({ color: 0x4a5565, roughness: 0.85, metalness: 0.0 });
        const laptopMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.4, metalness: 0.2 });
        const silverMat = new THREE.MeshStandardMaterial({ color: 0xbdc1c8, roughness: 0.15, metalness: 0.8 });
        const artCanvasMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1.0, metalness: 0.0 });
        const trackLightMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.3, metalness: 0.6 });

        // Room dims
        const roomW = 14, roomD = 10, roomH = 4, wallT = 0.15;

        const roomGroup = new THREE.Group();
        roomGroup.name = 'roomGroup';
        scene.add(roomGroup);

        // ─── GEOMETRY MERGING (OPTIMIZED) ──────────────────────────────

        // Floor Lines
        const floorLineGeoms: THREE.BufferGeometry[] = [];
        for (let i = -roomW / 2 + 0.5; i < roomW / 2; i += 0.6) {
            const geom = new THREE.BoxGeometry(0.02, 0.01, roomD);
            geom.translate(i, 0.01, 0);
            floorLineGeoms.push(geom);
        }
        const mergedFloorLines = BufferGeometryUtils.mergeGeometries(floorLineGeoms);
        const floorLinesMesh = new THREE.Mesh(mergedFloorLines, new THREE.MeshStandardMaterial({ color: 0xc9a97a, roughness: 0.7 }));
        roomGroup.add(floorLinesMesh);

        // Wood Slat Panels
        const slatCount = 28, slatSpacing = 0.35;
        const slatStartX = -slatCount * slatSpacing / 2;
        const slatGeoms: THREE.BufferGeometry[] = [];
        for (let i = 0; i < slatCount; i++) {
            const geom = new THREE.BoxGeometry(0.06, 3.2, 0.12);
            geom.translate(slatStartX + i * slatSpacing, 1.8, -roomD / 2 + wallT + 0.08);
            slatGeoms.push(geom);
        }
        for (let i = 0; i < 12; i++) {
            const geom = new THREE.BoxGeometry(0.12, 3.2, 0.06);
            geom.translate(roomW / 2 - wallT - 0.08, 1.8, -roomD / 2 + 1 + i * 0.35);
            slatGeoms.push(geom);
        }
        const mergedSlats = BufferGeometryUtils.mergeGeometries(slatGeoms);
        const slatsMesh = new THREE.Mesh(mergedSlats, woodPanelMat);
        slatsMesh.castShadow = !isMobile;
        roomGroup.add(slatsMesh);

        // ─── STATIC STRUCTURE ──────────────────────────────────────────────
        const floor = new THREE.Mesh(new THREE.BoxGeometry(roomW, 0.2, roomD), floorMat);
        floor.position.set(0, -0.1, 0);
        floor.receiveShadow = !isMobile;
        roomGroup.add(floor);

        const backWall = new THREE.Mesh(new THREE.BoxGeometry(roomW, roomH, wallT), accentWallMat);
        backWall.position.set(0, roomH / 2, -roomD / 2 + wallT / 2);
        backWall.receiveShadow = !isMobile;
        roomGroup.add(backWall);

        const leftWallGroup = new THREE.Group();
        const leftBottom = new THREE.Mesh(new THREE.BoxGeometry(wallT, 1.0, roomD), wallMat);
        leftBottom.position.set(-roomW / 2 + wallT / 2, 0.5, 0);
        leftBottom.receiveShadow = !isMobile;
        leftWallGroup.add(leftBottom);
        const leftTop = new THREE.Mesh(new THREE.BoxGeometry(wallT, 0.8, roomD), wallMat);
        leftTop.position.set(-roomW / 2 + wallT / 2, roomH - 0.4, 0);
        leftTop.receiveShadow = !isMobile;
        leftWallGroup.add(leftTop);

        const windowCount = 4;
        const windowWidth = roomD / windowCount;
        for (let i = 0; i < windowCount; i++) {
            const wPane = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.2, windowWidth - 0.3), glassMat);
            wPane.position.set(-roomW / 2 + wallT / 2, 2.1, -roomD / 2 + windowWidth / 2 + i * windowWidth);
            leftWallGroup.add(wPane);

            const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.4, 0.05), windowFrameMat);
            mullion.position.set(-roomW / 2 + wallT / 2, 2.1, -roomD / 2 + (i + 1) * windowWidth);
            leftWallGroup.add(mullion);

            const blindFabric = new THREE.Mesh(new THREE.BoxGeometry(0.01, 1.2, windowWidth - 0.38), blindsMat);
            blindFabric.position.set(-roomW / 2 + wallT / 2 + 0.04, roomH - 0.6 - 0.6, -roomD / 2 + windowWidth / 2 + i * windowWidth);
            leftWallGroup.add(blindFabric);
        }

        roomGroup.add(leftWallGroup);

        const rightWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, roomH, roomD), wallMat);
        rightWall.position.set(roomW / 2 - wallT / 2, roomH / 2, 0);
        rightWall.receiveShadow = !isMobile;
        roomGroup.add(rightWall);

        // Front Glass Wall
        const frontWallGroup = new THREE.Group();
        const frontFrameBot = new THREE.Mesh(new THREE.BoxGeometry(roomW, 0.1, 0.08), windowFrameMat);
        frontFrameBot.position.set(0, 0.05, roomD / 2 - 0.04);
        frontWallGroup.add(frontFrameBot);
        const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(roomW, roomH - 0.4, 0.02), glassMat);
        frontGlass.position.set(0, roomH / 2, roomD / 2 - 0.01);
        frontWallGroup.add(frontGlass);
        roomGroup.add(frontWallGroup);

        // ─── NEW: ZONE PARTITION WALL (Between Manager & Meeting) ───────
        const partitionGroup = new THREE.Group();
        const pX = -1.5, pZStart = -roomD / 2 + 0.1, pDepth = 7.0;

        // Solid Base
        const pBase = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.2, pDepth), wallMat);
        pBase.position.set(pX, 0.6, pZStart + pDepth / 2);
        if (!isMobile) pBase.castShadow = true;
        partitionGroup.add(pBase);

        // Glass Top
        const pGlass = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.4, pDepth - 0.2), glassMat);
        pGlass.position.set(pX, 1.9, pZStart + pDepth / 2);
        partitionGroup.add(pGlass);

        // Frame
        const pFrameTop = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, pDepth), windowFrameMat);
        pFrameTop.position.set(pX, 2.6, pZStart + pDepth / 2);
        partitionGroup.add(pFrameTop);
        const pFrameEnd = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.6, 0.08), windowFrameMat);
        pFrameEnd.position.set(pX, 1.3, pZStart + pDepth);
        partitionGroup.add(pFrameEnd);

        roomGroup.add(partitionGroup);

        // ─── CABINETS & CREDENZA ───────────────────────────────
        for (let i = 0; i < 3; i++) {
            const cab = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.8, 1.2), cabinetMat);
            cab.position.set(roomW / 2 - wallT - 0.25, 2.8, 1.5 + i * 1.4);
            if (!isMobile) cab.castShadow = true;
            roomGroup.add(cab);
        }

        const credenza = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.7, 4.4), cabinetMat);
        credenza.position.set(roomW / 2 - wallT - 0.3, 0.35, 2.2);
        if (!isMobile) {
            credenza.castShadow = true;
            credenza.receiveShadow = true;
        }
        roomGroup.add(credenza);

        // Books & Awards
        const bookColors = [0x8b3a3a, 0x2d5a3d, 0x3a4a6b, 0xc9a250, 0x6b3a6b, 0x4a3a2a, 0x2a4a5a];
        for (let i = 0; i < 15; i++) {
            const book = new THREE.Mesh(
                new THREE.BoxGeometry(0.04, 0.22 + Math.random() * 0.07, 0.16),
                new THREE.MeshStandardMaterial({ color: bookColors[i % bookColors.length], roughness: 0.7 })
            );
            book.position.set(roomW / 2 - wallT - 0.3, 0.82, 0.25 + i * 0.09);
            roomGroup.add(book);
        }

        for (let i = 0; i < 2; i++) {
            const award = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.15, 6), awardMat);
            award.position.set(roomW / 2 - wallT - 0.3, 0.82, 3.2 + i * 0.4);
            roomGroup.add(award);
        }

        // ─── EXECUTIVE DESK & DECOR ─────────────────────────────────────
        const deskGroup = new THREE.Group();
        const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.06, 1.1), deskMat);
        deskTop.position.set(0, 0.75, 0);
        if (!isMobile) deskTop.castShadow = true;
        deskGroup.add(deskTop);

        const deskPanelL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 1.0), deskMat);
        deskPanelL.position.set(-1.1, 0.37, 0); deskGroup.add(deskPanelL);
        const deskPanelR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 1.0), deskMat);
        deskPanelR.position.set(1.1, 0.37, 0); deskGroup.add(deskPanelR);

        deskGroup.position.set(-4.5, 0, -3.2);
        roomGroup.add(deskGroup);

        const monitorScreen = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.52, 0.03), screenMat);
        monitorScreen.position.set(-4.5, 1.28, -3.4);
        roomGroup.add(monitorScreen);
        const monitorStand = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.25, 6), blackMat);
        monitorStand.position.set(-4.5, 0.91, -3.4); roomGroup.add(monitorStand);

        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.4, 4), blackMat);
        cable.rotation.x = Math.PI / 2;
        cable.position.set(-4.5, 0.76, -3.3);
        roomGroup.add(cable);

        // ─── CHAIRS & SPACE DEFINITION ──────────────────────────────────────
        function createChair(x: number, y: number, z: number, rotY = 0) {
            const g = new THREE.Group();
            const seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.5), chairFabricMat);
            seat.position.set(0, 0.45, 0); if (!isMobile) seat.castShadow = true; g.add(seat);
            const back = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.55, 0.06), chairFabricMat);
            back.position.set(0, 0.77, -0.22); if (!isMobile) back.castShadow = true; g.add(back);
            const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.35, 6), chairLegMat);
            stem.position.set(0, 0.22, 0); g.add(stem);
            g.position.set(x, y, z);
            g.rotation.y = rotY;
            return g;
        }

        const execChair = createChair(-4.5, 0, -2.3, Math.PI);
        roomGroup.add(execChair);

        const rug = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.015, 32), rugMat);
        rug.position.set(2.5, 0.01, 0.5);
        roomGroup.add(rug);

        // ─── CONFERENCE TABLE ────────────────────────────────────
        const confGroup = new THREE.Group();
        const confTop = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.06, 1.4), tableGlassMat);
        confTop.position.set(0, 0.75, 0); if (!isMobile) confTop.castShadow = true; confGroup.add(confTop);
        const confBase = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.08, 0.3), blackMat);
        confBase.position.set(0, 0.35, 0); confGroup.add(confBase);

        confGroup.position.set(2.5, 0, 0.5);
        roomGroup.add(confGroup);

        [{ x: 0.8, z: -0.5, r: Math.PI / 2 }, { x: 1.6, z: -0.5, r: Math.PI / 2 }, { x: 2.5, z: -0.5, r: Math.PI / 2 }, { x: 3.4, z: -0.5, r: Math.PI / 2 },
        { x: 0.8, z: 1.5, r: -Math.PI / 2 }, { x: 1.6, z: 1.5, r: -Math.PI / 2 }, { x: 2.5, z: 1.5, r: -Math.PI / 2 }, { x: 3.4, z: 1.5, r: -Math.PI / 2 }]
            .forEach(p => roomGroup.add(createChair(p.x, 0, p.z, p.r)));

        // ─── ULTRA-PREMIUM ELEMENTS & DECOR ────────────────────────────────────

        const tvBezel = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.62, 0.07), blackMat);
        tvBezel.position.set(2.0, 2.4, -roomD / 2 + wallT + 0.06);
        roomGroup.add(tvBezel);
        const tvScreen = new THREE.Mesh(new THREE.BoxGeometry(2.72, 1.54, 0.04), screenMat);
        tvScreen.position.set(2.0, 2.4, -roomD / 2 + wallT + 0.1);
        roomGroup.add(tvScreen);

        const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.2, 0.05), blackMat);
        boardFrame.position.set(-1.0, 2.2, -roomD / 2 + wallT + 0.05);
        roomGroup.add(boardFrame);
        const boardGlass = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.1, 0.02), glassboardMat);
        boardGlass.position.set(-1.0, 2.2, -roomD / 2 + wallT + 0.08);
        roomGroup.add(boardGlass);

        const logoPanel = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.3, 0.05), logoBgMat);
        logoPanel.position.set(-4.0, 2.8, -roomD / 2 + wallT + 0.05);
        roomGroup.add(logoPanel);
        const logoText = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.2, 0.02), logoGlowMat);
        logoText.position.set(-4.0, 2.8, -roomD / 2 + wallT + 0.08);
        roomGroup.add(logoText);

        const logoLight = new THREE.PointLight(0xffffff, 1.2, 2.5);
        logoLight.position.set(-4.0, 2.8, -roomD / 2 + wallT + 0.5);
        roomGroup.add(logoLight);

        const acUnit = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.25, 0.18), acMat);
        acUnit.position.set(-2.0, roomH - 0.25, -roomD / 2 + wallT + 0.16);
        roomGroup.add(acUnit);

        const coffeeCounter = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.9, 0.5), cabinetMat);
        coffeeCounter.position.set(6.0, 0.45, -3.8);
        roomGroup.add(coffeeCounter);
        const coffeeMachine = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.4, 0.3), coffeeMat);
        coffeeMachine.position.set(6.0, 1.1, -3.8);
        roomGroup.add(coffeeMachine);

        [-1.0, 4.0].forEach(z => {
            const speaker = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.25, 0.08), speakerMat);
            speaker.position.set(roomW / 2 - wallT - 0.1, 2.8, z);
            roomGroup.add(speaker);
        });

        const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 16), blackMat);
        lampBase.position.set(-6, 0.01, -4);
        roomGroup.add(lampBase);
        const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.8, 6), blackMat);
        lampStem.position.set(-6, 0.9, -4);
        roomGroup.add(lampStem);
        const lampHead = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.2, 12), blackMat);
        lampHead.position.set(-6, 1.8, -4);
        roomGroup.add(lampHead);
        const lampLight = new THREE.PointLight(0xffe4a0, 0.8, 3.0);
        lampLight.position.set(-6, 1.7, -4);
        roomGroup.add(lampLight);

        const silhouette1 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.7, 0.1), silhouetteMat);
        silhouette1.position.set(0.5, 0.85, -2.5); // Adjusted Z to avoid partition
        roomGroup.add(silhouette1);
        const silhouette2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.1, 0.1), silhouetteMat);
        silhouette2.position.set(-4.5, 0.7, -2.5);
        roomGroup.add(silhouette2);

        // ─── LUXURY LIGHTING (LED GLOWS) ──────────────────────────────────

        const tblGlow = new THREE.PointLight(0xffe4a0, 1.2, 4.0);
        tblGlow.position.set(2.5, 0.6, 0.5);
        roomGroup.add(tblGlow);

        const slatGlow = new THREE.PointLight(0xffe4a0, 1.8, 6);
        slatGlow.position.set(0, 3.2, -roomD / 2 + wallT + 0.3);
        roomGroup.add(slatGlow);

        const cabGlow = new THREE.PointLight(0xffe8b0, 1.4, 4.5);
        cabGlow.position.set(roomW / 2 - wallT - 0.6, 2.3, 2.5);
        roomGroup.add(cabGlow);

        // ─── PLANTS (OPTIMIZED) ───────────────────────────────────────────
        function createPlant(x: number, z: number, scale = 1) {
            const g = new THREE.Group();
            const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.15 * scale, 0.12 * scale, 0.3 * scale, 8), potMat);
            pot.position.set(0, 0.15 * scale, 0); if (!isMobile) pot.castShadow = true; g.add(pot);

            const foliageCount = isMobile ? 4 : 8;
            for (let i = 0; i < foliageCount; i++) {
                const r = 0.08 + Math.random() * 0.14;
                const leaf = new THREE.Mesh(new THREE.SphereGeometry(r * scale, 4, 4), plantGreenMat);
                leaf.position.set((Math.random() - 0.5) * 0.28 * scale, 0.4 * scale + Math.random() * 0.55 * scale, (Math.random() - 0.5) * 0.28 * scale);
                g.add(leaf);
            }
            g.position.set(x, 0, z);
            return g;
        }

        const plantPositions = [
            { x: -6.2, z: -4.0, s: 1.8 }, { x: -6.2, z: 2.0, s: 1.4 }, { x: 6.0, z: -3.8, s: 1.0 },
            { x: 6.0, z: 4.0, s: 1.2 }, { x: -6.0, z: 4.5, s: 1.5 }
        ];
        plantPositions.forEach(p => roomGroup.add(createPlant(p.x, p.z, p.s)));

        // ─── GLOBAL LIGHTING ────────────────────────────────────────
        const ambient = new THREE.AmbientLight(0xfff5e8, 0.38);
        scene.add(ambient);

        const sunLight = new THREE.DirectionalLight(0xfff5e0, 2.6);
        sunLight.position.set(-15, 12, 5);
        if (!isMobile) {
            sunLight.castShadow = true;
            sunLight.shadow.mapSize.set(1024, 1024);
            sunLight.shadow.bias = -0.001;
        }
        scene.add(sunLight);

        const groundPlane = new THREE.Mesh(new THREE.PlaneGeometry(60, 60),
            new THREE.ShadowMaterial({ opacity: 0.08 }));
        groundPlane.rotation.x = -Math.PI / 2;
        groundPlane.position.y = -0.01;
        groundPlane.receiveShadow = !isMobile;
        scene.add(groundPlane);

        // ─── CONTROLS ────────────────────────────────────────
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.maxPolarAngle = Math.PI / 2.2;
        controls.minDistance = 8;
        controls.maxDistance = 35;
        controls.target.set(0, 1.8, 0);

        let turntableAngle = 0, autoRotate = true, interactionTimeout: any;
        controls.addEventListener('start', () => { autoRotate = false; clearTimeout(interactionTimeout); });
        controls.addEventListener('end', () => { interactionTimeout = setTimeout(() => { autoRotate = true; }, 3000); });

        const observer = new IntersectionObserver(
            ([entry]) => {
                isVisibleRef.current = entry.isIntersecting;
            },
            { threshold: 0.1 }
        );
        observer.observe(container);

        // ─── ANIMATE ─────────────────────────────────────────
        let frameId: number;
        let frame = 0;
        function animate() {
            frameId = requestAnimationFrame(animate);
            if (!isVisibleRef.current) return;

            frame++;
            if (autoRotate) {
                turntableAngle += 0.0008;
                roomGroup.rotation.y = turntableAngle;
            }
            if (frame % 120 === 0) {
                slatGlow.intensity = 1.7 + Math.random() * 0.2;
                cabGlow.intensity = 1.35 + Math.random() * 0.15;
            }
            controls.update();
            composer.render();
        }
        animate();
        setIsLoading(false);

        const handleResize = () => {
            if (!container) return;
            const w = container.clientWidth;
            const h = container.clientHeight;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
            composer.setSize(w, h);
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            observer.disconnect();
            cancelAnimationFrame(frameId);
            renderer.dispose();
            if (container.contains(renderer.domElement)) {
                container.removeChild(renderer.domElement);
            }
            scene.traverse((object) => {
                if (object instanceof THREE.Mesh) {
                    object.geometry.dispose();
                    if (Array.isArray(object.material)) object.material.forEach(m => m.dispose());
                    else object.material.dispose();
                }
            });
        };
    }, []);

    return (
        <div className="relative w-full h-full min-h-[400px]">
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-brand-linen/50 backdrop-blur-sm z-10 rounded-2xl">
                    <Loader2 className="w-8 h-8 text-brand-ochre animate-spin" />
                </div>
            )}
            <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        </div>
    );
};

export default OfficeInterior3D;
