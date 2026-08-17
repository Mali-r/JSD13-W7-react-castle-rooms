import Room from "./04_Room";

export default function Chamber() {
    return (
        <div className="flex flex-col items-center justify-center pt-10 bg-yellow-500 w-[90%]">
            <h1>Chamber</h1>
            <Room />
        </div>
    );
}