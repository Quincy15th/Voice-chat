import { useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { getSocketBaseUrl } from "../services/http";

<<<<<<< HEAD
/**
 * Kết nối Socket.IO giống backend: emit `join_user_room` với userId,
 * lắng nghe `reminder_notification`.
 */
=======
>>>>>>> 6f7925b (hoan thien tinh nang)
export function useReminderSocket(userId, onReminder) {
  const cbRef = useRef(onReminder);
  cbRef.current = onReminder;

<<<<<<< HEAD
  useEffect(() => {
    if (userId == null) return;

    const base = getSocketBaseUrl();
    const socket = io(base || undefined, {
      path: "/socket.io",
      transports: ["websocket", "polling"],
    });

    const onConnect = () => {
      socket.emit("join_user_room", userId);
    };

    const onPayload = (payload) => {
=======
  const socketRef = useRef(null);

  useEffect(() => {
    if (!userId) return;

    const base = getSocketBaseUrl();

    const socket = io(base || undefined, {
      path: "/socket.io",
      transports: ["websocket"],
      autoConnect: true,
    });

    socketRef.current = socket;

    const onConnect = () => {
      // MUST match backend room
      socket.emit("join:user", userId);
    };

    const onReminder = (payload) => {
>>>>>>> 6f7925b (hoan thien tinh nang)
      cbRef.current?.(payload);
    };

    socket.on("connect", onConnect);
<<<<<<< HEAD
    socket.on("reminder_notification", onPayload);
=======
    socket.on("reminder", onReminder);
>>>>>>> 6f7925b (hoan thien tinh nang)

    if (socket.connected) onConnect();

    return () => {
      socket.off("connect", onConnect);
<<<<<<< HEAD
      socket.off("reminder_notification", onPayload);
      socket.disconnect();
=======
      socket.off("reminder", onReminder);
      socket.disconnect();
      socketRef.current = null;
>>>>>>> 6f7925b (hoan thien tinh nang)
    };
  }, [userId]);
}
