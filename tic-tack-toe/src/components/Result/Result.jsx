export default function ({onRestart}) {
    return (
        <>
            <div>
                <p>Winner</p>
                <button onClick={onRestart}>Restart</button>
            </div>
        </>
    )
}