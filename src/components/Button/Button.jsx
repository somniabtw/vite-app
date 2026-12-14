import './Button.scss';

let Button = (props) =>
{
    const ButtonVariants = {
        "primary": "primary",
        "secondary": "secondary",
        "success": "success",
        "danger": "danger",
        "warning": "warning",
        "info": "info",
        "light": "light",
        "dark": "dark",
        "link": "link"
    };

    const ButtonStates = {
        "loading": "loading",
        "active": "active",
        "focus": "focus",
        "hover": "hover",
        "pressed": "pressed"
    }

    const getSmallOrLarge = () =>
    {
        switch (props.smallOrLarge)
        {
            case "lg":
                return "lg";
            case "sm":
                return "sm";
            case "md":
            default:
                return null;
        }
    }

    const getButtonType = () =>
    {
        switch (props.type)
        {
            case "button":
                return "button";
            case "submit":
                return "submit";
            case "reset":
                return "reset";
            default:
                return null;
        }
    }

    const getRoundness = () =>
    {
        switch (props.roundness)
        {
            case "rounded":
                return "rounded";
            case "pill":
                return "rounded-pill";
            default:
                return null;
        }
    }

    let variantPresented = props.variant === undefined ? null: ButtonVariants[props.variant];
    let outlinePresented = props.outline === undefined ? null :ButtonVariants[props.outline];
    let state = props.state === undefined ? null : ButtonStates[props.state];
    let isDisabled = Boolean(props.disabled);
    let largeOrSmall = getSmallOrLarge();
    let buttonClassName = props.className ?? null;
    let buttonType = getButtonType();
    let fullWidth = props.fullWidth ?? null;
    let roundness = getRoundness();
    let iconPosition = props.iconPosition;
    let onClickEvent = typeof props.onClick === "function" ? props.onClick : undefined;

    return (
        <button
            className={
                "btn " +
                (variantPresented ? 'btn-' + variantPresented + ' ' : ' ') +
                (outlinePresented ? 'btn-outline-' + outlinePresented + ' ' : ' ') +
                (state ? state + ' ' : ' ') +
                (largeOrSmall ? 'btn-' + largeOrSmall + ' ' : ' ') +
                (isDisabled ? "disabled " : " ") +
                (state === "active" ? "active " : " ") +
                (buttonClassName ? buttonClassName + " " : " ") +
                (fullWidth === "true" ? "w-100 " : " ") +
                (roundness ? roundness + " " : " ")}
            type={buttonType ? buttonType : "button"}
            title={props.title ? props.title : ""}
            onClick={onClickEvent}
        >
            {
                iconPosition === "left" &&
                <i className={props.iconClassName}></i>
            }
            {(state === "loading" ? <span className="spinner-border spinner-border-sm"/> : null)}
            {" "}
            {props.children}
            {
                iconPosition === "right" &&
                <i className={props.iconClassName}></i>
            }
        </button>
    );
}

export default Button;