import { Link } from 'react-router-dom';
import { buttonHover } from '../../styles/framer';
import { motion } from 'framer-motion';
import { JSX } from 'react';

type ButtonProps = {
	to: string;
	label: string | JSX.Element;
};

export const Button = ({ to, label }: ButtonProps) => {
	return (
		<Link to={to}>
			<motion.button
				animate={{}}
				whileHover={buttonHover.whileHover}
				transition={buttonHover.transition}
			>
				{label}
			</motion.button>
		</Link>
	);
};
