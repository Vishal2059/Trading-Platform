import React from 'react';
import ComparisionTable from './ComparisionTable';
import PlanCardOne from './PlanCardOne';
import PlanCardThree from './PlanCardThree';
import Brokerage from './Brokerage';
import PlanCardTwo from './PlaneCardTwo';
import Hero from './Hero';

function PricingPage() {
    return ( 
        <>
        <Hero/>
        <ComparisionTable/>
        <PlanCardOne/>
        <PlanCardTwo/>
        <PlanCardThree/>
        <Brokerage/>
        </>
     );
}

export default PricingPage;