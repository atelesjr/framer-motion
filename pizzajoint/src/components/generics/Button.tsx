import { Link } from 'react-router-dom';
import { buttonHover } from '../../styles/framer';
import { motion } from 'framer-motion';

export const Button = ({ to, label }) => {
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
