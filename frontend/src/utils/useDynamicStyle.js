import { useEffect, useState } from "react";

export function useDynamicStyle(href, { removeOnUnmount = false } = {}) {
    const [status, setStatus] = useState(href ? "loading" : "idle");

    useEffect(() => {
        if (!href) {
            setStatus("idle");
            return;
        }

        let link = document.querySelector(`link[data-href="${href}"]`);

        if (!link) {
            link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = href;
            link.setAttribute("data-href", href);
            document.head.appendChild(link);

            const onLoad = () => setStatus("ready");
            const onError = () => setStatus("error");

            link.addEventListener("load", onLoad);
            link.addEventListener("error", onError);

            return () => {
                link.removeEventListener("load", onLoad);
                link.removeEventListener("error", onError);

                if (removeOnUnmount && link.parentNode) {
                    link.parentNode.removeChild(link);
                }
            };
        } else {
            setStatus("ready");
        }
    }, [href, removeOnUnmount]);

    return status;
}
