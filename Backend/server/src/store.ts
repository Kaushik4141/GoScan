import type{
    CowData,FarmerData,ScanRecord

}
from './types'
export const COWS:Record<string,CowData>={
    'COW-101':{
        name:'Gauri(HF Cross)',
        farmer:'Ramesh (Mysuru MPCS #14)',
        history:[4.6,4.7,4.65,4.72,4.68,4.75],
        teats:{T1:null,T2:null,T3:null,T4:null},
    },
    'COW-102':{
        name:'Lakshmi(Jersey)',
        farmer:'Suresh (Mysuru MPCS #14)',
        history:[4.8,4.75,4.82,4.70,4.85,4.8],
        teats:{T1:null,T2:null,T3:null,T4:null},
    },
    }
    export const FARMERS:Record<string,FarmerData>={
        'FARMER-42':{
        name:'Ramesh K.(Member #42)',
        cowCount:2,
        history:[4.65,4.7,4.68,4.72,4.69,4.71]
        },
        'FARMER-18':{
        name:'Manjula d.(Member #2)',
        cowCount:2,
        history:[4.8,4.78,4.82,4.79,4.81,4.8],
        },
    }
export let scanLogs: ScanRecord[] = []
export function addLog(record: ScanRecord) {    scanLogs=[record,...scanLogs].slice(0,50)
}
export function resetState(){
    for(const cow of Object.values(COWS)){
cow.teats = { T1: null, T2: null, T3: null, T4: null }    }
    scanLogs=[]
    }
