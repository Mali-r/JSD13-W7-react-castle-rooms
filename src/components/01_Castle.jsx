import Tower from "./02_Tower";

export default function Castle() {
    return (
        <div className="flex flex-col items-center justify-center pt-10 bg-red-500 w-[100%]">
            <h1>Castle</h1>
            <Tower />
        </div>
    );
}