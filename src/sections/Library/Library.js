import './Library.css';

import { SectionWrapper, SectionHeader, LibraryItem } from '../../components'

import library_01 from '../../assets/images/game-01.jpg';
import library_02 from '../../assets/images/game-02.jpg';
import library_03 from '../../assets/images/game-03.jpg';


const Library = () => {

    const library_items = [
        { id: "library_item_1", image: library_01, title: "Dota 2", category: "Sandbox", date_added: "24/08/2036", hours_played: "634 H 22 Mins", downloaded: "Downloaded" },
        { id: "library_item_2", image: library_02, title: "Fortnite", category: "Sandbox", date_added: "22/06/2036", hours_played: "740 H 52 Mins", downloaded: "Download" },
        { id: "library_item_3", image: library_03, title: "CS-GO", category: "Sandbox", date_added: "21/04/2036", hours_played: "892 H 14 Mins", downloaded: "Downloaded" },
    ]
    const items = library_items.map(item => {
        return <LibraryItem key={item.id} title={item.title} image={item.image} category={item.category} date_added={item.date_added} hours_played={item.hours_played} download={item.downloaded} />
    })

    return (
        <>
            <SectionWrapper>
                <SectionHeader>
                    Gaming Library
                </SectionHeader>

                <div className="gaming-library">
                    {items}
                </div>

            </SectionWrapper>

        </>
    )
}

export default Library