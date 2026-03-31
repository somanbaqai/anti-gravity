import { createClient } from '@/utils/supabase/server'
import { CalendarDays, Save } from 'lucide-react'
import { revalidatePath } from 'next/cache'

export default async function ClosingSummaryPage() {
  const supabase = await createClient()

  // Fetch today's snapshot
  const today = new Date().toISOString().split('T')[0]
  const { data: snapshots } = await supabase
    .from('daily_inventory_snapshots')
    .select('*, products(name, sku)')
    .eq('date', today)

  async function captureEndOfDay() {
    'use server'
    const supabaseAction = await createClient()
    const todayStr = new Date().toISOString().split('T')[0]
    
    // Fetch current stock
    const { data: currentProducts } = await supabaseAction.from('products').select('id, stock_quantity')
    
    if (currentProducts && currentProducts.length > 0) {
      const inserts = currentProducts.map(p => ({
        date: todayStr,
        product_id: p.id,
        closing_stock: p.stock_quantity
      }))
      
      // Upsert to handle consecutive clicks on the same day
      await supabaseAction.from('daily_inventory_snapshots').upsert(inserts, { onConflict: 'date, product_id' })
      revalidatePath('/closing-summary')
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="pb-6 flex justify-between items-center border-b border-white/10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Daily Closing Summary</h1>
          <p className="text-white/60 mt-2">View and record end-of-day inventory snapshots.</p>
        </div>
        
        <form action={captureEndOfDay}>
          <button type="submit" className="btn btn-primary gap-2 bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/30">
            <Save className="w-4 h-4" />
            <span>Generate Today's Snapshot</span>
          </button>
        </form>
      </div>

      <div className="glass-panel">
        <div className="p-6 border-b border-white/10 flex items-center gap-3 text-lg font-medium text-white">
          <CalendarDays className="w-5 h-5 text-emerald-400" />
          Snapshot for {today}
        </div>
        
        {snapshots && snapshots.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr className="bg-white/5">
                <th>Product Name</th>
                <th>SKU</th>
                <th>Closing Quantity</th>
              </tr>
            </thead>
            <tbody>
              {snapshots.map(s => (
                <tr key={s.id}>
                  <td className="font-medium text-white">{s.products?.name}</td>
                  <td className="font-mono text-xs text-white/50">{s.products?.sku}</td>
                  <td className="font-bold text-lg text-emerald-400">{s.closing_stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-16 opacity-60">
            <p>No closing snapshot generated for today yet.</p>
            <p className="text-sm mt-2">Click "Generate Today's Snapshot" to record current stock levels.</p>
          </div>
        )}
      </div>
    </div>
  )
}
