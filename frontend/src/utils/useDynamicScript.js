import { useEffect, useState } from "react";

/**
 * Dynamically load a JS file (local or CDN).
 * Example: /assets/chart.js  or https://cdn...
 */
export function useDynamicScript(src, { async = true, removeOnUnmount = false } = {}) {
    const [status, setStatus] = useState(src ? "loading" : "idle");

    useEffect(() => {
        if (!src) {
            setStatus("idle");
            return;
        }

        // check if script already exists
        let script = document.querySelector(`script[data-src="${src}"]`);

        if (!script) {
            script = document.createElement("script");
            script.src = src;
            script.async = async;
            script.setAttribute("data-src", src);
            document.body.appendChild(script);

            const onLoad = () => setStatus("ready");
            const onError = () => setStatus("error");

            script.addEventListener("load", onLoad);
            script.addEventListener("error", onError);

            return () => {
                script.removeEventListener("load", onLoad);
                script.removeEventListener("error", onError);

                if (removeOnUnmount && script.parentNode) {
                    script.parentNode.removeChild(script);
                }
            };
        } else {
            // already in DOM
            setStatus("ready");
        }
    }, [src, async, removeOnUnmount]);

    return status; // "idle" | "loading" | "ready" | "error"
}
