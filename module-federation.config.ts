export const mfConfig = {
	name: 'pdp',
	exposes: {
		'./App': './src/App.jsx',
	},
	shared: {
		react: {
			singleton: true,
		},
		'react-dom': {
			singleton: true,
		},
	},
	dts: false,
};
