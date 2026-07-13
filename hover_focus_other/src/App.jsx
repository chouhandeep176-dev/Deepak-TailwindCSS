<link rel="stylesheet" href="src\app.css" />;

function App() {

  let listSize = 7;

  return (
    <div className="h-[100vh] w-[100vw] flex flex-col items-center justify-center gap-5">

      {/* "hover" and "focus" pseudo classes */}

      <button className="text-[1.2rem] focus:outline-offset-2 focus:outline-3 focus:outline-blue-500 bg-gray-700 hover:bg-gray-500 text-white px-[1.5rem] py-1 rounded-full">
        click me
      </button>

      <ul className="w-[20rem] border-l-2 border-r-2 border-white">
        {[...Array(listSize)].map((_, i) => (

          // "nth", "nth-last" and "last" child pseudo elements -->

          <li
            key={i + 1}
            className="nth-5:bg-gray-500 nth-last-2:bg-emerald-400 last:bg-amber-950! text-white odd:bg-gray-800 even:bg-gray-900 text-[1.2rem] w-[100%] border-b-3 border-white py-2 px-3 first:border-t-3 first:border-white"
          >
            Item - {i + 1}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
