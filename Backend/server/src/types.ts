export type ScanMode='cow'|'society'
export type TestId='T1'|'T2'|'T3'|'T4'
export type AlertLevel='HEALTHY'|'EARLY_WARNING'|'CRITICAL'
export interface ScanPayload{
    rfid:string 
    mode:ScanMode
    teat ?:TeatId
    ec25: number
    TempC:number
}
export interface ScanRecord extends ScanPayload{
    id:string
    entityName:string
    alertLevel:AlertLevel
    reason:string
    timestamp:string


}
export interface CowData{
    name:string
    farmer:string
    history:number[]
    teats: Record<TeatId,number null>

}
export interface FarmerData{
    name:string
    cowCount:number
    history:number[]


}