import React from 'react';
import WavySection from '../app/Components/WavySection'

const Timeline = () => {
  return (
      <div>
            {/* <img src="border-wave.png" alt="Founder" /> */}
            <div style={{ display: 'flex', alignItems: 'center',flexDirection: 'column', justifyContent: 'center', height: '50vh', rowGap: 'vh' }}>
                        <WavySection color='#F4F4F4'>
                            HOW IT'S GOING
                        </WavySection>
            </div>
     </div>
  );
};

export default Timeline;
