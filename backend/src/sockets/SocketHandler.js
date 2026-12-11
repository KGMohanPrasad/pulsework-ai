import workspaceHandler from "./WorkspaceHandler.js";

const socketHandler = (io) => {
    const {joinRoom,leaveRoom}=workspaceHandler(io);
    io.on("connection", async (socket) => {
        await socket.join(`user${String(socket.user.userId).toLowerCase()}`);
        const registerWorkspaceEvent=(event,handler,responseEvent)=>{
            socket.on(event,async (data,acknowledge)=>{
                let result;
                try{
                    await handler(socket.user.userId,data?.workspaceId);
                    result={success:true,workspaceId:data.workspaceId};
                }catch(error){
                    result={success:false,message:error.message};
                }
                if(typeof acknowledge==="function") acknowledge(result);
                else socket.emit(responseEvent,result);
            });
        };
        registerWorkspaceEvent("join_workspace",joinRoom,"workspace_joined");
        registerWorkspaceEvent("leave_workspace",leaveRoom,"workspace_left");
        console.log("A user connected with id"+socket.id);
        socket.on("send_message", (data) => {
            console.log("Received message: ", data);
            socket.emit("receive_message",{
                response:"Message recieved successfully",data
            })
        })

        socket.on("disconnect", () => {
            console.log("A user disconnected");
        });
    })
}

export default socketHandler;
