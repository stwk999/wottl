// ServiceDetailsBox.js
import './ServiceDetailsBox.css';

const ServiceDetailsBox = ({ title, services }) => {
    return (
        <div className="serviceDetailsBoxContainer">
            <div className="serviceDetailsBoxTitle">
                {title}
            </div>
            <div className="serviceDetailsList">
                {services.map((service, index) => (
                    <div key={index} className="serviceDetails">
                        <img src="/lightning.svg" alt="Lightning Icon" className="lightningIcon" />
                        <span className="serviceDetailsText">{service}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ServiceDetailsBox;