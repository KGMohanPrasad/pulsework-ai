import jwt from "jsonwebtoken"

const socketAuth=(socket,next)=>{
    const token=socket.handshake.auth?.token;
    if(!token){
        return next(new Error("Not authenticated"))
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded?.userId) {
            return next(new Error("Invalid or expired token"));
        }
        socket.user = decoded;
        next();
    } catch {
        return next(new Error("Invalid or expired token"));
    }
}

export default socketAuth;
