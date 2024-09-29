import * as React from 'react';
import Svg, {Rect} from 'react-native-svg';
const Corner = (props: any) => (
  <Svg
    width={13}
    height={13}
    viewBox="0 0 13 13"
    fill="#232323"
    xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <Rect
      x={0.479187}
      y={9.46446}
      width={12}
      height={1}
      transform="rotate(-45 0.479187 9.46446)"
      fill="#E8E8EA"
    />
    <Rect
      x={3.30762}
      y={9.46446}
      width={8}
      height={1}
      transform="rotate(-45 3.30762 9.46446)"
      fill="#E8E8EA"
    />
    <Rect
      x={6.13605}
      y={9.46446}
      width={4}
      height={1}
      transform="rotate(-45 6.13605 9.46446)"
      fill="#E8E8EA"
    />
  </Svg>
);
export default Corner;
