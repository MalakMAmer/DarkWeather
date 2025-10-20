import Lottie from "lottie-react";
import umbrellaAnim from "../assets/animations/umbrella.json";

function LoadingAnimation() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px]">
      <Lottie animationData={umbrellaAnim} loop={true} className="w-48 h-48" />
    </div>
  );
}

export default LoadingAnimation;