import { ApiResponse } from "../utilils/api-respons.js";
import asyncHandler from "../utilils/async-handler.js";
// const healthCheck=(req,res)=>{
//     try{
//         res.status(200).json(new ApiResponse(200,"Server is healthy"));
//     }catch(error){
//         next(error);
//     }
// }
const healthCheck=asyncHandler(async(req,res)=>{
    res.status(200).json(new ApiResponse(200,"Server is healthy"));
});
export {healthCheck};