import { useState, useMemo } from 'react'
import {
  wireTypes,
  wiringMethods,
  wireSizesSingle,
  wireSizesStranded,
  conductorCountOptions,
  ambientTempOptions,
  ampacityTables,
  getAmpacityTable,
  ambientTempCorrection,
} from '../data/ampacityData'
import { getProductUrl } from '../data/productUrlMap'
import SpecPriceDisplay from './SpecPriceDisplay'

const LineIcon = () => (
  <svg className="w-5 h-5 sm:w-4 sm:h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.105.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
  </svg>
)

const inputClass = 'w-full px-3 py-2.5 rounded-md border border-gray-300 bg-gray-50 text-gray-700 cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#334B68] focus:border-[#334B68] text-sm'

export default function AmpacityCalculator() {
  const [wireType, setWireType] = useState('pvc-60')
  const [wireSize, setWireSize] = useState(1.6)
  const [wiringMethod, setWiringMethod] = useState('metal')
  const [ambientTemp, setAmbientTemp] = useState(35)
  const [conductorCount, setConductorCount] = useState('c3')

  const tableKey = getAmpacityTable(wireType, wiringMethod)
  const effectiveTableKey = tableKey === 'pvc60' && wireSize > 325 ? 'metal60' : tableKey
  const table = ampacityTables[effectiveTableKey]
  const wireTypeConfig = wireTypes.find((w) => w.id === wireType)
  const insulationTemp = wireTypeConfig?.insulationTemp ?? 60

  const ambientCorrection = ambientTemp <= 35 ? 1 : ambientTempCorrection[insulationTemp]?.[ambientTemp] ?? 1

  const ampacity = useMemo(() => {
    if (!table || !(wireSize in table)) return null
    const row = table[wireSize]
    const baseC3 = (row.c3 ?? 0) * ambientCorrection
    const option = conductorCountOptions.find((o) => o.id === conductorCount)
    if (!option) return null
    if (option.type === 'table') return Math.floor((row[option.key] ?? 0) * ambientCorrection)
    return Math.floor(baseC3 * option.factor)
  }, [table, wireSize, conductorCount, ambientCorrection])

  const productUrl = getProductUrl(wireType, wireSize)

  const ctaButtons = ampacity !== null && (
    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
      <a
        href={productUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 min-h-[48px] sm:min-h-[44px] px-5 py-3.5 sm:py-3 rounded-xl bg-primary text-white text-base sm:text-sm font-medium hover:bg-[#2a3d54] transition text-center touch-feedback active:scale-[0.98] md:hover:scale-[1.02] flex items-center justify-center"
      >
        詳細規格及牌價
      </a>
      <a
        href="https://lin.ee/sJfeLRP"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 min-h-[48px] sm:min-h-[44px] px-5 py-3.5 sm:py-3 rounded-xl border-2 border-[#00B900] text-[#00B900] text-base sm:text-sm font-medium hover:bg-[#00B900] hover:text-white transition text-center touch-feedback active:scale-[0.98] md:hover:scale-[1.02] flex items-center justify-center gap-2"
      >
        <LineIcon />
        專人快速報價
      </a>
    </div>
  )

  const paramsPanel = (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">選擇線別</label>
        <select value={wireType} onChange={(e) => setWireType(e.target.value)} className={inputClass}>
          {wireTypes.map((w) => <option key={w.id} value={w.id}>{w.label}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">規格尺寸</label>
        <select value={wireSize} onChange={(e) => setWireSize(Number(e.target.value))} className={inputClass}>
          <optgroup label="單線（直徑）">
            {wireSizesSingle.map((w) => <option key={w.value} value={w.value}>{w.label}</option>)}
          </optgroup>
          <optgroup label="絞線（公稱截面積）">
            {wireSizesStranded.map((w) => <option key={w.value} value={w.value}>{w.label}</option>)}
          </optgroup>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">配線方式</label>
        <select value={wiringMethod} onChange={(e) => setWiringMethod(e.target.value)} className={inputClass}>
          {wiringMethods.map((w) => <option key={w.id} value={w.id}>{w.label}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">周圍溫度（℃）</label>
        <select value={ambientTemp} onChange={(e) => setAmbientTemp(Number(e.target.value))} className={inputClass}>
          {ambientTempOptions.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-1.5">同一導線管內之導線數</label>
        <select value={conductorCount} onChange={(e) => setConductorCount(e.target.value)} className={inputClass}>
          {conductorCountOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
        </select>
      </div>
    </div>
  )

  return (
    <div className="font-sans max-w-2xl mx-auto px-4 sm:px-6 pb-24 sm:pb-12">
      <h1 className="text-center font-semibold text-gray-700 mb-6 sm:mb-8 text-fluid-xl">
        電線電纜安全電流查詢
      </h1>

      {/* 單欄佈局 */}
      <div className="space-y-4">
        {/* 參數選擇：桌面直接顯示，手機摺疊 */}
        <div className="hidden md:block bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-base font-medium text-gray-700 mb-4">參數選擇</h2>
          {paramsPanel}
        </div>
        <details className="md:hidden group bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <summary className="flex items-center justify-between px-4 py-3.5 cursor-pointer list-none select-none bg-gray-50 touch-manipulation [&::-webkit-details-marker]:hidden">
            <span className="font-medium text-gray-700">參數選擇</span>
            <span className="text-gray-500 text-sm transition-transform duration-200 group-open:rotate-180">▼</span>
          </summary>
          <div className="p-4 border-t border-gray-200">{paramsPanel}</div>
        </details>

        {/* 結果卡片 */}
        <div
          className={`p-6 sm:p-8 rounded-xl text-center border transition-all duration-300 ${
            ampacity !== null ? 'bg-red-50 border-red-200 shadow-lg' : 'bg-gray-50 border-gray-200'
          }`}
        >
          {ampacity !== null && (
            <div className="animate-fade-in">
              <p className="text-sm text-gray-600 mb-1">安全電流</p>
              <p className="font-semibold tabular-nums">
                <span className="text-4xl sm:text-5xl text-red-600">{ampacity}</span>
                <span className="text-lg font-normal text-gray-600"> A</span>
              </p>
              <SpecPriceDisplay wireType={wireType} wireSize={wireSize} />
              <div className="mt-6 hidden md:block">{ctaButtons}</div>
            </div>
          )}
          {ampacity === null && (
            <p className="text-gray-400">請選擇參數後顯示結果</p>
          )}
        </div>
      </div>

      {/* 手機版：Sticky 底部 CTA */}
      {ampacity !== null && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-t border-gray-200 px-4 py-3 pb-safe shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
          {ctaButtons}
        </div>
      )}

      {/* 免責與資料來源 */}
      <div className="mt-8 sm:mt-10 space-y-6">
        <div className="border-l-4 border-accent pl-4 py-3 bg-gray-100 rounded-r">
          <p className="text-sm font-medium text-accent mb-2">【免責聲明】</p>
          <ol className="text-sm text-gray-600 space-y-1 list-decimal list-inside">
            <li>本表僅供參考，準確資訊以電工法規為準。</li>
            <li>詳細規格應依合格電氣技術人員現場判斷。</li>
            <li>本公司保留修改數據之權利。</li>
          </ol>
        </div>
        <div className="text-sm text-gray-600 overflow-x-auto">
          <p className="mb-2">資料來源：台灣電工法規（用戶用電設備裝置規則）第十六條</p>
          <ul className="space-y-1 [&>li]:flex [&>li]:items-start [&>li]:gap-2 [&>li]:min-w-0">
            <li><span className="inline-block w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" /><span>表一六～三、表一六～四、表一六～六：金屬導線管配線安培容量</span></li>
            <li><span className="inline-block w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" /><span>表一六～七：PVC 管配線安培容量</span></li>
            <li><span className="inline-block w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" /><span>表一六～八、表一六～九：導線數及周溫修正係數</span></li>
          </ul>
        </div>
      </div>
    </div>
  )
}
