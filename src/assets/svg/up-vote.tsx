import * as React from "react";
import Svg, { Path } from "react-native-svg";
const UpVote = (props:any) => (
  <Svg
    width={25}
    height={25}
    viewBox="0 0 25 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.7708 1.69931C6.79441 1.69931 1.94955 6.54416 1.94955 12.5206C1.94955 18.497 6.79441 23.3419 12.7708 23.3419C18.7473 23.3419 23.5921 18.497 23.5921 12.5206C23.5921 6.54416 18.7473 1.69931 12.7708 1.69931ZM17.2511 10.91L12.7716 7.55034L8.29211 10.91L9.19808 12.1179L12.7716 9.43777L16.3452 12.1179L17.2511 10.91ZM17.2511 15.9431L12.7716 12.5835L8.29211 15.9431L9.19808 17.1511L12.7716 14.4709L16.3452 17.1511L17.2511 15.9431Z"
      fill="#141B34"
    />
  </Svg>
);
export default UpVote;
