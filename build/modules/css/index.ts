import { RuleSetRule } from "webpack";

const cssLoader = (): RuleSetRule => {
  return {
    test: /\.css$/,
    use: ['style-loader', 'css-loader', 'postcss-loader'],
  }
}

export default cssLoader