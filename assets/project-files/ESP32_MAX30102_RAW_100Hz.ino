/*
  ESP32 + MAX30102 RAW PPG LOGGER
  Output format:
  Time_ms,RED,IR

  Library:
  SparkFun MAX3010x Pulse and Proximity Sensor Library

  ESP32 default I2C:
  SDA = GPIO 21
  SCL = GPIO 22

  Sampling rate: 100 samples/second
*/

#include <Wire.h>
#include "MAX30105.h"

MAX30105 particleSensor;

const uint16_t SAMPLE_RATE = 100; // Hz
uint32_t sampleNumber = 0;

void setup()
{
  Serial.begin(115200);
  delay(1000);

  Wire.begin(21, 22);

  if (!particleSensor.begin(Wire, I2C_SPEED_FAST))
  {
    // Do not print non-CSV text while logging.
    while (1)
    {
      delay(1000);
    }
  }

  // MAX30102 settings
  byte ledBrightness = 60; // 0-255
  byte sampleAverage = 1;  // IMPORTANT: keep 1 for 100-Hz output
  byte ledMode       = 2;  // RED + IR
  int sampleRate     = 100;
  int pulseWidth     = 411;
  int adcRange       = 4096;

  particleSensor.setup(
    ledBrightness,
    sampleAverage,
    ledMode,
    sampleRate,
    pulseWidth,
    adcRange
  );

  particleSensor.clearFIFO();

  // Give time to place finger steadily on the sensor.
  delay(5000);
  particleSensor.clearFIFO();

  Serial.println("Time_ms,RED,IR");
}

void loop()
{
  particleSensor.check();

  while (particleSensor.available())
  {
    uint32_t redValue = particleSensor.getRed();
    uint32_t irValue  = particleSensor.getIR();

    // Sensor is configured at 100 Hz, so time spacing = 10 ms/sample.
    uint32_t timeMs = (sampleNumber * 1000UL) / SAMPLE_RATE;

    Serial.print(timeMs);
    Serial.print(",");
    Serial.print(redValue);
    Serial.print(",");
    Serial.println(irValue);

    sampleNumber++;
    particleSensor.nextSample();
  }
}
