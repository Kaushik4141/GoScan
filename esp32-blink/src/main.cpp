#include <Arduino.h>
#include <OneWire.h>

#define EC_PIN_A   25
#define EC_PIN_B   26
#define EC_ADC_PIN 33

//CONSTANTS
const float R_REF = 1000.0;
float K_CELL =1.00;

OneWire oneWire(ONE_WIRE_BUS);
DallasTemperature sensors(&oneWire);

void setup(){
    Serial.begin(115200);
    sensor.beging();
    analogReadRsolution(12);
    pinMode(EC_PIN_A, INPUT);
    pinMode(EC_PIN_B, INPUT);
    Serial.println("phase")

}
float readMilkResistence(){
    long adcsum=0;
    const int samples=10;
    for(int i=0;i<samples;i++){
        pinMode(EC_PIN_A,OUTPUT);
        pinMode(EC_PIN_B,OUTPUT);
        digitalWrite(EC_PIN_A,HIGH);
        digitalWrite(EC_PIN_B,LOW);
        delayMicrosecond(500);
        adcsum+=analogRead(EC_ADC_PIN);
        digitalWrite(EC_PIN_A,LOW);
        digitalWrite(EC_PIN_B,HIGH);
        delayMicrosecond(500);
        pinMode(EC_PIN_A,INPUT);
        pinMode(EC_PIN_B,INPUT);
        delay(2);
    }
    float adcAvg=adcsum/(float)samples;
    if (adcAvg>=4050.0)
    return -1.0;
    if(adcAvg<=20.0)
    return 1.0;
return R_REF*(adcAvg/(4095.0-adcAvg));
}
void loop(){
    sensors.requestTemperatures();
    float tempC=sensors.getTempCByIndex(0);
    if(tempC=DEVICE_DISCONNECTED_C){
        Serial.println("ERROR:DS18B20 not found! CHeck 4.7k pull up resistor");
        tempC=25.0;

    }
    float rMilk=readMilkResistence();
    if(rMilk<0){
        Serial.print("Temp:");
        Serial.print(tempC,1);
        Serial.println("C|Probe in AIR (dip into milk)");
    }else{
        float ecRaw=(1000.0*K_CELL)/rMilk;
        float ec25=ecRaw/(1.0+0.02*(tempC-25.0));
        Serial.print("Temp:");
        Serial.print(tempC,1);
        Serial.print("C|");
        Serial.print("R_milk:");
        Serial.print(rMilk,0);
        Serial.print("0hm|");
        Serial.print("EC25:");
        Serial.print(ec25,2);
        Serial.println("mS/cm");

    }
    delay(2000);
    }
    

}