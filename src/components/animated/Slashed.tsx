"use client";
import React from "react";
import {
	motion,
	useMotionTemplate,
	useMotionValue,
	useSpring,
	useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

const Slashed = ({
	position,
	showBackgroundSlit,
}: {
	position: number | null;
	showBackgroundSlit: boolean;
}) => {
	const positionPercentage = useMotionValue(position ?? 0);
	const rotateZ = useSpring(
		useTransform(positionPercentage, [0, 50, 100], [-2, 0, 2])
	);

	React.useEffect(() => {
		positionPercentage.set(position ?? 0);
	}, [position]);

	return (
		<>
			<motion.div
				className='fixed inset-0 bg-black -z-20'
				transition={{
					duration: 0.3,
				}}
				initial={{
					clipPath: "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)",
				}}
				animate={{
					opacity: showBackgroundSlit ? 1 : 0,
					clipPath: showBackgroundSlit
						? "polygon(42.5% 0%, 100% 0%, 100% 100%, 57.5% 100%)"
						: "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)",
				}}
			></motion.div>

			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				transition={{ duration: 2 }}
				style={{
					rotateZ: useMotionTemplate`${showBackgroundSlit ? 0 : rotateZ}deg`,
				}}
				className={cn(
					"fixed left-[50%] top-[50%] -z-10 -translate-x-1/2 -translate-y-1/2 flex items-center",
					showBackgroundSlit ? "gap-4" : "gap-8"
				)}
			>
				<motion.div
					animate={{
						y: ["0%", "-10%"],
						transition: {
							duration: 4,
							ease: "easeInOut",
							repeat: Infinity,
							repeatType: "reverse",
						},
					}}
					className={cn(
						showBackgroundSlit
							? "hidden h-[250px] w-1 bg-white rounded-full rotate-[-15deg] "
							: "h-[500px] w-4 bg-gray-700/20 rounded-full rotate-[-15deg]"
					)}
				></motion.div>
				<motion.div
					animate={{
						y: ["0%", "10%"],
						transition: {
							duration: 4,
							ease: "easeInOut",
							repeat: Infinity,
							repeatType: "reverse",
						},
					}}
					className={cn(
						showBackgroundSlit
							? "hidden h-[250px] w-1 bg-black rounded-full rotate-[-15deg]"
							: "h-[500px] w-4 bg-gray-700/20 rounded-full rotate-[-15deg]"
					)}
				></motion.div>
			</motion.div>
		</>
	);
};

export default Slashed;
