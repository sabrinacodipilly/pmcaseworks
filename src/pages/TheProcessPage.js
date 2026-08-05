import React from 'react';
import './TheProcessPage.css';

import TopBar from './components/TopBar';

function TheProcessPage() {
    return(
        <div>
            <TopBar headerText="The Process" />

            <div className="step-container">
                <img id="meetingPic" className="pics" src="/images/meeting.png" alt="Clipart of people meeting" />
                <div className="text-wrapper">
                    <h2 className="steps">1. Our Initial Meeting</h2>
                    <p className="descriptions">We will meet with you to explain all of the possibilities for your new custom caseworks and answer every question you may have. Our top priority is to give you all of the time and information you need so you are comfortable with your decision. P&M Caseworks has the experience and the knowledge necessary to make your dream home a reality!</p>
                </div>
            </div>
            <div className="step-container">
                <div id="design-wrapper">
                <img className="divpics" src="/images/design.png" alt="Clipart of a pencil and a ruler" />
                </div>
                <div className="text-wrapper">
                    <h2 className="steps">2. Collaborate on your Design</h2>
                    <p className="descriptions">Having the right design is vital in building your custom caseworks. Building your caseworks means more than simply its construction. It takes just the right eye to give your new project the beauty and sophistication you dream of. Our design team will work with you to bring your unique style to your project.</p>
                </div>
            </div>
            <div className="step-container">
                <div id="budget-wrapper">
                    <img className="divpics" src="/images/budget.png" alt="Clipart of budgeting" />
                </div>
                <div className="text-wrapper">
                    <h2 className="steps">3. Construction Budget</h2>
                    <p className="descriptions">The team at P&M Caseworks understands the importance of keeping a project within budget. With over 50 years experience in building custom caseworks, you can rest assured we will provide you with an accurate budget which takes full advantage of the reduced costs currently available while maintaining the highest standard of quality.</p>
                </div>
            </div>
            <div className="step-container">
                <div id="schedule-wrapper">
                    <img className="divpics" src="/images/schedule.png" alt="Clipart of a calendar" />
                </div>
                <div className="text-wrapper">
                    <h2 className="steps">4. Effective Scheduling</h2>
                    <p className="descriptions">Our top priority is to ensure your family is able to enjoy your new caseworks as soon as possible. However, there is one thing we will never do: We will never sacrifice quality at any price! There is a delicate balance between doing what's right and what's “right now”. Keeping the project flowing is critical, and we maintain close observation in the work process for any delays in the schedule.</p>
                </div>
            </div>
            <div className="step-container">
                <div id="build-wrapper">
                    <img className="divpics" src="/images/building.png" alt="Clipart of construction" />
                </div>
                <div className="text-wrapper">
                    <h2 className="steps">5. Building your Project</h2>
                    <p className="descriptions">At this point, it's time for you and your family to sit back and relax as our team goes to work to build your new casework project. Our construction process allows P&M Caseworks and its construction team to run a smooth operation all the way through to completion. It's a team effort, and we dedicate ourselves to make it an enjoyable experience for you and your family!</p>
                </div>
            </div>
            <div className="step-container">
                <div id="future-wrapper">
                    <img className="divpics" src="/images/happyfuture.png" alt="Smiley face" />
                </div>
                <div id="future-text"  className="text-wrapper">
                    <h2 className="steps">6. Our Future Together</h2>
                    <p className="descriptions">Your happiness and satisfaction is our ultimate goal, and you can rest assured that the team at P&M Caseworks is there for you as long as you need us.</p>
                </div>
            </div>
        </div>
    );
}
export default TheProcessPage;