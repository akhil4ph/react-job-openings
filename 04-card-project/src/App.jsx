import { Bookmark } from 'lucide-react'
import Card from './components/Card.jsx'

const App = () => {

  const jobOpenings = [
    {
      brandLogo: "https://img.logo.dev/google.com?token=live_6a1a28fd-6420-4492-aeb0-b297461d9de2&size=128&retina=false&format=png&theme=light",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hour",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://img.logo.dev/meta.com?token=live_6a1a28fd-6420-4492-aeb0-b297461d9de2&size=128&retina=false&format=png&theme=light",
      companyName: "Meta",
      datePosted: "2 weeks ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$55/hour",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://img.logo.dev/apple.com?token=live_6a1a28fd-6420-4492-aeb0-b297461d9de2&size=128&retina=false&format=png&theme=light",
      companyName: "Apple",
      datePosted: "10 days ago",
      post: "UI Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$65/hour",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://img.logo.dev/amazon.com?token=live_6a1a28fd-6420-4492-aeb0-b297461d9de2&size=128&retina=false&format=png&theme=light",
      companyName: "Amazon",
      datePosted: "1 week ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$48/hour",
      location: "Chennai, India"
    },
    {
      brandLogo: "https://img.logo.dev/netflix.com?token=live_6a1a28fd-6420-4492-aeb0-b297461d9de2&size=128&retina=false&format=png&theme=light",
      companyName: "Netflix",
      datePosted: "3 weeks ago",
      post: "Web UI Developer",
      tag1: "Contract",
      tag2: "Senior Level",
      pay: "$70/hour",
      location: "Remote"
    },
    {
      brandLogo: "https://img.logo.dev/microsoft.com?token=live_6a1a28fd-6420-4492-aeb0-b297461d9de2&size=128&retina=false&format=png&theme=light",
      companyName: "Microsoft",
      datePosted: "4 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$52/hour",
      location: "Noida, India"
    },
    {
      brandLogo: "https://img.logo.dev/tesla.com?token=live_6a1a28fd-6420-4492-aeb0-b297461d9de2&size=128&retina=false&format=png&theme=light",
      companyName: "Tesla",
      datePosted: "2 months ago",
      post: "Frontend Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$68/hour",
      location: "Remote"
    },
    {
      brandLogo: "https://img.logo.dev/ibm.com?token=live_6a1a28fd-6420-4492-aeb0-b297461d9de2&size=128&retina=false&format=png&theme=light",
      companyName: "IBM",
      datePosted: "10 weeks ago",
      post: "Web Developer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$35/hour",
      location: "Pune, India"
    },
    {
      brandLogo: "https://img.logo.dev/oracle.com?token=live_6a1a28fd-6420-4492-aeb0-b297461d9de2&size=128&retina=false&format=png&theme=light",
      companyName: "Oracle",
      datePosted: "6 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$50/hour",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://img.logo.dev/saleforce.com?token=live_6a1a28fd-6420-4492-aeb0-b297461d9de2&size=128&retina=false&format=png&theme=light",
      companyName: "Salesforce",
      datePosted: "8 days ago",
      post: "UI Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$60/hour",
      location: "Hyderabad, India"
    }
  ];

  console.log(jobOpenings);


  return (
    <div className='parent'>
      {jobOpenings.map(function (elem, idx) {
        return <div key={idx}>
          <Card company={elem.companyName} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} payOut={elem.pay} location={elem.location} date={elem.datePosted} logo={elem.brandLogo}
          />
        </div>
      })}
    </div>

  )
}

export default App
