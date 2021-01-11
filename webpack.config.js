const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const ImageminPlugin = require('imagemin-webpack-plugin').default;
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
    entry: ['@babel/polyfill', './src/js/index.js', './src/scss/all.scss'],
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'js/bundle.js',
        sourceMapFilename: '[file].map'
    },
    devtool: false,
    devServer: {
        contentBase: './dist'
    },
    plugins: [
        new HtmlWebpackPlugin({
            filename: 'index.html',
            template: './src/index.html'
        }),
        new HtmlWebpackPlugin({
            filename: 'movie/index.html',
            template: './src/movie/index.html'
        }),
        new HtmlWebpackPlugin({
            filename: 'favorites/index.html',
            template: './src/favorites/index.html'
        }),
        new MiniCssExtractPlugin({
            filename: "css/styles.bundle.css",
            chunkFilename: "[id].css",
            sourceMap: true
        }),
        new CopyPlugin([
            {
                from: 'src/images',
                to: 'images'
            },
            {
                from: 'src/fonts',
                to: 'fonts'
            }
        ]),
        new ImageminPlugin({
            test: /\.(jpg|jpeg|png|gif|svg|ico)$/i
        })
    ],
    module: {
        rules: [
            {
                test: /\.js$/, //test if files end with .js
                exclude: /node_modules/, //exclude all folders and files from node_modules
                use: {
                    loader: 'babel-loader'
                }
            },
            {
                test: /\.(scss|css)$/,
                include: path.resolve(__dirname, 'src/scss'),
                exclude: /node_modules/,
                use: [
                    'style-loader',
                    MiniCssExtractPlugin.loader,
                    {
                        loader: 'css-loader',
                        options: {
                            sourceMap: true
                        }
                    },
                    {
                        loader: 'postcss-loader',
                        options: {
                            sourceMap: true,
                            config: {
                                path: 'src/postcss.config.js'
                            }
                        }
                    },
                    {
                        loader: 'sass-loader',
                        options: {
                            sourceMap: true
                        }
                    }
                ]
            },
            {
                test: /\.(jpg|jpeg|png|gif|svg|ico)$/, // test if images are exist
                use: {
                    loader: 'file-loader',
                    options: {
                        name: '[name].[ext]',
                        outputPath: 'images/',
                        publicPath: '../images/'
                    }
                }
            },
            {
                test: /\.(woff(2)?|ttf|eot|svg)(\?v=\d+\.\d+\.\d+)?$/, // test if fonts are exist
                exclude: /node_modules/, //exclude all folders and files from node_modules
                use: [
                    {
                        loader: 'file-loader',
                        options: {
                            name: '[name]-[hash:6].[ext]',
                            outputPath: 'fonts/',
                            publicPath: '../fonts/'
                        }
                    }
                ]
            }
        ]
    }
};