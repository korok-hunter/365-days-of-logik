export default {
    async fetch(request) {
        return new Response(
            "365 Days of Logik answer checker is online!",
            {
                headers: {
                    "Content-Type": "text/plain"
                }
            }
        );
    }
};
