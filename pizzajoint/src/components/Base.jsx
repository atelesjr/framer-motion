import { motion } from 'framer-motion';
import { liHover } from '../styles/framer';
import { Button } from './generics/Button';

const Base = ({ addBase, pizza }) => {
	const bases = ['Classic', 'Thin & Crispy', 'Thick Crust'];

	return (
		<motion.div
			className="base container"
			initial={{ x: '100vw' }}
			animate={{ x: 0 }}
			transition={{ type: 'spring', stiffness: 120 }}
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
					initial={{ x: '-100vw' }}
					animate={{ x: 0 }}
					transition={{ type: 'spring', stiffness: 120 }}
					className="next"
				>
					<Button to="/toppings" label="Next" />
				</motion.div>
			)}
		</motion.div>
	);
};

export default Base;
