import { HowItWorksCard } from "./sections";
import CollapsibleSection from "../../components/CollapsibleSection/CollapsibleSection";

import "./About.scss";

export function About() {
	return (
		<div id="about" className="section">
			<CollapsibleSection id={0} title="How it works for buyers" initialExpanded={true}>
				<div className="how-it-works-section">
					<HowItWorksCard
						title="Search for Events"
						description="Find exciting concerts, festivals, and parties near you."
					/>
					<HowItWorksCard
						title="View Event Details"
						description="Explore event information, including venue, date, and ticket prices."
					/>
					<HowItWorksCard
						title="Get your tickets"
						description="Secure your spot at the event by purchasing tickets online."
					/>
				</div>
			</CollapsibleSection>
			<CollapsibleSection id={1} title="How it works for sellers" initialExpanded={false}>
				<div className="how-it-works-section">
					<HowItWorksCard
						title="Create Event"
						description="Find exciting concerts, festivals, and parties near you."
					/>
					<HowItWorksCard
						title="Manage Event"
						description="Explore event information, including venue, date, and ticket prices."
					/>
					<HowItWorksCard
						title="Get your tickets"
						description="Secure your spot at the event by purchasing tickets online."
					/>
				</div>
			</CollapsibleSection>
		</div>
	);
}
