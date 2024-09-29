import * as React from 'react';
import Svg, {SvgProps, Path} from 'react-native-svg';

interface ISvgProps extends SvgProps {
  xmlns?: string;
  xmlnsXlink?: string;
  xlinkHref?: string;
  activeColor?: string;
  iconWidth?: number;
  iconHeight?: number;
  showShadow?: boolean;
  width?: number;
  height?: number;
  storkeColor?: string;
}

const Star = (props: ISvgProps) => {
  const {activeColor, storkeColor} = props;
  return (
    <Svg
      width={27}
      height={26}
      viewBox="0 0 27 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M13.126 1.08156C13.2757 0.620904 13.9274 0.620901 14.0771 1.08156L16.4937 8.51925C16.6946 9.13729 17.2705 9.55573 17.9203 9.55573H25.7408C26.2251 9.55573 26.4265 10.1755 26.0347 10.4602L19.7078 15.057C19.1821 15.439 18.9621 16.116 19.1629 16.734L21.5795 24.1717C21.7292 24.6324 21.202 25.0154 20.8101 24.7307L14.4832 20.134C13.9575 19.752 13.2456 19.752 12.7199 20.134L6.393 24.7307C6.00115 25.0154 5.47391 24.6324 5.62358 24.1717L8.04024 16.734C8.24105 16.116 8.02106 15.4389 7.49533 15.057L1.16845 10.4602C0.776592 10.1755 0.977976 9.55573 1.46234 9.55573H9.2828C9.93264 9.55573 10.5086 9.13729 10.7094 8.51925L13.126 1.08156Z"
        stroke={storkeColor ? storkeColor : '#444444'}
        fill={activeColor ? activeColor : '#fff'}
      />
    </Svg>
  );
};
export default Star;
