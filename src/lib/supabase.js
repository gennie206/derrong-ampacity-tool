import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null

/** 單線規格 (1.6, 2.0, 2.6) 用 mm，絞線用 mm² */
function getSpecVariants(wireSize) {
  const s = String(wireSize)
  const isSingle = [1.6, 2, 2.6].includes(Number(wireSize))
  const variants = [s, `${s}mm`, `${s} mm`, `${s}mm²`, `${s} mm²`, `${s}mm2`, `${s} mm2`]
  if (isSingle) return [s, `${s}mm`, `${s} mm`, `${s}mm²`, `${s} mm²`]
  return [s, `${s}mm²`, `${s} mm²`, `${s}mm2`, `${s} mm2`, `${s}mm`, `${s} mm`]
}

export async function fetchPacificSpecFromSupabase(wireTypeId, wireSize) {
  if (!supabase) return null
  try {
    const category = wireTypeId === 'pvc-60' ? 'PVC電線' : 'XLPE電纜'
    const trySpecs = [...new Set(getSpecVariants(wireSize))]
    for (const spec of trySpecs) {
      const { data, error } = await supabase
        .from('cable_specs')
        .select('conductor_info, outer_diameter, weight_per_100m, list_price')
        .eq('brand', '太平洋')
        .eq('category', category)
        .eq('spec_size', spec)
        .limit(1)
        .maybeSingle()
      if (!error && data) {
        return {
          conductor: data.conductor_info || '—',
          od: data.outer_diameter != null ? Number(data.outer_diameter) : null,
          weight: data.weight_per_100m != null ? Number(data.weight_per_100m) : null,
          price: data.list_price != null ? Number(data.list_price) : null,
        }
      }
    }
    return null
  } catch {
    return null
  }
}
