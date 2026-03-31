import { createClient } from '@/utils/supabase/server'
import { AlertCircle, Package2, FolderTree } from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: products } = await supabase.from('products').select('*')
  const { data: categories } = await supabase.from('categories').select('*')
  const { data: lowStock } = await supabase.from('products').select('*').lt('stock_quantity', 10)

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="pb-6 border-b border-white/10">
        <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard Overview</h1>
        <p className="text-white/60 mt-2">Welcome back to Supermarket Control Center.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Package2 className="w-24 h-24" />
          </div>
          <h3 className="text-sm font-medium text-white/70 mb-2">Total Products</h3>
          <p className="text-4xl font-bold">{products?.length || 0}</p>
        </div>
        
        <div className="glass-card relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <FolderTree className="w-24 h-24" />
          </div>
          <h3 className="text-sm font-medium text-white/70 mb-2">Categories</h3>
          <p className="text-4xl font-bold">{categories?.length || 0}</p>
        </div>
        
        <div className="glass-card border-amber-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-amber-500 group-hover:opacity-20 transition-opacity">
            <AlertCircle className="w-24 h-24" />
          </div>
          <h3 className="text-sm font-medium text-white/70 mb-2">Low Stock Items</h3>
          <p className="text-4xl font-bold text-amber-400">{lowStock?.length || 0}</p>
        </div>
      </div>
      
      <div className="glass-card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-white">Low Stock Alerts</h2>
        </div>
        
        {lowStock && lowStock.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Name</th>
                  <th>Current Stock</th>
                  <th>Min Level</th>
                </tr>
              </thead>
              <tbody>
                {lowStock.map((item) => (
                  <tr key={item.id}>
                    <td className="font-mono text-xs opacity-60">{item.sku}</td>
                    <td className="font-medium">{item.name}</td>
                    <td>
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                        {item.stock_quantity} in stock
                      </span>
                    </td>
                    <td className="text-sm border-l border-white/5 pl-4">{item.minimum_stock_level} min</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-10 opacity-70 border border-dashed border-white/20 rounded-xl">
            <Package2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">All items are sufficiently stocked.</p>
          </div>
        )}
      </div>
    </div>
  )
}
