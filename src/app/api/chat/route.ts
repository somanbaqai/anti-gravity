import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { google } from '@ai-sdk/google'
import { streamText, tool } from 'ai'
import { z } from 'zod'

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages } = await req.json()
  
  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    return new Response(JSON.stringify({ error: "Missing GOOGLE_GENERATIVE_AI_API_KEY" }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const cookieStore = await cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll() { return cookieStore.getAll() }, setAll() {} } }
  )

  const result = streamText({
    model: google('gemini-1.5-pro'),
    messages,
    system: "You are an AI assistant for a Supermarket Inventory System. You have tools to query the supermarket's database. Be concise, polite, and directly answer user queries about their inventory.",
    tools: {
      getLowStockItems: tool({
        description: 'Get a list of all items that exist in the inventory where their stock falls below the minimum stock level.',
        parameters: z.object({}),
        execute: async () => {
          const { data: allProducts } = await supabase.from('products').select('*')
          if (!allProducts) return { items: [] }
          const low = allProducts.filter(p => p.stock_quantity <= p.minimum_stock_level)
          return { items: low.map(i => ({ name: i.name, sku: i.sku, stock: i.stock_quantity, min: i.minimum_stock_level })) }
        },
      }) as any,
      getProductStock: tool({
        description: 'Get the exact current stock and price of a specific product by its name',
        parameters: z.object({
          productName: z.string().describe('The name of the product to search for')
        }),
        execute: async ({ productName }: any) => {
          const { data, error } = await supabase.from('products').select('*').ilike('name', `%${productName}%`)
          if (error || !data) return { error: error?.message || "Not found" }
          return { matches: data.map(i => ({ name: i.name, stock: i.stock_quantity, price: i.unit_price })) }
        }
      }) as any,
      getDailyClosingSummary: tool({
        description: 'Get the daily closing summary for products for a specific date',
        parameters: z.object({
          date: z.string().describe('The Date to query, in YYYY-MM-DD format')
        }),
        execute: async ({ date }: any) => {
          const { data } = await supabase.from('daily_inventory_snapshots').select('*, products(name, sku)').eq('date', date)
          if (!data || data.length === 0) return { message: `No snapshot found for ${date}` }
          return { 
            date, 
            records: data.map(r => ({ product: r.products?.name, closingStock: r.closing_stock })) 
          }
        }
      }) as any
    }
  })

  return result.toTextStreamResponse()
}
