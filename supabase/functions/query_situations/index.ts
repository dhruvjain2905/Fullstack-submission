// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js";

const session = new Supabase.ai.Session("gte-small");

Deno.serve(async (req) => {
  const { query } = await req.json();
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    {
      auth: {
        persistSession: false,
      },
    }
  );

  // generate embedding
  const embedding = await session.run(query, {
    mean_pool: true,
    normalize: true,
  });

  if (!embedding || embedding.length === 0) {
    return new Response("Failed to generate embedding", {
      status: 500,
    });
  }

  const { data } = await supabase.rpc("match_documents", {
    query_embedding: embedding,
    match_threshold: 0.78,
    match_count: 5,
  });

  const situations = data
    ? data.map((situation: { id: string; title: string }) => ({
        id: situation.id,
        title: situation.title,
      }))
    : [];

  return new Response(JSON.stringify(situations), {
    headers: { "Content-Type": "application/json" },
  });
});
