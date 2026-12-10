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
    digitalWrite(LED_PIN, HIGH);
    Serial.println("LED ON");
    delay(1000);
    digitalWrite(LED_PIN, LOW);
    Serial.println("LED OFF");
    delay(1000);
    

}