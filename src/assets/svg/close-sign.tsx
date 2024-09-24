import * as React from "react";
import Svg, { Path } from "react-native-svg";
const CloseSign = (props:any) => (
  <Svg
    width={28}
    height={28}
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M21 7L14 14M14 14L7 21M14 14L21 21M14 14L7 7"
      stroke="#141B34"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default CloseSign;
