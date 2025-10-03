import './Button.css'

const Button = (props) => {
    return (
        <>
            <div className="button primary-btn">
                <a href={props.linkTo}>{props.children}</a>
            </div>
        </>
    )
}

const ButtonSecondary = (props) => {
    return (
        <>
            <div className="button secondary-btn">
                <a href={props.linkTo}>{props.children}</a>
            </div>
        </>
    )
}

export default Button;
export { ButtonSecondary };
