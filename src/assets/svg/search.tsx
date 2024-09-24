import * as React from "react";
import Svg, { Path } from "react-native-svg";
const Search = (props:any) => (
  <Svg
    width={15}
    height={16}
    viewBox="0 0 15 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M14.5 14.9832L10.5 10.9832M6.5 12.9832C3.18629 12.9832 0.5 10.2969 0.5 6.98315C0.5 3.66945 3.18629 0.983154 6.5 0.983154C9.81371 0.983154 12.5 3.66945 12.5 6.98315C12.5 10.2969 9.81371 12.9832 6.5 12.9832Z"
      stroke="white"
    />
  </Svg>
);
export default Search;
