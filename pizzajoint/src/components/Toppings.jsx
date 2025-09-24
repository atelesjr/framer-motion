import React from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { liHover } from '../styles/framer';
import { Button } from './generics/Button';
import { containerVariants, nextVariants } from './Base';

const Toppings = ({ addTopping, pizza }) => {
	let toppings = [
		'mushrooms',
		'peppers',
		'onions',
		'olives',
		'extra cheese',
		'tomatoes',
	];

	return (
		<motion.div
			className="toppings container"
			variants={containerVariants}
			initial={'hidden'}
			animate={'visible'}
		>
			<h3>Step 2: Choose Toppings</h3>
			<ul>
				{toppings.map((topping) => {
					let spanClass = pizza.toppings.includes(topping) ? 'active' : '';
					return (
						<motion.li
							variants={nextVariants}
							key={topping}
							onClick={() => addTopping(topping)}
							whileHover={liHover.whileHover}
						>
							<span className={spanClass}>{topping}</span>
						</motion.li>
					);
				})}
			</ul>

			<Button to="/order" label="Order" />
		</motion.div>
	);
};

export default Toppings;
