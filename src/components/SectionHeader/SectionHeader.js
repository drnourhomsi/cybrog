import './SectionHeader.css'

const Header = (props) => {
    return (
        <>
            <div className="section-header">
                <h4>{props.children}</h4>
            </div>
        </>
    )
}

export default Header