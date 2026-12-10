import crypto from 'node:crypto'
import {COWS,FARMERS} from './store'
import type { AlertLevel, ScanPayload, ScanRecord, TeatId } from './types'
export function evaluateScan(p: ScanPayload): ScanRecord {
const timestamp = new Date().toLocaleTimeString('en-IN', { hour12: true })
let reason = 'Within normal conductivity range'    let entityName=p.rfid
    if(p.mode==='cow'){
        if(!COWS[p.rfid]){
            COWS[p.rfid]={
                name:'cos (${p.rfid})',
                farmer:'Walk-in the herd'
                history: [4.7, 4.75, 4.72, 4.68, 4.74, 4.71],
            teats: { T1: null, T2: null, T3: null, T4: null },
          }
        }
    
        const cow = COWS[p.rfid]
        entityName = cow.name
        const teat: TeatId = p.teat ?? 'T1'
        cow.teats[teat] = p.ec25
    
        const scannedValues = Object.values(cow.teats).filter(
          (v): v is number => v !== null
        )
        const minTeat = Math.min(...scannedValues)
        const interQuarterRatio =
          minTeat > 0 ? ((p.ec25 - minTeat) / minTeat) * 100 : 0
        const baselineAvg =
          cow.history.reduce((a, b) => a + b, 0) / cow.history.length
          if (p.ec25 >= 7.5) {
          alertLevel = 'CRITICAL'
          reason = `Severe clinical EC (${p.ec25.toFixed(2)} mS/cm) on ${teat} — isolate milk &
          call vet`
        } else if (p.ec25 >= 5.6 || interQuarterRatio >= 15) {
          alertLevel = 'EARLY_WARNING'
          reason =
            interQuarterRatio >= 15
              ? `Subclinical mastitis: ${teat} is +${interQuarterRatio.toFixed(1)}% above
              lowest quarter`
              : `Subclinical mastitis: EC (${p.ec25.toFixed(2)}) spiked above 7-day baseline
              (${baselineAvg.toFixed(2)})`
        }
            }
else{
    if(!FARMERS[p.rfid]){
        FARMERS[p.rfid]={
            name:`Farmer (${p.rfid})`,
            cowCount:2,
            history:[4.7,4.72,4.69,4.71,4.7,4.73],
        }
    }
    const farmer=FARMERS[p.rfid]
    entityName=farmer.name
    const baselineAvg=farmer.history.reduce((a,b)=>a+b,0)/farmer.history.length
const driftPct = ((p.ec25 - baselineAvg) / baselineAvg) * 100
    if (driftPct >= 15 || p.ec25 >= 6.0) {
          alertLevel = 'CRITICAL'
          reason = `Mixed-can EC jumped +${driftPct.toFixed(1)}% — schedule immediate Cow-Side
          Teat check`
        } else if (driftPct >= 8) {
          alertLevel = 'EARLY_WARNING'
          reason = `Herd drift +${driftPct.toFixed(1)}% vs 6-day baseline
          (${baselineAvg.toFixed(2)} mS/cm)`
        }
      }
      return {
        id:crypto.randomUUID(),
        ...p,
        entityName,alertLevel,
        reason,
        timestamp
      }
}
        
    