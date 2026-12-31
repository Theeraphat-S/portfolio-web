import React from "react";
import { ArrowUpRight } from "../../icons/Icons";
import { StoreLink } from "../../../types";

interface StoreLinksProps {
  links: StoreLink[];
}

export const StoreLinks: React.FC<StoreLinksProps> = ({ links }) => (
  <>
    {links.map(({ store, url }) => (
      <a
        key={store}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-1 text-sm text-zinc-200 underline underline-offset-4 transition-colors hover:text-signal"
      >
        {store}
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    ))}
  </>
);

export default StoreLinks;
