const API_BASE_URL = import.meta.env.VITE_API_URL;

function shouldPatchRequest(input) {
    if (!API_BASE_URL) {
        return false;
    }

    if (typeof input === "string") {
        return input.startsWith(API_BASE_URL);
    }

    if (input instanceof Request) {
        return input.url.startsWith(API_BASE_URL);
    }

    return false;
}

export function patchApiFetch() {
    if (typeof window === "undefined" || window.__apiFetchPatched) {
        return;
    }

    const originalFetch = window.fetch.bind(window);

    window.fetch = async (input, init = {}) => {
        if (!shouldPatchRequest(input)) {
            return originalFetch(input, init);
        }

        const headers = new Headers(
            input instanceof Request ? input.headers : init.headers
        );

        headers.set("ngrok-skip-browser-warning", "true");

        const nextInit = {
            ...init,
            headers
        };

        return originalFetch(input, nextInit);
    };

    window.__apiFetchPatched = true;
}
