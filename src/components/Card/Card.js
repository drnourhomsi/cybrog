import './Card.css';

import { CardWrapper } from '../'
import { FaStar, FaDownload } from 'react-icons/fa';

const Card = (props) => {

    return (
        <div className="most-popular-item">
            <CardWrapper>
                <img className="most-popular-item-image" src={props.image} alt="" />
                <div className='most-popular-item-content'>
                    <h4 className="most-popular-item-title" >{props.title}<br />
                        <span>{props.category}</span>
                    </h4>
                    <ul>
                        <li><span style={{ "color": "var(--color-yellow)" }}><FaStar /></span> {props.rate}</li>
                        <li><span style={{ "color": "var(--color-primary)" }}><FaDownload /></span> {props.download}</li>
                    </ul>
                </div>
            </CardWrapper>
        </div>
    )
}

export default Card