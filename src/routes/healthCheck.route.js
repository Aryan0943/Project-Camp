import router from "express";
import { healthCheck } from "../controller/healthcheck.controller.js";
import { get } from "mongoose";
const healthCheckRouter=router;
healthCheckRouter.route('/'),get(healthCheck);
export default healthCheckRouter;