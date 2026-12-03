import Figure, { FigureRow } from './Figure'

const FOLDER = 'esp32-sensor-coprocessor'

export default function Esp32SensorCoprocessor() {
  return (
    <>
      <p>
        I wanted time-of-flight distance sensors on the robot, but its controller has no native
        support for them. So I brought them in anyway, using an ESP32 as a dedicated sensor
        coprocessor, and then used their readings to check how well the robot’s position tracking
        holds up.
      </p>

      <h2>Picking the sensor</h2>
      <p>
        I started with a TOF10120. After some testing, I found it was too noisy and didn’t have enough
        range, so I replaced it with a VL53L1X, which shows more promise.
      </p>
      <p>
        The VL53L1X has another advantage: each sensor has a shutoff pin. With several sensors on one
        I2C bus, that makes it easier to give each one its own address at initialization, instead of
        needing a multiplexer.
      </p>

      <h2>The coprocessor</h2>
      <p>
        The ESP32 drives the sensors over I2C, handling device addressing, configuration, and ranging
        timing. It forwards the readings to the main robot controller over a serial link. That keeps
        all the sensor I/O off the controller’s main loop, which only has to read finished
        measurements.
      </p>

      <Figure
        folder={FOLDER}
        file="IMG_9071.webp"
        caption="Bench test on the breadboard: the ESP32 reads the TOF10120 distance sensor and sends the reading over serial to the robot’s controller, which displays it"
      />

      <p>
        The two readings in that photo don’t match, 241 mm on the ESP32’s display and 236 mm on the
        controller, because of delay. The ESP32 shows live polled data, while the controller can be a
        few data cycles behind.
      </p>

      <h2>Perfboard and PCB versions</h2>
      <p>
        That breadboard version was built in June 2026. From August to October I built two more: a
        second version on perfboard, and then a PCB prototype.
      </p>

      <Figure
        folder={FOLDER}
        file="perfboard-v2.webp"
        caption="Version 2 on perfboard, with the ESP32, a TCA9548A I2C multiplexer (purple), an OLED display, and the cable to the robot’s controller"
      />

      <FigureRow>
        <Figure folder={FOLDER} file="pcb-layout.webp" caption="PCB layout" />
        <Figure folder={FOLDER} file="pcb-bare.webp" caption="The bare PCB" />
      </FigureRow>

      <Figure folder={FOLDER} file="pcb-assembled.webp" caption="The PCB with the ESP32 and modules fitted" />

      <h2>Checking position tracking</h2>
      <p>
        The distance measurements gave me an independent reference for the robot’s position. By
        comparing the robot’s reported pose against measured distances to fixed field elements, I could
        confirm that the tracking held up over the length of a match.
      </p>
    </>
  )
}
