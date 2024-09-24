import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
const Menu = (props: any) => (
  <Svg
    width={32}
    height={32}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <Path
      d="M5.33334 8H26.6667M5.33334 16H26.6667M5.33334 24H26.6667"
      stroke="black"
      strokeWidth={2.66667}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default Menu;
