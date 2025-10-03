import { useState, useEffect } from 'react';

import './MostPopular.css';
import MostPopularData from '../../Data/MostPopularData';
import { SectionWrapper, SectionHeader, Card } from '../../components'


const MostPopular = () => {

    const [mostPopularItems, setMostPopularItems] = useState([]);

    useEffect(() => {
        setMostPopularItems(MostPopularData);
    }, []);


    const items = mostPopularItems.map(item => {
        return <Card key={item.id} title={item.title} image={item.image} category={item.category} rate={item.rate} download={item.download} />
    })

    return (
        <>
            <SectionWrapper>
                <SectionHeader>
                    Most Popular
                </SectionHeader>

                <div className='most-popular-items'>
                    {items}
                </div>
            </SectionWrapper>


        </>
    )
}


export default MostPopular