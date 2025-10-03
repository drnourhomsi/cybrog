import './SectionWrapper.css'

const Wrapper = (props) => {
    return (
        <>
            <div className="wrapper main-wrapper">
                {props.children}
            </div>
        </>
    )
}

export default Wrapper