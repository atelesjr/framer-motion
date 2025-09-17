import React from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { liHover } from '../styles/framer';
import { Button } from './generics/Button';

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
		<div className="toppings container">
			<h3>Step 2: Choose Toppings</h3>
			<ul>
				{toppings.map((topping) => {
					let spanClass = pizza.toppings.includes(topping) ? 'active' : '';
					return (
						<motion.li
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
		</div>
	);
};

export default Toppings;
