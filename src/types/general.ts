import { HTMLAttributes, ReactNode } from "react";
import type { ToastOptions } from "react-toastify";


export interface ITreeDotsLoading extends HTMLAttributes<HTMLDivElement> {
    size?: number;
    color?: string;
}
export type TParagraphVariants =
    | "display1"
    | "display2"
    | "display3"
    | "title1"
    | "title2"
    | "title3"
    | "subTitle1"
    | "subTitle2"
    | "subTitle3"
    | "body1"
    | "body2"
    | "body3"
    | "caption1"
    | "caption2"
    | "caption3";

export interface IIconProps extends React.SVGProps<SVGSVGElement> {
    size?: number;
}

export interface IToastFunction {
    (message: ReactNode, userOptions?: ToastOptions): void;
}

export interface ITreeDotsLoading extends HTMLAttributes<HTMLDivElement> {
    size?: number;
    color?: string;
}


export type TParagraphComponents =
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "p"
    | "span";
