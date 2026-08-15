import React from 'react'
import Hero from '../Components/home/Hero'
import Credentials from '../Components/home/Credentials'
import About from '../Components/home/About'
import AreaOfExperties from '../Components/home/AreaOfExperties'
import AdvancedProcedures from '../Components/home/AdvancedProcedures'
import WhyChoose from '../Components/home/WhyChoose'
import AcademicJourney from '../Components/home/AcademicJourney'
import ResearchPublications from '../Components/home/ResearchPublications'
import AwardsConferences from '../Components/home/AwardsConferences'
import ProfessionalMemberships from '../Components/home/ProfessionalMemberships'
import Contact from '../Components/home/Contact'


function Home() {
  return (
    <div>
      <Hero/>
      <Credentials/>
      <About/>
      <AreaOfExperties/>
      <AdvancedProcedures/>
     <WhyChoose/>
     <AcademicJourney/>
     <ResearchPublications/>
     <AwardsConferences/>
     <ProfessionalMemberships/>
     <Contact/>
    </div>
  )
}

export default Home
