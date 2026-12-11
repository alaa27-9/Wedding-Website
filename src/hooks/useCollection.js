import { useEffect, useState } from "react";

export default function useCollection(filename) {
    const [items, setItems] = useState([]);
    const [status, setStatus] = useState("loading");

    useEffect(() => {
        const controller = new AbortController();
        const baseUrl = import.meta.env.BASE_URL;

        async function loadItems() {
            try {
                const response = await fetch(baseUrl + filename, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error("Could not load " + filename);
                }

                const data = await response.json();
                if (controller.signal.aborted) return;

                setItems(data.map((item) => ({
                    ...item,
                    image: baseUrl + item.image
                })));
                setStatus("loaded");
            } catch {
                if (!controller.signal.aborted) {
                    setStatus("error");
                }
            }
        }

        loadItems();
        return () => controller.abort();
    }, [filename]);

    return { items, status };
}
