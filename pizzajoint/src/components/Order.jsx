import React from 'react';
import { Button } from './generics/Button';

const Order = ({ pizza }) => {
	return (
		<div className="container order">
			<h2>Thank you for your order :)</h2>
			<p>You ordered a {pizza.base} pizza with:</p>
			{pizza.toppings.map((topping) => (
				<div key={topping}>{topping}</div>
			))}

			<Button to="/" label="Home" />
		</div>
	);
};

export default Order;
