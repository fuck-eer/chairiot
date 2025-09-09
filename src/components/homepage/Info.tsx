"use client";
import React from "react";
import { useMotionValueEvent, useScroll, useTransform } from "motion/react";
import MainHeading from "../atoms/mainHeading";
import Image from "next/image";

const Info = () => {
	return (
		<>
			<div
				id='info'
				className='flex min-h-screen w-full items-stretch px-20 relative flex-row justify-between gap-3'
			>
				<div className='flex flex-col justify-start gap-4 min-h-full '>
					<MainHeading
						className={{
							_container: "max-w-[32rem] mt-20",
							_heading: "text-6xl font-bold",
							_subheading: "text-xl font-light",
						}}
						heading='Every Conqueror Needs A Throne'
						subheading='Lorem ipsum dolor sit amet consectetur. At volutpat aliquet nibh felis praesent. Amet malesuada elit accumsan consectetur quis. Elit quis sed et sit amet potenti convallis. Dictumst penatibus cras pulvinar est ipsum orci sociis.'
					/>
				</div>
				<div className='relative flex flex-col-reverse justify-start gap-4  min-h-full text-right text-white '>
					<Image
						className='absolute w-full top-0 select-none pointer-events-none scale-[2] translate-y-[50%]'
						src={"/back.en.png"}
						alt='Back'
						width={2048}
						height={2048}
					/>
					<MainHeading
						className={{
							_container: "max-w-[32rem] mb-20",
							_heading: "text-6xl font-bold",
							_subheading: "text-xl font-light",
						}}
						heading='Every Warrior Needs A Chariot'
						subheading='Lorem ipsum dolor sit amet consectetur. At volutpat aliquet nibh felis praesent. Amet malesuada elit accumsan consectetur quis. Elit quis sed et sit amet potenti convallis. Dictumst penatibus cras pulvinar est ipsum orci sociis.'
					/>
				</div>
			</div>
		</>
	);
};

export default Info;
