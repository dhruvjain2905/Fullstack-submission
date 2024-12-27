import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from "jsr:@supabase/supabase-js"

Deno.serve(async (req) => {
  const { email } = await req.json()

  // validate email
  if (!email) {
    return new Response(
      JSON.stringify({ error: "Email is required" }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    )
  }

  // initialize database client
  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
      auth: {
        persistSession: false,
      },
  });
  
  // write email to case_manager_whitelist table
  const { data, error } = await supabase
      .from("case_manager_whitelist")
      .insert([{ email }]);

    if (error) {
      throw error;
    }

  // empty response to indicate success
  return new Response(JSON.stringify({ data }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
})

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/add-case-manager' \
    --header 'Authorization: Bearer <ANON_KEY>' \
    --header 'Content-Type: application/json' \
    --data '{"email":"test@email.com"}'

*/
