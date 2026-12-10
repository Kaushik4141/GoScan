import {serve}from '@hono/node-server'
import { Hono} from 'hono'
import {cors} from 'hono/cors'
import{streamSSE} from 'hono/streaming'
import { evaluateScan} from './evaluator'
import { addLog, COWS, FARMERS, resetState, scanLogs } from './store'

const app = new Hono()
import type { ScanPayload } from './types'
app.use('*',cors())
const listeners=new Set<(event:string,data:unknown)=>void>()
function broadcast(event:string,data:unknown){
    for(const send of listeners)send (event,data)
    }
app.get('/api/health',(c)=>c.json({ok:true}))
app.get('/api/state', (c) =>
    c.json({ cows: COWS, farmers: FARMERS, logs: scanLogs }))
app.get('/api/logs', (c) => c.json({ logs: scanLogs }))
app.post('/api/cows', async (c) => {
const body = (await c.req.json()) as {
    rfid: string
    name: string
    farmer?: string
      }
    if(!body.rfid||!body.name){
    return c.json({ok:false,error:'rfid and name are required'},400)

    }
COWS[body.rfid] = {
name: body.name,
    farmer: body.farmer ?? 'Mysuru MPCS #14',
    history: [4.7, 4.72, 4.69, 4.74, 4.71, 4.73],
    teats: { T1: null, T2: null, T3: null, T4: null },
      }
      return c.json({ok:true,cow:COWS[body.rfid]},201)
    })
    app.post('/api/scan',async(c)=>{
        const body = (await c.req.json()) as Partial<ScanPayload>
        if(
            !body.rfid ||
            (body.mode!=='cow'&& body.mode!=='society')||
            typeof body.ec25 !=='number'||
            typeof body.tempC !=='number')
            {
                return c.json ({ok:false,error:'Invalid scan payload'},400)

            }
            const record = evaluateScan(body as ScanPayload)
            addLog(record)
            broadcast('scan',{record,cows:COWS,farmers:FARMERS,logs:scanLogs})
            return c.json ({ok:true,record})
        })
        app.post('/api/reset',(c)=>{
            resetState()
            broadcast('reset',{cows:COWS,farmers:FARMERS,logs:scanLogs})
            return c.json({ok:true})
        })/*  */
        app.get('/api/stream', (c) => {
      return streamSSE(c, async (stream) => {
        
        const send = (event: string, data: unknown) => {
          stream.writeSSE({ event, data: JSON.stringify(data) })
        }
        listeners.add(send)
        stream.onAbort(() => listeners.delete(send))

        while (!stream.aborted) {
          await stream.writeSSE({ event: 'ping', data: 'ok' })
          await stream.sleep(15000)
        }
      })
    })

    serve({ fetch: app.fetch, hostname: '0.0.0.0', port: 4000 }, (info) => {
      console.log(`KsheeraGuard API running on http://0.0.0.0:${info.port}`)
    })