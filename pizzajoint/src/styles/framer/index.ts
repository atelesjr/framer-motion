import type { Transition } from 'framer-motion';
type ButtonHHover = {
	whileHover: {
		scale: number;
		textShadow: string;
		boxShadow: string;
	};
	transition: Transition;
};

export const buttonHover: ButtonHHover = {
	whileHover: {
		scale: 1.1,
		textShadow: '0px 0px 8px rgb(255, 255, 255)',
		boxShadow: '0px 0px 8px rgb(255, 255, 255)',
	},
	transition: {
		type: 'spring',
		stiffness: 100,
	},
};

export const liHover = {
	whileHover: {
		scale: 1.3,
		originX: 0,
		color: '#f8e112',
	},
	transition: { type: 'spring', stiffness: 300 },
};
