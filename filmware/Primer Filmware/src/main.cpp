#include <Arduino.h>
#includePath "DHT.h"

#define DHTPIN 2 //defino el gpio 
#define DHTTYPE DHT22 //defino tipo de sensor DHT (11 o 22)

DHT dht(DHTPIN, DHTTYPE);//defino objeto

void setup() {
   Serial.begin(9600); // Inicializar el PUERTO SERIAL
  Serial.println(F("Testeando Sensor DHT22...!"));

  dht.begin(); // Inicializar el sensor DHT22
  
}

void loop() {
  // put your main code here, to run repeatedly:
  delay(2000);//Tiempo entre muestreo

   float h = dht.readHumidity();//Se Imprime Humedad

    float t = dht.readTemperature();//Se Imprime En Celsius
    
  Serial.print(F("Hum: "));
  Serial.print(h);
  Serial.print(F("%"));
  Serial.print(F("Temp:"));
  Serial.print(t);
  Serial.print(F("°C "));
}

// put function definitions here:
int myFunction(int x, int y) {
  return x + y;
}
