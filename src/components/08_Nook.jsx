import SecretRoom from "./09_SecretRoom";

export default function Nook() {
    return (
        <div className="flex flex-col items-center justify-center pt-10 bg-red-900 w-[90%]">
            <h1>Nook</h1>
            <SecretRoom />
        </div>
    );
}