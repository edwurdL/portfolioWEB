import Figure, { FigureRow } from './Figure'

// Photos for this post live in src/assets/projects/sheet-metal-intake/,
// numbered in the order they were taken.
const FOLDER = 'sheet-metal-intake'

export default function SheetMetalIntake() {
  return (
    <>
      <p>
        Instead of building an intake out of multiple pieces, I made it from a single sheet of metal
        that I bent into shape.
      </p>

      <h2>Checking the geometry in polycarbonate</h2>
      <p>
        Before cutting it in metal, I made one from a polycarbonate sheet of the same thickness to
        verify the geometry.
      </p>

      <Figure folder={FOLDER} file="polycarbonate.webp" caption="The polycarbonate version, bent to verify the geometry" />

      <p>
        Testing the plastic version showed there was a bit too much lateral movement. That mattered a
        lot here: the intake shaft is driven by a chain, and if the intake moved too much, the chain
        would pop off during testing. Part of the movement came from plastic being weaker than
        aluminum, but I wanted more redundancy, so for the metal version I added an extra flange to
        prevent lateral movement.
      </p>

      <h2>6061 aluminum cracked</h2>
      <p>
        Next I cut one out of 6061 aluminum, but it cracked when I tried to bend it. That’s when I
        realized 6061 is heat treated, and it cracks when bent.
      </p>

      <FigureRow>
        <Figure folder={FOLDER} file="1-aluminum-pieces.webp" caption="The 6061 part, which cracked apart at the bends" />
        <Figure folder={FOLDER} file="2-bend-closeup.webp" caption="A bent section, close up" />
      </FigureRow>

      <h2>Switching to 5052</h2>
      <p>So I swapped to 5052 aluminum, which is better for bending.</p>

      <FigureRow>
        {/* The same photo as in the robot structures post. */}
        <Figure folder="vex-robot-structures" file="1-subassembly.webp" caption="Before: the earlier multi-piece intake subassembly, December 3" />
        <Figure folder={FOLDER} file="5052.webp" caption="After: the one-piece 5052 aluminum intake mounted on the robot" />
      </FigureRow>
    </>
  )
}
