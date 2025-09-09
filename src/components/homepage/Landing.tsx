"use client";
import {
	useMotionValueEvent,
	useScroll,
	useTransform,
	motion,
	useMotionTemplate,
} from "motion/react";
import { use, useEffect, useRef } from "react";

const Landing = ({ showSlit }: { showSlit: (bool: boolean) => void }) => {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end start"],
	});

	useMotionValueEvent(scrollYProgress, "change", (latest) => {
		if (latest >= 1) {
			showSlit(true);
		} else {
			showSlit(false);
		}
	});

	const blurContent = useTransform(scrollYProgress, [0, 0.7], [0, 10]);
	const scaleContent = useTransform(scrollYProgress, [0, 0.7], [1, 0.8]);

	return (
		<motion.div
			ref={ref}
			initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
			animate={{
				opacity: 1,
				scale: 1,
				filter: "blur(0px)",
			}}
			exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
			transition={{ duration: 2 }}
			style={{
				filter: useMotionTemplate`blur(${blurContent}px)`,
				scale: scaleContent,
			}}
			className='flex flex-col justify-center items-center h-screen text-center'
		>
			<h1 className='text-9xl'>Chairiot</h1>
			<p className='font-thin text-3xl'>Embrace The King Within</p>
		</motion.div>
	);
};

export default Landing;
