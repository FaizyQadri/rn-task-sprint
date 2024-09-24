import * as React from "react";
import Svg, { Path } from "react-native-svg";
const DownArrow = (props:any) => (
  <Svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M6.88879 9.66663L11.5555 14.3333L16.2221 9.66663"
      stroke="#1D1929"
      strokeWidth={1.16667}
      strokeLinecap="square"
    />
  </Svg>
);
export default DownArrow;
