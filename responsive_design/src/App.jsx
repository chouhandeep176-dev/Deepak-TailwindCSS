import "./App.css";

function App() {
  return (
    <div className="h-auto w-[100vw] flex flex-col items-center justify-center gap-5">
      {/* breakpoints  */}
      <h2 className="bg-slate-500 sm:bg-lime-400 md:bg-blue-400 lg:bg-red-500 p-4 text-black">
        color change on different breakpoints
      </h2>

      {/* media query applied to a specific range */}
      <h2 className="bg-gray-600 md:max-lg:bg-emerald-900 p-4 text-white">
        green color on a specific range
      </h2>

      {/* media query for custom breakpoints */}
      <h2 className="bg-gray-600 min-[40rem]:bg-orange-500 max-[30rem]:bg-red-800 p-4 text-white">
        color change on custom breakpoints
      </h2>

      <div
        id="parent"
        className="@container w-full h-[20rem] border-2 border-purple-700 flex justify-center items-center"
      >
        <div
          id="child"
          className="@lg:grid-cols-4 @lg:grid-rows-2 grid grid-cols-3 grid-rows-3 items-stretch gap-2 w-[75%] h-[75%] p-2"
        >
          <div className="bg-red-400"></div>
          <div className="bg-red-400"></div>
          <div className="bg-red-400"></div>
          <div className="bg-red-400"></div>
          <div className="bg-red-400"></div>
          <div className="bg-red-400"></div>
          <div className="bg-red-400"></div>
          <div className="bg-red-400"></div>
          <div className="bg-red-400"></div>
        </div>
      </div>
    </div>
  );
}

export default App;
