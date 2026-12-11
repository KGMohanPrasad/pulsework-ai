import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { SOCKET_URL } from "../api";

export default function useWorkspaceSocket(workspaceId, onUpdate) {
    const [error, setError] = useState("");
    const updateRef = useRef(onUpdate);
    useEffect(() => { updateRef.current = onUpdate; }, [onUpdate]);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token || !workspaceId) return;
        let active = true;
        const socket = io(SOCKET_URL, {
            auth: { token }, autoConnect: false,
        });
        socket.on("connect", () => {
            socket.timeout(5000).emit("join_workspace", { workspaceId }, (err, result) => {
                if (!active) return;
                if (err || !result?.success) {
                    setError(result?.message || "Unable to join live workspace updates.");
                    return;
                }
                setError("");
                updateRef.current?.();
            });
        });
        socket.on("workspace_updated", (data) => {
            if (active && String(data?.workspaceId) === String(workspaceId)) updateRef.current?.();
        });
        socket.on("connect_error", () => {
            if (active) setError("Live updates unavailable. Check your connection or log in again.");
        });
        socket.on("disconnect", () => {
            if (active) setError("Live updates disconnected. Reconnecting...");
        });
        socket.connect();
        return () => {
            active = false;
            // Disconnect removes this socket's rooms without removing other tabs.
            socket.removeAllListeners();
            socket.disconnect();
        };
    }, [workspaceId]);
    return error;
}
