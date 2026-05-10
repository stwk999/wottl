import WhatWeDoCard from "./WhatWeDoCard";
// import whatWeDoData from './constants'
import ContentCreation from '../../../../public/ContentCreation.svg'
import './WhatWeDoSection.css'
const whatWeDoData = [
  {
      title: {
        first: 'Content',
        second:'Creation'
      },
      description: 'Creating scroll-stopping content that informs, entertains and drives engagement across platforms.',
      cardImage: '/ContentCreation.svg' 
  },
  {
    title: {
      first: 'Performance',
      second:'Marketing'
    },
    description: 'Strategizing campaigns that turn ad spend into measurable growth and meaningful results.',
    cardImage: '/ccsearch.svg' 
},
{
  title: {
    first: 'SEO and Organic',
    second:'Growth'
  },
  titlFirstLie: 'SEO and Organic',
  titleSecondLine:'Growth',
  description: 'Optimizing your online presence to climb search rankings and attract the right audience.',
  cardImage: '/ccgraph.svg' 

},
{
  title: {
    first: 'Brand Identity',
    second:'& Design'
  },
  titlFirstLie: 'Brand Identity & Design',
  titleSecondLine:'Growth',
  description: 'Crafting distinctive brand identities that resonate and leave a lasting impression.',
  cardImage: '/ccsearch.svg' 

},
{
  title: {
    first: 'Social Media',
    second:'Management'
  },
  titlFirstLie: 'Social Media Management',
  titleSecondLine:'Growth',
  description: 'Managing platforms with precision to grow your reach, foster engagement and build loyalty.',
  cardImage: '/cctick.svg' 

},
{
  title: {
    first: 'Data & Marketing',
    second:'Analytics'
  },
  titlFirstLie: 'Data & Marketing Analytics',
  titleSecondLine:'Growth',
  description: 'Transforming insights into actionable strategies that fuel business growth and performance.',
  cardImage: '/ccsearch.svg' 
}
]
const WhatWeDoSection = () => {
  return (
    <div className="bg">

      <div className="whatwedo-card">
        {
          whatWeDoData.map((item, itr)=>(
            <WhatWeDoCard key={itr} cardImage={item.cardImage} title={item.title} description={item.description}/>
          ))
        }
      </div>
    </div>
  
  )
}

export default WhatWeDoSection;