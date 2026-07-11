import { apiresponse } from "../utils/apirespose.js";
import { asyncHandler } from "../utils/async-handler.js";
// const healthchdeck = (req, res) => {
//     try {
//         res.status(200).json(new apiresponse(200, { message: "everything is running fine" }));
//     } catch (error) {
//         res.status(500).json(new apiresponse(500, null, "Healthcheck failed"));
//     }
// }
const healthcheck = asyncHandler(async (req,res) => {
    res.status(201).json(new apiresponse(201,{message: 'server  is still  running'}))
})

export { healthcheck }
