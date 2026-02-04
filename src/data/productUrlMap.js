const DERONG_BASE = 'https://www.derrong.com.tw'
const WIRE_TYPE_TO_CATEGORY = { 'pvc-60': 'PVC電線', 'xlpe-90': 'XLPE電纜' }

export function getProductUrl(wireTypeId, wireSize) {
  const category = WIRE_TYPE_TO_CATEGORY[wireTypeId]
  if (!category) return `${DERONG_BASE}/`
  const specStr = String(wireSize)
  const params = new URLSearchParams({ brand: '太平洋', category, spec: specStr })
  return `${DERONG_BASE}/?${params.toString()}`
}
