
import Card from './components/Card'

const App = () => {

const jobs = [
  {
    brandLogo:" https://static.vecteezy.com/system/resources/previews/013/734/184/original/3d-google-logo-google-is-usa-multinational-corporation-free-vector.jpg",
    company: "Google",
    posted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "http://lofrev.net/wp-content/photos/2016/06/amazon-logo-1-1007x1007.png",
    company: "Amazon",
    posted: "2 weeks ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://pngimg.com/uploads/meta/meta_PNG12.png",
    company: "Meta",
    posted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.Agrkom8o3NK-HTeZ9F1sIwHaHa?pid=Api&P=0&h=180",
    company: "Netflix",
    posted: "3 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Los Angeles, USA"
  },
  {
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.4JzOxxtyEDEvm5ywJSoaHgHaEK?pid=Api&P=0&h=180",
    company: "Apple",
    posted: "10 days ago",
    post: "iOS UI Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: "California, USA"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/021/496/316/original/microsoft-software-brand-logo-symbol-with-name-design-illustration-free-vector.jpg",
    company: "Microsoft",
    posted: "4 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://logos-world.net/wp-content/uploads/2020/06/Adobe-Logo.png",
    company: "Adobe",
    posted: "1 month ago",
    post: "UI Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://logos-world.net/wp-content/uploads/2020/10/Tesla-Emblem.png",
    company: "Tesla",
    posted: "6 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$70/hr",
    location: "Texas, USA"
  },
  {
    brandLogo: "https://imjustcreative.com/wp-content/uploads/2014/07/airbnb-logo-design-by-wearedesignstudio.png",
    company: "Airbnb",
    posted: "2 days ago",
    post: "UI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "San Francisco, USA"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/027/127/594/original/uber-logo-uber-icon-transparent-free-png.png",
    company: "Uber",
    posted: "8 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$48/hr",
    location: "Gurgaon, India"
  }
];
console.log(jobs);
  return (
    <div className='parent'>
        {jobs.map(function(elem,idx){
          return <div key={idx}>
          <Card company={elem.company}  posted={elem.posted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} brandLogo={elem.brandLogo} pay ={elem.pay} location={elem.location} />
          </div>})}
    </div>
  )
}

export default App
