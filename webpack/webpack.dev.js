import ReactRefreshWebpackPlugin from '@pmmmwh/react-refresh-webpack-plugin'

export default {
    mode: 'development',
    devServer: {
        hot: true,
        open: true,
        port: 3000
    },
    plugins: [
        new ReactRefreshWebpackPlugin()
    ]
}