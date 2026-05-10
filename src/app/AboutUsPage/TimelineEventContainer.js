// function TimelineEventContainer({ event, isFirst, index }) {
//     const [isVisible, setIsVisible] = useState(false);
  
//     return (
//       <div className={`timelineEventContainer ${isVisible ? 'active' : ''}`}>
//         <div className="timelineDate">{event.date}</div>
//         <div className="timelineLine"></div>
//         <div className="timelineDot"></div>
//         <img src="leaves.png" alt="Leaves" className="leaves" />
//         <TimelineEvent
//           event={event}
//           isFirst={isFirst}
//           onVisibilityChange={setIsVisible}
//         />
//       </div>
//     );
//   }