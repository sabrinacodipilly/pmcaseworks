import React from 'react';
import './BuildingGreenPage.css';

import TopBar from './components/TopBar';

function BuildingGreenPage() {
    return (
        <div>
            <TopBar headerText="Building Green / Smart Technology" />

            <h1 id="building-green">Building Green</h1>
            <p className="descriptions">
                Building Green demand is creating benefits that reach beyond just the environment, making it a smart choice for any homeowner. Construction is a strong focus within the green movement - and for good reason. By focusing on green building, custom cabintery and other caseworks are produced more efficiently, produce less waste, and use materials that have less impact on the environment. Additionally, these caseworks aid you in your personal health while providing financial savings over time.
                <br />
                <br />
                P&M Caseworks is experienced green construction and can help you take advantage of its benefits.
            </p>

            <h1 id="smart-tech">Smart Technology</h1>
            <p className="descriptions">
                Smart Technology is a new and ever-evolving world for homeowners. Each year a wider range of products reaches the market, making home life easier and more enjoyable. This technology is reaching every room of the house, with special emphasis on the kitchen, entertainment rooms, and outdoor living areas. You now have easier and more convenient control over kitchen appliances and cooking, advanced home audio/video offerings, remote-controlled lighting, advanced climate control, automatic blinds and drapes, and stronger security through intelligent cameras and locking mechanisms.
                <br />
                <br />
                P&M Caseworks can help you take advantage of smart technology.
            </p>
        </div>
    );
}
export default BuildingGreenPage;