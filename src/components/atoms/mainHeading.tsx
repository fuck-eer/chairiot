"use client";
import { cn } from "@/lib/utils";
import React, { use } from "react";
import {
	motion,
	useMotionTemplate,
	useScroll,
	useTransform,
} from "motion/react";

const MainHeading = ({
	className,
	heading,
	subheading,
}: {
	className?: {
		_container?: string;
		_heading?: string;
		_subheading?: string;
	};
	heading?: string;
	subheading?: string;
}) => {
	const ref = React.useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"],
	});

	const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
	const filter = useTransform(
		scrollYProgress,
		[0, 0.2, 0.5, 0.8, 1],
		[10, 0, 0, 0, 10]
	);
	const opacity = useTransform(
		scrollYProgress,
		[0, 0.2, 0.5, 0.8, 1],
		[0, 1, 1, 1, 0]
	);

	return (
		<motion.div
			ref={ref}
			style={{
				scale,
				filter: useMotionTemplate`blur(${filter}px)`,
				opacity,
			}}
			className={cn("headerContainer", className?._container)}
		>
			<motion.h1 className={cn(`text-4xl font-bold`, className?._heading)}>
				{heading}
			</motion.h1>
			<motion.p className={cn(`text-lg font-thin`, className?._subheading)}>
				{subheading}
			</motion.p>
		</motion.div>
	);
};

export default MainHeading;
