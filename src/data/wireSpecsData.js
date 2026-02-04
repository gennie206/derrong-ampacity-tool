const pvcSpecs = {
  1.6: { conductor: '1.6mm 單線', od: 2.0, weight: 2.8, price: null }, 2.0: { conductor: '2.0mm 單線', od: 2.2, weight: 3.5, price: null },
  2.6: { conductor: '2.6mm 單線', od: 2.6, weight: 4.6, price: null }, 3.5: { conductor: '7/0.80', od: 3.2, weight: 4.5, price: null },
  5.5: { conductor: '7/1.00', od: 3.8, weight: 6.8, price: null }, 8: { conductor: '7/1.20', od: 4.4, weight: 9.5, price: null },
  14: { conductor: '7/1.60', od: 5.4, weight: 15.5, price: null }, 22: { conductor: '7/2.00', od: 6.6, weight: 23.5, price: null },
  30: { conductor: '7/2.30', od: 7.6, weight: 31, price: null }, 38: { conductor: '19/1.80', od: 8.4, weight: 38, price: null },
  50: { conductor: '19/2.00', od: 9.4, weight: 49, price: null }, 60: { conductor: '19/2.30', od: 10.2, weight: 58, price: null },
  80: { conductor: '19/2.60', od: 11.4, weight: 75, price: null }, 100: { conductor: '37/2.00', od: 13.0, weight: 92, price: null },
  125: { conductor: '37/2.20', od: 14.2, weight: 112, price: null }, 150: { conductor: '37/2.30', od: 15.4, weight: 132, price: null },
  200: { conductor: '61/2.00', od: 17.6, weight: 173, price: null }, 250: { conductor: '61/2.30', od: 19.6, weight: 212, price: null },
  325: { conductor: '61/2.60', od: 22.4, weight: 272, price: null }, 400: { conductor: '61/2.90', od: 24.8, weight: 330, price: null },
  500: { conductor: '61/3.20', od: 27.6, weight: 408, price: null },
}

const xlpeSpecs = {
  1.6: { conductor: '1.6mm 單線', od: 2.2, weight: 3, price: null }, 2.0: { conductor: '2.0mm 單線', od: 2.4, weight: 3.8, price: null },
  2.6: { conductor: '2.6mm 單線', od: 2.8, weight: 5, price: null }, 3.5: { conductor: '7/0.80', od: 3.4, weight: 5, price: null },
  5.5: { conductor: '7/1.00', od: 4.0, weight: 7.5, price: null }, 8: { conductor: '7/1.20', od: 4.6, weight: 10.5, price: null },
  14: { conductor: '7/1.60', od: 5.6, weight: 17, price: null }, 22: { conductor: '7/2.00', od: 6.8, weight: 26, price: null },
  30: { conductor: '7/2.30', od: 7.8, weight: 34, price: null }, 38: { conductor: '19/1.80', od: 8.6, weight: 42, price: null },
  50: { conductor: '19/2.00', od: 9.6, weight: 54, price: null }, 60: { conductor: '19/2.30', od: 10.4, weight: 64, price: null },
  80: { conductor: '19/2.60', od: 11.6, weight: 83, price: null }, 100: { conductor: '37/2.00', od: 13.2, weight: 102, price: null },
  125: { conductor: '37/2.20', od: 14.4, weight: 124, price: null }, 150: { conductor: '37/2.30', od: 15.6, weight: 146, price: null },
  200: { conductor: '61/2.00', od: 18.0, weight: 192, price: null }, 250: { conductor: '61/2.30', od: 20.0, weight: 235, price: null },
  325: { conductor: '61/2.60', od: 22.8, weight: 302, price: null }, 400: { conductor: '61/2.90', od: 25.2, weight: 366, price: null },
  500: { conductor: '61/3.20', od: 28.0, weight: 452, price: null },
}

export function getWireSpec(wireTypeId, wireSize) {
  const specs = wireTypeId === 'pvc-60' ? pvcSpecs : xlpeSpecs
  return specs[wireSize] ?? null
}
