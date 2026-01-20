import { RuleSetRule } from "webpack"

const fileLoader = (): RuleSetRule[] => {
  return [
    {
      test: /\.(woff2?|eot|ttf|otf)(\?.*)?$/,
      issuer: /\.(s)?css/,
      type: 'asset',
      parser: {
        dataUrlCondition: {
          maxSize: 10 * 1024,
        },
      },
      generator: {
        filename: 'static/[name].[hash:7].[ext]',
      },
    },
    {
      test: /\.(jpg|png)$/,
      type: 'asset',
      parser: {
        dataUrlCondition: {
          maxSize: 10 * 1024,
        },
      },
      generator: {
        filename: 'static/img/[name].[hash:7].[ext]',
      },
    },
    {
      test: /\.svg/,
      type: 'asset',
      parser: {
        dataUrlCondition: {
          maxSize: 10 * 1024,
        },
      },
      generator: {
        filename: 'static/[name].[hash:7].[ext]',
      },
    },
  ]
}

export default fileLoader