import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { buttonHover } from '../styles/framer';
import { Button } from './generics/Button';

const Home = () => {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ delay: 1, duration: 1.5 }}
			className="home container"
		>
			<h2>Welcome to Pizza Joint</h2>
			<Button to="/base" label="Create Your Pizza" />
		</motion.div>
	);
};

export default Home;
