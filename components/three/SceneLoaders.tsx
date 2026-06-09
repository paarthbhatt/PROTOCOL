"use client";

import dynamic from "next/dynamic";

export const NetworkScene = dynamic(() => import("./NetworkScene"), { ssr: false });
export const CoreScene = dynamic(() => import("./CoreScene"), { ssr: false });
