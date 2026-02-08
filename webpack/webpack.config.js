import { merge } from "webpack-merge";
import commonConfig from "./webpack.common.js";
import devConfig from "./webpack.dev.js";
import prodConfig from "./webpack.prod.js";

/**
 * @param {{ env: string }} envVars
 */
export default (envVars) => {
    const { env } = envVars;

    let envConfig;

    switch (env) {
        case "dev":
            envConfig = devConfig;
            break;
        case "prod":
            envConfig = prodConfig;
            break;
        default:
            throw new Error(`Unknown environment: ${env}`);
    }

    return merge(commonConfig, envConfig);
};
