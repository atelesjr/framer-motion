import { Link } from 'react-router-dom';

const NotFound = () => {
	return (
		<div>
			<h2>404 - Not Found</h2>
			<p>Sorry, we couldn't find that page.</p>

			<Link to="/">Go back to Home</Link>
		</div>
	);
};

export default NotFound;
