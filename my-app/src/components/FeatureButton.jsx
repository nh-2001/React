import "./FeatureButton.css"

export default function FeatureButton({children, isActive, ...props}){
    return (
        <>
            <button className={isActive ? "active" : undefined} {...props}>{children}</button>
        </>
    )
}
