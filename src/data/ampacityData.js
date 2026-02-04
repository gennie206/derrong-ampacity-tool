/**
 * 台灣電工法規（用戶用電設備裝置規則）第十六條 安培容量對照表
 */

export const wireTypes = [
  { id: 'pvc-60', label: 'PVC（耐溫60℃）', insulationTemp: 60 },
  { id: 'xlpe-90', label: 'XLPE（耐溫90℃）', insulationTemp: 90 },
]

export const wiringMethods = [
  { id: 'pvc', label: 'PVC管配線' },
  { id: 'metal', label: '金屬導線管槽配線' },
]

export function getAmpacityTable(wireTypeId, wiringMethodId) {
  if (wireTypeId === 'pvc-60' && wiringMethodId === 'pvc') return 'pvc60'
  if (wireTypeId === 'pvc-60' && wiringMethodId === 'metal') return 'metal60'
  return 'metal90'
}

export const ambientTempCorrection = {
  60: { 40: 0.9, 45: 0.78, 50: 0.64, 55: 0.45, 60: 0.36, 65: 0.25, 70: 0.18, 75: 0.12, 80: 0.08, 85: 0.05 },
  75: { 40: 0.94, 45: 0.87, 50: 0.79, 55: 0.71, 60: 0.62, 65: 0.5, 70: 0.36, 75: 0.53, 80: 0.43, 85: 0.3 },
  90: { 40: 0.95, 45: 0.9, 50: 0.85, 55: 0.8, 60: 0.74, 65: 0.67, 70: 0.61, 75: 0.53, 80: 0.43, 85: 0.3 },
}

const metal60 = {
  1.6: { c3: 13, c4: 12, c5_6: 11, c7_9: 9 }, 2.0: { c3: 18, c4: 16, c5_6: 14, c7_9: 12 },
  2.6: { c3: 27, c4: 25, c5_6: 22, c7_9: 19 }, 3.5: { c3: 19, c4: 17, c5_6: 15, c7_9: 13 },
  5.5: { c3: 28, c4: 25, c5_6: 22, c7_9: 20 }, 8: { c3: 35, c4: 32, c5_6: 28, c7_9: 25 },
  14: { c3: 51, c4: 46, c5_6: 41, c7_9: 36 }, 22: { c3: 65, c4: 58, c5_6: 52, c7_9: 45 },
  30: { c3: 80, c4: 72, c5_6: 64, c7_9: 56 }, 38: { c3: 94, c4: 84, c5_6: 75, c7_9: 66 },
  50: { c3: 108, c4: 97, c5_6: 86, c7_9: 76 }, 60: { c3: 124, c4: 111, c5_6: 99, c7_9: 87 },
  80: { c3: 145, c4: 130, c5_6: 116, c7_9: 101 }, 100: { c3: 172, c4: 155, c5_6: 138, c7_9: 121 },
  125: { c3: 194, c4: 175, c5_6: 156, c7_9: 136 }, 150: { c3: 220, c4: 198, c5_6: 176, c7_9: 156 },
  200: { c3: 251, c4: 226, c5_6: 200, c7_9: 176 }, 250: { c3: 291, c4: 262, c5_6: 232, c7_9: 200 },
  325: { c3: 329, c4: 296, c5_6: 248, c7_9: 221 }, 400: { c3: 372, c4: 329, c5_6: 287, c7_9: 252 },
  500: { c3: 407, c4: 367, c5_6: 324, c7_9: 284 },
}

const metal90 = {
  1.6: { c3: 24, c4: 21, c5_6: 19, c7_9: 17 }, 2.0: { c3: 28, c4: 25, c5_6: 23, c7_9: 20 },
  2.6: { c3: 39, c4: 35, c5_6: 31, c7_9: 27 }, 3.5: { c3: 30, c4: 27, c5_6: 24, c7_9: 21 },
  5.5: { c3: 39, c4: 34, c5_6: 31, c7_9: 27 }, 8: { c3: 51, c4: 46, c5_6: 41, c7_9: 36 },
  14: { c3: 74, c4: 67, c5_6: 59, c7_9: 52 }, 22: { c3: 93, c4: 84, c5_6: 75, c7_9: 66 },
  30: { c3: 116, c4: 104, c5_6: 93, c7_9: 81 }, 38: { c3: 130, c4: 117, c5_6: 104, c7_9: 91 },
  50: { c3: 151, c4: 141, c5_6: 124, c7_9: 109 }, 60: { c3: 157, c4: 158, c5_6: 141, c7_9: 123 },
  80: { c3: 181, c4: 189, c5_6: 167, c7_9: 146 }, 100: { c3: 202, c4: 218, c5_6: 194, c7_9: 170 },
  125: { c3: 248, c4: 248, c5_6: 221, c7_9: 194 }, 150: { c3: 276, c4: 279, c5_6: 247, c7_9: 217 },
  200: { c3: 309, c4: 322, c5_6: 287, c7_9: 252 }, 250: { c3: 359, c4: 371, c5_6: 324, c7_9: 284 },
  325: { c3: 395, c4: 424, c5_6: 371, c7_9: 324 }, 400: { c3: 447, c4: 471, c5_6: 418, c7_9: 365 },
  500: { c3: 531, c4: 531, c5_6: 470, c7_9: 412 },
}

const pvc60 = {
  1.6: { c3: 13, c4: 12, c5_6: 10, c7_9: 9 }, 2.0: { c3: 18, c4: 16, c5_6: 14, c7_9: 12 },
  2.6: { c3: 24, c4: 22, c5_6: 19, c7_9: 16 }, 3.5: { c3: 19, c4: 16, c5_6: 14, c7_9: 12 },
  5.5: { c3: 25, c4: 23, c5_6: 20, c7_9: 17 }, 8: { c3: 33, c4: 30, c5_6: 25, c7_9: 20 },
  14: { c3: 50, c4: 40, c5_6: 35, c7_9: 30 }, 22: { c3: 60, c4: 55, c5_6: 50, c7_9: 40 },
  30: { c3: 75, c4: 65, c5_6: 55, c7_9: 50 }, 38: { c3: 85, c4: 75, c5_6: 65, c7_9: 55 },
  50: { c3: 100, c4: 90, c5_6: 80, c7_9: 65 }, 60: { c3: 115, c4: 105, c5_6: 90, c7_9: 75 },
  80: { c3: 140, c4: 125, c5_6: 105, c7_9: 90 }, 100: { c3: 160, c4: 150, c5_6: 125, c7_9: 105 },
  125: { c3: 185, c4: 165, c5_6: 140, c7_9: 120 }, 150: { c3: 215, c4: 190, c5_6: 160, c7_9: 136 },
  200: { c3: 251, c4: 225, c5_6: 190, c7_9: 162 }, 250: { c3: 291, c4: 262, c5_6: 220, c7_9: 188 },
  325: { c3: 329, c4: 296, c5_6: 248, c7_9: 212 },
}

export const ampacityTables = { metal60, metal90, pvc60 }

export const wireSizesSingle = [
  { value: 1.6, label: '1.6mm' }, { value: 2.0, label: '2.0mm' }, { value: 2.6, label: '2.6mm' },
]

export const wireSizesStranded = [
  { value: 3.5, label: '3.5mm²' }, { value: 5.5, label: '5.5mm²' }, { value: 8, label: '8mm²' },
  { value: 14, label: '14mm²' }, { value: 22, label: '22mm²' }, { value: 30, label: '30mm²' },
  { value: 38, label: '38mm²' }, { value: 50, label: '50mm²' }, { value: 60, label: '60mm²' },
  { value: 80, label: '80mm²' }, { value: 100, label: '100mm²' }, { value: 125, label: '125mm²' },
  { value: 150, label: '150mm²' }, { value: 200, label: '200mm²' }, { value: 250, label: '250mm²' },
  { value: 325, label: '325mm²' }, { value: 400, label: '400mm²' }, { value: 500, label: '500mm²' },
]

export const conductorRanges = [
  { id: 'c3', label: '3條以下', key: 'c3' }, { id: 'c4', label: '4條', key: 'c4' },
  { id: 'c5_6', label: '5-6條', key: 'c5_6' }, { id: 'c7_9', label: '7-9條', key: 'c7_9' },
]

export const conductorRanges10Plus = [
  { id: 'c10_20', label: '10-20條', factor: 0.5 }, { id: 'c21_30', label: '21-30條', factor: 0.45 },
  { id: 'c31_40', label: '31-40條', factor: 0.4 }, { id: 'c41', label: '41條以上', factor: 0.35 },
]

export const conductorCountOptions = [
  ...conductorRanges.map((r) => ({ id: r.key, label: r.label, type: 'table', key: r.key })),
  ...conductorRanges10Plus.map((r) => ({ id: r.id, label: r.label, type: 'factor', factor: r.factor })),
]

export const ambientTempOptions = [
  { value: 35, label: '35℃以下' }, { value: 40, label: '40℃' }, { value: 45, label: '45℃' },
  { value: 50, label: '50℃' }, { value: 55, label: '55℃' }, { value: 60, label: '60℃' },
  { value: 65, label: '65℃' }, { value: 70, label: '70℃' }, { value: 75, label: '75℃' },
  { value: 80, label: '80℃' }, { value: 85, label: '85℃' },
]
