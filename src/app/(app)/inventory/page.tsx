import { createClient } from '@/utils/supabase/server'
import { Plus } from 'lucide-react'

export default async function InventoryPage() {
  const supabase = await createClient()

  const { data: products } = await supabase
    .from('products')
    .select(`
      *,
      categories (name)
    `)
    .order('name')

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="pb-6 flex justify-between items-center border-b border-white/10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Inventory Management</h1>
          <p className="text-white/60 mt-2">Manage products and track availability across categories.</p>
        </div>
        <button className="btn btn-primary gap-2">
          <Plus className="w-5 h-5" />
          <span>Add Product</span>
        </button>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr className="bg-white/5">
                <th>Product Information</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock Level</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {products?.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="font-medium text-white">{product.name}</div>
                    <div className="text-xs font-mono text-white/50 mt-1">{product.sku}</div>
                  </td>
                  <td>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {product.categories?.name || 'Uncategorized'}
                    </span>
                  </td>
                  <td className="font-medium text-white/80">${Number(product.unit_price).toFixed(2)}</td>
                  <td className="font-semibold text-lg">{product.stock_quantity}</td>
                  <td>
                    {product.stock_quantity <= product.minimum_stock_level ? (
                      <span className="px-2 py-1 rounded-full text-[11px] font-semibold bg-red-500/10 text-red-400 border border-red-500/20">Low Stock</span>
                    ) : (
                      <span className="px-2 py-1 rounded-full text-[11px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">OK</span>
                    )}
                  </td>
                  <td>
                    <button className="btn btn-secondary px-3 py-1.5 text-[11px] tracking-wider uppercase">Edit</button>
                  </td>
                </tr>
              ))}
              {(!products || products.length === 0) && (
                <tr>
                  <td colSpan={6} className="text-center py-16 opacity-60">
                    No products found in inventory.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
