import React from 'react'
import '../../../../public/wave-line.png'

const index = ({children, color}) => {
  return (
    <div>
    {/* right middle*/}
    <div style={{ position: 'absolute', top: '130px', left: '70%', transform: 'translateX(-50%)' }}>
    <img src="wave-line.png" alt="Wave Line 1" style={{ width: '100%', opacity: '0.9' }} />
  </div>

  {/* right up */}
  <div style={{ position: 'absolute', top: '20px', left: '80%', transform: 'translateX(-50%)' }}>
    <img src="wave-line.png" alt="Wave Line 2" style={{ width: '100%', opacity: '0.8' }} />
  </div>

  {/* right bottom */}
  <div style={{ position: 'absolute', top: '250px', left: '80%', transform: 'translateX(-50%)' }}>
    <img src="wave-line.png" alt="Wave Line 3" style={{ width: '100%', opacity: '0.7' }} />
  </div>

  {/* left bottom */}
  <div style={{ position: 'absolute', bottom: '-80px', left: '20%', transform: 'translateX(-50%)' }}>
    <img src="wave-line.png" alt="Wave Line 4" style={{ width: '100%', opacity: '0.7' }} />
  </div>

  {/* left top */}
  <div style={{ position: 'absolute', bottom: '150px', left: '20%', transform: 'translateX(-50%)' }}>
    <img src="wave-line.png" alt="Wave Line 5" style={{ width: '100%', opacity: '0.8' }} />
  </div>

  {/* left middle */}
  <div style={{ position: 'absolute', bottom: '50px', left: '35%', transform: 'translateX(-50%)' }}>
    <img src="wave-line.png" alt="Wave Line 6" style={{ width: '100%', opacity: '0.9' }} />
  </div>
</div>
  )
}

export default index;
