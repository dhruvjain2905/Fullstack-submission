import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";

dotenv.config();

// supabase client
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

const TABLE_NAME = "situations";
const TEXT_COLUMN = "title";
const EMBEDDING_COLUMN = "embedding";
const BATCH_SIZE = 100;

async function generateEmbedding(text: string): Promise<number[]> {
  try {
    const response = await fetch(`${supabaseUrl}/functions/v1/embed`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${supabaseKey}`,
      },
      body: JSON.stringify({ input: text }),
    });

    if (!response.ok) {
      throw new Error(`Error generating embedding: ${response.statusText}`);
    }

    const data = await response.json();
    return data.embedding;
  } catch (error) {
    console.error(`Failed to generate embedding: ${error}`);
    throw error;
  }
}

async function processAllRows() {
  const { count, error: countError } = await supabase
    .from(TABLE_NAME)
    .select("*", { count: "exact", head: true })
    .is(EMBEDDING_COLUMN, null); // only process rows without embeddings

  if (countError) {
    console.error("Error getting row count:", countError);
    return;
  }

  console.log(`Found ${count} rows to process`);
  const totalBatches = Math.ceil(count! / BATCH_SIZE);

  // process in batches
  for (let batchNum = 0; batchNum < totalBatches; batchNum++) {
    console.log(`Processing batch ${batchNum + 1}/${totalBatches}`);

    const { data: rows, error: fetchError } = await supabase
      .from(TABLE_NAME)
      .select(`id, ${TEXT_COLUMN}`)
      .is(EMBEDDING_COLUMN, null)
      .range(batchNum * BATCH_SIZE, (batchNum + 1) * BATCH_SIZE - 1);

    if (fetchError) {
      console.error(
        `Error fetching rows for batch ${batchNum + 1}:`,
        fetchError
      );
      continue;
    }

    // process a row
    for (const row of rows!) {
      try {
        console.log(`Processing row ${row.id}`);
        const embedding = await generateEmbedding(row[TEXT_COLUMN]);

        const { error: updateError } = await supabase
          .from(TABLE_NAME)
          .update({ [EMBEDDING_COLUMN]: embedding })
          .eq("id", row.id);

        if (updateError) {
          console.error(`Error updating row ${row.id}:`, updateError);
        } else {
          console.log(`Successfully updated row ${row.id}`);
        }

        await new Promise((resolve) => setTimeout(resolve, 200));
      } catch (error) {
        console.error(`Error processing row ${row.id}:`, error);
      }
    }
  }

  console.log("Finished processing all rows");
}

processAllRows().catch((err) => {
  console.error("Script failed:", err);
  process.exit(1);
});
