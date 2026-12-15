import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaThreads,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import type { Network } from "@/data/links";

const icons: Record<Network, IconType> = {
  youtube: FaYoutube,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  tiktok: FaTiktok,
  threads: FaThreads,
  facebook: FaFacebookF,
};

export function NetworkIcon({
  network,
  className,
}: {
  network: Network;
  className?: string;
}) {
  const Icon = icons[network];
  return <Icon aria-hidden className={className} />;
}
