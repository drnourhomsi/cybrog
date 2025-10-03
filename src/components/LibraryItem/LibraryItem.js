import './LibraryItem.css';

import { ButtonSecondary } from '../Button/Button';

const Library_item = (props) => {
    return (
        <div className="gaming-library-item">
            <ul>
                <li className='gaming-library-item-image'><img src={props.image} alt="" /></li>
                <li><h4>{props.title}</h4><span>{props.category}</span></li>
                <li><h4>Date Added</h4><span>{props.date_added}</span></li>
                <li><h4>Hours Played</h4><span>{props.hours_played}</span></li>
                <li><h4>Currently</h4><span>{props.download}</span></li>
                <ButtonSecondary linkTo="/#">Donwload</ButtonSecondary>
            </ul>
        </div>
    )
}

export default Library_item