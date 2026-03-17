import SearchBar from "../components/SearchBar/SearchBar";
import HeroSlider from "../components/HeroSlider/HeroSlider";

import Offers from "../components/Sections/Offers/Offers";
import Specialization from "../components/Sections/Specialization/Specialization";
import Specialists from "../components/Sections/Specialists/Specialists";
import PatientCaring from "../components/Sections/PatientCaring/PatientCaring";
import OurFamilies from "../components/Sections/OurFamilies/OurFamilies";
import Blogs from "../components/Sections/Blogs/Blogs";
import FAQs from "../components/Sections/FAQs/FAQs";
import DownloadApp from "../components/Sections/DownloadApp/DownloadApp";

function Home() {
  return (
    <div className="home-page">
      <HeroSlider />
      <SearchBar />
      <Offers />
      <Specialization />
      <Specialists />
      <PatientCaring />
      <OurFamilies />
      <Blogs />
      <FAQs />
      <DownloadApp />
    </div>
  );
}

export default Home;
