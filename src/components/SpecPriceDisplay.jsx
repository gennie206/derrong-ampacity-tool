import { useState, useEffect } from 'react'
import { getWireSpec } from '../data/wireSpecsData'
import { fetchPacificSpecFromSupabase } from '../lib/supabase'

export default function SpecPriceDisplay({ wireType, wireSize }) {
  const [spec, setSpec] = useState(() => getWireSpec(wireType, wireSize))

  useEffect(() => {
    setSpec(getWireSpec(wireType, wireSize))
    let cancelled = false
    async function load() {
      const dbSpec = await fetchPacificSpecFromSupabase(wireType, wireSize)
      if (!cancelled && dbSpec) setSpec(dbSpec)
    }
    load()
    return () => { cancelled = true }
  }, [wireType, wireSize])

  if (!spec) return null

  return (
    <div className="mt-4 pt-4 border-t border-gray-200 overflow-hidden">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm min-w-0">
        <div>
          <span className="text-gray-500">導體結構</span>
          <p className="font-medium text-gray-800">{spec.conductor}</p>
        </div>
        <div>
          <span className="text-gray-500">外徑</span>
          <p className="font-medium text-gray-800">{spec.od} mm</p>
        </div>
        <div>
          <span className="text-gray-500">重量</span>
          <p className="font-medium text-gray-800">
            {spec.weight != null ? `${Number(spec.weight) % 1 === 0 ? spec.weight : Number(spec.weight).toFixed(1)} kg/100m` : '—'}
          </p>
        </div>
        <div>
          <span className="text-gray-500">牌價(太平洋)</span>
          <p className="font-medium text-gray-800">{spec.price != null ? `NT$ ${spec.price}` : '請詢價'}</p>
        </div>
      </div>
    </div>
  )
}
