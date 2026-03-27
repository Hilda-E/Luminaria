import { useEffect } from "react";

export function useClickOutside<T extends HTMLElement = HTMLElement>(
    ref: React.RefObject<T | null>,
    callback: () => void,
    enabled: boolean = true
) {
    useEffect(() => {
    if (!enabled) return;

    const handleClick = (event: MouseEvent) => {
        if (ref.current && !ref.current.contains(event.target as Node)) {
        callback();
        }
    };

    document.addEventListener("mousedown", handleClick);
    return () => {
        document.removeEventListener("mousedown", handleClick);
    };
    }, [ref, callback, enabled]);
}