import Figure, { FigureRow } from './Figure'
import Note from './Note'

const FOLDER = 'esp32-sensor-coprocessor'

export default function Esp32SensorCoprocessor() {
  return (
    <>
      <Note>
        This project is still in progress. I’ve tested the earlier versions to validate the sensors
        themselves, but the coprocessor hasn’t been integrated into the full robot program or tested
        in autonomous routines yet.
      </Note>

      <p>
        I wanted time-of-flight distance sensors on the robot, but its controller has no native
        support for them. So I brought them in anyway, using an ESP32 as a dedicated sensor
        coprocessor, with the goal of using their readings to check how well the robot’s position
        tracking holds up.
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
        <Figure folder={FOLDER} file="pcb-assembled.webp" caption="PCB prototype" />
      </FigureRow>

      <h2>PCB issues</h2>
      <p>
        After installing the ESP32 and testing it with a power cable directly, the board would get very hot.
        I pulled the ESP32 off quickly, and its power light still turns on when it’s powered on its own.
        At first I assumed that there was a short or some incorrect wiring with the ground.
        It was still missing the two 2.4k resistors, so I started there.
      </p>
      <p>
        After soldering on the two missing resistors, the issue still persisted.
        We went back to check the PCB layout and realized that the left and right side of the ESP32
        was swapped (evident in the pictures above).
        <br />
        <br />
        Besides the oversight on the swapped sides, the footprint that we used in Altium does not match
        the dev board we physically have. We started by plugging in the ESP32 upside down with the sides matching the layout.
        It wasn't overheating anymore, but it also wasn't turning on with the power from the brain.
        <br />
        <br />
        We then grabbed some jumper cables and wired the ESP32 pinout manually to the correct spots without success.
        Reviewing the layout again, we realized we misunderstood the pinout, and the ESP32’s 3.3 V
        output pin is wired to the plane that should carry 5 V.
        <br />
        <br />
        I haven’t pinned down the cause of the overheating yet. I’m doing more testing to find it,
        and I’ll order new boards once I’ve verified these issues.
      </p>
    </>
  )
}
