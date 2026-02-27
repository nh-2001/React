const BASE_URL = "http://localhost:8080/api";

export const getData = async (endpoint) => {
    try {
        const res = await fetch(`${BASE_URL}${endpoint}`);
        if (!res.ok) throw new Error("Failed to fetch data");
        return await res.json();
    } catch (err) {
        console.error(err);
        return null;
    }
};

export const postData = async (endpoint, body) => {
    try {
        const res = await fetch(`${BASE_URL}${endpoint}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
        if (!res.ok) throw new Error("Failed to post data");
        return await res.json();
    } catch (err) {
        console.error(err);
        return null;
    }
};