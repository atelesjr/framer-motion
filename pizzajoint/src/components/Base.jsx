import { motion } from 'framer-motion';
import { liHover } from '../styles/framer';
import { Button } from './generics/Button';

export const containerVariants = {
	hidden: { opacity: 0, x: '100vw' },
	visible: {
		opacity: 1,
		x: 0,
		transition: {
			type: 'spring',
			stiffness: 120,
			delay: 0.5,
			when: 'beforeChildren',
		},
	},
};

export const nextVariants = {
	hidden: { x: '-100vw' },
	visible: {
		x: 0,
		transition: { type: 'spring', stiffness: 120 },
	},
};

const Base = ({ addBase, pizza }) => {
	const bases = ['Classic', 'Thin & Crispy', 'Thick Crust'];

	return (
		<motion.div
			className="base container"
			variants={containerVariants}
			initial={'hidden'}
			animate={'visible'}
		>
			<h3>Step 1: Choose Your Base</h3>
			<ul>
				{bases.map((base) => {
					let spanClass = pizza.base === base ? 'active' : '';
					return (
						<motion.li
							key={base}
							onClick={() => addBase(base)}
							whileHover={liHover.whileHover}
						>
							<span className={spanClass}>{base}</span>
						</motion.li>
					);
				})}
			</ul>

			{pizza.base && (
				<motion.div
					variants={nextVariants}
					// By removing these lines, nextVariants should have same properties as containerVariants, so automatically animate from hidden to visible. If it has a different property in one of the objects, it will not animate.
					// initial={'hidden'}
					// animate={'visible'}
					className="next"
				>
					<Button to="/toppings" label="Next" />
				</motion.div>
			)}
		</motion.div>
	);
};

export default Base;
