"use client";

import dynamic from "next/dynamic";

export const GraphView3D = dynamic(() => import("./GraphView3D"), { ssr: false });
export const GraphView2D = dynamic(() => import("./GraphView2D"), { ssr: false });
