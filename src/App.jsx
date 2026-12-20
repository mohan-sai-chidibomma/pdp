import ReactDOM from 'react-dom/client';

import './index.css';
import Header from './Header';

const App = () => (
	<div className='mt-10 text-3xl mx-auto max-w-6xl'>
		<Header />
	</div>
);

const root = ReactDOM.createRoot(document.getElementById('app'));

root.render(<App />);
