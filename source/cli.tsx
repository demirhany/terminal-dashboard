#!/usr/bin/env node
//import React from 'react';
//import {render} from 'ink';
//import Clock from './components/clock.tsx';

//render(<Clock name={"Demirhan"} />);
//
import React, { useState, useEffect } from "react";
import { render, Text, Box } from "ink";

type ClockProps = {
	name: string;
};

const Clock = ({ name }: ClockProps) => {
	const [time, setTime] = useState(new Date());

	useEffect(() => {
		const timer = setInterval(() => {
			setTime(new Date());
		}, 1000);
		return () => clearInterval(timer);
	}, []);

	return (
		<Box flexDirection="column">
			<Text color="green">Hello, {name}! 👋</Text>
			<Text color="cyan">Current time: {time.toLocaleTimeString()}</Text>
		</Box>
	);
};

render(<Clock name="Demirhan" />);
