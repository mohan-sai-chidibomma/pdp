export const mfConfig = {
	name: 'pdp',
	filename: 'remoteEntry.js',
	exposes: {
		'./Header': './src/Header.jsx',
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
