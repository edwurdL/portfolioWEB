import Figure, { FigureRow } from './Figure'

// Photos for this post live in src/assets/projects/molded-wheels/,
// numbered in story order.
const FOLDER = 'molded-wheels'

export default function MoldedWheels() {
  return (
    <>
      <p>
        Instead of buying wheels from VEX, I started molding my own compression wheels out of
        platinum-cure silicone, in 3D-printed molds. That cuts costs, and it means a wheel can be any
        shape a robot’s geometry calls for.
      </p>

      <Figure
        folder={FOLDER}
        file="1-molds-curing.webp"
        caption="A batch of PLA molds filled with silicone, including a triangular one, curing in a 3D printer with the heated bed running to warm the enclosure and speed up curing"
      />

      <h2>The first mold</h2>
      <p>
        The first version of the mold was fully filled in, with thick walls. It took a lot of
        material, and sometimes I had to destroy the mold to get the wheel out.
      </p>

      <Figure folder={FOLDER} file="2-cad-thick-mold.webp" caption="The first mold design: fully filled in, with thick walls" />

      <h2>TPU vs. PLA molds</h2>
      <p>
        I printed the early molds out of TPU. TPU inhibits platinum-cure silicone from setting
        entirely, so those wheels didn’t cure properly and were left with a permanently uncured,
        sticky outer layer. After that, I printed the molds in PLA.
      </p>

      <h2>Thinner walls</h2>
      <p>
        Later iterations made the mold walls a lot thinner. That cuts down on plastic waste, and it
        gives the mold a bit more flexibility, so it could possibly be reused.
      </p>

      <FigureRow>
        <Figure folder={FOLDER} file="3-cad-thin-mold.webp" caption="A thin-walled mold design" />
        <Figure folder={FOLDER} file="3-cad-thin-mold-2.webp" caption="Another thin-walled mold design" />
      </FigureRow>

      <h2>Next to VEX’s wheels</h2>
      <p>
        The molded wheels have thickened walls around the bore, to keep them from tearing.
      </p>

      <Figure folder={FOLDER} file="5-vs-vex-1.webp" caption="A molded wheel (left), with a thickened wall around the bore, next to a grey VEX wheel" />

      <p>
        Molding also lets me choose a wheel’s thickness. Without it, getting a thinner wheel meant
        cutting a VEX wheel in half, which leaves it very rough; a molded wheel comes out clean. And
        because we mold the wheels ourselves, we can control their stiffness too, which gives
        us one more way to optimize how the wheels behave.
      </p>

      <Figure folder={FOLDER} file="5-vs-vex-2.webp" caption="Two molded wheels, one the same thickness as the VEX wheel (right) and one half as thick" />
      <Figure folder={FOLDER} file="5-vs-vex-3.webp" caption="Two molded wheels next to a grey VEX wheel (right)" />
    </>
  )
}
