import Figure, { FigureRow } from './Figure'

// Photos for this post live in src/assets/projects/competition-robot-2026-27/,
// numbered in the order they were taken.
const FOLDER = 'competition-robot-2026-27'

export default function CompetitionRobot2026() {
  return (
    <>
      {/* TODO: the season's game and what the lift is for. */}
      <p>
        For this robot I’m building a cascade lift, even though the lift I know best is a double
        reverse 4/6 bar. I built one for a competition back in high school, but it takes up a lot of
        room: that was an 18" robot, and space on it was already tight. This robot has to fit in 15",
        and a cascade packs into that size much better.
        Each year my project team builds 2 competition robots. We build a bigger 24" robot and a smaller 15" robot.
        I'm responsible for the 15" robot, and this is my progress. Most of the work being done is on the lift.
      </p>

      <FigureRow>
        <Figure folder={FOLDER} file="0-hs-dr4b-down.webp" caption="My double reverse 4/6 bar from high school, August 2019" />
        <Figure folder={FOLDER} file="0-hs-dr4b-up.webp" caption="The double reverse 4/6 bar raised, October 2019" />
      </FigureRow>

      <h2>The first lift</h2>
      {/* TODO: why a string-driven lift, and how it's powered. */}
      <p>
        The first version of the lift went up in early November, built on the drivetrain I meant to be
        final.
      </p>

      <FigureRow>
        <Figure folder={FOLDER} file="1-first-lift.webp" caption="The first lift on its drivetrain, November 2" />
        <Figure folder={FOLDER} file="2-lift-test.webp" caption="Running the lift up and back down, November 3" />
      </FigureRow>

      <h2>Issues with the first lift</h2>
      <p>
        The first lift worked well, but tensioning was a major issue. In a cascade lift, the ropes
        that drive it have to stay tight, or they slip off the guide pulleys. I adjusted the tension
        with taut-line hitches, but after running the lift up and down a few times, the rope came
        loose. It looked like the hitches were slipping.
      </p>
      <p>
        To stop that, I printed a block that clamps onto the rope. After cycling the lift up and down
        a few times with the clamp on, the slides were out of alignment. When a cascade lift is all
        the way down, the ends of all its slides should line up. With the clamp, they no longer
        did: with the rope bottomed out, the slides now sat a bit below where they should be.
      </p>

      <Figure folder={FOLDER} file="3-string-clamp.webp" caption="The printed clamping block on the rope, November 13" />

      <h2>The root cause: the drive pulley</h2>
      <p>
        Even with the tensioning fixed, the misalignment pointed to a bigger issue. Looking at the
        drive pulley, I realized that as the lift cycled up and down, there was enough slack, and
        the timing worked out, for rope on the up side to slip over to the down side, and vice versa.
      </p>
      <p>
        That comes from how the drive pulley is designed. It uses one continuous rope for both the
        up and down driving ropes, which means I don’t have to tie two separate knots onto the
        pulley. But that same benefit turned out to be a drawback, since rope from one side can now
        slide over to the other. That was the root cause of the tension issue, and the slipping
        hitches only made it worse.
      </p>

      <Figure folder={FOLDER} file="3-spool.webp" caption="Rope wound onto the 3D-printed drive pulley, November 13" />

      <h2>The redesign</h2>
      <p>
        With that figured out, I redesigned the cascade lift and the drivetrain it was built on, and
        rebuilt the robot from the ground up, to give it more space and geometry that’s easier to
        work with for everything that comes after. The drive pulley now
        uses separate ropes, and the way the slides interface with each other is new too. The lift
        is longer from front to back, but that spacing lets me pack the pulleys closer together, so
        less of the robot’s internal width is taken up by string.
      </p>
      <p>
        The second picture compares its height with our bigger robot, which uses the double reverse
        4 bar I built previously.
      </p>

      <FigureRow>
        <Figure folder={FOLDER} file="4-lift-extended.webp" caption="The rebuilt lift fully extended, November 27" />
        <Figure folder={FOLDER} file="4-side-by-side.webp" caption="The rebuilt lift (left) next to the bigger robot, November 27" />
      </FigureRow>

      <p>
        Right now the friction in the new lift is bad, so I need to rebuild it again. But as a proof
        of concept, it shows that my fix works.
      </p>

    </>
  )
}
