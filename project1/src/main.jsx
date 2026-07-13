import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div
      id="card"
      className="bg-gray-600 w-3xs h-auto p-5 flex-col justify-center items-center space-y-2 rounded-[1rem] shadow-gray-900"
    >
      <div className="max-h-[10rem] max-w-[100%] overflow-hidden">
        <img
          className="object-center object-cover rounded-[1rem] hover:scale-[1.3] transition-all duration-[300ms] ease-out"
          src="src\images\pexels-scottwebb-1029604.jpg"
          alt="pic"
        />
      </div>

      <h1 className="text-gray-900 font-bold tracking-[.2rem] text-center">
        Tailwind
      </h1>

      <p className="text-gray-200 text-center font-light text-sm">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Corrupti optio
        magnam alias atque vitae explicabo iste officia, nostrum a quibusdam.
      </p>
    </div>
  </StrictMode>
);
