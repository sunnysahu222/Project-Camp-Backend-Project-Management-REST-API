import { Router } from "express";
import {healthcheck} from '../controllers/healthcheck.controller.js'
const healthchdeckrouter = Router();
healthchdeckrouter.route("/").get(healthcheck)
export default healthchdeckrouter;