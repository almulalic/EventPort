import { Carousel } from "antd";
import { LandingFilter } from "../../components/LandingFilter/LandingFilter";

import "./EventSlideshow.scss";

const slideBackgrounds = [
	"linear-gradient(135deg, #1f1c2c, #928dab)",
	"linear-gradient(135deg, #42275a, #734b6d)",
	"linear-gradient(135deg, #0f2027, #2c5364)",
	"linear-gradient(135deg, #3a1c71, #d76d77)",
];

export function EventSlideshow() {
	return (
		<div id="event-slideshow">
			<LandingFilter />

			<Carousel autoplay autoplaySpeed={7000} speed={1500} fade={true} id="event-slideshow-carousel">
				{slideBackgrounds.map((background, index) => (
					<div key={index}>
						<div id="overlay"></div>
						<div className="event-slideshow-picture" style={{ background }} />
					</div>
				))}
			</Carousel>
		</div>
	);
}
