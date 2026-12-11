import { isObjectIdOrHexString } from "mongoose";
import WorkspaceUserMap from "../models/WorkspaceUserMap.js";

const workspaceHandler=(io)=>{
    const validateIds=(userId,workspaceId)=>{
        if(!isObjectIdOrHexString(userId)||!isObjectIdOrHexString(workspaceId)){
            throw new Error("Invalid user or workspace ID");
        }
    }
    const joinRoom= async (userId,workspaceId)=>{
        validateIds(userId,workspaceId);
        const isValid=await WorkspaceUserMap.exists({userId,workspaceId});
        const userRoom=`user${String(userId).toLowerCase()}`;
        const workspaceRoom=`workspace${String(workspaceId).toLowerCase()}`;
        if(!isValid){
            await io.in(userRoom).socketsLeave(workspaceRoom);
            throw new Error("User is not mapped to the workspace");
        }
        await io.in(userRoom).socketsJoin(workspaceRoom);
    }
    const leaveRoom= async (userId,workspaceId)=>{
        validateIds(userId,workspaceId);
        await io.in(`user${String(userId).toLowerCase()}`).socketsLeave(`workspace${String(workspaceId).toLowerCase()}`);
    }
    // Server-side broadcasts only; clients cannot choose arbitrary events to emit.
    const broadCastEvent=(workspaceId,event,data)=>{
        if(!isObjectIdOrHexString(workspaceId)){
            throw new Error("Invalid workspace ID");
        }
        if(typeof event!=="string"||!event.trim()){
            throw new Error("Event name is required");
        }
        io.to(`workspace${String(workspaceId).toLowerCase()}`).emit(event,data);
    }
    return{
        joinRoom,leaveRoom,broadCastEvent
    }
}

export default workspaceHandler;
