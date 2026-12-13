import Banner from './components/Banner';
import Featured from './components/Featured';
import MotionPageWrapper from './components/MotionPageWrapper';
import Offers from './components/Offers';
import WhyChooseUs from './components/WhyChooseUs';

export default function Home() {
    return (
        <MotionPageWrapper>
            <Banner />
            <Featured />
            <WhyChooseUs />
            <Offers />
        </MotionPageWrapper>
    );
}
