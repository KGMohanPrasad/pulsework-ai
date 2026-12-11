import {io} from "socket.io-client"
import { SOCKET_URL } from "../api";

const socket = io(SOCKET_URL,{
    autoConnect:false,
    auth: (callback) => callback({
        token:localStorage.getItem("token")
    })
})

export default socket 
