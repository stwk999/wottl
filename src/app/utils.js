export function isElementCentered(element, tolerance = 5) {
    // Get the element's bounding rectangle relative to the viewport
    const rect = element.getBoundingClientRect();
    
    // Calculate the element's center coordinates
    const elementCenterX = rect.left + rect.width / 2;
    const elementCenterY = rect.top + rect.height / 2;
    
    // Calculate the viewport's center coordinates
    const viewportCenterX = window.innerWidth / 2;
    const viewportCenterY = window.innerHeight / 2;
    
    // Check if the element's center is within a tolerance of the viewport's center
    const centeredHorizontally = Math.abs(elementCenterX - viewportCenterX) <= tolerance;
    const centeredVertically = Math.abs(elementCenterY - viewportCenterY) <= tolerance;
    
    return centeredHorizontally && centeredVertically;
  }