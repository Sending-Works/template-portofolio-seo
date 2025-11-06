"use client";

import { Icon } from "@iconify/react";

type Props = {
  icon: string;
  className?: string;
};

const ClientIcon = ({ icon, className }: Props) => {
  return <Icon icon={icon} className={className} />;
};

export default ClientIcon;