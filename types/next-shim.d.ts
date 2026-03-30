declare module "next" {
  export interface NextConfig {
    images?: {
      remotePatterns?: Array<{
        protocol?: string;
        hostname?: string;
      }>;
    };
  }

  export interface Metadata {
    title?: string;
    description?: string;
  }
}

declare module "next/link" {
  import type { AnchorHTMLAttributes, DetailedHTMLProps, ReactNode } from "react";

  type LinkProps = {
    href: string;
    children?: ReactNode;
    target?: string;
    className?: string;
  } & DetailedHTMLProps<AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement>;

  export default function Link(props: LinkProps): JSX.Element;
}

declare module "next/navigation" {
  export function useSearchParams(): URLSearchParams;
}

declare module "next/server" {
  export class NextRequest extends Request {
    json(): Promise<any>;
  }

  export class NextResponse extends Response {
    static json(data: any, init?: ResponseInit): NextResponse;
  }
}
