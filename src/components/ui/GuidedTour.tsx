import { Joyride, STATUS } from 'react-joyride';
import type { Step, EventData } from 'react-joyride';
import { useCubeStore } from '../../store/cube-store';

export function GuidedTour() {
  const tourActive = useCubeStore((state) => state.tourActive);
  const setTourActive = useCubeStore((state) => state.setTourActive);

  const steps: Step[] = [
    {
      target: 'body',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2">Welcome to the Cube Explorer!</h3>
          <p>
            This interactive tool will teach you how CPM systems like OneStream store
            multidimensional finance data. Let's take a quick tour.
          </p>
        </div>
      ),
      placement: 'center',
    },
    {
      target: '.cube-scene',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2">This is a Data Cube</h3>
          <p>
            Unlike a 2D spreadsheet, a data cube has three visible dimensions (and more
            hidden ones). Each colored box represents one data point.
          </p>
        </div>
      ),
    },
    {
      target: '.cube-scene',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2">Dimensions are the Axes</h3>
          <p>
            The three axes represent <strong>Account</strong> (what metric),{' '}
            <strong>Entity</strong> (which region), and <strong>Time</strong> (which
            quarter). Each cell sits at the intersection of all three.
          </p>
        </div>
      ),
    },
    {
      target: '.cube-scene',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2">Try Interacting</h3>
          <p>
            <strong>Rotate:</strong> Click and drag
            <br />
            <strong>Zoom:</strong> Scroll
            <br />
            <strong>Select a cell:</strong> Click any cube
          </p>
        </div>
      ),
    },
    {
      target: '.scenario-toggle',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2">The Fourth Dimension</h3>
          <p>
            <strong>Scenario</strong> is a fourth dimension. Toggle between Actual and
            Budget to see how the data changes. This is like having two complete cubes
            that you can switch between.
          </p>
        </div>
      ),
    },
    {
      target: '.slice-controls',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2">Slicing the Cube</h3>
          <p>
            Click a time period to "slice" the cube—showing only that quarter's data.
            This is how finance users drill into specific views. Click again to remove
            the slice.
          </p>
        </div>
      ),
    },
    {
      target: '.info-panel',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2">Cell Details</h3>
          <p>
            When you select a cell, this panel shows its value, address, and a
            plain-English explanation. Explore the concept cards to learn more.
          </p>
        </div>
      ),
    },
    {
      target: 'body',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2">You're Ready!</h3>
          <p>
            Now you understand how CPM systems organize data in multidimensional cubes.
            Click around, slice the cube, and explore. Data cubes turn complex finance
            reporting into something you can literally see and touch.
          </p>
        </div>
      ),
      placement: 'center',
    },
  ];

  const handleJoyrideCallback = (data: EventData) => {
    const { status } = data;

    if (status === STATUS.FINISHED || status === STATUS.SKIPPED) {
      setTourActive(false);
    }
  };

  return (
    <Joyride
      steps={steps}
      run={tourActive}
      continuous
      onEvent={handleJoyrideCallback}
      styles={{
        tooltip: {
          fontSize: 14,
        },
        tooltipContent: {
          padding: '12px 0',
        },
      }}
    />
  );
}
