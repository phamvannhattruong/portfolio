import { IconType } from "react-icons";
import {
  HiOutlineRocketLaunch,
  HiOutlineEnvelope,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineCodeBracket,
  HiOutlineBriefcase,
  HiOutlineMapPin,
  HiOutlineSparkles,
  HiOutlineGlobeAlt,
} from "react-icons/hi2";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

export const iconLibrary: Record<string, IconType> = {
  rocket: HiOutlineRocketLaunch,
  email: HiOutlineEnvelope,
  external: HiOutlineArrowTopRightOnSquare,
  code: HiOutlineCodeBracket,
  briefcase: HiOutlineBriefcase,
  location: HiOutlineMapPin,
  sparkles: HiOutlineSparkles,
  globe: HiOutlineGlobeAlt,
  github: FaGithub,
  linkedin: FaLinkedin,
};

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;

declare module "@once-ui-system/core" {
  interface IconLibraryOverrides {
    rocket: true;
    email: true;
    external: true;
    code: true;
    briefcase: true;
    location: true;
    sparkles: true;
    globe: true;
    github: true;
    linkedin: true;
  }
}
