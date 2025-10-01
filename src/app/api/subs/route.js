export async function GET(req) {
  try {
    const API_KEY = process.env.YOUTUBE_API_KEY;
    const CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID;

    if (!API_KEY || !CHANNEL_ID) {
      console.error("Missing API key or channel ID!");
      return new Response(
        JSON.stringify({ error: "API key or Channel ID missing" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const url = `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${CHANNEL_ID}&key=${API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();

    if (!data.items) {
      console.error("Invalid response from YouTube API:", data);
      return new Response(
        JSON.stringify({ error: "Failed to fetch subscribers" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const subs = data.items[0].statistics.subscriberCount;

    return new Response(JSON.stringify({ subscribers: subs }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("API route error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
