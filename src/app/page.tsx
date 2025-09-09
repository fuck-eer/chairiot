"use client";
import Slashed from "@/components/animated/Slashed";
import Info from "@/components/homepage/Info";
import Landing from "@/components/homepage/Landing";
import { useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";

export default function Home() {
	const [position, setPosition] = useState<number | null>(null);
	const [showBackgroundSlit, setShowBackgroundSlit] = useState(false);
	const onMousePositionTrack = (
		e: React.MouseEvent<HTMLDivElement, MouseEvent>
	) => {
		const { left, right } = e.currentTarget.getBoundingClientRect();
		const totalDistance = Math.ceil(right - left);
		const currentDistance = Math.floor(e.clientX - left);
		const percentage = (currentDistance / totalDistance) * 100;
		setPosition(percentage);
	};

	const showSlit = (bool: boolean) => {
		setShowBackgroundSlit(bool);
	};

	return (
		<main onMouseMove={onMousePositionTrack} className='page relative'>
			<Landing showSlit={showSlit} />
			<Info />
			<Slashed position={position} showBackgroundSlit={showBackgroundSlit} />
		</main>
	);
}
