import "./FunnelAnimation.css"

const FunnelAnimation = ({ activeIndex }) => {
  // For each funnel layer (1 to 4), determine the correct image source:
  // - If activeIndex is null, show the "fresh" image.
  // - If activeIndex equals layerNumber - 1, show the "active" image.
  // - If activeIndex is greater than layerNumber - 1, show the "greyed" image.
  const layers = [1, 2, 3, 4].map(layerNumber => {
    if (activeIndex === null) {
      return `/images/fresh/layer${layerNumber}.png`;
    } else if (activeIndex === layerNumber - 1) {
      return `/images/active/layer${layerNumber}.png`;
    } else if (activeIndex > layerNumber - 1) {
      return `/images/greyed/layer${layerNumber}.png`;
    } else {
      return `/images/fresh/layer${layerNumber}.png`;
    }
  });

  return (
    <div className="funnel-container">
      <div className="funnel-layers">
        <img className="funnelLayer1" src={layers[0]} alt="Funnel Layer 1" />
        <img className="funnelLayer2" src={layers[1]} alt="Funnel Layer 2" />
        <img className="funnelLayer3" src={layers[2]} alt="Funnel Layer 3" />
        <img className="funnelLayer4" src={layers[3]} alt="Funnel Layer 4" />
      </div>
    </div>
  );
};

export default FunnelAnimation;
