export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    // API route: POST /api/chat
    if (url.pathname === '/api/chat' && request.method === 'POST') {
      try {
        const body = await request.json();
        const { messages } = body;

        // Validate messages
        if (!messages || !Array.isArray(messages) || messages.length === 0) {
          return new Response(
            JSON.stringify({ error: 'Messages array is required and must not be empty.' }),
            { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
          );
        }

        if (messages.length > 50) {
          return new Response(
            JSON.stringify({ error: 'Too many messages. Maximum 50 messages allowed.' }),
            { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
          );
        }

        for (const msg of messages) {
          if (!msg.role || !msg.content || typeof msg.role !== 'string' || typeof msg.content !== 'string') {
            return new Response(
              JSON.stringify({ error: 'Each message must have a role and content string.' }),
              { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
            );
          }
        }

        // Call Workers AI
        const response = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', { messages });

        return new Response(
          JSON.stringify({ answer: response.response || '' }),
          { status: 200, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
        );
      } catch (err) {
        return new Response(
          JSON.stringify({ error: 'Internal server error: ' + err.message }),
          { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
        );
      }
    }

    // For non-API routes, serve static assets
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404, headers: corsHeaders });
  },
};
